/**
 * Telegram character bot — Cloudflare Worker. Single file, zero dependencies.
 *
 * Features:
 *  - Per-chat isolated memory (history, model, prompt, skills, names) in Workers KV
 *  - LLM-based consolidation of evicted history into a long-term summary
 *  - Self-editing: the model can persist skills / rewrite its own prompt via inline tags
 *  - Multimodal input: photos, image documents, voice, audio, video, video notes
 *  - Name triggers + probabilistic autonomous participation in groups
 *  - Dual provider: Google AI Studio direct, OpenRouter as fallback
 *
 * Bindings: CHAT_KV (KV namespace)
 * Secrets:  BOT_TOKEN, GEMINI_API_KEY and/or OPENROUTER_API_KEY
 * Vars:     BOT_USERNAME, MODEL (optional), SYSTEM_PROMPT (optional)
 *
 * User-facing strings and prompts are intentionally Russian (the character speaks Russian).
 */

// ─── Configuration ───────────────────────────────────────────────────────────

const DEFAULT_GEMINI_MODEL = "gemma-4-31b-it";
const DEFAULT_OPENROUTER_MODEL = "google/gemma-4-31b-it:free";

const ACTIVE_TOKEN_BUDGET = 240000;        // soft cap of the live context window per chat
const SUMMARY_MAX_CHARS = 3000;            // hard cap of the consolidated long-term summary
const MAX_MEDIA_BYTES = 15 * 1024 * 1024;  // Bot API getFile refuses downloads over 20 MB
const LLM_TIMEOUT_MS = 25000;
const AUTO_COOLDOWN_MS = 45000;            // minimum gap between autonomous group replies
const MAX_SKILLS_PER_CHAT = 25;

// Models offered as inline buttons in /model.
const PRESET_MODELS = [
  { label: "Gemma 4 31B (Google AI Studio)", id: "gemma-4-31b-it" },
  { label: "Gemma 4 26B MoE (Google AI Studio)", id: "gemma-4-26b-a4b-it" },
  { label: "Gemini 3.8 Flash (Google AI Studio)", id: "gemini-3.8-flash" },
  { label: "Gemini 4 Hydrogen (Google AI Studio)", id: "gemini-4-hydrogen" },
  { label: "Gemma 4 31B (OpenRouter Free)", id: "google/gemma-4-31b-it:free" },
  { label: "Gemma 4 26B MoE (OpenRouter Free)", id: "google/gemma-4-26b-a4b-it:free" },
  { label: "OpenRouter Free (Автовыбор)", id: "openrouter/free" },
];

// Default /help text. Overridable per chat via /sethelp, hideable with /sethelp off.
const DEFAULT_HELP_TEXT = `Мои возможности и команды (настраиваются отдельно для каждого чата и ЛС):

• Изолированная память (до 240 000 токенов на чат) — у ЛС и каждой группы своя история, модель, промпт и навыки.
• Самообучение (/skills) — могу сам запоминать новые правила/навыки и менять свой характер прямо по ходу разговора.
• Отклик по имени (/name) и автономное участие (/auto) — отзываюсь на заданные имена персонажа сразу, а в остальное время могу сам вклиниваться в разговор.
• Мультимодальность — вижу фото, картинки файлом, видео и видеокружочки, слушаю голосовые и аудио.
• /skills — посмотреть накопленные навыки (аналог skills.md) этого чата.
• /addskill <название> | <правило> — вручную добавить навык; /delskill <название|all> — удалить.
• /selfedit <on|off> — разрешить или запретить боту самому менять себе навыки и промпт в диалоге.
• /name <имя1, имя2> — задать имена персонажа, на которые бот сразу отзывается (/name off — отключить).
• /prompt <текст> — заменить системный промпт чата (/reprompt <текст> — заменить и очистить память).
• /sethelp <текст|off|reset> — изменить или скрыть этот текст справки /help.
• /forget (реплаем или без) / /undo — удалить из памяти выбранное или последнее сообщение.
• /clear — очистить память текущего чата (/reset — сбросить память, навыки, промпт и имена).
• /auto <on|off|1-100> — настроить шанс самостоятельных реакций в группе.
• /model — выбрать модель кнопкой или задать вручную.
• /memory — показать активный API, модель, имена, навыки, режим /auto и заполнение памяти.`;

// ─── Utilities ───────────────────────────────────────────────────────────────

// AI Studio keys start with AIza (legacy) or AQ. (current format).
function hasValidGoogleKey(env) {
  return Boolean(env.GEMINI_API_KEY && /^(AIza|AQ\.)/.test(env.GEMINI_API_KEY.trim()));
}

// Rough token estimate (~2.8 chars per token for mixed Cyrillic/Latin text).
function estimateTokens(text) {
  if (!text) return 0;
  return Math.ceil(text.length / 2.8);
}

// Split history into the newest messages that fit the budget and the rest (to be consolidated).
// Always keeps at least the last message, even if it alone exceeds the budget.
function fitHistoryToBudget(history, budgetTokens) {
  let used = 0;
  let cutIndex = history.length;

  for (let i = history.length - 1; i >= 0; i--) {
    const msgTokens = estimateTokens(history[i].content) + 6;
    if (used + msgTokens > budgetTokens && cutIndex < history.length) {
      break;
    }
    used += msgTokens;
    cutIndex = i;
  }

  return {
    active: history.slice(cutIndex),
    evicted: history.slice(0, cutIndex),
    usedTokens: used,
  };
}

// Chunked conversion to avoid call-stack overflow on large files.
function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

// Detect the first supported media attachment and return its download metadata.
function extractMediaInfo(message) {
  if (!message) return null;

  if (Array.isArray(message.photo) && message.photo.length > 0) {
    const largest = message.photo[message.photo.length - 1];
    return {
      fileId: largest.file_id,
      fileSize: largest.file_size || 0,
      mimeType: "image/jpeg",
      kind: "image",
      tag: "[Фото]",
    };
  }

  if (message.document?.mime_type?.startsWith("image/")) {
    return {
      fileId: message.document.file_id,
      fileSize: message.document.file_size || 0,
      mimeType: message.document.mime_type,
      kind: "image",
      tag: "[Изображение]",
    };
  }

  if (message.voice) {
    return {
      fileId: message.voice.file_id,
      fileSize: message.voice.file_size || 0,
      mimeType: message.voice.mime_type || "audio/ogg",
      kind: "audio",
      tag: "[Голосовое сообщение]",
    };
  }

  if (message.audio) {
    return {
      fileId: message.audio.file_id,
      fileSize: message.audio.file_size || 0,
      mimeType: message.audio.mime_type || "audio/mpeg",
      kind: "audio",
      tag: "[Аудиофайл]",
    };
  }

  if (message.video_note) {
    return {
      fileId: message.video_note.file_id,
      fileSize: message.video_note.file_size || 0,
      mimeType: "video/mp4",
      kind: "video",
      tag: "[Видеокружок]",
    };
  }

  if (message.video) {
    return {
      fileId: message.video.file_id,
      fileSize: message.video.file_size || 0,
      mimeType: message.video.mime_type || "video/mp4",
      kind: "video",
      tag: "[Видео]",
    };
  }

  return null;
}

// Flatten a user message into one history string: media tag, reply context, sender prefix.
// Media-only messages get a synthetic instruction so the model knows what to do with them.
function buildUserHistoryEntry(msg, cleanText, ownMedia, replyMedia, isPrivate) {
  const senderName = msg.from?.first_name || msg.from?.username || "User";
  const replyContent = msg.reply_to_message?.text || msg.reply_to_message?.caption;

  let effectiveText = cleanText;
  if (!effectiveText && ownMedia) {
    if (ownMedia.kind === "audio") {
      effectiveText = "Прослушай это голосовое/аудиосообщение и ответь на него.";
    } else if (ownMedia.kind === "video") {
      effectiveText = "Посмотри это видео/кружочек и ответь по сути.";
    } else {
      effectiveText = "Посмотри на это изображение и прокомментируй или ответь по сути.";
    }
  }

  const mediaPrefix = ownMedia ? `${ownMedia.tag} ` : "";
  let entryBody = `${mediaPrefix}${effectiveText}`;

  if (replyContent) {
    const replyAuthor = msg.reply_to_message.from?.first_name || "сообщение";
    const snippet = replyContent.slice(0, 250);
    entryBody = `(в ответ на ${replyAuthor}: "${snippet}") ${entryBody}`;
  } else if (replyMedia) {
    const replyAuthor = msg.reply_to_message.from?.first_name || "участника";
    entryBody = `(в ответ на ${replyMedia.tag} от ${replyAuthor}) ${entryBody}`;
  }

  return isPrivate ? entryBody : `[${senderName}]: ${entryBody}`;
}

// ─── HTTP helpers ────────────────────────────────────────────────────────────

// fetch() with an AbortController-based timeout.
async function fetchWithTimeout(url, options, timeoutMs = LLM_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error(`провайдер не ответил за ${Math.round(timeoutMs / 1000)} сек (таймаут).`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

// fetch + JSON parse with a readable error when a provider returns non-JSON (HTML gateway pages etc).
async function safeFetchJson(url, options, label) {
  const res = await fetchWithTimeout(url, options);
  const rawText = await res.text();
  let data;
  try {
    data = JSON.parse(rawText);
  } catch {
    throw new Error(`${label}: HTTP ${res.status} (не-JSON ответ: ${rawText.slice(0, 180)})`);
  }
  return { res, data };
}

// Resolve file_id -> file_path via getFile, then download and base64-encode the payload.
async function downloadTelegramMedia(env, mediaInfo) {
  if (!mediaInfo) return null;
  if (mediaInfo.fileSize && mediaInfo.fileSize > MAX_MEDIA_BYTES) {
    throw new Error("Файл больше 15 МБ — Telegram Bot API не отдаст его напрямую.");
  }

  const infoRes = await fetch(
    `https://api.telegram.org/bot${env.BOT_TOKEN}/getFile?file_id=${encodeURIComponent(mediaInfo.fileId)}`
  );
  const infoData = await infoRes.json();
  const filePath = infoData.result?.file_path;
  if (!filePath) {
    throw new Error(`Не удалось получить файл из Telegram: ${infoData.description || "ошибка getFile"}`);
  }

  const fileRes = await fetch(`https://api.telegram.org/file/bot${env.BOT_TOKEN}/${filePath}`);
  if (!fileRes.ok) {
    throw new Error(`Ошибка скачивания файла из Telegram: HTTP ${fileRes.status}`);
  }

  const buffer = await fileRes.arrayBuffer();
  if (buffer.byteLength > MAX_MEDIA_BYTES) {
    throw new Error("Файл больше 15 МБ.");
  }

  return {
    kind: mediaInfo.kind,
    mimeType: mediaInfo.mimeType,
    base64: arrayBufferToBase64(buffer),
  };
}

// ─── Worker entry point ──────────────────────────────────────────────────────

export default {
  // Ack Telegram immediately with 200 OK and process the update in the background,
  // so slow LLM calls never trigger Telegram webhook retries.
  async fetch(request, env, ctx) {
    if (request.method !== "POST") {
      return new Response("Worker is active");
    }
    const update = await request.json();
    ctx.waitUntil(
      handleUpdate(update, env).catch(async (err) => {
        const chatId =
          update.message?.chat?.id ||
          update.edited_message?.chat?.id ||
          update.callback_query?.message?.chat?.id;
        if (chatId && env.BOT_TOKEN) {
          await tgSendSafe(env, chatId, `Внутренняя ошибка воркера: ${err.message}`);
        }
      })
    );
    return new Response("OK");
  },
};

// ─── Telegram API ────────────────────────────────────────────────────────────

async function tgApi(env, method, payload) {
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

// Send text in <=4000-char chunks. If replying fails (target message deleted), retry without the reply.
async function tgSendSafe(env, chatId, text, replyToMessageId = null, extra = {}) {
  const safeText = text && text.trim() ? text : "(Модель вернула пустой ответ)";
  for (let i = 0; i < safeText.length; i += 4000) {
    const chunk = safeText.slice(i, i + 4000);
    const payload = {
      chat_id: chatId,
      text: chunk,
      ...extra,
    };
    if (replyToMessageId) {
      payload.reply_parameters = { message_id: replyToMessageId };
    }
    const res = await tgApi(env, "sendMessage", payload);
    if (!res.ok && replyToMessageId) {
      delete payload.reply_parameters;
      await tgApi(env, "sendMessage", payload);
    }
  }
}

// ─── LLM routing ─────────────────────────────────────────────────────────────

// Bare gemini-*/gemma-* ids go straight to AI Studio when a valid key exists.
// OpenRouter-style ids (vendor/model or :free suffix) always go through OpenRouter.
function shouldUseGoogleDirect(env, modelId) {
  if (!hasValidGoogleKey(env)) return false;
  const clean = modelId.trim();
  if (clean.includes("/") || clean.endsWith(":free")) return false;
  return /^(gemini|gemma)-/i.test(clean);
}

// Provider-agnostic LLM call: maps history + optional media into each API's format.
async function callLLM(env, selectedModel, systemPrompt, messages, mediaData = null) {
  const cleanModel = selectedModel.trim();

  // --- Google AI Studio (generateContent) ---
  if (shouldUseGoogleDirect(env, cleanModel)) {
    const contents = messages.map((m, idx) => {
      const parts = [{ text: m.content }];
      // Attach media to the last turn only.
      if (idx === messages.length - 1 && mediaData) {
        parts.push({
          inlineData: {
            mimeType: mediaData.mimeType,
            data: mediaData.base64,
          },
        });
      }
      return {
        role: m.role === "assistant" ? "model" : "user",
        parts,
      };
    });

    const { data } = await safeFetchJson(
      `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": env.GEMINI_API_KEY.trim(),
        },
        body: JSON.stringify({
          systemInstruction: {
            role: "system",
            parts: [{ text: systemPrompt }],
          },
          contents,
        }),
      },
      `Google AI Studio (${cleanModel})`
    );

    const candidate = data.candidates?.[0];
    const content = candidate?.content?.parts?.[0]?.text;
    if (!content || !content.trim()) {
      const reason = data.error?.message || candidate?.finishReason || JSON.stringify(data).slice(0, 250);
      throw new Error(`Google AI Studio (${cleanModel}): ${reason}`);
    }
    return content;
  }

  // --- OpenRouter (chat/completions) ---
  if (env.OPENROUTER_API_KEY) {
    let orModel = cleanModel;
    // Normalize bare Google ids into OpenRouter ids; prefer the free tier where it exists.
    if (!orModel.includes("/") && /^(gemini|gemma)-/i.test(orModel)) {
      orModel = /^gemma-4-(31b|26b-a4b)-it$/i.test(orModel)
        ? `google/${orModel}:free`
        : `google/${orModel}`;
    }

    // Legacy workaround: older Gemma builds and the free auto-router reject the system role,
    // so the instruction is inlined into the first user turn. Gemma 4 supports system natively.
    const supportsSystemRole = !/(gemma|openrouter\/free)/i.test(orModel);
    const firstUserIdx = messages.findIndex((m) => m.role === "user");

    const mappedMessages = messages.map((m, idx) => {
      let textVal = m.content;
      if (!supportsSystemRole && idx === firstUserIdx) {
        textVal = `[Системная инструкция:\n${systemPrompt}]\n\n${textVal}`;
      }

      if (idx === messages.length - 1 && mediaData) {
        if (mediaData.kind === "image") {
          return {
            role: m.role,
            content: [
              { type: "text", text: textVal },
              {
                type: "image_url",
                image_url: { url: `data:${mediaData.mimeType};base64,${mediaData.base64}` },
              },
            ],
          };
        }
        if (mediaData.kind === "audio") {
          const fmt = mediaData.mimeType.includes("wav")
            ? "wav"
            : mediaData.mimeType.includes("mp3") || mediaData.mimeType.includes("mpeg")
            ? "mp3"
            : "ogg";
          return {
            role: m.role,
            content: [
              { type: "text", text: textVal },
              {
                type: "input_audio",
                input_audio: { data: mediaData.base64, format: fmt },
              },
            ],
          };
        }
        if (mediaData.kind === "video") {
          return {
            role: m.role,
            content: [
              { type: "text", text: textVal },
              {
                type: "video_url",
                video_url: { url: `data:${mediaData.mimeType};base64,${mediaData.base64}` },
              },
            ],
          };
        }
      }

      return { role: m.role, content: textVal };
    });

    const apiMessages = supportsSystemRole
      ? [{ role: "system", content: systemPrompt }, ...mappedMessages]
      : mappedMessages;

    const { data } = await safeFetchJson(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.OPENROUTER_API_KEY.trim()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ model: orModel, messages: apiMessages }),
      },
      `OpenRouter (${orModel})`
    );

    const choice = data.choices?.[0];
    const content = choice?.message?.content;
    if (!content || !content.trim()) {
      const rawReason =
        data.error?.metadata?.raw ||
        data.error?.message ||
        (choice?.finish_reason ? `пустой ответ (finish_reason: ${choice.finish_reason})` : null) ||
        JSON.stringify(data).slice(0, 250);
      throw new Error(`OpenRouter (${orModel}): ${rawReason}`);
    }
    return content;
  }

  throw new Error("Не задан GEMINI_API_KEY (AQ. или AIza...) или OPENROUTER_API_KEY.");
}

// ─── Memory ──────────────────────────────────────────────────────────────────

// Merge evicted messages into the long-term summary using the same LLM.
// On failure the trimmed history is still persisted, so the chat keeps working.
async function compressEvictedHistory(env, chatId, selectedModel, oldSummary, evictedMessages, activeMessages) {
  if (!env.CHAT_KV || evictedMessages.length === 0) return;

  const dialogDump = evictedMessages
    .map((m) => `${m.role === "assistant" ? "Бот" : "Участник"}: ${m.content}`)
    .join("\n");

  const compressPrompt =
    "Ты модуль сжатия памяти чата. Объедини старую сводку и новые сообщения в плотный список ключевых фактов, имён, тем и договорённостей участников без воды. Максимум 2000 символов.";

  const userPayload = `Старая сводка:\n${oldSummary || "Пусто"}\n\nНовые сообщения для добавления в память:\n${dialogDump}`;

  try {
    const newSummary = await callLLM(env, selectedModel, compressPrompt, [
      { role: "user", content: userPayload },
    ]);
    await env.CHAT_KV.put(`summary:${chatId}`, newSummary.slice(0, SUMMARY_MAX_CHARS), {
      expirationTtl: 2592000, // 30 days
    });
    await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(activeMessages), {
      expirationTtl: 604800, // 7 days
    });
  } catch {
    await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(activeMessages), {
      expirationTtl: 604800,
    });
  }
}

// ─── Triggers & skills ───────────────────────────────────────────────────────

// Clamp the /auto percentage to 0..100.
function parseAutoChance(rawVal) {
  if (!rawVal) return 0;
  const num = parseInt(rawVal, 10);
  if (Number.isNaN(num)) return 0;
  return Math.min(100, Math.max(0, num));
}

// Split comma/semicolon/newline-separated aliases; lowercase, minimum length 2.
function parseTriggerNames(rawVal) {
  if (!rawVal) return [];
  return rawVal
    .split(/[,;\n]+/)
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length >= 2);
}

// Whole-word match so "неко" doesn't fire inside "некогда".
function matchesTriggerName(text, names) {
  if (!text || names.length === 0) return false;
  const low = text.toLowerCase();
  return names.some((name) => {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?:^|[^а-яёa-z0-9_])${escaped}(?:$|[^а-яёa-z0-9_])`, "i").test(low);
  });
}

// Per-chat /help override; the sentinel "__OFF__" hides it from /help and the system context.
async function getHelpText(env, chatId) {
  if (!env.CHAT_KV) return DEFAULT_HELP_TEXT;
  const custom = await env.CHAT_KV.get(`help:${chatId}`);
  if (custom === "__OFF__") return "";
  return custom || DEFAULT_HELP_TEXT;
}

async function getChatSkills(env, chatId) {
  if (!env.CHAT_KV) return [];
  const raw = await env.CHAT_KV.get(`skills:${chatId}`);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Skills live as a per-chat JSON array, capped at MAX_SKILLS_PER_CHAT (oldest dropped).
async function saveChatSkills(env, chatId, skills) {
  if (!env.CHAT_KV) return;
  const trimmed = skills.slice(-MAX_SKILLS_PER_CHAT);
  if (trimmed.length === 0) {
    await env.CHAT_KV.delete(`skills:${chatId}`);
  } else {
    await env.CHAT_KV.put(`skills:${chatId}`, JSON.stringify(trimmed));
  }
}

// Numbered skills block injected into the system prompt.
function formatSkillsBlock(skills) {
  if (!skills || skills.length === 0) return "";
  return skills.map((s, i) => `${i + 1}. [${s.name}]: ${s.rule}`).join("\n");
}

// Parse and execute self-edit tags emitted by the model, then strip them from the reply:
// [ADD_SKILL: name | rule], [DEL_SKILL: name], [SET_PROMPT: text], [ADD_NAME: alias].
// A short footer is appended so the chat can see what actually changed.
async function applySelfModifications(env, chatId, rawReply, currentSkills, currentNames) {
  let cleaned = rawReply;
  const notes = [];
  let skills = [...currentSkills];
  let skillsChanged = false;

  // [ADD_SKILL: name | rule] — upsert by case-insensitive name
  cleaned = cleaned.replace(/\[ADD_SKILL:\s*([^|\]]+?)\s*\|\s*([^\]]+?)\s*\]/gi, (_, name, rule) => {
    const cleanName = name.trim().slice(0, 60);
    const cleanRule = rule.trim().slice(0, 800);
    if (cleanName && cleanRule) {
      const idx = skills.findIndex((s) => s.name.toLowerCase() === cleanName.toLowerCase());
      if (idx !== -1) {
        skills[idx] = { name: cleanName, rule: cleanRule };
      } else {
        skills.push({ name: cleanName, rule: cleanRule });
      }
      skillsChanged = true;
      notes.push(`навык «${cleanName}» сохранён`);
    }
    return "";
  });

  // [DEL_SKILL: name]
  cleaned = cleaned.replace(/\[DEL_SKILL:\s*([^\]]+?)\s*\]/gi, (_, name) => {
    const target = name.trim().toLowerCase();
    const before = skills.length;
    skills = skills.filter((s) => s.name.toLowerCase() !== target);
    if (skills.length !== before) {
      skillsChanged = true;
      notes.push(`навык «${name.trim()}» удалён`);
    }
    return "";
  });

  if (skillsChanged && env.CHAT_KV) {
    await saveChatSkills(env, chatId, skills);
  }

  // [SET_PROMPT: new prompt] — last occurrence wins
  const promptMatches = [...cleaned.matchAll(/\[SET_PROMPT:\s*([\s\S]+?)\s*\]/gi)];
  if (promptMatches.length > 0 && env.CHAT_KV) {
    const lastPrompt = promptMatches[promptMatches.length - 1][1].trim();
    if (lastPrompt) {
      await env.CHAT_KV.put(`prompt:${chatId}`, lastPrompt);
      notes.push("системный промпт обновлён");
    }
    cleaned = cleaned.replace(/\[SET_PROMPT:\s*[\s\S]+?\s*\]/gi, "");
  }

  // [ADD_NAME: alias] — merged into the existing trigger list
  const nameMatches = [...cleaned.matchAll(/\[ADD_NAME:\s*([^\]]+?)\s*\]/gi)];
  if (nameMatches.length > 0 && env.CHAT_KV) {
    const updatedNames = new Set(currentNames);
    for (const m of nameMatches) {
      const alias = m[1].trim().toLowerCase();
      if (alias.length >= 2) updatedNames.add(alias);
    }
    const arr = [...updatedNames];
    await env.CHAT_KV.put(`names:${chatId}`, arr.join(", "));
    notes.push(`добавлено имя отклика`);
    cleaned = cleaned.replace(/\[ADD_NAME:\s*[^\]]+?\s*\]/gi, "");
  }

  cleaned = cleaned.trim();
  if (notes.length > 0) {
    const footer = `\n\n⚙️ [Самообновление: ${notes.join(", ")}]`;
    cleaned = cleaned ? `${cleaned}${footer}` : `⚙️ [Самообновление: ${notes.join(", ")}]`;
  }

  return cleaned;
}

// ─── Update router ───────────────────────────────────────────────────────────

// Main flow: inline callbacks -> edited messages -> commands -> normal conversation.
async function handleUpdate(update, env) {
  // Inline keyboard: model selection
  if (update.callback_query) {
    const cq = update.callback_query;
    const data = cq.data || "";
    if (data.startsWith("set_model:")) {
      const chosen = data.slice("set_model:".length).trim();
      const chatId = cq.message.chat.id;

      if (!env.CHAT_KV) {
        await tgApi(env, "answerCallbackQuery", {
          callback_query_id: cq.id,
          text: "Не привязана база CHAT_KV",
          show_alert: true,
        });
        return;
      }

      await env.CHAT_KV.put(`model:${chatId}`, chosen);
      const via = shouldUseGoogleDirect(env, chosen) ? "Google AI Studio (прямой)" : "OpenRouter";
      await tgApi(env, "answerCallbackQuery", {
        callback_query_id: cq.id,
        text: `Выбрана модель: ${chosen}`,
      });
      await tgApi(env, "editMessageText", {
        chat_id: chatId,
        message_id: cq.message.message_id,
        text: `Активная модель (только для этого чата):\n${chosen}\nAPI: ${via}`,
      });
    }
    return;
  }

  // Edited messages: patch the stored history entry in place instead of appending a duplicate
  if (update.edited_message && env.CHAT_KV) {
    const edited = update.edited_message;
    const rawEdited = edited.text || edited.caption || "";
    const ownMedia = extractMediaInfo(edited);
    if (!rawEdited && !ownMedia) return;

    const chatId = edited.chat.id;
    const botUser = (env.BOT_USERNAME || "").replace(/^@/, "").toLowerCase();
    const isPrivate = edited.chat.type === "private";
    const cleanEdited = botUser
      ? rawEdited.replace(new RegExp("@" + botUser, "ig"), "").trim()
      : rawEdited.trim();

    if (cleanEdited.startsWith("/")) return;

    const rawHist = await env.CHAT_KV.get(`history:${chatId}`);
    if (!rawHist) return;
    try {
      const hist = JSON.parse(rawHist);
      const idx = hist.findIndex((m) => m.msgId === edited.message_id && m.role === "user");
      if (idx !== -1) {
        const replyMedia = extractMediaInfo(edited.reply_to_message);
        hist[idx].content = buildUserHistoryEntry(edited, cleanEdited, ownMedia, replyMedia, isPrivate);
        await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(hist), {
          expirationTtl: 604800,
        });
      }
    } catch {}
    return;
  }

  const msg = update.message;
  if (!msg) return;

  const rawText = msg.text || msg.caption || "";
  const ownMedia = extractMediaInfo(msg);
  const replyMedia = extractMediaInfo(msg.reply_to_message);

  if (!rawText && !ownMedia) return;

  const chatId = msg.chat.id;
  const botUser = (env.BOT_USERNAME || "").replace(/^@/, "").toLowerCase();
  const isPrivate = msg.chat.type === "private";
  const isMentioned = botUser && rawText.toLowerCase().includes("@" + botUser);
  const isReplyToBot =
    botUser && msg.reply_to_message?.from?.username?.toLowerCase() === botUser;

  let cleanText = botUser
    ? rawText.replace(new RegExp("@" + botUser, "ig"), "").trim()
    : rawText.trim();

  const googleReady = hasValidGoogleKey(env);
  const defaultModel = googleReady ? DEFAULT_GEMINI_MODEL : DEFAULT_OPENROUTER_MODEL;

  // Command parsing: /cmd or /cmd@botname followed by free-form args
  const cmdMatch = cleanText.match(/^\/([a-z0-9_!]+)(?:@([a-z0-9_]+))?(?:\s+([\s\S]*))?$/i);
  if (cmdMatch) {
    const cmd = cmdMatch[1].toLowerCase();
    const targetBot = (cmdMatch[2] || "").toLowerCase();
    const arg = (cmdMatch[3] || "").trim();

    // Ignore commands addressed to a different bot in the same group
    if (!targetBot || !botUser || targetBot === botUser) {
      if (cmd === "help" || cmd === "start") {
        const helpText = await getHelpText(env, chatId);
        await tgSendSafe(
          env,
          chatId,
          helpText || "Справка /help в этом чате скрыта. Вернуть: /sethelp reset",
          msg.message_id
        );
        return;
      }

      if (cmd === "skills") {
        if (!env.CHAT_KV) {
          await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id);
          return;
        }
        const skills = await getChatSkills(env, chatId);
        const selfEditRaw = await env.CHAT_KV.get(`selfedit:${chatId}`);
        const selfEditEnabled = selfEditRaw !== "off";
        const body =
          skills.length > 0
            ? `Активные навыки этого чата (skills.md):\n\n${formatSkillsBlock(skills)}`
            : "В этом чате пока нет сохранённых навыков.";
        await tgSendSafe(
          env,
          chatId,
          `${body}\n\nСамообучение в диалоге: ${selfEditEnabled ? "включено" : "выключено"}\nДобавить вручную: /addskill Название | Правило\nУдалить: /delskill Название (или all)`,
          msg.message_id
        );
        return;
      }

      if (cmd === "addskill") {
        if (!env.CHAT_KV) {
          await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id);
          return;
        }
        const sepIdx = arg.indexOf("|");
        if (sepIdx === -1) {
          await tgSendSafe(
            env,
            chatId,
            "Формат: /addskill Название навыка | Инструкция или правило\nПример: /addskill Код | Отвечай коротким кодом без лишней воды",
            msg.message_id
          );
          return;
        }
        const name = arg.slice(0, sepIdx).trim().slice(0, 60);
        const rule = arg.slice(sepIdx + 1).trim().slice(0, 800);
        if (!name || !rule) {
          await tgSendSafe(env, chatId, "Укажи и название, и текст правила через |.", msg.message_id);
          return;
        }
        const skills = await getChatSkills(env, chatId);
        const idx = skills.findIndex((s) => s.name.toLowerCase() === name.toLowerCase());
        if (idx !== -1) skills[idx] = { name, rule };
        else skills.push({ name, rule });
        await saveChatSkills(env, chatId, skills);
        await tgSendSafe(env, chatId, `Навык «${name}» сохранён в память этого чата.`, msg.message_id);
        return;
      }

      if (cmd === "delskill") {
        if (!env.CHAT_KV) {
          await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id);
          return;
        }
        if (!arg) {
          await tgSendSafe(env, chatId, "Укажи название навыка или all: /delskill Название", msg.message_id);
          return;
        }
        if (arg.toLowerCase() === "all") {
          await env.CHAT_KV.delete(`skills:${chatId}`);
          await tgSendSafe(env, chatId, "Все навыки этого чата удалены.", msg.message_id);
          return;
        }
        const skills = await getChatSkills(env, chatId);
        const filtered = skills.filter((s) => s.name.toLowerCase() !== arg.toLowerCase());
        if (filtered.length === skills.length) {
          await tgSendSafe(env, chatId, `Навык «${arg}» не найден. Список: /skills`, msg.message_id);
          return;
        }
        await saveChatSkills(env, chatId, filtered);
        await tgSendSafe(env, chatId, `Навык «${arg}» удалён.`, msg.message_id);
        return;
      }

      if (cmd === "selfedit") {
        if (!env.CHAT_KV) {
          await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id);
          return;
        }
        const low = arg.toLowerCase();
        if (low === "off" || low === "выкл") {
          await env.CHAT_KV.put(`selfedit:${chatId}`, "off");
          await tgSendSafe(env, chatId, "Саморедактирование навыков и промпта ботом отключено.", msg.message_id);
          return;
        }
        if (low === "on" || low === "вкл") {
          await env.CHAT_KV.delete(`selfedit:${chatId}`);
          await tgSendSafe(env, chatId, "Саморедактирование навыков и промпта ботом включено.", msg.message_id);
          return;
        }
        const cur = (await env.CHAT_KV.get(`selfedit:${chatId}`)) !== "off";
        await tgSendSafe(
          env,
          chatId,
          `Самообучение и правка себя ботом: ${cur ? "включено" : "выключено"}.\nПереключить: /selfedit on или /selfedit off`,
          msg.message_id
        );
        return;
      }

      if (cmd === "name" || cmd === "names") {
        if (!env.CHAT_KV) {
          await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id);
          return;
        }
        if (!arg) {
          const curNames = parseTriggerNames(await env.CHAT_KV.get(`names:${chatId}`));
          await tgSendSafe(
            env,
            chatId,
            `Имена отклика в этом чате: ${curNames.length > 0 ? curNames.join(", ") : "не заданы"}.\n\nЗадать (через запятую): /name неко-сука, неко\nОтключить: /name off`,
            msg.message_id
          );
          return;
        }
        if (arg.toLowerCase() === "off" || arg.toLowerCase() === "reset") {
          await env.CHAT_KV.delete(`names:${chatId}`);
          await tgSendSafe(env, chatId, "Отклик по имени персонажа в этом чате отключён.", msg.message_id);
          return;
        }
        const parsed = parseTriggerNames(arg);
        if (parsed.length === 0) {
          await tgSendSafe(env, chatId, "Укажи хотя бы одно имя длиннее 1 символа.", msg.message_id);
          return;
        }
        await env.CHAT_KV.put(`names:${chatId}`, parsed.join(", "));
        await tgSendSafe(
          env,
          chatId,
          `Имена отклика для этого чата сохранены: ${parsed.join(", ")}\nТеперь бот будет отвечать сразу, когда его так позовут в чате.`,
          msg.message_id
        );
        return;
      }

      if (cmd === "sethelp" || cmd === "about") {
        if (!env.CHAT_KV) {
          await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id);
          return;
        }
        if (!arg) {
          const cur = await getHelpText(env, chatId);
          await tgSendSafe(
            env,
            chatId,
            `Текущий текст «о себе» (/help):\n\n${cur || "(Скрыто)"}\n\nЗадать новый: /sethelp Твой текст\nСкрыть: /sethelp off\nВернуть стандартный: /sethelp reset`,
            msg.message_id
          );
          return;
        }
        if (arg.toLowerCase() === "reset") {
          await env.CHAT_KV.delete(`help:${chatId}`);
          await tgSendSafe(env, chatId, "Текст /help сброшен на стандартный список команд.", msg.message_id);
          return;
        }
        if (arg.toLowerCase() === "off") {
          await env.CHAT_KV.put(`help:${chatId}`, "__OFF__");
          await tgSendSafe(env, chatId, "Справка /help скрыта и убрана из системного контекста этого чата.", msg.message_id);
          return;
        }
        await env.CHAT_KV.put(`help:${chatId}`, arg);
        await tgSendSafe(env, chatId, "Текст «о себе» для /help обновлён (только для этого чата).", msg.message_id);
        return;
      }

      if (cmd === "clear") {
        if (env.CHAT_KV) {
          await env.CHAT_KV.delete(`history:${chatId}`);
          await env.CHAT_KV.delete(`summary:${chatId}`);
        }
        await tgSendSafe(env, chatId, "Оперативная и долгосрочная память этого чата очищены.", msg.message_id);
        return;
      }

      if (cmd === "reset" || cmd === "wipe") {
        if (env.CHAT_KV) {
          await Promise.all([
            env.CHAT_KV.delete(`history:${chatId}`),
            env.CHAT_KV.delete(`summary:${chatId}`),
            env.CHAT_KV.delete(`prompt:${chatId}`),
            env.CHAT_KV.delete(`help:${chatId}`),
            env.CHAT_KV.delete(`names:${chatId}`),
            env.CHAT_KV.delete(`skills:${chatId}`),
          ]);
        }
        await tgSendSafe(
          env,
          chatId,
          "Полный сброс чата выполнен: память очищена, навыки, промпт, имена и /help возвращены на стандартные.",
          msg.message_id
        );
        return;
      }

      // Forget a specific message (via reply) or the last user/assistant pair
      if (cmd === "undo" || cmd === "forget" || cmd === "del") {
        if (!env.CHAT_KV) {
          await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id);
          return;
        }
        const rawHist = await env.CHAT_KV.get(`history:${chatId}`);
        let hist = [];
        try { if (rawHist) hist = JSON.parse(rawHist); } catch {}

        if (hist.length === 0) {
          await tgSendSafe(env, chatId, "Память чата и так пуста.", msg.message_id);
          return;
        }

        if (msg.reply_to_message) {
          const targetId = msg.reply_to_message.message_id;
          const idx = hist.findIndex((m) => m.msgId === targetId);
          if (idx !== -1) {
            const removeCount = hist[idx + 1]?.role === "assistant" ? 2 : 1;
            hist.splice(idx, removeCount);
            await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(hist), { expirationTtl: 604800 });
            await tgSendSafe(env, chatId, "Удалил это сообщение из своей памяти.", msg.message_id);
            return;
          }
        }

        if (hist[hist.length - 1]?.role === "assistant") hist.pop();
        if (hist[hist.length - 1]?.role === "user") hist.pop();

        await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(hist), { expirationTtl: 604800 });
        await tgSendSafe(env, chatId, "Забыл последнее сообщение и мой ответ на него.", msg.message_id);
        return;
      }

      if (cmd === "auto") {
        if (!env.CHAT_KV) {
          await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id);
          return;
        }
        if (!arg) {
          const curAuto = parseAutoChance(await env.CHAT_KV.get(`auto:${chatId}`));
          await tgSendSafe(
            env,
            chatId,
            `Автономный режим в этом чате: ${curAuto > 0 ? `включён (шанс ${curAuto}%, пауза ${AUTO_COOLDOWN_MS / 1000} сек)` : "выключен (0%)"}.\n\nУправление:\n• /auto on — включить (35%)\n• /auto 25 — свой шанс (1–100%)\n• /auto off — выключить`,
            msg.message_id
          );
          return;
        }
        const lowArg = arg.toLowerCase().replace("%", "").trim();
        let newChance = null;
        if (lowArg === "off" || lowArg === "нет" || lowArg === "выкл") newChance = 0;
        else if (lowArg === "on" || lowArg === "да" || lowArg === "вкл" || lowArg === "normal") newChance = 35;
        else if (lowArg === "low") newChance = 15;
        else if (lowArg === "high") newChance = 70;
        else if (/^\d{1,3}$/.test(lowArg)) newChance = Math.min(100, Math.max(0, parseInt(lowArg, 10)));

        if (newChance === null) {
          await tgSendSafe(env, chatId, "Укажи on, off или число от 0 до 100 (например: /auto 25).", msg.message_id);
          return;
        }

        await env.CHAT_KV.put(`auto:${chatId}`, String(newChance));
        await tgSendSafe(
          env,
          chatId,
          newChance > 0
            ? `Автономные реакции включены (шанс ${newChance}%, пауза ${AUTO_COOLDOWN_MS / 1000} сек).`
            : "Автономные реакции выключены — отвечаю только по тегу, имени или реплаю.",
          msg.message_id
        );
        return;
      }

      if (cmd === "memory") {
        if (!env.CHAT_KV) {
          await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id);
          return;
        }
        const [raw, summaryRaw, savedModel, autoRaw, namesRaw, skills] = await Promise.all([
          env.CHAT_KV.get(`history:${chatId}`),
          env.CHAT_KV.get(`summary:${chatId}`),
          env.CHAT_KV.get(`model:${chatId}`),
          env.CHAT_KV.get(`auto:${chatId}`),
          env.CHAT_KV.get(`names:${chatId}`),
          getChatSkills(env, chatId),
        ]);
        const summary = summaryRaw || "Пока пусто";
        const activeModel = savedModel || env.MODEL || defaultModel;
        const activeProvider = shouldUseGoogleDirect(env, activeModel)
          ? "Google AI Studio (прямой)"
          : "OpenRouter";
        const autoChance = parseAutoChance(autoRaw);
        const triggerNames = parseTriggerNames(namesRaw);

        let hist = [];
        try { if (raw) hist = JSON.parse(raw); } catch {}
        const { usedTokens } = fitHistoryToBudget(hist, ACTIVE_TOKEN_BUDGET);

        await tgSendSafe(
          env,
          chatId,
          `Чат: ${isPrivate ? "Личные сообщения (ЛС)" : `Группа (${chatId})`}\nАктивный API: ${activeProvider}\nМодель этого чата: ${activeModel}\nИмена отклика (/name): ${triggerNames.length > 0 ? triggerNames.join(", ") : "не заданы"}\nНавыки (/skills): ${skills.length} шт.\nАвтореакции (/auto): ${autoChance > 0 ? `${autoChance}%` : "выкл"}\nАктивное окно: ${hist.length} сообщ. (~${usedTokens} / ${ACTIVE_TOKEN_BUDGET} токенов)\n\nСжатая долгосрочная память:\n${summary}`,
          msg.message_id
        );
        return;
      }

      // /prompt replaces the character prompt; /reprompt also wipes memory
      if (cmd === "prompt" || cmd === "promt" || cmd === "prompt!" || cmd === "reprompt") {
        if (!env.CHAT_KV) {
          await tgSendSafe(env, chatId, "Не привязана KV-база CHAT_KV.", msg.message_id);
          return;
        }
        const wipeMemoryToo = cmd === "prompt!" || cmd === "reprompt";

        if (!arg) {
          const current = (await env.CHAT_KV.get(`prompt:${chatId}`)) || env.SYSTEM_PROMPT || "Не задан";
          await tgSendSafe(
            env,
            chatId,
            `Системный промпт этого чата:\n\n${current}\n\nЗаменить целиком: /prompt Новый текст\nЗаменить и забыть старый диалог: /reprompt Новый текст\nСбросить: /prompt reset`,
            msg.message_id
          );
          return;
        }
        if (arg.toLowerCase() === "reset") {
          await env.CHAT_KV.delete(`prompt:${chatId}`);
          if (wipeMemoryToo) {
            await env.CHAT_KV.delete(`history:${chatId}`);
            await env.CHAT_KV.delete(`summary:${chatId}`);
          }
          await tgSendSafe(
            env,
            chatId,
            wipeMemoryToo
              ? "Промпт сброшен на стандартный, память чата очищена."
              : "Системный промпт этого чата сброшен на стандартный.",
            msg.message_id
          );
          return;
        }
        await env.CHAT_KV.put(`prompt:${chatId}`, arg);
        if (wipeMemoryToo) {
          await env.CHAT_KV.delete(`history:${chatId}`);
          await env.CHAT_KV.delete(`summary:${chatId}`);
        }
        await tgSendSafe(
          env,
          chatId,
          wipeMemoryToo
            ? "Системный промпт заменён целиком, старая память очищена — начинаем с чистого листа."
            : "Системный промпт целиком обновлён (только для этого чата).",
          msg.message_id
        );
        return;
      }

      // /model with an argument also accepts trailing text, answered right away with the new model
      if (cmd === "model") {
        const currentModel =
          (env.CHAT_KV && (await env.CHAT_KV.get(`model:${chatId}`))) ||
          env.MODEL ||
          defaultModel;

        if (arg) {
          const spaceIdx = arg.search(/\s/);
          const chosenModel = (spaceIdx === -1 ? arg : arg.slice(0, spaceIdx)).trim();
          const trailingText = spaceIdx === -1 ? "" : arg.slice(spaceIdx).trim();

          if (env.CHAT_KV) await env.CHAT_KV.put(`model:${chatId}`, chosenModel);
          const via = shouldUseGoogleDirect(env, chosenModel) ? "Google AI Studio (прямой)" : "OpenRouter";
          await tgSendSafe(
            env,
            chatId,
            `Модель изменена (только для этого чата): ${chosenModel}\nAPI: ${via}`,
            msg.message_id
          );

          if (!trailingText && !ownMedia) return;
          cleanText = trailingText;
        } else {
          const keyboard = PRESET_MODELS.map((m) => [
            {
              text: m.id === currentModel ? `✅ ${m.label}` : m.label,
              callback_data: `set_model:${m.id}`,
            },
          ]);

          await tgSendSafe(
            env,
            chatId,
            `Модель этого чата: ${currentModel}\n(Настройка действует только в этом чате/ЛС)\n\nВыбери из списка или впиши любую модель вручную:\n/model gemma-4-31b-it`,
            msg.message_id,
            { reply_markup: { inline_keyboard: keyboard } }
          );
          return;
        }
      }
    }
  }

  // ── Conversation flow ──

  // Load per-chat state. Group-only settings are skipped in private chats.
  let history = [];
  let longTermSummary = "";
  let autoChance = 0;
  let lastAutoTs = 0;
  let triggerNames = [];
  let chatSkills = [];
  let selfEditEnabled = true;

  if (env.CHAT_KV) {
    const [rawHist, rawSummary, autoRaw, lastAutoRaw, namesRaw, skillsArr, selfEditRaw] = await Promise.all([
      env.CHAT_KV.get(`history:${chatId}`),
      env.CHAT_KV.get(`summary:${chatId}`),
      isPrivate ? Promise.resolve("0") : env.CHAT_KV.get(`auto:${chatId}`),
      isPrivate ? Promise.resolve("0") : env.CHAT_KV.get(`last_auto:${chatId}`),
      isPrivate ? Promise.resolve("") : env.CHAT_KV.get(`names:${chatId}`),
      getChatSkills(env, chatId),
      env.CHAT_KV.get(`selfedit:${chatId}`),
    ]);
    if (rawHist) {
      try { history = JSON.parse(rawHist); } catch {}
    }
    if (rawSummary) longTermSummary = rawSummary;
    autoChance = parseAutoChance(autoRaw);
    lastAutoTs = parseInt(lastAutoRaw || "0", 10) || 0;
    triggerNames = parseTriggerNames(namesRaw);
    chatSkills = skillsArr;
    selfEditEnabled = selfEditRaw !== "off";
  }

  const userEntry = buildUserHistoryEntry(msg, cleanText, ownMedia, replyMedia, isPrivate);
  history.push({ role: "user", content: userEntry, msgId: msg.message_id });

  const selectedModel =
    (env.CHAT_KV && (await env.CHAT_KV.get(`model:${chatId}`))) ||
    env.MODEL ||
    defaultModel;

  // Reply decision: direct call (private / mention / reply / name) or an autonomous dice roll.
  const isCalledByName = !isPrivate && matchesTriggerName(cleanText, triggerNames);
  const isDirectCall = isPrivate || isMentioned || isReplyToBot || isCalledByName;
  let isAutonomousTrigger = false;

  if (!isDirectCall) {
    const now = Date.now();
    const canAutoReact =
      autoChance > 0 &&
      cleanText.length >= 4 &&
      now - lastAutoTs >= AUTO_COOLDOWN_MS &&
      Math.random() * 100 < autoChance;

    // Not replying: still remember the message so the context stays complete.
    if (!canAutoReact) {
      const { active, evicted } = fitHistoryToBudget(history, ACTIVE_TOKEN_BUDGET);
      if (evicted.length > 0) {
        await compressEvictedHistory(env, chatId, selectedModel, longTermSummary, evicted, active);
      } else if (env.CHAT_KV) {
        await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(active), {
          expirationTtl: 604800,
        });
      }
      return;
    }

    isAutonomousTrigger = true;
  }

  if (isDirectCall) {
    await tgApi(env, "sendChatAction", { chat_id: chatId, action: "typing" }).catch(() => {});
  }

  // Assemble the system prompt: base character + skills + self-edit tools + help + summary.
  const basePrompt =
    (env.CHAT_KV && (await env.CHAT_KV.get(`prompt:${chatId}`))) ||
    env.SYSTEM_PROMPT ||
    "Ты полезный ИИ-помощник в чате Telegram.";

  const helpInfo = await getHelpText(env, chatId);
  const skillsBlock = formatSkillsBlock(chatSkills);

  const selfEditInstruction =
    selfEditEnabled && env.CHAT_KV
      ? `[Инструменты самообучения (аналог skills.md): если пользователь просит запомнить постоянное правило/навык, изменить твоё поведение или добавить тебе новое имя отклика — добавь в самый конец своего ответа служебный тег (пользователь его не увидит, он исполнится автоматически):
• [ADD_SKILL: краткое_название | подробное правило] — сохранить или обновить навык
• [DEL_SKILL: краткое_название] — удалить навык
• [SET_PROMPT: новый текст промпта] — полностью заменить твой базовый характер/инструкцию
• [ADD_NAME: новое_имя] — добавить имя, на которое ты будешь отзываться в чате
Используй теги только при явном запросе или договорённости поменять правила/характер.]`
      : "";

  // In autonomous mode the model may decline to speak by returning [SKIP].
  const autonomousRule = isAutonomousTrigger
    ? "[Режим свободного участия в групповом чате: тебя НЕ вызывали напрямую. Посмотри на последнее сообщение в контексте переписки. Если тебе действительно есть что добавить по теме, поддержать разговор или удачно пошутить в своём стиле — напиши живой, уместный ответ. Если твоя реплика сейчас лишняя, не по теме или люди просто перекидываются бытовыми фразами между собой — ответь строго одним словом: [SKIP]]"
    : "";

  const fullSystemPrompt = [
    basePrompt,
    skillsBlock ? `[Твои усвоенные навыки и правила в этом чате (skills.md):\n${skillsBlock}]` : "",
    selfEditInstruction,
    autonomousRule,
    helpInfo
      ? `[Справка о тебе и твоих возможностях — если спросят, кто ты, что умеешь или какие есть команды, опирайся на этот текст:\n${helpInfo}]`
      : "",
    longTermSummary ? `[Краткая сводка более ранней переписки в этом чате:\n${longTermSummary}]` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  const { active: contextMessages } = fitHistoryToBudget(history, ACTIVE_TOKEN_BUDGET);
  const cleanMessagesForApi = contextMessages.map((m) => ({ role: m.role, content: m.content }));

  let replyText = "";
  let isError = false;

  try {
    // Media is downloaded only on direct calls to save bandwidth and latency.
    const targetMedia = isDirectCall ? (ownMedia || replyMedia) : null;
    const mediaData = targetMedia ? await downloadTelegramMedia(env, targetMedia) : null;
    replyText = await callLLM(env, selectedModel, fullSystemPrompt, cleanMessagesForApi, mediaData);
  } catch (err) {
    isError = true;
    replyText = `Ошибка ${err.message}`;
  }

  // Autonomous mode: stay silent on errors or an explicit [SKIP].
  if (isAutonomousTrigger && (isError || /\[SKIP\]/i.test(replyText.trim()))) {
    const { active } = fitHistoryToBudget(history, ACTIVE_TOKEN_BUDGET);
    if (env.CHAT_KV) {
      await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(active), {
        expirationTtl: 604800,
      });
    }
    return;
  }

  if (!isError && selfEditEnabled && env.CHAT_KV) {
    replyText = await applySelfModifications(env, chatId, replyText, chatSkills, triggerNames);
  }

  if (isAutonomousTrigger && env.CHAT_KV) {
    await env.CHAT_KV.put(`last_auto:${chatId}`, String(Date.now()), {
      expirationTtl: 86400,
    });
  }

  await tgSendSafe(env, chatId, replyText, msg.message_id);

  // Persist the assistant turn, then consolidate whatever fell out of the budget.
  if (!isError) {
    history.push({ role: "assistant", content: replyText });
    const { active, evicted } = fitHistoryToBudget(history, ACTIVE_TOKEN_BUDGET);
    if (evicted.length > 0) {
      await compressEvictedHistory(env, chatId, selectedModel, longTermSummary, evicted, active);
    } else if (env.CHAT_KV) {
      await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(active), {
        expirationTtl: 604800,
      });
    }
  }
}
