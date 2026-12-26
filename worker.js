// ─── КОНФИГУРАЦИЯ: все настраиваемые параметры в одном месте ─────────────────
const CONFIG = {
  // Модели по умолчанию
  DEFAULT_MODEL_GOOGLE: "gemma-4-31b-it",
  DEFAULT_MODEL_OPENROUTER: "google/gemma-4-31b-it:free",
  DEFAULT_AUDIO_MODEL_GOOGLE: "gemini-3.5-flash-lite",
  DEFAULT_AUDIO_MODEL_OPENROUTER: "google/gemini-2.5-flash",

  // Токены и бюджеты
  ACTIVE_TOKEN_BUDGET: 24000,        // дефолтный бюджет окна (можно переопределить /budget)
  MAX_OUTPUT_TOKENS: 2048,            // дефолтный лимит длины ответа (/maxtokens)
  MIN_OUTPUT_TOKENS: 64,              // минимум для /maxtokens
  MAX_OUTPUT_TOKENS_LIMIT: 32000,     // максимум для /maxtokens
  MIN_BUDGET: 2000,                   // минимум для /budget
  MAX_BUDGET: 500000,                 // максимум для /budget
  TOKENS_PER_CHAR_RATIO: 2.8,         // эвристика: символов на токен
  SERVICE_TOKENS_PER_MSG: 6,          // накладные токены на сообщение

  // Авто-ретрай OpenRouter при нехватке баланса
  AFFORD_RETRY_MIN_TOKENS: 512,       // оставлено для совместимости с конфигом
  AFFORD_RETRY_BUFFER: 300,           // базовый буфер безопасности при пересчёте max_tokens

  // Память и хранение
  SUMMARY_MAX_CHARS: 3000,            // макс. символов в сжатой сводке
  COMPRESS_PROMPT_MAX_CHARS: 2000,    // макс. символов для промпта компрессора
  MAX_SKILLS_PER_CHAT: 25,            // макс. навыков на чат
  MAX_SAVES_PER_CHAT: 20,             // макс. снимков на чат
  MAX_ROSTER_SIZE: 60,                // макс. участников в ростере
  ROSTER_DISPLAY_LIMIT: 15,           // сколько показывать в /who
  AUTO_RAG_MAX_CHUNKS: 120,           // макс. блоков холодной истории
  RAG_RECENT_SLOTS: 5,                // безопасно для лимита 50 subrequests на Workers Free
  RAG_EXCERPT_SNIPPET: 220,           // символов на сниппет из истории
  RAG_AUTO_EXCERPT_LINE: 240,         // символов на строку из авто-RAG
  RAG_AUTO_EXCERPT_FULL: 1000,        // макс. символов полного фрагмента
  RAG_SUMMARY_EXCERPT: 350,           // символов из сводки при отсутствии строк
  RAG_VEC_THRESHOLD: 0.38,            // порог косинусного сходства
  RAG_RRF_K: 60,                      // константа Reciprocal Rank Fusion
  RAG_MAX_RESULTS: 3,                 // макс. результатов RAG
  RAG_MIN_WORD_LEN: 4,                // мин. длина слова для стемминга
  RAG_MAX_STEMS: 14,                  // макс. стемов в запросе
  RAG_MAX_EXPANDED_TOKENS: 18,        // макс. расширенных токенов
  COMPACT_RETRY_MIN_MESSAGES: 4,      // мин. сообщений для compact-ретрая
  COMPACT_RETRY_KEEP: 4,              // сколько сообщений оставить при compact

  // TTL (секунды)
  TTL_HISTORY: 604800,                // 7 дней — живая история
  TTL_SUMMARY: 2592000,               // 30 дней — сжатая сводка
  TTL_AUTO_RAG: 2592000,              // 30 дней — холодный RAG
  TTL_LAST_AUTO: 86400,               // 1 день — метка авторежима
  TTL_RAW_HISTORY: 86400,             // 1 день — сырая история
  TTL_ACTIVE_DAY: 172800,             // 2 дня — список активных чатов
  TTL_MUTE_PERM: 315360000,           // ~10 лет — перманентный мут
  TTL_PENDING: 300,                   // 5 минут — ожидание ввода
  TTL_AUTOBACKUP_FP: 604800,          // 7 дней — отпечаток автобэкапа
  TTL_ROSTER: 2592000,                // 30 дней — ростер участников

  // Медиа
  MAX_MEDIA_MB: 15,                   // макс. размер файла для скачивания (Bot API лимит 20)
  MAX_MEDIA_MB_HARD_CAP: 20,          // жёсткий потолок (лимит Telegram Bot API)
  MAX_WEB_TEXT_CHARS: 12000,          // макс. символов при чтении веб-страниц
  MAX_DOC_CHARS: 20000,               // макс. символов при чтении документов
  MAX_YOUTUBE_DESC_CHARS: 2000,       // макс. символов описания YouTube

  // Сеть и таймауты (мс)
  LLM_TIMEOUT_MS: 20000,              // защита от 30-сек обрыва waitUntil на Workers Free
  LOCAL_TIMEOUT_MS: 10000,            // мёртвый туннель не съедает бюджет до облачного фолбэка
  WEB_FETCH_TIMEOUT_MS: 10000,        // таймаут загрузки веб-страниц
  YOUTUBE_OEMBED_TIMEOUT_MS: 7000,    // таймаут oEmbed
  YOUTUBE_CAPTION_TIMEOUT_MS: 8000,   // таймаут субтитров
  PIPED_TIMEOUT_MS: 6000,             // таймаут Piped/Invidious
  DDG_SEARCH_TIMEOUT_MS: 7500,        // таймаут DuckDuckGo
  GOOGLE_NEWS_TIMEOUT_MS: 7000,       // таймаут Google News RSS
  TAVILY_TIMEOUT_MS: 8000,            // таймаут Tavily
  WIKIPEDIA_TIMEOUT_MS: 6000,         // таймаут Wikipedia
  CBR_TIMEOUT_MS: 5000,               // таймаут ЦБ РФ
  JINA_READER_TIMEOUT_MS: 10000,      // таймаут Jina Reader

  // Поведение
  AUTO_COOLDOWN_MS: 45000,            // пауза между автореакциями
  AUTONOMOUS_MIN_TEXT_LEN: 4,         // мин. длина для автореакции
  REPLY_SNIPPET_CHARS: 250,           // символов в сниппете реплая
  ANTI_REPEAT_LINES: 3,               // сколько последних реплик проверять
  ANTI_REPEAT_CHARS: 140,             // символов из каждой реплики
  SPA_FALLBACK_THRESHOLD: 180,        // порог для SPA-фолбэка через Jina

  // Telegram
  TG_MESSAGE_CHUNK: 3700,             // размер чанка (лимит 4096, запас под HTML-теги)
  TG_MAX_URLS_PER_MSG: 2,             // макс. ссылок для авто-чтения
  TG_MAX_STICKERS: 2,                 // макс. стикеров за раз
  TG_MAX_GIFS: 2,                     // макс. GIF за раз
  TG_MAX_REACTIONS: 2,                // макс. реакций за раз

  // Дедуп и лимиты
  SEEN_UPDATES_CAP: 500,              // макс. update_id в памяти
  NIGHTLY_BACKUP_MAX_CHATS: 50,       // макс. чатов за один крон-прогон
  ACTIVE_DAY_MAX_CHATS: 200,          // макс. чатов в дневном списке
  FORGET_MAX_PAIRS: 50,               // макс. пар для /forget N
  SKILL_NAME_MAX_LEN: 60,             // макс. длина названия навыка
  SKILL_RULE_MAX_LEN: 800,            // макс. длина правила навыка
  SAVE_TITLE_MAX_LEN: 60,             // макс. длина заголовка снимка
  SEARCH_QUERY_MAX_LEN: 200,          // макс. длина поискового запроса
  EMBEDDING_TEXT_MAX_CHARS: 3500,     // макс. символов для эмбеддинга
  EMBEDDING_PRECISION: 100000,        // точность округления эмбеддингов

  // Mute
  MUTE_DEFAULT_MS: 900000,            // 15 минут по умолчанию
  MUTE_MAX_MS: 31536000000,           // 365 дней максимум

  // Часовой пояс
  TIMEZONE: "Europe/Moscow",
};

// Дедуп апдейтов в памяти изолята
const SEEN_UPDATES = new Set();

const PRESET_MODELS = [
  { label: "Gemma 4 31B (Google AI Studio)", id: "gemma-4-31b-it" },
  { label: "Gemma 4 26B MoE (Google AI Studio)", id: "gemma-4-26b-a4b-it" },
  { label: "Qwen 3.8 27B (Cloudflare Free)", id: "cf:@cf/qwen/qwen3.8-27b" },
  { label: "DeepSeek V4.1 Flash (Cloudflare Free)", id: "cf:@cf/deepseek-ai/deepseek-v4.1-flash-1017" },
  { label: "Gemma 4 31B (OpenRouter Free)", id: "google/gemma-4-31b-it:free" },
  { label: "Gemma 4 26B MoE (OpenRouter Free)", id: "google/gemma-4-26b-a4b-it:free" },
  { label: "💸Auto Router (OpenRouter)", id: "openrouter/auto" },
  { label: "🎲Auto Router (OpenRouter Free)", id: "openrouter/free" },
  { label: "🖥 Local LLM (Туннель + облачный фолбэк)", id: "local:default" },
];

const MEDIA_PRESET_MODELS = {
  video_model: [
    { label: "Gemma 4 31B (Google AI Studio)", id: "gemma-4-31b-it" },
    { label: "Gemma 4 26B MoE (Google AI Studio)", id: "gemma-4-26b-a4b-it" },
    { label: "Gemini 4 Hydrogen (Google AI Studio)", id: "gemini-4-hydrogen" },
    { label: "💸Auto Router (OpenRouter)", id: "openrouter/auto" },
    { label: "🎲Auto Router (OpenRouter Free)", id: "openrouter/free" },
    { label: "🖥 Local LLM (локальный туннель)", id: "local:default" },
  ],
  audio_model: [
    { label: "Gemini Transcribe 1 (Google AI Studio Free)", id: "gemini-transcribe-1" },
    { label: "Gemini 4 Hydrogen (Google AI Studio)", id: "gemini-4-hydrogen" },
    { label: "Gemini 3.5 Flash Lite (Google AI Studio)", id: "gemini-3.5-flash-lite" },
    { label: "Whisper Large v3 Turbo (Cloudflare Free)", id: "cf:@cf/openai/whisper-large-v3-turbo" },
    { label: "💸Auto Router (OpenRouter)", id: "openrouter/auto" },
    { label: "🎲Auto Router (OpenRouter Free)", id: "openrouter/free" },
    { label: "🖥 Local LLM (локальный туннель)", id: "local:default" },
  ],
  image_model: [
    { label: "Gemma 4 31B (Google AI Studio)", id: "gemma-4-31b-it" },
    { label: "Qwen 3.8 27B (Cloudflare Free)", id: "cf:@cf/qwen/qwen3.8-27b" },
    { label: "Gemma 4 31B (OpenRouter Free)", id: "google/gemma-4-31b-it:free" },
    { label: "💸Auto Router (OpenRouter)", id: "openrouter/auto" },
    { label: "🎲Auto Router (OpenRouter Free)", id: "openrouter/free" },
    { label: "🖥 Local LLM (локальный туннель)", id: "local:default" },
  ],
};

const DEFAULT_HELP_TEXT = `Мои возможности и команды (настраиваются отдельно для каждого чата и ЛС):

- Настраиваемый бюджет памяти (/budget) + холодный авто-RAG вытесненной истории (эмбеддинги + RRF).
- Настраиваемый лимит длины ответа (/maxtokens) — влияет на резерв баланса OpenRouter.
- Ручные архивы (/save, /load, /rag) и ночной автобэкап по Cron.
- Самообучение (/skills) — запоминаю новые правила и меняю характер прямо по ходу диалога.
- Живые теги участников (@username и Telegram ID), ростер чата (/who), чтение ссылок и субтитров YouTube.
- Чтение текстовых файлов-документов (txt, md, json, код, srt и т.п.).
- Раздельный роутинг моделей (/videomodel, /audiomodel, /imagemodel) и гибридный режим local: с фолбэком.
- Стикер, GIF, цитаты, спойлеры, кастомные эмодзи, отправка и просмотр реакций на сообщения ([REACT]).
- /ask — разовый быстрый ответ чистого ИИ без промпта персонажа и без записи в чат.
- /search — принудительный веб-поиск актуальной информации в интернете без роли.
- /tldr — краткий компактный пересказ видео YouTube, статьи или реплая без роли.
- /raw — временный чистый режим без промпта (основной персонаж и память сохраняются).
- /think — режим рассуждений модели (on, off, auto) для поддерживаемых Custom API.
- /save, /saves, /load, /renamesave, /pinsave, /delsave — сохранение, подпись, закреп и загрузка слепков памяти и настроек.
- /rag — поиск фактов по всем сохранённым архивам и холодной истории чата.
- /budget — лимит токенов активного окна; /maxtokens — лимит длины ответа.
- /mute, /mute perm (навсегда), /unmute, /muteadmin — мут бота и назначение модератора (владельцем).
- /name — задать имена персонажа для быстрого отклика в группе.
- /auto — настроить шанс самостоятельных реакций в группе.
- /skills, /addskill, /delskill, /selfedit — управление самообучаемыми навыками.
- /prompt, /reprompt — задать системный промпт чата (или с очисткой памяти).
- /forget, /undo, /clear, /reset — управление памятью чата.
- /model — выбрать основную модель; /customapi — список OpenAI API; /apis — статус ключей и квот; /localurl — туннель; /memory — статус.`;

// ─── ХЕЛПЕРЫ БЕЗОПАСНОСТИ И СЕТИ (Патч 1) ──────────────────────────────────
function collectEnvSecrets(env = {}, extraSecrets = []) {
  const base = [
    env?.BOT_TOKEN,
    env?.GEMINI_API_KEY,
    env?.OPENROUTER_API_KEY,
    env?.TAVILY_API_KEY,
    env?.LOCAL_API_KEY,
    env?.WEBHOOK_SECRET,
    ...extraSecrets,
  ];
  return base.filter((v) => typeof v === "string" && v.trim().length >= 8 && v.trim() !== "sk-no-key-required");
}

function maskSecrets(env, input, extraSecrets = []) {
  let text = input instanceof Error ? input.message : String(input ?? "");
  for (const s of collectEnvSecrets(env, extraSecrets)) {
    text = text.split(s.trim()).join("***");
  }
  return text
    .replace(/bot\d{6,}:[A-Za-z0-9_-]{20,}/gi, "bot***")
    .replace(/\bsk-(?:or-v1-|proj-)?[A-Za-z0-9_-]{16,}\b/g, "sk-***")
    .replace(/\bAIza[0-9A-Za-z_-]{20,}\b/g, "AIza***")
    .replace(/\bAQ\.[0-9A-Za-z._-]{16,}\b/g, "AQ.***")
    .replace(/(Bearer\s+)[A-Za-z0-9._~+/-]+=*/gi, "$1***")
    .replace(/(x-goog-api-key["']?\s*[:=]\s*["']?)[A-Za-z0-9._-]+/gi, "$1***");
}

function isSafeExternalUrl(rawUrl, { requireHttps = false } = {}) {
  let u;
  try {
    u = new URL(String(rawUrl || "").trim());
  } catch {
    return false;
  }
  if (requireHttps ? u.protocol !== "https:" : !/^https?:$/.test(u.protocol)) {
    return false;
  }
  if (u.username || u.password) return false;

  const host = u.hostname.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.+$/, "");
  if (
    !host ||
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "metadata.google.internal"
  ) {
    return false;
  }

  // IPv6 и любые формы loopback / private / link-local / IPv4-mapped
  if (host.includes(":")) {
    if (
      host.startsWith("::") ||
      /^(?:0+:){6}/i.test(host) ||
      /^(?:0+:){5}ffff:/i.test(host) ||
      /^(?:fc|fd)[0-9a-f]{2}:/i.test(host) ||
      /^fe[89ab][0-9a-f]:/i.test(host) ||
      /^ff[0-9a-f]{2}:/i.test(host) ||
      /^64:ff9b:/i.test(host)
    ) {
      return false;
    }
    return true;
  }

  // Любой числовой/hex/octal/сокращённый IPv4
  if (/^(?:0x[0-9a-f]+|\d+)(?:\.(?:0x[0-9a-f]+|\d+))*$/i.test(host)) {
    if (!/^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){3}$/.test(host)) return false;
    const parts = host.split(".").map((n) => parseInt(n, 10));
    if (parts.some((n) => !Number.isFinite(n) || n < 0 || n > 255)) return false;
    const [a, b] = parts;
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127) ||
      a >= 224
    ) {
      return false;
    }
  }
  return true;
}

async function fetchSafeExternal(rawUrl, options = {}, timeoutMs = CONFIG.WEB_FETCH_TIMEOUT_MS, maxRedirects = 4) {
  let currentUrl = String(rawUrl || "").trim();
  for (let hop = 0; hop <= maxRedirects; hop++) {
    if (!isSafeExternalUrl(currentUrl, { requireHttps: false })) {
      throw new Error("BLOCKED_UNSAFE_URL");
    }
    const res = await fetchWithTimeout(currentUrl, { ...options, redirect: "manual" }, timeoutMs);
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location");
      await res.body?.cancel?.();
      if (!loc) return res;
      currentUrl = new URL(loc, currentUrl).toString();
      continue;
    }
    return res;
  }
  throw new Error("TOO_MANY_REDIRECTS");
}

async function readTextWithByteLimit(response, maxBytes = 1024 * 1024) {
  const reader = response.body?.getReader?.();
  if (!reader) {
    const buf = new Uint8Array(await response.arrayBuffer());
    return new TextDecoder("utf-8").decode(buf.byteLength > maxBytes ? buf.subarray(0, maxBytes) : buf);
  }
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const remain = maxBytes - total;
      if (value.byteLength >= remain) {
        chunks.push(value.subarray(0, remain));
        total += remain;
        await reader.cancel().catch(() => {});
        break;
      }
      chunks.push(value);
      total += value.byteLength;
    }
  } catch (err) {
    await reader.cancel().catch(() => {});
    throw err;
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    merged.set(c, offset);
    offset += c.byteLength;
  }
  return new TextDecoder("utf-8").decode(merged);
}

function isBotOwner(env, userId) {
  if (!userId || !env?.BOT_OWNER_ID) return false;
  const ids = String(env.BOT_OWNER_ID)
    .split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return ids.includes(String(userId));
}

async function readBodyWithByteLimit(response, maxBytes) {
  const cl = Number(response.headers?.get("content-length") || 0);
  if (Number.isFinite(cl) && cl > maxBytes) {
    await response.body?.cancel?.();
    const err = new Error(`MEDIA_TOO_LARGE:${cl}`);
    err.actualBytes = cl;
    throw err;
  }
  const reader = response.body?.getReader?.();
  if (!reader) {
    const buf = new Uint8Array(await response.arrayBuffer());
    if (buf.byteLength > maxBytes) {
      const err = new Error(`MEDIA_TOO_LARGE:${buf.byteLength}`);
      err.actualBytes = buf.byteLength;
      throw err;
    }
    return buf;
  }
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        const err = new Error(`MEDIA_TOO_LARGE:${total}`);
        err.actualBytes = total;
        throw err;
      }
      chunks.push(value);
    }
  } catch (err) {
    await reader.cancel().catch(() => {});
    throw err;
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    merged.set(c, offset);
    offset += c.byteLength;
  }
  return merged;
}

// ─── БАЗОВЫЕ УТИЛИТЫ ─────────────────────────────────────────────────────────
function hasValidGoogleKey(env) {
  return Boolean(env.GEMINI_API_KEY && /^(AIza|AQ\.)/.test(env.GEMINI_API_KEY.trim()));
}

function getMaxMediaBytes(env) {
  const mb = parseFloat(env.MAX_MEDIA_MB || String(CONFIG.MAX_MEDIA_MB));
  const safeMb = Number.isFinite(mb) && mb > 0 ? Math.min(mb, CONFIG.MAX_MEDIA_MB_HARD_CAP) : CONFIG.MAX_MEDIA_MB;
  return Math.floor(safeMb * 1024 * 1024);
}

async function getTokenBudget(env, _selectedModel = null, chatId = null) {
  if (env.CHAT_KV && chatId) {
    const chatBudget = parseInt((await env.CHAT_KV.get(`budget:${chatId}`)) || "", 10);
    if (Number.isFinite(chatBudget) && chatBudget >= CONFIG.MIN_BUDGET) return chatBudget;
  }
  const envBudget = parseInt(env.TOKEN_BUDGET || "", 10);
  if (Number.isFinite(envBudget) && envBudget >= CONFIG.MIN_BUDGET) return envBudget;
  return CONFIG.ACTIVE_TOKEN_BUDGET;
}

async function getMaxOutputTokens(env, chatId = null) {
  if (env.CHAT_KV && chatId) {
    const perChat = parseInt((await env.CHAT_KV.get(`maxout:${chatId}`)) || "", 10);
    if (Number.isFinite(perChat) && perChat >= CONFIG.MIN_OUTPUT_TOKENS) return perChat;
  }
  const fromEnv = parseInt(env.MAX_OUTPUT_TOKENS || "", 10);
  if (Number.isFinite(fromEnv) && fromEnv > 0) return fromEnv;
  return CONFIG.MAX_OUTPUT_TOKENS;
}

function getNowInfo(dateObj = new Date()) {
  const dateFmt = new Intl.DateTimeFormat("ru-RU", {
    timeZone: CONFIG.TIMEZONE, day: "2-digit", month: "2-digit", year: "numeric",
  }).format(dateObj);
  const timeFmt = new Intl.DateTimeFormat("ru-RU", {
    timeZone: CONFIG.TIMEZONE, hour: "2-digit", minute: "2-digit",
  }).format(dateObj);
  const fullFmt = new Intl.DateTimeFormat("ru-RU", {
    timeZone: CONFIG.TIMEZONE, weekday: "long", day: "numeric", month: "long",
    year: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(dateObj);
  const isoDay = new Intl.DateTimeFormat("en-CA", {
    timeZone: CONFIG.TIMEZONE, year: "numeric", month: "2-digit", day: "2-digit",
  }).format(dateObj);
  return { dateStr: dateFmt, timeStr: timeFmt, fullStr: fullFmt, isoDay, ts: dateObj.getTime() };
}

function estimateTokens(text) {
  if (!text) return 0;
  return Math.ceil(text.length / CONFIG.TOKENS_PER_CHAR_RATIO);
}

function fitHistoryToBudget(history, budgetTokens) {
  let used = 0;
  let cutIndex = history.length;
  for (let i = history.length - 1; i >= 0; i--) {
    const msgTokens = estimateTokens(history[i].content) + CONFIG.SERVICE_TOKENS_PER_MSG;
    if (used + msgTokens > budgetTokens && cutIndex < history.length) break;
    used += msgTokens;
    cutIndex = i;
  }
  return {
    active: history.slice(cutIndex),
    evicted: history.slice(0, cutIndex),
    usedTokens: used,
  };
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function decodeHtmlEntities(str) {
  if (!str) return "";
  return str
    .replace(/&#(\d+);/g, (m, dec) => {
      const cp = Number(dec);
      return Number.isInteger(cp) && cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : m;
    })
    .replace(/&#x([0-9a-f]+);/gi, (m, hex) => {
      const cp = parseInt(hex, 16);
      return Number.isInteger(cp) && cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : m;
    })
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/gi, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeHtmlAttr(str) {
  return escapeHtml(str).replace(/"/g, "&quot;");
}

function stripHtmlTagsPlain(str = "") {
  return String(str).replace(/<[^>]*>/g, "");
}

// ─── TELEGRAM HTML И БАЛАНСИРОВАННЫЙ ЧАНКИНГ (Патч 3) ───────────────────────
function prepareSafeTelegramHtml(text) {
  const tokens = [];
  const pushToken = (html) => {
    const idx = tokens.length;
    tokens.push(html);
    return `\uE000T${idx}\uE001`;
  };

  let working = String(text || "");

  // 1) Сразу защищаем уже валидные tg://user и tg-emoji
  working = working.replace(
    /<a\s+href=["']tg:\/\/user\?id=(\d+)["']\s*>([\s\S]*?)<\/a>/gi,
    (_, userId, label) => pushToken(`<a href="tg://user?id=${userId}">${escapeHtml(label.trim() || "user")}</a>`)
  );
  working = working.replace(
    /<tg-emoji\s+emoji-id=["'](\d+)["']\s*>([\s\S]*?)<\/tg-emoji>/gi,
    (_, emojiId, fallbackEmoji) =>
      pushToken(`<tg-emoji emoji-id="${emojiId}">${escapeHtml(fallbackEmoji.trim() || "⭐")}</tg-emoji>`)
  );

  // 2) Блоки кода и инлайн-код
  working = working.replace(/```([a-z0-9_+\-]*)\n?([\s\S]*?)```/gi, (_, lang, code) => {
    const cleanCode = escapeHtml(code.replace(/\n$/, ""));
    if (lang) return pushToken(`<pre><code class="language-${escapeHtmlAttr(lang)}">${cleanCode}</code></pre>`);
    return pushToken(`<pre>${cleanCode}</pre>`);
  });
  working = working.replace(/`([^`\n]+?)`/g, (_, code) => pushToken(`<code>${escapeHtml(code)}</code>`));

  // 3) Защищаем markdown-ссылки и голые URL ДО разбора **, __, *, ~~, || (иначе ломаются URL с __ или *)
  working = working.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
    return pushToken(`<a href="${escapeHtmlAttr(url)}">${escapeHtml(label)}</a>`);
  });
  working = working.replace(/https?:\/\/[^\s<>()"]+/gi, (rawUrl) => {
    const clean = rawUrl.replace(/[.,!?;:)]+$/, "");
    const tail = rawUrl.slice(clean.length);
    return pushToken(escapeHtml(clean)) + tail;
  });

  // 4) Экранирование и Markdown -> Telegram HTML
  working = escapeHtml(working);
  working = working.replace(/(?:^&gt;&gt;&gt;[ ]?.*(?:\n|$))+/gm, (block) => {
    const inner = block.replace(/^&gt;&gt;&gt;[ ]?/gm, "").replace(/\n$/, "");
    return `<blockquote expandable>${inner}</blockquote>\n`;
  });
  working = working.replace(/(?:^&gt;[ ]?.*(?:\n|$))+/gm, (block) => {
    const inner = block.replace(/^&gt;[ ]?/gm, "").replace(/\n$/, "");
    return `<blockquote>${inner}</blockquote>\n`;
  });
  working = working.replace(/^#{1,6}\s+(.+)$/gm, "<b>$1</b>");
  working = working.replace(/^(\s*)\*\s+/gm, "$1• ");
  working = working.replace(/\*\*([^\n*](?:[^\n]*?[^\n*])?)\*\*/g, "<b>$1</b>");
  working = working.replace(/__([^\n_](?:[^\n]*?[^\n_])?)__/g, "<b>$1</b>");
  working = working.replace(/(^|[^*\w])\*([^*\n]+?)\*(?!\*)/g, "$1<i>$2</i>");
  working = working.replace(/(^|[^_\p{L}\p{N}])_([^\s_\n](?:[^_\n]*?[^\s_\n])?)_(?![_\p{L}\p{N}])/gu, "$1<i>$2</i>");
  working = working.replace(/~~([^~\n]+?)~~/g, "<s>$1</s>");
  working = working.replace(/\|\|([^|\n]+?)\|\|/g, "<tg-spoiler>$1</tg-spoiler>");


  // 5) Возвращаем защищённые токены
  for (let i = tokens.length - 1; i >= 0; i--) {
    working = working.replace(`\uE000T${i}\uE001`, () => tokens[i]);
  }
  const hasHtml = /<(b|i|u|s|code|pre|a|blockquote|tg-spoiler|tg-emoji)(\s|>)/i.test(working);
  return { text: working, hasHtml };
}

function splitTelegramHtmlChunks(safeHtml, maxLen = 4000) {
  if (safeHtml.length <= maxLen) return [safeHtml];
  const parts = safeHtml.match(/<[^>]+>|&[a-zA-Z0-9#]+;|[^<&]+|[<&]/g) || [];
  const chunks = [];
  const stack = [];
  let buf = "";

  const closeOverhead = () => stack.reduce((acc, it) => acc + it.tag.length + 3, 0);
  const reopenedLen = () => stack.reduce((acc, it) => acc + it.openTag.length, 0);
  const flush = () => {
    if (!buf || buf.length <= reopenedLen()) return;
    let tail = "";
    for (let i = stack.length - 1; i >= 0; i--) tail += `</${stack[i].tag}>`;
    chunks.push(buf + tail);
    buf = stack.map((it) => it.openTag).join("");
  };

  for (const tok of parts) {
    if (tok.startsWith("<")) {
      const closeM = tok.match(/^<\/([a-zA-Z0-9-]+)>$/);
      const openM = tok.match(/^<([a-zA-Z0-9-]+)(?:\s[^>]*)?>$/);
      if (closeM) {
        buf += tok;
        for (let i = stack.length - 1; i >= 0; i--) {
          if (stack[i].tag === closeM[1].toLowerCase()) {
            stack.splice(i);
            break;
          }
        }
      } else {
        if (buf.length + tok.length + closeOverhead() > maxLen && buf.length > reopenedLen()) {
          flush();
        }
        buf += tok;
        if (openM) {
          stack.push({ tag: openM[1].toLowerCase(), openTag: tok });
        }
      }
      continue;
    }

    let rest = tok;
    let entityFlushedOnce = false;
    while (rest.length > 0) {
      let avail = maxLen - buf.length - closeOverhead();
      if (avail <= 0) {
        if (buf.length > reopenedLen()) {
          flush();
          avail = maxLen - buf.length - closeOverhead();
        }
        if (avail <= 0) {
          // Стек открытых тегов сам >= maxLen — закрываем и сбрасываем его, чтобы гарантировать выход
          if (buf) {
            let tail = "";
            for (let i = stack.length - 1; i >= 0; i--) tail += `</${stack[i].tag}>`;
            chunks.push(buf + tail);
            buf = "";
          }
          stack.length = 0;
          avail = maxLen;
        }
      }
      if (rest.length <= avail) {
        buf += rest;
        break;
      }
      if (rest.startsWith("&") && rest.endsWith(";")) {
        if (!entityFlushedOnce && buf.length > reopenedLen()) {
          entityFlushedOnce = true;
          flush();
          continue;
        }
        if (buf.length + rest.length + closeOverhead() <= 4096) {
          buf += rest;
          break;
        }
      }

      const slice = rest.slice(0, avail);
      let cut = slice.lastIndexOf("\n\n");
      if (cut > avail * 0.4) cut += 2;
      else {
        cut = slice.lastIndexOf("\n");
        if (cut > avail * 0.4) cut += 1;
        else {
          cut = slice.lastIndexOf(" ");
          if (cut > avail * 0.4) cut += 1;
          else cut = avail;
        }
      }
      if (cut < 1) cut = 1;
      const prevCode = rest.charCodeAt(cut - 1);
      if (prevCode >= 0xd800 && prevCode <= 0xdbff) {
        if (cut > 1) cut -= 1;
        else if (rest.length >= 2) cut = 2;
      }

      buf += rest.slice(0, cut);
      rest = rest.slice(cut);
      flush();
    }
  }
  if (buf && buf.length > reopenedLen()) flush();
  return chunks.filter((c) => c.trim().length > 0);
}

function htmlChunkToPlainText(htmlChunk) {
  const withoutTgTags = htmlChunk.replace(
    /<\/?(?:b|i|u|s|code|pre|a|blockquote|tg-spoiler|tg-emoji)(?:\s[^>]*)?>/gi,
    ""
  );
  return decodeHtmlEntities(withoutTgTags);
}

// ─── СКАНЕР ИСКЛЮЧЁННЫХ ЗОН MARKDOWN (Патч 2) ────────────────────────────────
function isCharEscaped(text, idx) {
  let bs = 0;
  for (let i = idx - 1; i >= 0 && text[i] === "\\"; i--) bs++;
  return bs % 2 === 1;
}

function findMarkdownExcludedRanges(text, { includeInlineCode = true } = {}) {
  const ranges = [];
  const len = text.length;
  let pos = 0;
  let fence = null;

  while (pos < len) {
    let lineEnd = text.indexOf("\n", pos);
    if (lineEnd === -1) lineEnd = len;
    const nextPos = lineEnd < len ? lineEnd + 1 : len;
    const line = text.slice(pos, lineEnd);

    if (fence) {
      const closeM = line.match(/^[ \t]{0,3}(`{3,}|~{3,})[ \t]*$/);
      if (closeM && closeM[1][0] === fence.char && closeM[1].length >= fence.len) {
        ranges.push([fence.start, nextPos]);
        fence = null;
      }
      pos = nextPos;
      continue;
    }

    const openM = line.match(/^[ \t]{0,3}(`{3,}|~{3,})/);
    if (openM) {
      const marker = openM[1];
      const rest = line.slice(openM[0].length);
      if (marker[0] === "~" || !rest.includes("`")) {
        fence = { char: marker[0], len: marker.length, start: pos };
        pos = nextPos;
        continue;
      }
    }

    if (/^[ \t]{0,3}>/.test(line)) {
      ranges.push([pos, nextPos]);
      pos = nextPos;
      continue;
    }

    if (includeInlineCode) {
      let i = 0;
      while (i < line.length) {
        if (line[i] === "`" && !isCharEscaped(line, i)) {
          let tickLen = 1;
          while (i + tickLen < line.length && line[i + tickLen] === "`") tickLen++;
          let search = i + tickLen;
          let closeIdx = -1;
          while (search < line.length) {
            const found = line.indexOf("`", search);
            if (found === -1) break;
            let runLen = 1;
            while (found + runLen < line.length && line[found + runLen] === "`") runLen++;
            if (runLen === tickLen && !isCharEscaped(line, found)) {
              closeIdx = found;
              break;
            }
            search = found + runLen;
          }
          if (closeIdx !== -1) {
            ranges.push([pos + i, pos + closeIdx + tickLen]);
            i = closeIdx + tickLen;
            continue;
          }
          if (line.indexOf("[", i + tickLen) !== -1) {
            ranges.push([pos + i, lineEnd]);
            break;
          }
          i += tickLen;
          continue;
        }
        i++;
      }
    }
    pos = nextPos;
  }

  // Незакрытый блок кода в конце (например, обрыв ответа по max_tokens) — fail-closed
  if (fence) ranges.push([fence.start, len]);
  return ranges;
}

function isInRanges(index, ranges) {
  for (let i = 0; i < ranges.length; i++) {
    const [s, e] = ranges[i];
    if (index >= s && index < e) return true;
    if (index < s) break;
  }
  return false;
}

// Проверяет, что отрезок строки содержит только пробелы, необязательные буллеты и/или другие теги
function hasOnlyDirectivesOrBullets(segment, allowBullets = false) {
  let i = 0;
  const len = segment.length;
  while (i < len) {
    while (i < len && (segment[i] === " " || segment[i] === "\t")) i++;
    if (allowBullets) {
      while (i < len && /[-*•\u2699\uFE0F]/.test(segment[i])) i++;
      while (i < len && (segment[i] === " " || segment[i] === "\t")) i++;
    }
    if (i >= len) return true;

    const hasTick = segment[i] === "`";
    const startIdx = hasTick ? i + 1 : i;
    if (segment[startIdx] !== "[") return false;
    const hdr = segment.slice(startIdx + 1, startIdx + 20).match(/^(ADD_SKILL|DEL_SKILL|SET_PROMPT|ADD_NAME)[ \t]*:/i);
    if (!hdr) return false;

    let depth = 1;
    let j = startIdx + 1 + hdr[0].length;
    let closeIdx = -1;
    while (j < len) {
      if (!isCharEscaped(segment, j)) {
        if (segment[j] === "[") depth++;
        else if (segment[j] === "]") {
          depth--;
          if (depth === 0) {
            closeIdx = j;
            break;
          }
        }
      }
      j++;
    }
    if (closeIdx === -1) return false;
    if (hasTick) {
      if (segment[closeIdx + 1] !== "`") return false;
      i = closeIdx + 2;
    } else {
      i = closeIdx + 1;
    }
  }
  return true;
}

function isStandaloneDirectiveSpan(text, spanStart, spanEnd) {
  const lineStart = text.lastIndexOf("\n", spanStart - 1) + 1;
  const lineEndRaw = text.indexOf("\n", spanEnd);
  const lineEnd = lineEndRaw === -1 ? text.length : lineEndRaw;
  const before = text.slice(lineStart, spanStart);
  const after = text.slice(spanEnd, lineEnd);
  return hasOnlyDirectivesOrBullets(before, true) && hasOnlyDirectivesOrBullets(after, false);
}

// ─── ВЕБ-ЧТЕНИЕ, YOUTUBE И ПОИСК ─────────────────────────────────────────────
function extractUrls(text) {
  if (!text) return [];
  const matches = text.match(/https?:\/\/[^\s<>()"]+/gi) || [];
  const cleaned = matches.map((u) => u.replace(/[.,!?;:)]+$/, ""));
  return [...new Set(cleaned)].slice(0, CONFIG.TG_MAX_URLS_PER_MSG);
}

function parseYouTubeId(urlStr) {
  try {
    const u = new URL(urlStr);
    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "youtu.be") return u.pathname.slice(1).split("/")[0] || null;
    if (host === "youtube.com" || host === "m.youtube.com") {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      if (u.pathname.startsWith("/shorts/")) return u.pathname.split("/")[2] || null;
      if (u.pathname.startsWith("/embed/")) return u.pathname.split("/")[2] || null;
    }
  } catch {}
  return null;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = CONFIG.LLM_TIMEOUT_MS) {
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    return await fetch(url, options);
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err.name === "AbortError") throw new Error(`таймаут (${Math.round(timeoutMs / 1000)} сек).`);
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchViaJinaReader(targetUrl, timeoutMs = CONFIG.JINA_READER_TIMEOUT_MS) {
  if (!isSafeExternalUrl(targetUrl, { requireHttps: false })) return "";
  try {
    const res = await fetchWithTimeout(
      `https://r.jina.ai/${targetUrl}`,
      {
        headers: {
          Accept: "text/plain",
          "X-Return-Format": "markdown",
          "X-Remove-Selector": "nav, footer, header, script, style",
        },
      },
      timeoutMs
    );
    if (!res.ok) return "";
    let txt = (await readTextWithByteLimit(res, 512 * 1024)).trim();
    const mdMarker = txt.indexOf("Markdown Content:");
    if (mdMarker !== -1) txt = txt.slice(mdMarker + "Markdown Content:".length).trim();
    return txt.slice(0, CONFIG.MAX_WEB_TEXT_CHARS);
  } catch {
    return "";
  }
}


function extractJsonBlock(source, marker) {
  const start = source.indexOf(marker);
  if (start === -1) return "";
  let i = start + marker.length;
  while (i < source.length && /\s/.test(source[i])) i++;
  if (source[i] !== "[" && source[i] !== "{") return "";
  const stack = [];
  let inStr = false;
  let esc = false;
  for (let j = i; j < source.length; j++) {
    const ch = source[j];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') { inStr = true; continue; }
    if (ch === "[" || ch === "{") stack.push(ch);
    else if (ch === "]" || ch === "}") {
      stack.pop();
      if (stack.length === 0) return source.slice(i, j + 1);
    }
  }
  return "";
}

const PIPED_INSTANCES = ["https://pipedapi.kavin.rocks", "https://pipedapi.adminforge.de", "https://api.piped.yt"];
const INVIDIOUS_INSTANCES = ["https://inv.nadeko.net", "https://invidious.nerdvpn.de", "https://yewtu.be"];

async function parseCaptionXml(xml) {
  const lines = [...xml.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map((m) =>
    decodeHtmlEntities(m[1].replace(/<[^>]+>/g, " ")).trim()
  );
  return lines.filter(Boolean).join(" ").replace(/\s+/g, " ").slice(0, CONFIG.MAX_WEB_TEXT_CHARS);
}

async function tryFetchCaptions(url, timeoutMs = CONFIG.YOUTUBE_CAPTION_TIMEOUT_MS) {
  try {
    const res = await fetchWithTimeout(url, {}, timeoutMs);
    if (!res.ok) return "";
    const body = await res.text();
    if (body.trimStart().startsWith("{")) {
      try {
        const j = JSON.parse(body);
        if (j?.events) {
          const txt = j.events
            .map((e) => (e.segs || []).map((s) => s.utf8 || "").join(""))
            .filter(Boolean)
            .join(" ");
          return txt.replace(/\s+/g, " ").slice(0, CONFIG.MAX_WEB_TEXT_CHARS);
        }
      } catch {}
      return "";
    }
    return parseCaptionXml(body);
  } catch {
    return "";
  }
}

async function fetchYouTubeInfo(videoId) {
  const canonicalUrl = `https://www.youtube.com/watch?v=${videoId}`;
  let title = "";
  let author = "";
  let description = "";
  let transcript = "";
  try {
    const oembedRes = await fetchWithTimeout(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(canonicalUrl)}&format=json`,
      {},
      CONFIG.YOUTUBE_OEMBED_TIMEOUT_MS
    );
    if (oembedRes.ok) {
      const meta = await oembedRes.json();
      title = meta.title || "";
      author = meta.author_name || "";
    }
  } catch {}
  let captionUrls = [];
  try {
    const pageRes = await fetchWithTimeout(
      `${canonicalUrl}&hl=en`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          "Accept-Language": "ru-RU,ru;q=0.9,en;q=0.8",
          Cookie: "CONSENT=YES+cb.20210328-17-p0.en+FX+419; SOCS=CAI",
        },
      },
      CONFIG.WEB_FETCH_TIMEOUT_MS
    );
    if (pageRes.ok) {
      const html = await pageRes.text();
      const descMatch = html.match(/"shortDescription":"((?:\\.|[^"\\])*)"/);
      if (descMatch) {
        try { description = JSON.parse(`"${descMatch[1]}"`).slice(0, CONFIG.MAX_YOUTUBE_DESC_CHARS); } catch {}
      }
      const tracksRaw = extractJsonBlock(html, '"captionTracks":');
      if (tracksRaw) {
        try {
          const tracks = JSON.parse(tracksRaw);
          if (Array.isArray(tracks)) {
            const preferred =
              tracks.find((t) => t.languageCode === "ru") ||
              tracks.find((t) => t.languageCode?.startsWith("en")) ||
              tracks[0];
            if (preferred?.baseUrl) captionUrls.push(preferred.baseUrl);
          }
        } catch {}
      }
    }
  } catch {}
  for (const url of captionUrls) {
    if (transcript) break;
    transcript = await tryFetchCaptions(url);
  }
  if (!transcript || !description) {
    for (const inst of PIPED_INSTANCES) {
      try {
        const res = await fetchWithTimeout(`${inst}/streams/${videoId}`, {}, CONFIG.PIPED_TIMEOUT_MS);
        if (!res.ok) continue;
        const data = await res.json();
        if (!description && data?.description) description = String(data.description).slice(0, CONFIG.MAX_YOUTUBE_DESC_CHARS);
        if (!title && data?.title) title = data.title;
        if (!transcript && Array.isArray(data?.subtitles)) {
          const sub =
            data.subtitles.find((s) => s.code === "ru") ||
            data.subtitles.find((s) => s.code?.startsWith("en")) ||
            data.subtitles[0];
          if (sub?.url) transcript = await tryFetchCaptions(sub.url, CONFIG.PIPED_TIMEOUT_MS);
        }
        if (transcript && description) break;
      } catch {}
    }
  }
  if (!transcript) {
    for (const inst of INVIDIOUS_INSTANCES) {
      try {
        const res = await fetchWithTimeout(`${inst}/api/v1/videos/${videoId}?fields=captions,description`, {}, CONFIG.PIPED_TIMEOUT_MS);
        if (!res.ok) continue;
        const data = await res.json();
        if (!description && data?.description) description = String(data.description).slice(0, CONFIG.MAX_YOUTUBE_DESC_CHARS);
        if (Array.isArray(data?.captions)) {
          const cap =
            data.captions.find((c) => c.languageCode === "ru") ||
            data.captions.find((c) => c.languageCode?.startsWith("en")) ||
            data.captions[0];
          if (cap?.url) transcript = await tryFetchCaptions(inst + cap.url, CONFIG.PIPED_TIMEOUT_MS);
        }
        if (transcript) break;
      } catch {}
    }
  }
  if (!description && !transcript) {
    const readerDump = await fetchViaJinaReader(canonicalUrl, CONFIG.JINA_READER_TIMEOUT_MS);
    if (readerDump) description = readerDump.slice(0, CONFIG.MAX_WEB_TEXT_CHARS);
  }
  if (!title && !description && !transcript) {
    return `[YouTube ${canonicalUrl}: failed to retrieve video metadata and subtitles]`;
  }
  return [
    `[YouTube video: ${canonicalUrl}]`,
    title ? `Title: ${title}` : "",
    author ? `Channel: ${author}` : "",
    description ? `Description / Page content:\n${description}` : "",
    transcript
      ? `Subtitles transcript:\n${transcript}`
      : "(Subtitles unavailable or disabled; rely on title and description)",
  ]
    .filter(Boolean)
    .join("\n");
}

async function fetchWebUrlContent(rawUrl) {
  if (!isSafeExternalUrl(rawUrl, { requireHttps: false })) {
    return `[Link ${rawUrl}: blocked unsafe/internal URL]`;
  }
  const ytId = parseYouTubeId(rawUrl);
  if (ytId) return fetchYouTubeInfo(ytId);
  let targetUrl = rawUrl;
  const ghBlobMatch = rawUrl.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/i);
  if (ghBlobMatch) {
    targetUrl = `https://raw.githubusercontent.com/${ghBlobMatch[1]}/${ghBlobMatch[2]}/${ghBlobMatch[3]}`;
  }
  try {
    const res = await fetchSafeExternal(
      targetUrl,
      {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Accept: "text/html,text/plain,application/json;q=0.9,*/*;q=0.8",
        },
      },
      CONFIG.WEB_FETCH_TIMEOUT_MS
    );
    if (!res.ok) {
      await res.body?.cancel?.();
      const fallbackText = await fetchViaJinaReader(targetUrl);
      if (fallbackText) return `[Web page content (via reader): ${rawUrl}]\n${fallbackText}`;
      return `[Link ${rawUrl}: server returned HTTP ${res.status}]`;
    }
    const ctype = (res.headers.get("content-type") || "").toLowerCase();
    if (!/(text|json|xml|javascript|markdown)/i.test(ctype)) {
      await res.body?.cancel?.();
      return `[Link ${rawUrl}: binary content (${ctype})]`;
    }
    const rawBody = await readTextWithByteLimit(res, 1024 * 1024);
    let text = rawBody;
    let pageTitle = "";
    if (ctype.includes("html")) {
      const titleMatch = rawBody.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      if (titleMatch) pageTitle = decodeHtmlEntities(titleMatch[1]).trim();
      text = rawBody
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
        .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
        .replace(/<[^>]+>/g, " ");
      text = decodeHtmlEntities(text).replace(/\s+/g, " ").trim();
      if (text.length < CONFIG.SPA_FALLBACK_THRESHOLD) {
        const spaFallback = await fetchViaJinaReader(targetUrl);
        if (spaFallback.length > text.length) {
          return `[Web page content (via reader): ${rawUrl}]\n${spaFallback}`;
        }
      }
    }
    const clipped = text.slice(0, CONFIG.MAX_WEB_TEXT_CHARS);
    return [
      `[Web page content: ${rawUrl}]`,
      pageTitle ? `Title: ${pageTitle}` : "",
      clipped || "(Empty page)",
    ]
      .filter(Boolean)
      .join("\n");
  } catch (err) {
    if (err?.message === "BLOCKED_UNSAFE_URL") {
      return `[Link ${rawUrl}: blocked redirect to unsafe/internal URL]`;
    }
    const fallbackText = await fetchViaJinaReader(targetUrl);
    if (fallbackText) return `[Web page content (via reader): ${rawUrl}]\n${fallbackText}`;
    return `[Link ${rawUrl}: fetch error (${err.message})]`;
  }
}

// Патч 5.6: не режем фразы вроде «найди ошибку в коде» и убраны ложные бытовые триггеры
function cleanSearchQuery(raw, fallbackContext = "") {
  const triggerPrefixRe =
    /^[\s\S]*?(?:погугли|загугли|нагугли|поищи|найди\s+в\s+(?:сети|интернете)|найди(?=\s*[:,—-])|google|web\s*search|look\s*up|search(?:\s+the\s+web)?(?:\s+for)?)\s*[:,—-]?\s*/i;
  let q = raw
    .replace(/https?:\/\/\S+/gi, "")
    .replace(triggerPrefixRe, "")
    .replace(/^(?:просто|это|ещё|еще|инфу|информацию|мне|нам|в\s+сети|в\s+интернете)\s*$/i, "")
    .trim();
  if (q.length < 3 && fallbackContext) {
    q = fallbackContext
      .replace(/^\[[^\]]+\]:\s*/, "")
      .replace(/https?:\/\/\S+/gi, "")
      .replace(/^[\s\S]*?(?:погугли|загугли|нагугли|поищи|найди\s+в\s+(?:сети|интернете)|найди(?=\s*[:,—-])|google)\s*/i, "")
      .trim();
  }
  return q.slice(0, CONFIG.SEARCH_QUERY_MAX_LEN);
}

function shouldAutoWebSearch(text, usesGoogleGrounding) {
  if (usesGoogleGrounding) return false;
  if (!text || text.length < 3) return false;
  const clean = text.replace(/https?:\/\/\S+/gi, "").trim();
  if (!clean) return false;
  if (/(погугли|загугли|поищи|найди в (?:сети|интернете)|в интернете|google|web search|look up|search the web)/i.test(clean)) {
    return true;
  }
  return /(курс\s+(?:доллар|евро|юан|валют|рубл|цб)|погода|свежие\s+новости|последн(?:ие|их)\s+новост|когда\s+выйдет|релиз|сколько\s+стоит|актуальн(?:ый|ая|ое|ые)\s+(?:цен|курс|инф)|weather|news|price|release\s+date)/i.test(
    clean
  );
}

async function searchWikipediaFallback(query) {
  const isRu = /[а-яё]/i.test(query);
  const lang = isRu ? "ru" : "en";
  try {
    const res = await fetchWithTimeout(
      `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&srlimit=3`,
      { headers: { "User-Agent": "TelegramBotWorker/1.0" } },
      CONFIG.WIKIPEDIA_TIMEOUT_MS
    );
    if (!res.ok) return "";
    const data = await res.json();
    const hits = data?.query?.search || [];
    if (hits.length === 0) return "";
    return hits
      .map((h, i) => {
        const snippet = decodeHtmlEntities(h.snippet.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
        return `${i + 1}. ${h.title} (https://${lang}.wikipedia.org/wiki/${encodeURIComponent(h.title.replace(/ /g, "_"))})\n  ${snippet}`;
      })
      .join("\n");
  } catch {
    return "";
  }
}

async function fetchCbrRatesIfNeeded(query) {
  if (!/(курс|доллар|евро|юан|валют|цб|usd|eur|cny|rub)/i.test(query)) return "";
  try {
    const res = await fetchWithTimeout("https://www.cbr-xml-daily.ru/daily_json.js", {}, CONFIG.CBR_TIMEOUT_MS);
    if (!res.ok) return "";
    const data = await res.json();
    const v = data?.Valute;
    if (!v?.USD || !v?.EUR) return "";
    const dateStr = (data.Date || "").slice(0, 10);
    const lines = [
      `USD: ${v.USD.Value} RUB (номинал ${v.USD.Nominal}, предыдущий: ${v.USD.Previous})`,
      `EUR: ${v.EUR.Value} RUB (номинал ${v.EUR.Nominal}, предыдущий: ${v.EUR.Previous})`,
      v.CNY ? `CNY: ${v.CNY.Value} RUB (номинал ${v.CNY.Nominal})` : "",
    ].filter(Boolean);
    return `[Official CBR exchange rates (${dateStr}):\n${lines.join("\n")}]`;
  } catch {
    return "";
  }
}

async function searchDuckDuckGoHtml(query) {
  try {
    const res = await fetchWithTimeout(
      "https://html.duckduckgo.com/html/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        },
        body: `q=${encodeURIComponent(query)}`,
      },
      CONFIG.DDG_SEARCH_TIMEOUT_MS
    );
    if (!res.ok) return "";
    const html = await res.text();
    const titles = [...html.matchAll(/<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)];
    const snippets = [...html.matchAll(/<a[^>]+class="result__snippet"[^>]*>([\s\S]*?)<\/a>/gi)];
    if (titles.length === 0) return "";
    if (/anomaly-modal|id="challenge-form"|cc=botnet/i.test(html)) return "";
    const results = [];
    for (let i = 0; i < Math.min(5, titles.length); i++) {
      let href = decodeHtmlEntities(titles[i][1]);
      const uddg = href.match(/uddg=([^&]+)/);
      if (uddg) {
        try { href = decodeURIComponent(uddg[1]); } catch {}
      }
      const title = decodeHtmlEntities(titles[i][2].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
      const snip = snippets[i]
        ? decodeHtmlEntities(snippets[i][1].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim()
        : "";
      if (title) results.push(`${i + 1}. ${title} (${href})${snip ? `\n   ${snip}` : ""}`);
    }
    return results.join("\n");
  } catch {
    return "";
  }
}

async function searchGoogleNewsRss(query) {
  const isRu = /[а-яё]/i.test(query);
  const params = isRu ? "hl=ru&gl=RU&ceid=RU:ru" : "hl=en-US&gl=US&ceid=US:en";
  try {
    const res = await fetchWithTimeout(
      `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&${params}`,
      { headers: { "User-Agent": "Mozilla/5.0" } },
      CONFIG.GOOGLE_NEWS_TIMEOUT_MS
    );
    if (!res.ok) return "";
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 5);
    if (items.length === 0) return "";
    const parsed = items
      .map((m, idx) => {
        const block = m[1];
        const title = decodeHtmlEntities(
          (block.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "").replace(/<!\[CDATA\[|\]\]>/g, "")
        ).trim();
        const pubDate = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i)?.[1] || "").trim();
        const source = decodeHtmlEntities(
          (block.match(/<source[^>]*>([\s\S]*?)<\/source>/i)?.[1] || "").replace(/<!\[CDATA\[|\]\]>/g, "")
        ).trim();
        return title ? `${idx + 1}. ${title}${source ? ` — ${source}` : ""}${pubDate ? ` (${pubDate})` : ""}` : "";
      })
      .filter(Boolean);
    return parsed.length > 0 ? parsed.join("\n") : "";
  } catch {
    return "";
  }
}

async function searchWebFree(env, rawQuery, fallbackContext = "") {
  const cleanQuery = cleanSearchQuery(rawQuery, fallbackContext);
  if (!cleanQuery) return "";
  const extraBlocks = [];
  const cbrBlock = await fetchCbrRatesIfNeeded(cleanQuery);
  if (cbrBlock) extraBlocks.push(cbrBlock);
  if (env?.TAVILY_API_KEY) {
    try {
      const res = await fetchWithTimeout(
        "https://api.tavily.com/search",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            api_key: env.TAVILY_API_KEY.trim(),
            query: cleanQuery,
            max_results: 5,
            include_answer: true,
          }),
        },
        CONFIG.TAVILY_TIMEOUT_MS
      );
      if (res.ok) {
        const data = await res.json();
        const hits = (data.results || [])
          .map((r, i) => `${i + 1}. ${r.title} (${r.url})\n   ${(r.content || "").slice(0, 350)}`)
          .join("\n");
        if (hits || data.answer) {
          extraBlocks.push(
            `[Live web search results (Tavily) for "${cleanQuery}":\n${data.answer ? `Summary: ${data.answer}\n` : ""}${hits}]`
          );
          return extraBlocks.join("\n\n");
        }
      }
    } catch {}
  }
  const [ddgHits, newsHits] = await Promise.all([
    searchDuckDuckGoHtml(cleanQuery),
    searchGoogleNewsRss(cleanQuery),
  ]);
  if (ddgHits) extraBlocks.push(`[Live web search results (DuckDuckGo) for "${cleanQuery}":\n${ddgHits}]`);
  if (newsHits) extraBlocks.push(`[Live news search results (Google News) for "${cleanQuery}":\n${newsHits}]`);
  if (extraBlocks.length > 0) return extraBlocks.join("\n\n");
  const wikiHits = await searchWikipediaFallback(cleanQuery);
  if (wikiHits) return `[Reference search results (Wikipedia) for "${cleanQuery}":\n${wikiHits}]`;
  return `[WEB SEARCH FAILED for "${cleanQuery}": Live search returned 0 results. Do NOT guess, estimate, or invent current numbers, exchange rates, prices, or news. Explicitly tell the user that live search failed right now.]`;
}

async function gatherLinksContext(env, texts, searchQuery = "", allowAutoSearch = false, fallbackContext = "") {
  const allUrls = [];
  for (const t of texts) {
    for (const u of extractUrls(t)) {
      if (!allUrls.includes(u)) allUrls.push(u);
    }
  }
  const limited = allUrls.slice(0, CONFIG.TG_MAX_URLS_PER_MSG);
  const parts = [];
  if (limited.length > 0) {
    const results = await Promise.all(limited.map((u) => fetchWebUrlContent(u)));
    parts.push(...results);
  }
  if (allowAutoSearch && searchQuery) {
    const searchRes = await searchWebFree(env, searchQuery, fallbackContext);
    if (searchRes) parts.push(searchRes);
  }
  return parts.join("\n\n---\n\n");
}

// ─── МЕДИА И РОУТИНГ ВЛОЖЕНИЙ ────────────────────────────────────────────────
function extractMediaInfo(message) {
  if (!message) return null;
  if (Array.isArray(message.photo) && message.photo.length > 0) {
    const largest = message.photo[message.photo.length - 1];
    return { fileId: largest.file_id, fileSize: largest.file_size || 0, mimeType: "image/jpeg", kind: "image", tag: "[Фото]" };
  }
  if (message.document?.mime_type?.startsWith("image/")) {
    return { fileId: message.document.file_id, fileSize: message.document.file_size || 0, mimeType: message.document.mime_type, kind: "image", tag: "[Изображение]" };
  }
  if (message.sticker) {
    const st = message.sticker;
    const emojiNote = st.emoji ? ` ${st.emoji}` : "";
    const tag = `[Стикер${emojiNote} | id:${st.file_id}]`;
    if (!st.is_animated && !st.is_video) {
      return { fileId: st.file_id, fileSize: st.file_size || 0, mimeType: "image/webp", kind: "image", tag };
    }
    if (st.thumbnail?.file_id) {
      return { fileId: st.thumbnail.file_id, fileSize: st.thumbnail.file_size || 0, mimeType: "image/jpeg", kind: "image", tag };
    }
    return { fileId: null, fileSize: 0, mimeType: "", kind: "sticker_meta", tag };
  }
  if (message.animation) {
    return { fileId: message.animation.file_id, fileSize: message.animation.file_size || 0, mimeType: message.animation.mime_type || "video/mp4", kind: "video", tag: `[GIF | id:${message.animation.file_id}]` };
  }
  if (message.voice) {
    return { fileId: message.voice.file_id, fileSize: message.voice.file_size || 0, mimeType: message.voice.mime_type || "audio/ogg", kind: "audio", tag: "[Голосовое сообщение]" };
  }
  if (message.audio) {
    return { fileId: message.audio.file_id, fileSize: message.audio.file_size || 0, mimeType: message.audio.mime_type || "audio/mpeg", kind: "audio", tag: "[Аудиофайл]" };
  }
  if (message.video_note) {
    return { fileId: message.video_note.file_id, fileSize: message.video_note.file_size || 0, mimeType: "video/mp4", kind: "video", tag: "[Видеокружок]" };
  }
  if (message.video) {
    return { fileId: message.video.file_id, fileSize: message.video.file_size || 0, mimeType: message.video.mime_type || "video/mp4", kind: "video", tag: "[Видео]" };
  }
  if (message.document) {
    const mt = message.document.mime_type || "";
    const fname = (message.document.file_name || "").toLowerCase();
    if (
      /^(text\/|application\/(json|xml|javascript|ecmascript|x-yaml|yaml|toml|csv|tab-separated-values))/.test(mt) ||
      /\.(txt|md|markdown|json|js|ts|jsx|tsx|py|rb|go|rs|c|cc|cpp|h|hpp|cs|java|kt|php|html|css|scss|sql|sh|bash|yml|yaml|toml|ini|cfg|conf|log|csv|srt|vtt)$/i.test(fname)
    ) {
      return {
        fileId: message.document.file_id,
        fileSize: message.document.file_size || 0,
        mimeType: mt || "text/plain",
        kind: "text_doc",
        tag: `[Файл: ${message.document.file_name || "document"}]`,
      };
    }
  }
  return null;
}

function formatSenderLabel(userObj) {
  if (!userObj) return "User";
  const name = [userObj.first_name, userObj.last_name].filter(Boolean).join(" ") || userObj.username || "User";
  const parts = [];
  if (userObj.username) parts.push(`@${userObj.username}`);
  if (userObj.id) parts.push(`id:${userObj.id}`);
  return parts.length > 0 ? `${name} (${parts.join(" | ")})` : name;
}

function buildUserHistoryEntry(msg, cleanText, ownMedia, replyMedia, isPrivate) {
  const senderLabel = formatSenderLabel(msg.from);
  const replyContent = msg.reply_to_message?.text || msg.reply_to_message?.caption;
  let effectiveText = cleanText;
  if (!effectiveText && ownMedia) {
    if (ownMedia.kind === "audio") effectiveText = "Listen to this voice/audio message and respond to it.";
    else if (ownMedia.kind === "video") effectiveText = "Watch this video/video note/GIF and respond to its content.";
    else if (ownMedia.kind === "sticker_meta") effectiveText = "React naturally to this sticker.";
    else if (ownMedia.kind === "text_doc") effectiveText = "Read the attached file content provided in context and respond to it.";
    else effectiveText = "Look at this image/sticker and comment or answer directly.";
  }
  const mediaPrefix = ownMedia ? `${ownMedia.tag} ` : "";
  let entryBody = `${mediaPrefix}${effectiveText}`;
  if (replyContent) {
    const replyAuthor = formatSenderLabel(msg.reply_to_message.from);
    const snippet = replyContent.slice(0, CONFIG.REPLY_SNIPPET_CHARS);
    entryBody = `(replying to ${replyAuthor}: "${snippet}") ${entryBody}`;
  } else if (replyMedia) {
    const replyAuthor = formatSenderLabel(msg.reply_to_message.from);
    entryBody = `(replying to ${replyMedia.tag} from ${replyAuthor}) ${entryBody}`;
  }
  return isPrivate ? entryBody : `[${senderLabel}]: ${entryBody}`;
}

async function safeFetchJson(url, options, label, timeoutMs = CONFIG.LLM_TIMEOUT_MS, env = null, extraSecrets = []) {
  let res;
  try {
    res = await fetchWithTimeout(url, options, timeoutMs);
  } catch (err) {
    throw new Error(`${label}: ${maskSecrets(env, err, extraSecrets)}`);
  }
  const rawText = await res.text();
  let data;
  try {
    data = JSON.parse(rawText);
  } catch {
    throw new Error(`${label}: HTTP ${res.status} (не-JSON ответ: ${maskSecrets(env, rawText.slice(0, 180), extraSecrets)})`);
  }
  return { res, data };
}

async function downloadTelegramMedia(env, mediaInfo) {
  if (!mediaInfo || !mediaInfo.fileId) return null;
  const maxBytes = getMaxMediaBytes(env);
  const limitMb = Math.round(maxBytes / 1024 / 1024);

  if (mediaInfo.fileSize && mediaInfo.fileSize > maxBytes) {
    const sizeMb = (mediaInfo.fileSize / 1024 / 1024).toFixed(1);
    return {
      tooLarge: true,
      kind: mediaInfo.kind,
      tag: mediaInfo.tag,
      note: `[System note: User attached ${mediaInfo.tag} (${sizeMb} MB), which exceeds the ${limitMb} MB Bot API download limit. Do not claim you watched/heard/read it; respond to their text/caption or politely mention the size limit.]`,
    };
  }

  const tgBase = `https://${"api.telegram.org"}`;
  const infoRes = await fetchWithTimeout(
    `${tgBase}/bot${env.BOT_TOKEN}/getFile?file_id=${encodeURIComponent(mediaInfo.fileId)}`,
    {},
    15000
  );
  if (!infoRes.ok) {
    return {
      tooLarge: true,
      kind: mediaInfo.kind,
      tag: mediaInfo.tag,
      note: `[System note: Failed to fetch ${mediaInfo.tag} metadata from Telegram (HTTP ${infoRes.status}). Respond based on text/caption.]`,
    };
  }
  let infoData;
  try {
    infoData = await infoRes.json();
  } catch {
    return {
      tooLarge: true,
      kind: mediaInfo.kind,
      tag: mediaInfo.tag,
      note: `[System note: Invalid JSON from Telegram getFile for ${mediaInfo.tag}. Respond based on text/caption.]`,
    };
  }
  const filePath = infoData.result?.file_path;
  if (!infoData.ok || !filePath) {
    return {
      tooLarge: true,
      kind: mediaInfo.kind,
      tag: mediaInfo.tag,
      note: `[System note: Failed to fetch ${mediaInfo.tag} from Telegram (${infoData.description || "file too large or unavailable"}). Respond based on text/caption.]`,
    };
  }

  const directUrl = `${tgBase}/file/bot${env.BOT_TOKEN}/${filePath}`;
  if (mediaInfo.kind === "video") {
    return { kind: "video", mimeType: mediaInfo.mimeType, directUrl, tag: mediaInfo.tag };
  }

  const fileRes = await fetchWithTimeout(directUrl, {}, Math.max(CONFIG.WEB_FETCH_TIMEOUT_MS, 25000));
  if (!fileRes.ok) throw new Error(`Ошибка скачивания файла из Telegram: HTTP ${fileRes.status}`);

  let bytes;
  try {
    bytes = await readBodyWithByteLimit(fileRes, maxBytes);
  } catch (err) {
    if (String(err.message).startsWith("MEDIA_TOO_LARGE:")) {
      const sizeMb = ((err.actualBytes || maxBytes) / 1024 / 1024).toFixed(1);
      return {
        tooLarge: true,
        kind: mediaInfo.kind,
        tag: mediaInfo.tag,
        note: `[System note: User attached ${mediaInfo.tag} (>${sizeMb} MB), exceeding the ${limitMb} MB limit. Respond based on text/caption.]`,
      };
    }
    throw err;
  }

  if (mediaInfo.kind === "text_doc") {
    const text = new TextDecoder("utf-8").decode(bytes).slice(0, CONFIG.MAX_DOC_CHARS);
    return { kind: "text_doc", text, tag: mediaInfo.tag, mimeType: mediaInfo.mimeType };
  }
  return {
    kind: mediaInfo.kind,
    mimeType: mediaInfo.mimeType,
    base64: arrayBufferToBase64(bytes.buffer),
    directUrl,
    tag: mediaInfo.tag,
  };
}

async function resolveMediaExecution(env, selectedModel, mediaData, chatId = null, options = {}) {
  const { ignoreConfigured = false } = options;
  if (!mediaData) return { model: selectedModel, mediaForApi: null, contextNote: "" };
  if (mediaData.tooLarge) return { model: selectedModel, mediaForApi: null, contextNote: mediaData.note };
  if (mediaData.kind === "text_doc") {
    return {
      model: selectedModel,
      mediaForApi: null,
      contextNote: `[Attached file content ${mediaData.tag}]:\n${mediaData.text}`,
    };
  }

  const kvImageModel = !ignoreConfigured && env.CHAT_KV && chatId ? ((await env.CHAT_KV.get(`image_model:${chatId}`)) || "").trim() : "";
  const kvAudioModel = !ignoreConfigured && env.CHAT_KV && chatId ? ((await env.CHAT_KV.get(`audio_model:${chatId}`)) || "").trim() : "";
  const kvVideoModel = !ignoreConfigured && env.CHAT_KV && chatId ? ((await env.CHAT_KV.get(`video_model:${chatId}`)) || "").trim() : "";

  if (mediaData.kind === "image") {
    const targetImageModel = kvImageModel || (!ignoreConfigured ? (env.IMAGE_MODEL || "").trim() : "");
    if (targetImageModel) return { model: targetImageModel, mediaForApi: mediaData, contextNote: "" };
    return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
  }

  const clean = selectedModel.trim();
  const isLocal = /^local:/i.test(clean);
  const isCf = /^cf:/i.test(clean);
  const isCustom = /^custom(?:@[a-z0-9_-]+)?:/i.test(clean);
  const isGoogleDirect = shouldUseGoogleDirect(env, clean);

  if (mediaData.kind === "audio") {
    const configuredAudioModel = kvAudioModel || (!ignoreConfigured ? (env.AUDIO_MODEL || "").trim() : "");
    if (configuredAudioModel) return { model: configuredAudioModel, mediaForApi: mediaData, contextNote: "" };

    const currentSupportsAudio = isLocal
      ? String(env.LOCAL_AUDIO || "").toLowerCase() === "true"
      : isGoogleDirect
      ? /^gemini-/i.test(clean)
      : /^(google\/gemini-|.*omni|.*gpt-4o|.*gpt-audio)/i.test(clean);
    if (currentSupportsAudio) return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };

    if (hasValidGoogleKey(env)) return { model: CONFIG.DEFAULT_AUDIO_MODEL_GOOGLE, mediaForApi: mediaData, contextNote: "" };
    if (env.OPENROUTER_API_KEY) return { model: CONFIG.DEFAULT_AUDIO_MODEL_OPENROUTER, mediaForApi: mediaData, contextNote: "" };
    if (!ignoreConfigured && env.AI) return { model: "cf:@cf/openai/whisper-large-v3-turbo", mediaForApi: mediaData, contextNote: "" };
    return {
      model: selectedModel,
      mediaForApi: null,
      contextNote: `[System note: User sent a voice/audio message, but no audio-capable API key or model is configured.]`,
    };
  }

  if (mediaData.kind === "video") {
    const configuredVideoModel = kvVideoModel || (!ignoreConfigured ? (env.VIDEO_MODEL || "").trim() : "");
    if (configuredVideoModel) return { model: configuredVideoModel, mediaForApi: mediaData, contextNote: "" };

    if (isGoogleDirect) return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
    if (!ignoreConfigured && isLocal && String(env.LOCAL_VIDEO || "").toLowerCase() === "true") {
      return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
    }
    if (!isLocal && !isCf && !isCustom && String(env.OPENROUTER_VIDEO || "").toLowerCase() === "true") {
      return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
    }

    if (hasValidGoogleKey(env)) return { model: CONFIG.DEFAULT_MODEL_GOOGLE, mediaForApi: mediaData, contextNote: "" };
    if (String(env.OPENROUTER_VIDEO || "").toLowerCase() === "true" && env.OPENROUTER_API_KEY) {
      return { model: CONFIG.DEFAULT_MODEL_OPENROUTER, mediaForApi: mediaData, contextNote: "" };
    }
    if (!ignoreConfigured && (await getEffectiveLocalUrl(env, chatId)) && String(env.LOCAL_VIDEO || "").toLowerCase() === "true") {
      return { model: "local:default", mediaForApi: mediaData, contextNote: "" };
    }
    return {
      model: selectedModel,
      mediaForApi: null,
      contextNote: `[System note: User sent ${mediaData.tag}, but no video-capable model/API (such as Google AI Studio GEMINI_API_KEY) is available right now. Respond based on their caption/text.]`,
    };
  }
  return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
}


async function getMediaFallbackCandidates(env, chatId, mediaKind, failedModel) {
  const candidates = [];
  const pushUnique = (m) => {
    const clean = (m || "").trim();
    if (clean && clean !== failedModel && !candidates.includes(clean)) candidates.push(clean);
  };

  if (env.CHAT_KV && chatId) {
    const kvKey = mediaKind === "audio" ? "audio_model" : mediaKind === "video" ? "video_model" : "image_model";
    pushUnique(await env.CHAT_KV.get(`${kvKey}:${chatId}`));
  }
  if (mediaKind === "audio") pushUnique(env.AUDIO_MODEL);
  if (mediaKind === "video") pushUnique(env.VIDEO_MODEL);
  if (mediaKind === "image") pushUnique(env.IMAGE_MODEL);
  pushUnique(env.MODEL);

  if (hasValidGoogleKey(env)) {
    pushUnique(mediaKind === "audio" ? CONFIG.DEFAULT_AUDIO_MODEL_GOOGLE : CONFIG.DEFAULT_MODEL_GOOGLE);
  }
  if (env.OPENROUTER_API_KEY && (mediaKind !== "video" || String(env.OPENROUTER_VIDEO || "").toLowerCase() === "true")) {
    pushUnique(mediaKind === "audio" ? CONFIG.DEFAULT_AUDIO_MODEL_OPENROUTER : CONFIG.DEFAULT_MODEL_OPENROUTER);
  }

  const presetKey = mediaKind === "audio" ? "audio_model" : mediaKind === "video" ? "video_model" : "image_model";
  const listsToScan = mediaKind === "video"
    ? [...(MEDIA_PRESET_MODELS.video_model || []), ...(MEDIA_PRESET_MODELS.audio_model || [])]
    : (MEDIA_PRESET_MODELS[presetKey] || []);

  for (const item of listsToScan) {
    const id = item.id;
    if (/^local:/i.test(id) || /^cf:/i.test(id)) continue;
    if (shouldUseGoogleDirect(env, id) && !hasValidGoogleKey(env)) continue;
    if (!shouldUseGoogleDirect(env, id) && !env.OPENROUTER_API_KEY) continue;
    if (mediaKind === "video" && !shouldUseGoogleDirect(env, id) && String(env.OPENROUTER_VIDEO || "").toLowerCase() !== "true") continue;
    pushUnique(id);
  }

  if (mediaKind === "audio" && env.AI) {
    pushUnique("cf:@cf/openai/whisper-large-v3-turbo");
  }
  const localUrl = await getEffectiveLocalUrl(env, chatId);
  if (localUrl) {
    if (mediaKind === "image") pushUnique("local:default");
    if (mediaKind === "audio" && String(env.LOCAL_AUDIO || "").toLowerCase() === "true") pushUnique("local:default");
    if (mediaKind === "video" && String(env.LOCAL_VIDEO || "").toLowerCase() === "true") pushUnique("local:default");
  }
  return candidates;
}

async function getEffectiveLocalUrl(env, chatId) {
  if (env.CHAT_KV && chatId) {
    const chatUrl = await env.CHAT_KV.get(`local_url:${chatId}`);
    if (chatUrl) return chatUrl.trim();
    const globalUrl = await env.CHAT_KV.get("local_url:global");
    if (globalUrl) return globalUrl.trim();
  }
  return (env.LOCAL_API_URL || "").trim();
}

async function getLocalTimeoutMs(env, chatId = null) {
  if (env.CHAT_KV && chatId) {
    const rawChat = await env.CHAT_KV.get(`local_timeout:${chatId}`);
    if (rawChat !== null && rawChat.trim() !== "") {
      const chatVal = parseInt(rawChat, 10);
      if (Number.isFinite(chatVal) && chatVal >= 0) return chatVal;
    }
  }
  const envVal = parseInt(env.LOCAL_TIMEOUT_MS ?? "", 10);
  if (Number.isFinite(envVal) && envVal >= 0) return envVal;
  return CONFIG.LOCAL_TIMEOUT_MS;
}

function normalizeLocalEndpoint(rawUrl) {
  const clean = String(rawUrl || "").trim();
  try {
    const u = new URL(clean);
    u.hash = "";
    const path = u.pathname.replace(/\/+$/, "");
    if (/\/chat\/completions$/i.test(path)) {
      u.pathname = path;
    } else if (/\/v1$/i.test(path)) {
      u.pathname = `${path}/chat/completions`;
    } else {
      u.pathname = `${path}/v1/chat/completions`;
    }
    return u.toString();
  } catch {
    const noSlash = clean.replace(/\/+$/, "");
    if (/\/chat\/completions$/i.test(noSlash)) return noSlash;
    if (/\/v1$/i.test(noSlash)) return `${noSlash}/chat/completions`;
    return `${noSlash}/v1/chat/completions`;
  }
}

function buildModelsEndpoint(rawUrl) {
  const normalized = normalizeLocalEndpoint(rawUrl);
  try {
    const u = new URL(normalized);
    u.pathname = u.pathname.replace(/\/chat\/completions$/i, "/models");
    return u.toString();
  } catch {
    return normalized.replace(/\/chat\/completions$/i, "/models");
  }
}


// ─── РОСТЕР УЧАСТНИКОВ ───────────────────────────────────────────────────────
async function rememberChatMember(env, msg) {
  if (!env.CHAT_KV || !msg.chat || msg.chat.type === "private") return;
  const chatId = msg.chat.id;
  let roster = {};
  try {
    roster = JSON.parse(await env.CHAT_KV.get(`roster:${chatId}`)) || {};
  } catch {
    roster = {};
  }
  let changed = false;
  const people = [msg.from, msg.reply_to_message?.from, ...(msg.new_chat_members || [])];
  for (const u of people) {
    if (!u || u.is_bot) continue;
    const name = [u.first_name, u.last_name].filter(Boolean).join(" ") || u.username || "User";
    const username = u.username || null;
    const prev = roster[u.id];
    if (!prev || prev.name !== name || prev.username !== username || Date.now() - (prev.ts || 0) > 86400000) {
      roster[u.id] = { name, username, ts: Date.now() };
      changed = true;
    }
  }
  if (!changed) return;
  const trimmed = Object.fromEntries(
    Object.entries(roster).sort((a, b) => (b[1].ts || 0) - (a[1].ts || 0)).slice(0, CONFIG.MAX_ROSTER_SIZE)
  );
  await env.CHAT_KV.put(`roster:${chatId}`, JSON.stringify(trimmed), { expirationTtl: CONFIG.TTL_ROSTER });
}

function formatRosterBlock(roster) {
  const entries = Object.entries(roster).slice(0, CONFIG.ROSTER_DISPLAY_LIMIT);
  if (entries.length === 0) return "";
  return `[Known chat members — these are other users, NOT you (name — id — @username):\n${entries
    .map(([id, u]) => `• ${u.name} — ${id}${u.username ? ` — @${u.username}` : ""}`)
    .join("\n")}]`;
}

// ─── ТОЧКА ВХОДА WORKER ──────────────────────────────────────────────────────
export default {
  async fetch(request, env, ctx) {
    if (request.method !== "POST") return new Response("Worker is active (v1.2.0)");
    if (env.WEBHOOK_SECRET) {
      const headerSecret = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
      if (headerSecret !== env.WEBHOOK_SECRET) return new Response("Unauthorized", { status: 401 });
    }
    let update;
    try {
      update = await request.json();
    } catch {
      return new Response("Bad Request", { status: 400 });
    }
    if (!update || typeof update !== "object") return new Response("OK");
    const uid = update.update_id;
    if (typeof uid === "number") {
      if (SEEN_UPDATES.has(uid)) return new Response("OK");
      if (SEEN_UPDATES.size >= CONFIG.SEEN_UPDATES_CAP) {
        const first = SEEN_UPDATES.values().next().value;
        SEEN_UPDATES.delete(first);
      }
      SEEN_UPDATES.add(uid);
    }
    ctx.waitUntil(
      handleUpdate(update, env).catch(async (err) => {
        const chatId =
          update.message?.chat?.id ||
          update.edited_message?.chat?.id ||
          update.callback_query?.message?.chat?.id;
        if (chatId && env.BOT_TOKEN) {
          await tgSendSafe(env, chatId, `Внутренняя ошибка воркера: ${maskSecrets(env, err)}`);
        }
      })
    );
    return new Response("OK");
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(runScheduledNightlyBackup(env));
  },
};

async function runScheduledNightlyBackup(env) {
  if (!env.CHAT_KV) return;
  const nowInfo = getNowInfo(new Date());
  const prevInfo = getNowInfo(new Date(Date.now() - 12 * 3600 * 1000));
  const daysToCheck = [...new Set([nowInfo.isoDay, prevInfo.isoDay])];
  const chatIds = new Set();
  for (const dayKey of daysToCheck) {
    const rawList = await env.CHAT_KV.get(`active_day:${dayKey}`);
    if (!rawList) continue;
    try {
      const arr = JSON.parse(rawList);
      if (Array.isArray(arr)) for (const id of arr) chatIds.add(String(id));
    } catch {}
  }
  const ids = [...chatIds];
  if (ids.length === 0) return;

  const maxOps = Number(env.CRON_MAX_SUBREQUESTS) > 0 ? Number(env.CRON_MAX_SUBREQUESTS) : 40;
  let cursor = parseInt((await env.CHAT_KV.get("cron_backup_cursor")) || "0", 10) || 0;
  if (cursor >= ids.length) cursor = 0;

  let ops = daysToCheck.length + 2; // day lists + cursor get/put
  let checked = 0;
  while (checked < ids.length && ops + 3 <= maxOps) {
    const chatId = ids[(cursor + checked) % ids.length];
    try {
      const [rawHist, rawSummary, lastSavedFp] = await Promise.all([
        env.CHAT_KV.get(`history:${chatId}`),
        env.CHAT_KV.get(`summary:${chatId}`),
        env.CHAT_KV.get(`last_autobackup_fp:${chatId}`),
      ]);
      ops += 3;
      if (!rawHist) {
        checked++;
        continue;
      }
      const hist = JSON.parse(rawHist);
      if (!Array.isArray(hist) || hist.length < 2) {
        checked++;
        continue;
      }
      const fingerprint = `${hist.length}:${hist[hist.length - 1]?.content?.slice(0, 40) || ""}`;
      if (lastSavedFp === fingerprint) {
        checked++;
        continue;
      }
      // saveChatSnapshot (с prefetched) + запись fingerprint + возможная очистка ≈ 19 KV-операций
      if (ops + 19 > maxOps) break;
      const autoLabel = buildAutoSaveLabel(hist, rawSummary || "");
      const cronTitle = autoLabel ? `Ночной · ${autoLabel}` : `Автобэкап ${nowInfo.dateStr}`;
      const saved = await saveChatSnapshot(env, chatId, cronTitle, {
        kind: "auto_cron",
        prefetched: { rawHist, summary: rawSummary },
      });
      ops += 18;
      if (saved && !saved.error) {
        await env.CHAT_KV.put(`last_autobackup_fp:${chatId}`, fingerprint, { expirationTtl: CONFIG.TTL_AUTOBACKUP_FP });
        ops += 1;
      }
      checked++;
    } catch (err) {
      checked++;
      console.error("Nightly backup error:", chatId, maskSecrets(env, err));
    }
  }
  const nextCursor = (cursor + checked) % ids.length;
  await env.CHAT_KV.put("cron_backup_cursor", String(nextCursor));
}


async function markChatActiveToday(env, chatId) {
  if (!env.CHAT_KV) return;
  const { isoDay } = getNowInfo();
  const key = `active_day:${isoDay}`;
  let list = [];
  try {
    const raw = await env.CHAT_KV.get(key);
    if (raw) list = JSON.parse(raw);
    if (!Array.isArray(list)) list = [];
  } catch {
    list = [];
  }
  const strId = String(chatId);
  const existingIdx = list.indexOf(strId);
  if (existingIdx !== -1) list.splice(existingIdx, 1);
  list.push(strId);
  await env.CHAT_KV.put(key, JSON.stringify(list.slice(-CONFIG.ACTIVE_DAY_MAX_CHATS)), { expirationTtl: CONFIG.TTL_ACTIVE_DAY });
}

// ─── TELEGRAM API И ОТПРАВКА (Патчи 1, 2, 3) ─────────────────────────────────
async function tgApi(env, method, payload, timeoutMs = 15000) {
  try {
    const res = await fetchWithTimeout(
      `https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
      timeoutMs
    );
    const raw = await res.text();
    try {
      return JSON.parse(raw);
    } catch {
      return {
        ok: false,
        error_code: res.status,
        description: `non-JSON response: ${maskSecrets(env, raw.slice(0, 160))}`,
      };
    }
  } catch (err) {
    return { ok: false, error_code: 0, description: maskSecrets(env, err) };
  }
}

async function dispatchMediaDirectives(env, chatId, text, replyToMessageId = null) {
  if (typeof text !== "string" || !text.includes("[")) {
    return { cleanedText: text || "", sentMedia: false, sentReaction: false };
  }
  const blockedRanges = findMarkdownExcludedRanges(text, { includeInlineCode: false });
  const inlineRanges = findMarkdownExcludedRanges(text, { includeInlineCode: true });
  const stickers = [];
  const gifs = [];
  const reactions = [];
  const spans = [];

  const re = /(`?)\[(STICKER|GIF|REACT):\s*([^\]]+?)\s*\](\1)/gi;
  let m;
  while ((m = re.exec(text)) !== null) {
    const hasTick = m[1] === "`";
    const bracketIdx = m.index + (hasTick ? 1 : 0);
    if (isCharEscaped(text, bracketIdx) || isInRanges(bracketIdx, blockedRanges)) continue;
    if (!hasTick && isInRanges(bracketIdx, inlineRanges)) continue;
    if (hasTick) {
      const lineStart = text.lastIndexOf("\n", m.index - 1) + 1;
      const lineEndRaw = text.indexOf("\n", m.index + m[0].length);
      const lineEnd = lineEndRaw === -1 ? text.length : lineEndRaw;
      const before = text.slice(lineStart, m.index).trim();
      const after = text.slice(m.index + m[0].length, lineEnd).trim();
      if (before && after) continue;
    }

    const kind = m[2].toUpperCase();
    const val = m[3].trim();
    if (!val || /^(file_id|id|emoji)$/i.test(val)) continue;
    if (kind === "STICKER") stickers.push(val);
    else if (kind === "GIF") gifs.push(val);
    else if (kind === "REACT") {
      const cleanEmoji = val.replace(/\uFE0F/g, "").slice(0, 8);
      if (cleanEmoji) reactions.push(cleanEmoji);
    }
    spans.push([m.index, m.index + m[0].length]);
  }

  let cleaned = text;
  for (const [s, e] of spans.sort((a, b) => b[0] - a[0])) {
    cleaned = cleaned.slice(0, s) + cleaned.slice(e);
  }
  cleaned = cleaned.replace(/\n{3,}/g, "\n\n").trim();

  for (const stickerId of stickers.slice(0, CONFIG.TG_MAX_STICKERS)) {
    const payload = { chat_id: chatId, sticker: stickerId };
    if (replyToMessageId) payload.reply_parameters = { message_id: replyToMessageId };
    await tgApi(env, "sendSticker", payload).catch(() => {});
  }
  for (const gifId of gifs.slice(0, CONFIG.TG_MAX_GIFS)) {
    const payload = { chat_id: chatId, animation: gifId };
    if (replyToMessageId) payload.reply_parameters = { message_id: replyToMessageId };
    await tgApi(env, "sendAnimation", payload).catch(() => {});
  }
  if (reactions.length > 0 && replyToMessageId) {
    await tgApi(env, "setMessageReaction", {
      chat_id: chatId,
      message_id: replyToMessageId,
      reaction: reactions.slice(0, CONFIG.TG_MAX_REACTIONS).map((e) => ({ type: "emoji", emoji: e })),
    }).catch(() => {});
  }
  return {
    cleanedText: cleaned,
    sentMedia: stickers.length > 0 || gifs.length > 0,
    sentReaction: reactions.length > 0,
  };
}

async function tgSendSafe(env, chatId, text, replyToMessageId = null, extra = {}) {
  const { cleanedText, sentMedia, sentReaction } = await dispatchMediaDirectives(env, chatId, text || "", replyToMessageId);
  if (!cleanedText.trim() && (sentMedia || sentReaction)) return null;

  const rawSafe = cleanedText && cleanedText.trim() ? cleanedText : "(Модель вернула пустой ответ)";
  const prepared = prepareSafeTelegramHtml(rawSafe);
  const chunks = prepared.hasHtml
    ? splitTelegramHtmlChunks(prepared.text, CONFIG.TG_MESSAGE_CHUNK)
    : splitTelegramHtmlChunks(escapeHtml(rawSafe), CONFIG.TG_MESSAGE_CHUNK).map(decodeHtmlEntities);

  let firstSentMsgId = null;
  for (let idx = 0; idx < chunks.length; idx++) {
    const chunk = chunks[idx];
    const payload = {
      chat_id: chatId,
      text: chunk,
      disable_web_page_preview: true,
      ...(idx === 0 ? extra : {}),
    };
    if (prepared.hasHtml) payload.parse_mode = "HTML";
    if (replyToMessageId && idx === 0) payload.reply_parameters = { message_id: replyToMessageId };

    let res = await tgApi(env, "sendMessage", payload);
    if (!res.ok) {
      let desc = String(res.description || "").toLowerCase();
      if (desc.includes("message to be replied") || desc.includes("reply_parameters")) {
        delete payload.reply_parameters;
        res = await tgApi(env, "sendMessage", payload);
        desc = String(res.description || "").toLowerCase();
      }
      if (!res.ok && (desc.includes("can't parse entities") || desc.includes("entity"))) {
        delete payload.parse_mode;
        payload.text = htmlChunkToPlainText(chunk);
        res = await tgApi(env, "sendMessage", payload);
      } else if (!res.ok && payload.parse_mode) {
        delete payload.parse_mode;
        delete payload.reply_parameters;
        payload.text = htmlChunkToPlainText(chunk);
        res = await tgApi(env, "sendMessage", payload);
      }
    }
    if (!firstSentMsgId && res?.result?.message_id) firstSentMsgId = res.result.message_id;
  }
  return firstSentMsgId;
}

// ─── ПРОВАЙДЕРЫ LLM И РОУТИНГ ФОЛБЭКОВ (Патч 5) ──────────────────────────────
function parseCustomModelRef(modelId) {
  const clean = String(modelId || "").trim();
  const m = clean.match(/^custom(?:@([a-z0-9_-]+))?:([\s\S]*)$/i);
  if (!m) return null;
  return {
    alias: m[1] ? m[1].toLowerCase() : null,
    modelName: (m[2] || "").trim(),
  };
}

function shouldUseGoogleDirect(env, modelId) {
  if (!hasValidGoogleKey(env)) return false;
  const clean = modelId.trim();
  if (clean.includes("/") || clean.endsWith(":free") || /^(local|cf|custom(?:@[a-z0-9_-]+)?):/i.test(clean)) return false;
  return /^(gemini|gemma)-/i.test(clean);
}

function getApiProviderLabel(env, modelId) {
  const clean = modelId.trim();
  if (/^local:/i.test(clean)) return "Локальный туннель (с фолбэком в облако)";
  if (/^cf:/i.test(clean)) return "Cloudflare Workers AI (Free)";
  const customRef = parseCustomModelRef(clean);
  if (customRef) return customRef.alias ? `Custom OpenAI API (${customRef.alias})` : "Custom OpenAI API";
  if (shouldUseGoogleDirect(env, clean)) return "Google AI Studio (прямой)";
  return "OpenRouter";
}

function getCloudFallbackModel(env) {
  const envModel = (env.MODEL || "").trim();
  if (envModel && !/^(local|custom(?:@[a-z0-9_-]+)?|cf):/i.test(envModel)) return envModel;
  return hasValidGoogleKey(env) ? CONFIG.DEFAULT_MODEL_GOOGLE : CONFIG.DEFAULT_MODEL_OPENROUTER;
}

function supportsNativeGoogleSearch(env, modelId) {
  if (!shouldUseGoogleDirect(env, modelId)) return false;
  if (String(env.DISABLE_GOOGLE_SEARCH || "").toLowerCase() === "true") return false;
  return /^gemini-/i.test(modelId.trim());
}

async function ensureMediaBase64(env, mediaData) {
  if (!mediaData || mediaData.base64 || !mediaData.directUrl) return mediaData;
  const maxBytes = getMaxMediaBytes(env);
  const fileRes = await fetchWithTimeout(mediaData.directUrl, {}, Math.max(CONFIG.WEB_FETCH_TIMEOUT_MS, 25000));
  if (!fileRes.ok) throw new Error(`Ошибка скачивания медиа: HTTP ${fileRes.status}`);
  try {
    const bytes = await readBodyWithByteLimit(fileRes, maxBytes);
    mediaData.base64 = arrayBufferToBase64(bytes.buffer);
    return mediaData;
  } catch (err) {
    if (String(err.message).startsWith("MEDIA_TOO_LARGE:")) {
      throw new Error(`Файл превышает лимит ${Math.round(maxBytes / 1024 / 1024)} МБ`);
    }
    throw err;
  }
}

async function callLocalOpenAICompat(env, localUrl, localModelName, systemPrompt, messages, mediaData = null, maxOut = CONFIG.MAX_OUTPUT_TOKENS, timeoutMs = CONFIG.LOCAL_TIMEOUT_MS) {
  const endpoint = normalizeLocalEndpoint(localUrl);
  const apiKey = (env.LOCAL_API_KEY || "sk-no-key-required").trim();
  await ensureMediaBase64(env, mediaData);
  const mappedMessages = messages.map((m, idx) => {
    if (idx === messages.length - 1 && mediaData) {
      if (mediaData.kind === "image") {
        return {
          role: m.role,
          content: [
            { type: "text", text: m.content },
            { type: "image_url", image_url: { url: `data:${mediaData.mimeType};base64,${mediaData.base64}` } },
          ],
        };
      }
      if (mediaData.kind === "audio") {
        const fmt = mediaData.mimeType.includes("wav")
          ? "wav"
          : mediaData.mimeType.includes("mp3") || mediaData.mimeType.includes("mpeg")
          ? "mp3"
          : mediaData.mimeType.includes("mp4") || mediaData.mimeType.includes("m4a")
          ? "mp4"
          : "ogg";
        return {
          role: m.role,
          content: [
            { type: "text", text: m.content },
            { type: "input_audio", input_audio: { data: mediaData.base64, format: fmt } },
          ],
        };
      }
      if (mediaData.kind === "video" && mediaData.base64) {
        return {
          role: m.role,
          content: [
            { type: "text", text: m.content },
            { type: "video_url", video_url: { url: `data:${mediaData.mimeType};base64,${mediaData.base64}` } },
          ],
        };
      }
    }
    return { role: m.role, content: m.content };
  });
  const apiMessages = [{ role: "system", content: systemPrompt }, ...mappedMessages];
  const bodyPayload = { messages: apiMessages, max_tokens: maxOut };
  if (localModelName && localModelName !== "default") bodyPayload.model = localModelName;
  else if (env.LOCAL_MODEL) bodyPayload.model = env.LOCAL_MODEL.trim();
  const { data } = await safeFetchJson(
    endpoint,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(bodyPayload),
    },
    `Local LLM (${endpoint})`,
    timeoutMs,
    env
  );
  const content = data.choices?.[0]?.message?.content;
  if (!content || !content.trim()) throw new Error("Local LLM вернул пустой ответ");
  return content;
}

async function callCloudLLM(env, selectedModel, systemPrompt, messages, mediaData = null, maxOut = CONFIG.MAX_OUTPUT_TOKENS) {
  const cleanModel = selectedModel.trim();
  await ensureMediaBase64(env, mediaData);
  if (shouldUseGoogleDirect(env, cleanModel)) {
    const isTranscribeOnly = /transcribe/i.test(cleanModel);
    const sourceMessages = isTranscribeOnly ? messages.slice(-1) : messages;
    const contents = [];
    for (let idx = 0; idx < sourceMessages.length; idx++) {
      const m = sourceMessages[idx];
      const role = isTranscribeOnly ? "user" : m.role === "assistant" ? "model" : "user";
      const parts = [{ text: isTranscribeOnly ? "Transcribe this audio accurately in its original language." : m.content }];
      if (idx === sourceMessages.length - 1 && mediaData) {
        parts.push({ inlineData: { mimeType: mediaData.mimeType, data: mediaData.base64 } });
      }
      const prev = contents[contents.length - 1];
      if (prev && prev.role === role) prev.parts.push(...parts);
      else contents.push({ role, parts });
    }
    while (contents.length > 1 && contents[0].role === "model") contents.shift();
    const googleHost = "https://generativelanguage.googleapis.com";
    const endpoint = `${googleHost}/v1beta/models/${cleanModel}:generateContent`;
    const headers = { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY.trim() };
    const baseBody = isTranscribeOnly
      ? { contents }
      : {
          systemInstruction: { role: "system", parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { maxOutputTokens: maxOut },
        };
    const enableGoogleSearch = supportsNativeGoogleSearch(env, cleanModel);
    const firstBody = enableGoogleSearch ? { ...baseBody, tools: [{ googleSearch: {} }] } : baseBody;
    let { data } = await safeFetchJson(
      endpoint,
      { method: "POST", headers, body: JSON.stringify(firstBody) },
      `Google AI Studio (${cleanModel})`,
      CONFIG.LLM_TIMEOUT_MS,
      env
    );
    if (enableGoogleSearch && data.error?.message && /(tool|search|unsupported|unknown name)/i.test(data.error.message)) {
      ({ data } = await safeFetchJson(
        endpoint,
        { method: "POST", headers, body: JSON.stringify(baseBody) },
        `Google AI Studio (${cleanModel})`,
        CONFIG.LLM_TIMEOUT_MS,
        env
      ));
    }
    const candidate = data.candidates?.[0];
    const textParts = (candidate?.content?.parts || [])
      .filter((p) => typeof p.text === "string" && !p.thought)
      .map((p) => p.text);
    const content = textParts.join("");
    if (!content || !content.trim()) {
      const hasThoughtOnly = (candidate?.content?.parts || []).some((p) => p.thought);
      const reason =
        data.error?.message ||
        (hasThoughtOnly && candidate?.finishReason === "MAX_TOKENS"
          ? "MAX_TOKENS (лимит токенов ушёл на рассуждения модели)"
          : candidate?.finishReason) ||
        JSON.stringify(data).slice(0, 250);
      throw new Error(`Google AI Studio (${cleanModel}): ${maskSecrets(env, reason)}`);
    }
    return content;
  }

  if (env.OPENROUTER_API_KEY) {
    let orModel = cleanModel;
    if (!orModel.includes("/") && /^(gemini|gemma)-/i.test(orModel)) {
      orModel = `google/${orModel}`;
    }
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
              { type: "image_url", image_url: { url: `data:${mediaData.mimeType};base64,${mediaData.base64}` } },
            ],
          };
        }
        if (mediaData.kind === "audio") {
          const fmt = mediaData.mimeType.includes("wav")
            ? "wav"
            : mediaData.mimeType.includes("mp3") || mediaData.mimeType.includes("mpeg")
            ? "mp3"
            : mediaData.mimeType.includes("mp4") || mediaData.mimeType.includes("m4a")
            ? "mp4"
            : "ogg";
          return {
            role: m.role,
            content: [
              { type: "text", text: textVal },
              { type: "input_audio", input_audio: { data: mediaData.base64, format: fmt } },
            ],
          };
        }
        if (mediaData.kind === "video") {
          return {
            role: m.role,
            content: [
              { type: "text", text: textVal },
              { type: "video_url", video_url: { url: `data:${mediaData.mimeType};base64,${mediaData.base64}` } },
            ],
          };
        }
      }
      return { role: m.role, content: textVal };
    });
    const apiMessages = supportsSystemRole
      ? [{ role: "system", content: systemPrompt }, ...mappedMessages]
      : mappedMessages;
    const sendOpenRouter = async (targetModel, overrideMaxTokens = null) => {
      const maxTokens = overrideMaxTokens || maxOut;
      const { data } = await safeFetchJson(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: { Authorization: `Bearer ${env.OPENROUTER_API_KEY.trim()}`, "Content-Type": "application/json" },
          body: JSON.stringify({ model: targetModel, messages: apiMessages, max_tokens: maxTokens }),
        },
        `OpenRouter (${targetModel})`,
        CONFIG.LLM_TIMEOUT_MS,
        env
      );
      const errMsg = data.error?.message || "";
      const affordMatch = errMsg.match(/can only afford\s+(\d+)/i);
      // Патч 5.2: у OpenRouter N в "can only afford N" уже относится к max_tokens (выходу)
      if (affordMatch && !overrideMaxTokens) {
        const affordableOut = parseInt(affordMatch[1], 10);
        const smallBuffer = Math.min(CONFIG.AFFORD_RETRY_BUFFER, Math.floor(affordableOut * 0.1));
        const safeMax = Math.min(maxTokens - 1, affordableOut - smallBuffer);
        if (safeMax >= CONFIG.MIN_OUTPUT_TOKENS) {
          return sendOpenRouter(targetModel, safeMax);
        }
      }
      const choice = data.choices?.[0];
      const content = choice?.message?.content;
      if (!content || !content.trim()) {
        const rawReason =
          data.error?.metadata?.raw ||
          data.error?.message ||
          (choice?.finish_reason ? `пустой ответ (finish_reason: ${choice.finish_reason})` : null) ||
          JSON.stringify(data).slice(0, 250);
        throw new Error(`OpenRouter (${targetModel}): ${maskSecrets(env, rawReason)}`);
      }
      return content;
    };
    try {
      return await sendOpenRouter(orModel);
    } catch (err) {
      const fallbackOrModel = (env.OPENROUTER_FALLBACK_MODEL || "").trim();
      if (fallbackOrModel && orModel !== fallbackOrModel && /rate[- ]?limit|429|temporarily/i.test(err.message)) {
        return await sendOpenRouter(fallbackOrModel);
      }
      throw err;
    }
  }

  throw new Error("Не задан GEMINI_API_KEY (AQ. или AIza...) или OPENROUTER_API_KEY.");
}

async function callCloudflareWorkersAI(env, cfModelId, systemPrompt, messages, mediaData = null, maxOut = CONFIG.MAX_OUTPUT_TOKENS) {
  if (!env?.AI) throw new Error("Биндинг env.AI не привязан к воркеру в настройках Cloudflare.");
  const cleanId = cfModelId.trim() || "@cf/google/gemma-4-26b-a4b-it";
  await ensureMediaBase64(env, mediaData);
  if (/whisper/i.test(cleanId) && mediaData?.kind === "audio") {
    const res = await env.AI.run(cleanId, { audio: mediaData.base64 });
    const transcript = typeof res?.text === "string" ? res.text.trim() : "";
    if (!transcript) throw new Error(`Cloudflare Whisper (${cleanId}) не распознал речь`);
    return transcript;
  }
  const mappedMessages = messages.map((m, idx) => {
    if (idx === messages.length - 1 && mediaData && mediaData.kind === "image") {
      return {
        role: m.role,
        content: [
          { type: "text", text: m.content },
          { type: "image_url", image_url: { url: `data:${mediaData.mimeType};base64,${mediaData.base64}` } },
        ],
      };
    }
    return { role: m.role, content: m.content };
  });
  const apiMessages = [
    { role: "system", content: systemPrompt },
    ...mappedMessages,
  ];
  const res = await env.AI.run(cleanId, {
    messages: apiMessages,
    max_tokens: maxOut,
  });
  const content = res?.response || res?.choices?.[0]?.message?.content || (typeof res === "string" ? res : "");
  if (typeof content !== "string" || !content.trim()) {
    throw new Error(`Cloudflare AI (${cleanId}) вернул пустой ответ`);
  }
  return content;
}

const RESERVED_API_ALIASES = new Set(["add", "del", "rm", "remove", "off", "clear", "use", "list", "status", "global", "rename"]);

function sanitizeApiAlias(raw) {
  return String(raw || "").toLowerCase().replace(/[^a-z0-9_-]+/g, "").slice(0, 20);
}

const MODEL_JUNK_RE = /(?:ambassador|-pt$|-preview$|image-edit|judger|ea-|:auto$)/i;
const CUSTOM_MODELS_CACHE_TTL = 1800; // 30 мин
const CUSTOM_MODELS_REFRESH_AFTER_MS = 600000; // писать кэш из /apis не чаще раза в 10 мин
const API_TELEMETRY = new Map();

function safeInlineCode(val, maxLen = 90) {
  return String(val || "").replace(/[`\r\n]+/g, " ").trim().slice(0, maxLen);
}

async function getKeyFingerprint(rawKey) {
  const k = String(rawKey || "").trim();
  if (!k) return "нет";
  try {
    const bytes = new TextEncoder().encode(k);
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    const hex = [...new Uint8Array(hash)]
      .slice(0, 4)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    return `#${hex}`;
  } catch {
    return "задан";
  }
}

function formatAgeShort(ts) {
  if (!ts) return "";
  const sec = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (sec < 60) return `${sec}с назад`;
  const min = Math.round(sec / 60);
  if (min < 60) return `${min}м назад`;
  return `${Math.round(min / 60)}ч назад`;
}

function formatUsageTokens(usage) {
  if (!usage || typeof usage !== "object") return "";
  const p = usage.prompt_tokens ?? usage.promptTokenCount;
  const c = usage.completion_tokens ?? usage.candidatesTokenCount;
  if (typeof p === "number" && typeof c === "number") return `${p}→${c} ток.`;
  if (typeof usage.total_tokens === "number") return `${usage.total_tokens} ток.`;
  if (typeof usage.totalTokenCount === "number") return `${usage.totalTokenCount} ток.`;
  return "";
}

function pickCleanModelSamples(ids, limit = 3) {
  const seen = new Set();
  const out = [];
  for (const raw of ids) {
    const id = String(raw || "").trim();
    if (!id || MODEL_JUNK_RE.test(id) || seen.has(id)) continue;
    seen.add(id);
    out.push(id);
    if (out.length >= limit) break;
  }
  return out;
}

function recordApiTelemetry(providerKey, entry) {
  if (!providerKey) return;
  if (API_TELEMETRY.size > 40 && !API_TELEMETRY.has(providerKey)) {
    const oldest = API_TELEMETRY.keys().next().value;
    if (oldest) API_TELEMETRY.delete(oldest);
  }
  API_TELEMETRY.set(providerKey, { ...entry, at: Date.now() });
}

function formatApiTelemetryLine(providerKey, prefix = "посл.") {
  const t = API_TELEMETRY.get(providerKey);
  if (!t) return "";
  const icon = t.ok ? "ok" : "❌";
  const statusStr = t.status ? String(t.status) : "err";
  const latStr = typeof t.ms === "number" ? `${t.ms} мс` : "";
  const parts = [
    `${statusStr} ${icon}`,
    latStr,
    t.usageStr || "",
    t.rl || "",
    formatAgeShort(t.at),
  ].filter(Boolean);
  const errTail = !t.ok && t.err ? ` (${safeInlineCode(t.err, 60)})` : "";
  return `  ${prefix}: ${parts.join(" · ")}${errTail}`;
}

function extractRateLimitSummary(headers) {
  if (!headers || typeof headers.get !== "function") return "";
  const out = [];
  const addPair = (label, rem, lim) => {
    if (rem === null && lim === null) return;
    const cleanRem = rem !== null ? String(rem).trim().slice(0, 12) : "?";
    const cleanLim = lim !== null ? `/${String(lim).trim().slice(0, 12)}` : "";
    out.push(`${label} ${cleanRem}${cleanLim}`);
  };
  addPair("req", headers.get("x-ratelimit-remaining-requests"), headers.get("x-ratelimit-limit-requests"));
  addPair("tok", headers.get("x-ratelimit-remaining-tokens"), headers.get("x-ratelimit-limit-tokens"));
  if (out.length === 0) {
    const gRem = headers.get("x-ratelimit-remaining") || headers.get("ratelimit-remaining");
    const gLim = headers.get("x-ratelimit-limit") || headers.get("ratelimit-limit");
    addPair("lim", gRem, gLim);
  }
  const resetReq = headers.get("x-ratelimit-reset-requests");
  if (resetReq && out.length > 0 && resetReq.length <= 16) out.push(`reset ${resetReq}`);
  const retryAfter = headers.get("retry-after");
  if (retryAfter && retryAfter.length <= 12) {
    out.push(`retry ${/^\d+$/.test(retryAfter.trim()) ? `${retryAfter.trim()}s` : retryAfter.trim()}`);
  }
  if (out.length === 0 && typeof headers.entries === "function") {
    for (const [rawKey, rawVal] of headers.entries()) {
      const k = rawKey.toLowerCase();
      if (!/(?:^|[-_])(?:rate[-_]?limit|quota)(?:[-_]|$)/i.test(k)) continue;
      if (!/(remaining|limit|reset)/i.test(k)) continue;
      const v = String(rawVal || "").trim();
      if (!v || v.length > 16 || !/^[\d.a-z:-]+$/i.test(v)) continue;
      const shortName = k.replace(/^x-/, "").replace(/ratelimit-/, "rl-").slice(0, 18);
      out.push(`${shortName}=${v}`);
      if (out.length >= 3) break;
    }
  }
  return out.length > 0 ? `RL: ${out.join(", ")}` : "";
}

function extractApiDefaultName(rawUrl) {
  try {
    const host = new URL(rawUrl).hostname.toLowerCase();
    if (/\.(workers|pages)\.dev$/i.test(host) || /\.trycloudflare\.com$/i.test(host)) {
      return sanitizeApiAlias(host.split(".")[0]) || "api";
    }
    const stripped = host.replace(/^(?:www|api|api-inference|inference|openai|router|gateway|llm)\./i, "");
    const labels = stripped.split(".").filter(Boolean);
    if (labels.length >= 3 && /^(co|com|net|org)$/i.test(labels[labels.length - 2])) {
      return sanitizeApiAlias(labels[labels.length - 3]) || "api";
    }
    return sanitizeApiAlias(labels.length >= 2 ? labels[labels.length - 2] : labels[0]) || "api";
  } catch {
    return "api";
  }
}

async function getCustomApiRegistry(env, scopeKey) {
  if (!env.CHAT_KV) return {};
  let map = {};
  const rawMap = await env.CHAT_KV.get(`custom_apis:${scopeKey}`);
  if (rawMap) {
    try {
      const parsed = JSON.parse(rawMap);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) map = parsed;
    } catch {}
  }
  // Обратная совместимость: подхватываем старый одиночный custom_api:...
  if (Object.keys(map).length === 0) {
    const rawLegacy = await env.CHAT_KV.get(`custom_api:${scopeKey}`);
    if (rawLegacy) {
      try {
        const leg = JSON.parse(rawLegacy);
        if (leg?.url && leg?.key) {
          const alias = extractApiDefaultName(leg.url);
          map[alias] = {
            url: leg.url,
            key: leg.key,
            ...(leg.defaultModel ? { defaultModel: leg.defaultModel } : {}),
          };
        }
      } catch {}
    }
  }
  return map;
}

async function saveCustomApiRegistry(env, scopeKey, map) {
  if (!env.CHAT_KV) return;
  if (!map || Object.keys(map).length === 0) {
    await env.CHAT_KV.delete(`custom_apis:${scopeKey}`);
  } else {
    await env.CHAT_KV.put(`custom_apis:${scopeKey}`, JSON.stringify(map));
  }
  await env.CHAT_KV.delete(`custom_api:${scopeKey}`);
}

async function getMergedCustomApis(env, chatId) {
  if (!env.CHAT_KV) return [];
  const [chatMap, globalMap, activeRaw] = await Promise.all([
    chatId ? getCustomApiRegistry(env, String(chatId)) : Promise.resolve({}),
    getCustomApiRegistry(env, "global"),
    chatId ? env.CHAT_KV.get(`custom_api_active:${chatId}`) : Promise.resolve(null),
  ]);
  const merged = new Map();
  for (const [alias, cfg] of Object.entries(globalMap)) {
    if (cfg?.url && cfg?.key) merged.set(alias, { alias, scope: "global", scopeKey: "global", ...cfg });
  }
  for (const [alias, cfg] of Object.entries(chatMap)) {
    if (cfg?.url && cfg?.key) merged.set(alias, { alias, scope: "чат", scopeKey: String(chatId), ...cfg });
  }
  const items = [...merged.values()];
  if (items.length === 0) return [];
  const preferred = (activeRaw || "").trim().toLowerCase();
  const activeItem =
    items.find((x) => x.alias === preferred) ||
    items.find((x) => x.scope === "чат") ||
    items[0];
  return items.map((item) => ({ ...item, isActive: item.alias === activeItem.alias }));
}

async function getThinkMode(env, chatId) {
  if (!env.CHAT_KV || !chatId) return "auto";
  const raw = (await env.CHAT_KV.get(`think:${chatId}`)) || "auto";
  return /^(on|off|auto)$/i.test(raw) ? raw.toLowerCase() : "auto";
}

function applyThinkBody(body, thinkMode, modelName = "") {
  if (thinkMode === "auto") return body;
  const isOn = thinkMode === "on";
  // Qwen / ModelScope / vLLM / SGLang обычно понимают enable_thinking
  if (/qwen|deepseek|glm|r1/i.test(modelName)) {
    return {
      ...body,
      enable_thinking: isOn,
      chat_template_kwargs: { ...(body.chat_template_kwargs || {}), enable_thinking: isOn },
    };
  }
  // Для прочих OpenAI-совместимых reasoning-моделей
  return {
    ...body,
    reasoning_effort: isOn ? "medium" : "none",
  };
}

async function getCustomApiConfig(env, chatId, preferredAlias = null) {
  const items = await getMergedCustomApis(env, chatId);
  if (items.length === 0) return null;
  if (preferredAlias) {
    const target = preferredAlias.trim().toLowerCase();
    return items.find((x) => x.alias === target) || null;
  }
  return items.find((x) => x.isActive) || items[0];
}

function resolveSlotForModel(modelId, customApis) {
  const ref = parseCustomModelRef(modelId);
  if (!ref || customApis.length === 0) return null;
  if (ref.alias) return customApis.find((a) => a.alias === ref.alias) || null;
  return customApis.find((a) => a.isActive) || customApis[0] || null;
}

async function readModelsCache(env, scopeKey, alias) {
  if (!env.CHAT_KV || !scopeKey || !alias) return null;
  try {
    const raw = await env.CHAT_KV.get(`cmod_cache:${scopeKey}:${alias}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && Array.isArray(parsed.ids) ? parsed : null;
  } catch {
    return null;
  }
}

async function writeModelsCache(env, scopeKey, alias, payload) {
  if (!env.CHAT_KV || !scopeKey || !alias) return;
  try {
    await env.CHAT_KV.put(
      `cmod_cache:${scopeKey}:${alias}`,
      JSON.stringify({
        ts: Date.now(),
        count: payload.count || 0,
        ids: (payload.ids || []).slice(0, 250),
        samples: payload.samples || [],
      }),
      { expirationTtl: CUSTOM_MODELS_CACHE_TTL }
    );
  } catch {}
}

function getApisKeyboard() {
  return [[
    { text: "🔄 Обновить", callback_data: "apis:fresh" },
    { text: "⚡ Тест + RL", callback_data: "apis:test" },
  ]];
}

const UTF8_ENCODER = new TextEncoder();
function utf8ByteLength(str) {
  return UTF8_ENCODER.encode(String(str || "")).length;
}

async function fetchCustomApiPresets(env, chatId, cbPrefix = "set_model:") {
  const apis = (await getMergedCustomApis(env, chatId)).slice(0, 4);
  if (apis.length === 0) return [];
  const perApi = await Promise.all(
    apis.map(async (api) => {
      const cached = await readModelsCache(env, api.scopeKey, api.alias);
      let ids = cached?.ids || [];
      if (!cached) {
        const probe = await probeOpenAiModelsEndpoint(api.url, api.key, 6000, env);
        if (!probe.ok) return [];
        ids = probe.ids || [];
        await writeModelsCache(env, api.scopeKey, api.alias, probe);
      }
      const clean = ids.filter((id) => id && !MODEL_JUNK_RE.test(id));
      const focused = clean.filter((id) =>
        /(qwen4|qwen3\.8|deepseek-v4\.1-flash-\d+|glm-4\.7|omni|vl|audio|whisper)/i.test(id)
      );
      const pool = focused.length > 0 ? focused : clean;
      return pool
        .slice(0, 4)
        .map((id) => ({
          label: `⚡ ${id} (${api.alias})`,
          id: `custom@${api.alias}:${id}`,
        }))
        .filter((item) => utf8ByteLength(`${cbPrefix}${item.id}`) <= 64);
    })
  );
  return perApi.flat().slice(0, 10);
}


async function probeOpenAiModelsEndpoint(rawUrl, apiKey, timeoutMs = 6500, env = null) {
  const modelsUrl = buildModelsEndpoint(rawUrl);
  const headers = apiKey ? { Authorization: `Bearer ${apiKey.trim()}` } : {};
  const t0 = Date.now();
  try {
    const res = await fetchWithTimeout(modelsUrl, { headers }, timeoutMs);
    const ms = Date.now() - t0;
    const rateLimit = extractRateLimitSummary(res.headers);
    if (!res.ok) {
      await res.body?.cancel?.();
      return { ok: false, status: res.status, ms, rateLimit, err: `HTTP ${res.status}` };
    }
    const data = await res.json();
    const list = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
    const sorted = list.filter((m) => m?.id).sort((a, b) => (b.created || 0) - (a.created || 0));
    const ids = sorted.map((m) => String(m.id));
    const samples = pickCleanModelSamples(ids, 3);
    return { ok: true, status: res.status, ms, count: list.length, ids, samples, rateLimit };
  } catch (err) {
    return { ok: false, ms: Date.now() - t0, err: safeInlineCode(maskSecrets(env || {}, err, [apiKey]), 60) };
  }
}

async function probeGoogleApiStatus(env, routeModels = []) {
  if (!hasValidGoogleKey(env)) return "не задан";
  const t0 = Date.now();
  try {
    const res = await fetchWithTimeout(
      "https://generativelanguage.googleapis.com/v1beta/models?pageSize=200",
      { headers: { "x-goog-api-key": env.GEMINI_API_KEY.trim() } },
      4500
    );
    const ms = Date.now() - t0;
    if (!res.ok) {
      await res.body?.cancel?.();
      return `❌ HTTP ${res.status} (${ms} мс)`;
    }
    const data = await res.json();
    const ids = (Array.isArray(data?.models) ? data.models : [])
      .map((m) => String(m?.name || "").replace(/^models\//, ""))
      .filter(Boolean);
    const rl = extractRateLimitSummary(res.headers);
    const googleRoutes = routeModels.filter((r) => r.id && shouldUseGoogleDirect(env, r.id));
    let routeNote = "";
    if (googleRoutes.length > 0) {
      const missing = googleRoutes.filter((r) => !ids.includes(r.id));
      routeNote = missing.length === 0
        ? " · маршруты ок"
        : ` · ⚠️ нет: ${missing.map((r) => `${r.role} \`${safeInlineCode(r.id, 30)}\``).join(", ")}`;
    }
    const countLabel = `${ids.length}${data?.nextPageToken ? "+" : ""} мод.`;
    const lines = [
      `✅ онлайн (${ms} мс · ${countLabel}${routeNote}${rl ? ` · ${rl}` : ""})`,
      "  RPM/RPD Google по ключу не отдаёт",
    ];
    return lines.join("\n");
  } catch (err) {
    return `❌ сбой (${safeInlineCode(maskSecrets(env, err), 60)})`;
  }
}

async function fetchOpenRouterKeyStatus(env) {
  if (!env.OPENROUTER_API_KEY) return { text: "не задан", ok: false, canSpendPaid: false };
  const headers = { Authorization: `Bearer ${env.OPENROUTER_API_KEY.trim()}` };
  const t0 = Date.now();
  const [keySettled, credSettled] = await Promise.allSettled([
    fetchWithTimeout("https://openrouter.ai/api/v1/auth/key", { headers }, 4500),
    fetchWithTimeout("https://openrouter.ai/api/v1/credits", { headers }, 4500),
  ]);
  const ms = Date.now() - t0;
  if (keySettled.status !== "fulfilled") {
    if (credSettled.status === "fulfilled") await credSettled.value.body?.cancel?.();
    return {
      text: `❌ сбой (${safeInlineCode(maskSecrets(env, keySettled.reason), 60)})`,
      ok: false,
      canSpendPaid: false,
    };
  }
  const keyRes = keySettled.value;
  if (!keyRes.ok) {
    await keyRes.body?.cancel?.();
    if (credSettled.status === "fulfilled") await credSettled.value.body?.cancel?.();
    return { text: `❌ HTTP ${keyRes.status} (${ms} мс)`, ok: false, canSpendPaid: false };
  }
  let d = {};
  try { d = (await keyRes.json())?.data || {}; } catch {}
  const tier = d.is_free_tier ? "Free tier" : "Paid";
  const keyLabel = d.label ? ` · ${safeInlineCode(d.label, 28)}` : "";
  const lines = [`✅ онлайн (${ms} мс · ${tier}${keyLabel})`];

  const spend = [];
  if (typeof d.usage === "number") spend.push(`всего $${d.usage.toFixed(4)}`);
  if (typeof d.usage_daily === "number") spend.push(`день $${d.usage_daily.toFixed(4)}`);
  if (typeof d.usage_weekly === "number") spend.push(`нед $${d.usage_weekly.toFixed(4)}`);
  if (typeof d.usage_monthly === "number") spend.push(`мес $${d.usage_monthly.toFixed(4)}`);
  if (spend.length > 0) lines.push(`  расход: ${spend.join(" · ")}`);

  let walletLeft = null;
  if (credSettled.status === "fulfilled") {
    if (credSettled.value.ok) {
      try {
        const c = (await credSettled.value.json())?.data || {};
        if (typeof c.total_credits === "number" && typeof c.total_usage === "number") {
          walletLeft = Math.max(0, c.total_credits - c.total_usage);
          const freeOnly = walletLeft <= 0 ? " (только :free)" : "";
          lines.push(`  баланс аккаунта: $${walletLeft.toFixed(4)} из $${c.total_credits.toFixed(2)}${freeOnly}`);
        }
      } catch {}
    } else {
      await credSettled.value.body?.cancel?.();
    }
  }

  if (typeof d.limit === "number") {
    const resetTag = d.limit_reset ? `, сброс: ${d.limit_reset}` : "";
    if (walletLeft !== null && walletLeft <= 0) {
      lines.push(`  потолок ключа: $${d.limit.toFixed(2)}${resetTag}`);
    } else {
      const rem =
        typeof d.limit_remaining === "number"
          ? d.limit_remaining
          : typeof d.usage === "number"
          ? Math.max(0, d.limit - d.usage)
          : null;
      lines.push(`  лимит ключа: $${d.limit.toFixed(2)}${rem !== null ? ` (ост. $${rem.toFixed(4)})` : ""}${resetTag}`);
    }
  }

  const rl = extractRateLimitSummary(keyRes.headers);
  if (rl) lines.push(`  ${rl}`);
  return {
    text: lines.join("\n"),
    ok: true,
    canSpendPaid: walletLeft !== null ? walletLeft > 0 : !d.is_free_tier,
  };
}


async function testCustomApiInference(env, api, testModel) {
  if (!api?.url || !api?.key || !testModel) return null;
  const endpoint = normalizeLocalEndpoint(api.url);
  const teleKey = `custom:${api.scopeKey}:${api.alias}`;
  const maskErr = (val) => maskSecrets(env, val, [api.key]);
  const t0 = Date.now();
  try {
    const res = await fetchWithTimeout(
      endpoint,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${api.key.trim()}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: testModel, messages: [{ role: "user", content: "ok" }], max_tokens: 8 }),
      },
      8000
    );
    const ms = Date.now() - t0;
    const rl = extractRateLimitSummary(res.headers);
    let data = {};
    try { data = await res.json(); } catch {}
    const err = !res.ok ? safeInlineCode(maskErr(data?.error?.message || data?.error || `HTTP ${res.status}`), 80) : "";
    const usageStr = formatUsageTokens(data?.usage);
    recordApiTelemetry(teleKey, { ok: res.ok, status: res.status, ms, model: testModel, rl, usageStr, err });
    return { ok: res.ok, status: res.status, ms, model: testModel, rl, usageStr, err };
  } catch (err) {
    const ms = Date.now() - t0;
    const eMsg = safeInlineCode(maskErr(err), 80);
    recordApiTelemetry(teleKey, { ok: false, status: 0, ms, model: testModel, rl: "", usageStr: "", err: eMsg });
    return { ok: false, status: 0, ms, model: testModel, rl: "", usageStr: "", err: eMsg };
  }
}

async function testGoogleInference(env, activeModel) {
  if (!hasValidGoogleKey(env)) return null;
  const testModel = activeModel && shouldUseGoogleDirect(env, activeModel) ? activeModel : CONFIG.DEFAULT_MODEL_GOOGLE;
  const t0 = Date.now();
  try {
    const res = await fetchWithTimeout(
      `https://generativelanguage.googleapis.com/v1beta/models/${testModel}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY.trim() },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "ok" }] }], generationConfig: { maxOutputTokens: 8 } }),
      },
      8000
    );
    const ms = Date.now() - t0;
    const rl = extractRateLimitSummary(res.headers);
    let data = {};
    try { data = await res.json(); } catch {}
    const err = !res.ok ? safeInlineCode(maskSecrets(env, data?.error?.message || `HTTP ${res.status}`), 80) : "";
    const usageStr = formatUsageTokens(data?.usageMetadata);
    recordApiTelemetry("google", { ok: res.ok, status: res.status, ms, model: testModel, rl, usageStr, err });
    return { ok: res.ok, status: res.status, ms, model: testModel, rl, usageStr, err };
  } catch (err) {
    const ms = Date.now() - t0;
    const eMsg = safeInlineCode(maskSecrets(env, err), 80);
    recordApiTelemetry("google", { ok: false, status: 0, ms, model: testModel, rl: "", usageStr: "", err: eMsg });
    return { ok: false, status: 0, ms, model: testModel, rl: "", usageStr: "", err: eMsg };
  }
}

async function testOpenRouterInference(env, activeModel, canSpendPaid) {
  if (!env.OPENROUTER_API_KEY) return null;
  const preferred =
    activeModel && !/^(local|cf|custom(?:@[a-z0-9_-]+)?):/i.test(activeModel) && !shouldUseGoogleDirect(env, activeModel)
      ? activeModel
      : CONFIG.DEFAULT_MODEL_OPENROUTER;
  const isFree = /:free$/i.test(preferred) || preferred === "openrouter/free";
  const testModel = !canSpendPaid && !isFree ? CONFIG.DEFAULT_MODEL_OPENROUTER : preferred;
  const orModel = !testModel.includes("/") && /^(gemini|gemma)-/i.test(testModel) ? `google/${testModel}` : testModel;
  const t0 = Date.now();
  try {
    const res = await fetchWithTimeout(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: { Authorization: `Bearer ${env.OPENROUTER_API_KEY.trim()}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: orModel, messages: [{ role: "user", content: "ok" }], max_tokens: 8 }),
      },
      8000
    );
    const ms = Date.now() - t0;
    const rl = extractRateLimitSummary(res.headers);
    let data = {};
    try { data = await res.json(); } catch {}
    const err = !res.ok ? safeInlineCode(maskSecrets(env, data?.error?.message || `HTTP ${res.status}`), 80) : "";
    const usageStr = formatUsageTokens(data?.usage);
    recordApiTelemetry("openrouter", { ok: res.ok, status: res.status, ms, model: orModel, rl, usageStr, err });
    return { ok: res.ok, status: res.status, ms, model: orModel, rl, usageStr, err };
  } catch (err) {
    const ms = Date.now() - t0;
    const eMsg = safeInlineCode(maskSecrets(env, err), 80);
    recordApiTelemetry("openrouter", { ok: false, status: 0, ms, model: orModel, rl: "", usageStr: "", err: eMsg });
    return { ok: false, status: 0, ms, model: orModel, rl: "", usageStr: "", err: eMsg };
  }
}

function formatPingLine(res) {
  if (!res) return "";
  const icon = res.ok ? "✅" : "❌";
  const parts = [
    `${icon} ${res.status || "err"}`,
    `${res.ms} мс`,
    res.usageStr || "",
    res.rl || "",
  ].filter(Boolean);
  const errTail = !res.ok && res.err ? ` (${res.err})` : "";
  return `  тест (\`${safeInlineCode(res.model, 36)}\`): ${parts.join(" · ")}${errTail}`;
}

function sanitizeUrlForDisplay(rawUrl) {
  try {
    const u = new URL(String(rawUrl || "").trim());
    u.username = "";
    u.password = "";
    u.search = "";
    u.hash = "";
    return u.toString().replace(/\/$/, "");
  } catch {
    return "(invalid URL)";
  }
}

async function buildApisStatusReport(env, chatId, options = {}) {
  const mode = options.mode || "status"; // status | fresh | test
  const isOwner = Boolean(options.isOwner);
  const isTest = mode === "test";
  const defaultModel = hasValidGoogleKey(env) ? CONFIG.DEFAULT_MODEL_GOOGLE : CONFIG.DEFAULT_MODEL_OPENROUTER;

  const [allCustomApis, chatLocalUrl, localUrl, kvModel, kvImg, kvAud, kvVid] = await Promise.all([
    getMergedCustomApis(env, chatId),
    env.CHAT_KV ? env.CHAT_KV.get(`local_url:${chatId}`) : Promise.resolve(null),
    getEffectiveLocalUrl(env, chatId),
    env.CHAT_KV ? env.CHAT_KV.get(`model:${chatId}`) : Promise.resolve(null),
    env.CHAT_KV ? env.CHAT_KV.get(`image_model:${chatId}`) : Promise.resolve(null),
    env.CHAT_KV ? env.CHAT_KV.get(`audio_model:${chatId}`) : Promise.resolve(null),
    env.CHAT_KV ? env.CHAT_KV.get(`video_model:${chatId}`) : Promise.resolve(null),
  ]);

  const customApis = allCustomApis.filter((api) => isOwner || api.scope === "чат");
  const visibleLocalUrl = isOwner ? localUrl : (chatLocalUrl || "").trim();

  const activeModel = (kvModel || env.MODEL || defaultModel).trim();
  const imgCfg = (kvImg || env.IMAGE_MODEL || "").trim();
  const audCfg = (kvAud || env.AUDIO_MODEL || "").trim();
  const vidCfg = (kvVid || env.VIDEO_MODEL || "").trim();

  const routeList = [
    { role: "текст", id: activeModel },
    { role: "фото", id: imgCfg },
    { role: "аудио", id: audCfg },
    { role: "видео", id: vidCfg },
  ];

  const probedApis = customApis.slice(0, 6);
  const [googleStatus, orInfo, localProbe, ...customProbes] = await Promise.all([
    isOwner ? probeGoogleApiStatus(env, routeList) : Promise.resolve("скрыто (только BOT_OWNER_ID)"),
    isOwner
      ? fetchOpenRouterKeyStatus(env)
      : Promise.resolve({ text: "скрыто (только BOT_OWNER_ID)", ok: false, canSpendPaid: false }),
    visibleLocalUrl
      ? probeOpenAiModelsEndpoint(visibleLocalUrl, isOwner ? (env.LOCAL_API_KEY || "sk-no-key-required") : "", 3500, env)
      : Promise.resolve(null),
    ...probedApis.map((api) => probeOpenAiModelsEndpoint(api.url, api.key, 6500, env)),
  ]);

  await Promise.all(
    probedApis.map(async (api, idx) => {
      const probe = customProbes[idx];
      if (!probe?.ok) return;
      const existing = mode === "fresh" ? null : await readModelsCache(env, api.scopeKey, api.alias);
      if (!existing || Date.now() - (existing.ts || 0) > CUSTOM_MODELS_REFRESH_AFTER_MS) {
        await writeModelsCache(env, api.scopeKey, api.alias, probe);
      }
    })
  );

  let gTest = null;
  let orTest = null;
  let customTests = [];
  if (isTest) {
    const testApis = probedApis.slice(0, 4);
    [gTest, orTest, ...customTests] = await Promise.all([
      isOwner ? testGoogleInference(env, activeModel) : Promise.resolve(null),
      isOwner ? testOpenRouterInference(env, activeModel, orInfo.canSpendPaid) : Promise.resolve(null),
      ...testApis.map((api, idx) => {
        const probe = customProbes[idx];
        const routeMatch = routeList.find((r) => {
          const ref = parseCustomModelRef(r.id);
          return ref && resolveSlotForModel(r.id, allCustomApis)?.alias === api.alias && ref.modelName && ref.modelName !== "default";
        });
        const targetModel = api.defaultModel || (routeMatch ? parseCustomModelRef(routeMatch.id).modelName : "") || probe?.samples?.[0] || "";
        return targetModel ? testCustomApiInference(env, api, targetModel) : Promise.resolve(null);
      }),
    ]);
  }

  const probeByAlias = new Map();
  probedApis.forEach((api, idx) => probeByAlias.set(api.alias, customProbes[idx]));

  const formatRoute = (role, id, fallbackText) => {
    if (!id) return fallbackText;
    const ref = parseCustomModelRef(id);
    if (!ref) return `\`${safeInlineCode(id, 48)}\``;
    const slot = resolveSlotForModel(id, allCustomApis);
    if (!slot) return `\`${safeInlineCode(id, 44)}\` ⚠️ слот не найден`;
    if (slot.scope === "global" && !isOwner) return `\`${safeInlineCode(id, 48)}\` (глобальный слот)`;
    const p = probeByAlias.get(slot.alias);
    const modelName = ref.modelName === "default" ? (slot.defaultModel || "") : ref.modelName;
    const existMark = p?.ok && p.ids?.length > 0 && modelName
      ? (p.ids.includes(modelName) ? "" : " ⚠️ нет в /models")
      : "";
    const arrow = ref.alias ? "" : ` → \`${slot.alias}\``;
    return `\`${safeInlineCode(id, 48)}\`${arrow}${existMark}`;
  };

  const hasBareCustom = routeList.some((r) => {
    const ref = parseCustomModelRef(r.id);
    return Boolean(ref && !ref.alias);
  });

  const localLine = !visibleLocalUrl
    ? (!isOwner && localUrl ? "глобальный (URL скрыт)" : "не задан (/localurl)")
    : localProbe?.ok
    ? `✅ онлайн (${localProbe.ms} мс · ${localProbe.count} мод.) — ${sanitizeUrlForDisplay(visibleLocalUrl)}`
    : `❌ недоступен (${localProbe?.err || "ошибка"}) — ${sanitizeUrlForDisplay(visibleLocalUrl)}`;

  const ownerConfigured = Boolean(env?.BOT_OWNER_ID && String(env.BOT_OWNER_ID).trim());
  const fallbackModel = getCloudFallbackModel(env);

  const lines = [
    isTest ? "⚡ Диагностика API + тест генерации:" : "📊 Статус API и маршруты:",
    "",
    "Активно в этом чате:",
    `• текст: ${formatRoute("текст", activeModel, "по умолчанию")}`,
    `• фото: ${formatRoute("фото", imgCfg, "по /model")}`,
    `• аудио: ${formatRoute("аудио", audCfg, "авто")}`,
    `• видео: ${formatRoute("видео", vidCfg, "авто")}`,
    `• фолбэк: \`${safeInlineCode(fallbackModel, 38)}\` · BOT_OWNER_ID: ${ownerConfigured ? "ок" : "⚠️ не задан"}`,
  ];

  if (customApis.length > 1 && hasBareCustom) {
    lines.push("⚠️ Несколько слотов, а маршрут использует `custom:` без `@alias` — лучше `/model custom@имя:...`");
  }

  lines.push(
    "",
    "Провайдеры (env):",
    `• Google AI Studio: ${googleStatus}`,
    ...(isOwner && isTest && gTest ? [formatPingLine(gTest)] : isOwner && formatApiTelemetryLine("google") ? [formatApiTelemetryLine("google")] : []),
    `• OpenRouter: ${orInfo.text}`,
    ...(isOwner && isTest && orTest ? [formatPingLine(orTest)] : isOwner && formatApiTelemetryLine("openrouter") ? [formatApiTelemetryLine("openrouter")] : []),
    `• Cloudflare Workers AI: ${env.AI ? "подключён" : "не привязан"}`,
    `• Tavily Search: ${isOwner ? (env.TAVILY_API_KEY ? "задан" : "не задан (DDG/RSS)") : "скрыто"}`,
    `• Local LLM: ${localLine}`,
    "",
    `Custom API (${customApis.length}${!isOwner && allCustomApis.length > customApis.length ? `, глобальные скрыты: ${allCustomApis.length - customApis.length}` : ""}):`
  );

  if (customApis.length === 0) {
    lines.push("• Пока пусто.");
  } else {
    const keyTags = await Promise.all(customApis.map((api) => getKeyFingerprint(api.key)));
    customApis.forEach((api, idx) => {
      const mark = api.isActive ? "✅ " : "• ";
      const probe = customProbes[idx];
      const usedBy = routeList
        .filter((r) => resolveSlotForModel(r.id, allCustomApis)?.alias === api.alias)
        .map((r) => r.role);
      const usedTag = usedBy.length > 0 ? ` [${usedBy.join(", ")}]` : "";
      const health = !probe
        ? "без пинга (лимит 6)"
        : probe.ok
        ? `онлайн · ${probe.ms} мс · ${probe.count} мод.${probe.rateLimit ? ` · ${probe.rateLimit}` : ""}`
        : `❌ ${probe.err}${probe.rateLimit ? ` · ${probe.rateLimit}` : ""}`;
      lines.push(`${mark}\`${api.alias}\` [${api.scope}]${usedTag} — ${health}`);
      const keyTag = keyTags[idx] ? ` · ключ \`${keyTags[idx]}\`` : "";
      lines.push(`  ${sanitizeUrlForDisplay(api.url)}${keyTag}${api.defaultModel ? ` (дефолт: \`${safeInlineCode(api.defaultModel, 48)}\`)` : ""}`);
      if (probe?.samples?.length > 0) {
        lines.push(`  модели: ${probe.samples.map((m) => `\`${safeInlineCode(m, 44)}\``).join(", ")}`);
        const overflow = probe.samples.filter((m) => utf8ByteLength(`set_model:custom@${api.alias}:${m}`) > 64).length;
        if (overflow > 0) {
          lines.push(`  ⚠️ ${overflow} из ${probe.samples.length} мод. не влезет в кнопки (>64 байт) → \`/customapi${api.scope === "global" ? " global" : ""} rename ${api.alias} ms\``);
        }
      }
      if (isTest && customTests[idx]) {
        lines.push(formatPingLine(customTests[idx]));
      } else {
        const tele = formatApiTelemetryLine(`custom:${api.scopeKey}:${api.alias}`);
        if (tele) lines.push(tele);
      }
      const exModel = api.defaultModel || probe?.samples?.[0] || "имя_модели";
      lines.push(`  вызов: \`/model custom@${api.alias}:${safeInlineCode(exModel, 38)}\``);
    });
  }

  lines.push(
    "",
    "Команды: `/apis fresh` · `/apis test` · `/customapi add|rename|use|del|off`" + (isOwner ? " (или `global ...`)" : "")
  );
  return lines.join("\n");
}


async function callCustomOpenAICompat(env, chatId, customModelName, systemPrompt, messages, mediaData = null, maxOut = CONFIG.MAX_OUTPUT_TOKENS, apiAlias = null) {
  const cfg = await getCustomApiConfig(env, chatId, apiAlias);
  if (!cfg?.url || !cfg?.key) {
    throw new Error(
      `Кастомный API${apiAlias ? ` «${apiAlias}»` : ""} не найден. Добавить: /customapi add имя https://адрес/v1 | ВАШ_КЛЮЧ (список: /apis)`
    );
  }
  const endpoint = normalizeLocalEndpoint(cfg.url);
  await ensureMediaBase64(env, mediaData);
  const mappedMessages = messages.map((m, idx) => {
    if (idx === messages.length - 1 && mediaData) {
      if (mediaData.kind === "image") {
        return {
          role: m.role,
          content: [
            { type: "text", text: m.content },
            { type: "image_url", image_url: { url: `data:${mediaData.mimeType};base64,${mediaData.base64}` } },
          ],
        };
      }
      if (mediaData.kind === "audio") {
        const fmt = mediaData.mimeType.includes("wav")
          ? "wav"
          : mediaData.mimeType.includes("mp3") || mediaData.mimeType.includes("mpeg")
          ? "mp3"
          : mediaData.mimeType.includes("mp4") || mediaData.mimeType.includes("m4a")
          ? "mp4"
          : "ogg";
        return {
          role: m.role,
          content: [
            { type: "text", text: m.content },
            { type: "input_audio", input_audio: { data: mediaData.base64, format: fmt } },
          ],
        };
      }
      if (mediaData.kind === "video" && mediaData.base64) {
        return {
          role: m.role,
          content: [
            { type: "text", text: m.content },
            { type: "video_url", video_url: { url: `data:${mediaData.mimeType};base64,${mediaData.base64}` } },
          ],
        };
      }
    }
    return { role: m.role, content: m.content };
  });
  const apiMessages = [{ role: "system", content: systemPrompt }, ...mappedMessages];
  const modelToUse = customModelName && customModelName !== "default" ? customModelName : cfg.defaultModel || "gpt-4o-mini";
    const teleKey = `custom:${cfg.scopeKey}:${cfg.alias}`;
  const maskErr = (val) => maskSecrets(env, val, [cfg.key]);
  const thinkMode = await getThinkMode(env, chatId);
  const baseBody = { model: modelToUse, messages: apiMessages, max_tokens: maxOut };
  const bodyWithThink = applyThinkBody(baseBody, thinkMode, modelToUse);

  const timeoutMs = Number(env.CUSTOM_LLM_TIMEOUT_MS) > 0
    ? Number(env.CUSTOM_LLM_TIMEOUT_MS)
    : CONFIG.LLM_TIMEOUT_MS;
  const t0 = Date.now();
  let res;
  const doReq = (payload) =>
    fetchWithTimeout(
      endpoint,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${cfg.key.trim()}`, "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
      timeoutMs
    );
  try {
    res = await doReq(bodyWithThink);
    if (res.status === 400 && thinkMode !== "auto") {
      await res.body?.cancel?.();
      res = await doReq(baseBody);
    }
  } catch (netErr) {
    const safeNetErr = maskErr(netErr);
    recordApiTelemetry(teleKey, { ok: false, status: 0, ms: Date.now() - t0, model: modelToUse, rl: "", usageStr: "", err: safeNetErr });
    throw new Error(`Custom API [${cfg.alias}] (${modelToUse}): ${safeNetErr}`);
  }
  const ms = Date.now() - t0;
  const rl = extractRateLimitSummary(res.headers);
  const rawText = await res.text();
  let data;
  try {
    data = JSON.parse(rawText);
  } catch {
    const safeRaw = maskErr(rawText.slice(0, 180));
    recordApiTelemetry(teleKey, { ok: false, status: res.status, ms, model: modelToUse, rl, usageStr: "", err: `не-JSON HTTP ${res.status}` });
    throw new Error(`Custom API [${cfg.alias}] (${modelToUse}): HTTP ${res.status} (не-JSON ответ: ${safeRaw})`);
  }
  const usageStr = formatUsageTokens(data?.usage);
  const content = data?.choices?.[0]?.message?.content;
  if (!res.ok || !content || !content.trim()) {
    const rawReason = data?.error?.message || data?.error || (res.ok ? "пустой ответ" : `HTTP ${res.status}`);
    const safeReason = maskErr(typeof rawReason === "string" ? rawReason : JSON.stringify(rawReason).slice(0, 200));
    recordApiTelemetry(teleKey, { ok: false, status: res.status, ms, model: modelToUse, rl, usageStr, err: safeReason });
    throw new Error(`Custom API [${cfg.alias}] (${modelToUse}): ${safeReason}`);
  }
  recordApiTelemetry(teleKey, { ok: true, status: res.status, ms, model: modelToUse, rl, usageStr, err: "" });
  return content;
}


async function callLLM(env, selectedModel, systemPrompt, messages, mediaData = null, options = {}) {
  const cleanModel = selectedModel.trim();
  const maxOut = await getMaxOutputTokens(env, options.chatId || null);
  const cloudFallbackModel = getCloudFallbackModel(env);
  if (/^cf:/i.test(cleanModel)) {
    const cfModelId = cleanModel.slice("cf:".length).trim();
    try {
      return await callCloudflareWorkersAI(env, cfModelId, systemPrompt, messages, mediaData, maxOut);
    } catch (cfErr) {
      if (/4006|daily free allocation|neurons/i.test(cfErr.message)) {
        const envAudio = (env.AUDIO_MODEL || "").trim();
        const rawTarget = mediaData?.kind === "audio"
          ? ((envAudio && !/^(cf|local|custom(?:@[a-z0-9_-]+)?):/i.test(envAudio))
              ? envAudio
              : (hasValidGoogleKey(env) ? CONFIG.DEFAULT_AUDIO_MODEL_GOOGLE : CONFIG.DEFAULT_AUDIO_MODEL_OPENROUTER))
          : cloudFallbackModel;
        try {
          const { model: fbModel, mediaForApi, contextNote } = await resolveMediaExecution(env, rawTarget, mediaData, options.chatId, { ignoreConfigured: true });
if (/^(cf|local|custom(?:@[a-z0-9_-]+)?):/i.test(fbModel)) {
  throw new Error(`Нет облачного фолбэка для ${fbModel}`);
}
          const fbMessages = contextNote
            ? messages.map((m, i) => (i === messages.length - 1 ? { ...m, content: `${m.content}\n${contextNote}` } : m))
            : messages;
          const fbSystem = systemPrompt || "Transcribe this audio accurately in its original language without adding extra comments.";
          const fbAns = await callCloudLLM(env, fbModel, fbSystem, fbMessages, mediaForApi, maxOut);
          if (options.notifyFallback) {
            const safeCfErr = maskSecrets(env, cfErr.message || "").replace(/[\*\[\]\r\n]+/g, " ").trim().slice(0, 120);
            return `${fbAns}\n\n☁️ *[Workers AI (${cfModelId}) упал (${safeCfErr}) — ответ через ${fbModel}]*`;
          }
          return fbAns;
        } catch (fbErr) {
          throw new Error(`Workers AI (${cfModelId}): ${maskSecrets(env, cfErr)} → фолбэк ${rawTarget}: ${maskSecrets(env, fbErr)}`);
        }
      }
      throw cfErr;
    }
  }

const customRef = parseCustomModelRef(cleanModel);
  if (customRef) {
    try {
      return await callCustomOpenAICompat(
        env,
        options.chatId,
        customRef.modelName,
        systemPrompt,
        messages,
        mediaData,
        maxOut,
        customRef.alias
      );
    } catch (customErr) {
      const errMsg = customErr?.message || "";
      const shouldFallback =
        customErr?.name === "AbortError" ||
        /(таймаут|timeout|timed out|aborted|429|rate[\s_-]*limit|too many requests|quota|overload|inappropriate|DataInspectionFailed|content[\s_-]*filter|\b5\d{2}\b|bad gateway|service unavailable|gateway time|fetch failed|network|econnreset|temporarily)/i.test(errMsg);
      if (shouldFallback && (!mediaData || mediaData.kind === "audio")) {
        const envAudio = (env.AUDIO_MODEL || "").trim();
        const rawTarget = mediaData?.kind === "audio"
          ? ((envAudio && !/^(cf|local|custom(?:@[a-z0-9_-]+)?):/i.test(envAudio))
              ? envAudio
              : (hasValidGoogleKey(env) ? CONFIG.DEFAULT_AUDIO_MODEL_GOOGLE : CONFIG.DEFAULT_AUDIO_MODEL_OPENROUTER))
          : cloudFallbackModel;
        try {
          const { model: fbModel, mediaForApi, contextNote } = await resolveMediaExecution(env, rawTarget, mediaData, options.chatId, { ignoreConfigured: true });
          if (/^(cf|local|custom(?:@[a-z0-9_-]+)?):/i.test(fbModel)) {
            throw new Error(`Нет облачного фолбэка для ${fbModel}`);
          }
          const fbMessages = contextNote
            ? messages.map((m, i) => (i === messages.length - 1 ? { ...m, content: `${m.content}\n${contextNote}` } : m))
            : messages;
          const fbSystem = systemPrompt || "Transcribe this audio accurately in its original language without adding extra comments.";
          const fbAns = await callCloudLLM(env, fbModel, fbSystem, fbMessages, mediaForApi, maxOut);
          if (options.notifyFallback) {
            const safeErr = maskSecrets(env, errMsg).replace(/[\*\[\]\r\n]+/g, " ").trim().slice(0, 120);
            return `${fbAns}\n\n☁️ *[${safeErr} — ответ через ${fbModel}]*`;
          }
          return fbAns;
        } catch (fbErr) {
          throw new Error(`${maskSecrets(env, customErr)} → фолбэк ${rawTarget}: ${maskSecrets(env, fbErr)}`);
        }
      }
      throw customErr;
    }
  }

  if (/^local:/i.test(cleanModel)) {
    const localModelName = cleanModel.slice("local:".length).trim() || "default";
    const localUrl = await getEffectiveLocalUrl(env, options.chatId);
    if (localUrl) {
      try {
        const localTimeoutMs = await getLocalTimeoutMs(env, options.chatId);
        return await callLocalOpenAICompat(env, localUrl, localModelName, systemPrompt, messages, mediaData, maxOut, localTimeoutMs);
      } catch (localErr) {
        try {
          const { model: fbModel, mediaForApi, contextNote } = await resolveMediaExecution(env, cloudFallbackModel, mediaData, options.chatId);
          const fbMessages = contextNote
            ? messages.map((m, i) => (i === messages.length - 1 ? { ...m, content: `${m.content}\n${contextNote}` } : m))
            : messages;
          const fallbackAns = await callCloudLLM(env, fbModel, systemPrompt, fbMessages, mediaForApi, maxOut);
          if (options.notifyFallback) {
            const safeErr = maskSecrets(env, localErr.message || "").replace(/[\*\[\]\r\n]+/g, " ").trim();
            return `${fallbackAns}\n\n☁️ *[Локалка упала (${safeErr}) — ответ через облако: ${fbModel}]*`;
          }
          return fallbackAns;
        } catch (fbErr) {
          throw new Error(`локалка: ${maskSecrets(env, localErr)} | фолбэк: ${maskSecrets(env, fbErr)}`);
        }
      }
    } else {
      const { model: fbModel, mediaForApi, contextNote } = await resolveMediaExecution(env, cloudFallbackModel, mediaData, options.chatId);
      const fbMessages = contextNote
        ? messages.map((m, i) => (i === messages.length - 1 ? { ...m, content: `${m.content}\n${contextNote}` } : m))
        : messages;
      const fallbackAns = await callCloudLLM(env, fbModel, systemPrompt, fbMessages, mediaForApi, maxOut);
      if (options.notifyFallback) {
        return `${fallbackAns}\n\n☁️ *[URL локального туннеля не задан (/localurl) — ответ через облако]*`;
      }
      return fallbackAns;
    }
  }
  return callCloudLLM(env, cleanModel, systemPrompt, messages, mediaData, maxOut);
}

// ─── ЭМБЕДДИНГИ, АВТО-RAG И КОМПРЕССИЯ (Патч 7) ──────────────────────────────
async function getCfEmbedding(env, text) {
  if (!env?.AI || !text) return null;
  try {
    const res = await env.AI.run("@cf/baai/bge-m3", { text: [text.slice(0, CONFIG.EMBEDDING_TEXT_MAX_CHARS)] });
    const vec = res?.data?.[0];
    if (!Array.isArray(vec) || vec.length === 0) return null;
    return vec;
  } catch {
    return null;
  }
}

function quantizeEmbeddingToBase64(vec) {
  if (!Array.isArray(vec) || vec.length === 0) return "";
  let maxAbs = 0;
  for (let i = 0; i < vec.length; i++) {
    const a = Math.abs(vec[i]);
    if (a > maxAbs) maxAbs = a;
  }
  const scale = maxAbs > 0 ? 127 / maxAbs : 0;
  const i8 = new Int8Array(vec.length);
  for (let i = 0; i < vec.length; i++) {
    i8[i] = Math.round(vec[i] * scale);
  }
  return arrayBufferToBase64(i8.buffer);
}

function decodeQuantizedEmbedding(b64) {
  if (!b64 || typeof b64 !== "string") return null;
  try {
    const bin = atob(b64);
    const i8 = new Int8Array(bin.length);
    for (let i = 0; i < bin.length; i++) i8[i] = bin.charCodeAt(i);
    return i8;
  } catch {
    return null;
  }
}

function cosineSimilarity(vecA, vecB) {
  const a = typeof vecA === "string" ? decodeQuantizedEmbedding(vecA) : vecA;
  const b = typeof vecB === "string" ? decodeQuantizedEmbedding(vecB) : vecB;
  if (!a || !b || a.length !== b.length || a.length === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom > 0 ? dot / denom : 0;
}

// Патч 7.3: сохраняем самые свежие реплики при переполнении EMBEDDING_TEXT_MAX_CHARS
async function appendAutoRagChunk(env, chatId, evictedMessages) {
  if (!env.CHAT_KV || !evictedMessages || evictedMessages.length === 0) return;
  const key = `auto_rag:${chatId}`;
  let chunks = [];
  try {
    const raw = await env.CHAT_KV.get(key);
    if (raw) chunks = JSON.parse(raw);
    if (!Array.isArray(chunks)) chunks = [];
  } catch {
    chunks = [];
  }
  const nowInfo = getNowInfo();
  const prevTail = chunks.length > 0
    ? (chunks[chunks.length - 1].text || "").split("\n").slice(-2).join("\n").slice(0, 400)
    : "";
  const freshBlock = evictedMessages
    .map((m) => `${m.role === "assistant" ? "Assistant" : "User"}: ${m.content}`)
    .join("\n");
  const freshBudget = Math.max(500, CONFIG.EMBEDDING_TEXT_MAX_CHARS - (prevTail ? prevTail.length + 1 : 0));
  const clippedFresh = freshBlock.length > freshBudget ? freshBlock.slice(-freshBudget) : freshBlock;
  const textBlock = [prevTail, clippedFresh].filter(Boolean).join("\n");
  const embedding = await getCfEmbedding(env, textBlock);
  const qVec = embedding ? quantizeEmbeddingToBase64(embedding) : "";
  chunks.push({
    dateStr: nowInfo.dateStr,
    timeStr: nowInfo.timeStr,
    ts: nowInfo.ts,
    text: textBlock,
    ...(qVec ? { qVec } : {}),
  });
  await env.CHAT_KV.put(key, JSON.stringify(chunks.slice(-CONFIG.AUTO_RAG_MAX_CHUNKS)), { expirationTtl: CONFIG.TTL_AUTO_RAG });
}

async function compressEvictedHistory(env, chatId, selectedModel, oldSummary, evictedMessages, activeMessages, historyKey = "history") {
  if (!env.CHAT_KV || evictedMessages.length === 0) return;
  if (historyKey !== "history") {
    await env.CHAT_KV.put(`${historyKey}:${chatId}`, JSON.stringify(activeMessages), { expirationTtl: CONFIG.TTL_RAW_HISTORY });
    return;
  }
  await appendAutoRagChunk(env, chatId, evictedMessages);
  const dialogDump = evictedMessages
    .map((m) => `${m.role === "assistant" ? "Assistant" : "User"}: ${m.content}`)
    .join("\n");
  const compressPrompt =
    `You are a chat memory compression module. Merge the existing summary and the new messages into a dense, factual list of key facts, names, topics, and agreements in the conversation's primary language without fluff. Maximum ${CONFIG.COMPRESS_PROMPT_MAX_CHARS} characters.`;
  const userPayload = `Existing summary:\n${oldSummary || "Empty"}\n\nNew messages to merge into memory:\n${dialogDump}`;
  try {
    const newSummary = await callLLM(
      env,
      selectedModel,
      compressPrompt,
      [{ role: "user", content: userPayload }],
      null,
      { chatId, notifyFallback: false }
    );
    await env.CHAT_KV.put(`summary:${chatId}`, newSummary.slice(0, CONFIG.SUMMARY_MAX_CHARS), { expirationTtl: CONFIG.TTL_SUMMARY });
    await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(activeMessages), { expirationTtl: CONFIG.TTL_HISTORY });
  } catch {
    await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(activeMessages), { expirationTtl: CONFIG.TTL_HISTORY });
  }
}

// Смягчение гонки одновременных сообщений в группе (перечитываем свежую историю перед записью)
async function mergeHistoryBeforeWrite(env, chatId, storageKey, fallbackHistory, userItem, assistantItem = null) {
  let latest = fallbackHistory;
  if (env.CHAT_KV) {
    try {
      const rawLatest = await env.CHAT_KV.get(`${storageKey}:${chatId}`);
      if (rawLatest) {
        const parsed = JSON.parse(rawLatest);
        if (Array.isArray(parsed)) latest = parsed;
      }
    } catch {}
  }
  if (userItem && (!userItem.msgId || !latest.some((m) => m.msgId === userItem.msgId && m.role === "user"))) {
    latest.push(userItem);
  }
  if (assistantItem && (!assistantItem.msgId || !latest.some((m) => m.msgId === assistantItem.msgId && m.role === "assistant"))) {
    latest.push(assistantItem);
  }
  return latest;
}

// ─── НАСТРОЙКИ, НАВЫКИ И СЛЕПКИ ПАМЯТИ (Патч 6) ─────────────────────────────
function parseAutoChance(rawVal) {
  if (!rawVal) return 0;
  const num = parseInt(rawVal, 10);
  if (Number.isNaN(num)) return 0;
  return Math.min(100, Math.max(0, num));
}

function parseTriggerNames(rawVal) {
  if (!rawVal) return [];
  return rawVal
    .split(/[,;\n]+/)
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length >= 2);
}

function matchesTriggerName(text, names) {
  if (!text || names.length === 0) return false;
  const low = text.toLowerCase();
  return names.some((name) => {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?:^|[^а-яёa-z0-9_])${escaped}(?:$|[^а-яёa-z0-9_])`, "i").test(low);
  });
}

function parseDurationMs(arg) {
  if (!arg) return CONFIG.MUTE_DEFAULT_MS;
  const clean = arg.trim().toLowerCase();
  if (clean === "off" || clean === "0") return 0;
  const m = clean.match(/^(\d+)\s*(s|sec|с|сек|m|min|м|мин|h|hr|ч|час|d|д|дн)?$/i);
  if (!m) return null;
  const val = parseInt(m[1], 10);
  const unit = (m[2] || "m").toLowerCase();
  if (val <= 0) return 0;
  let mult = 60 * 1000;
  if (unit.startsWith("s") || unit.startsWith("с")) mult = 1000;
  else if (unit.startsWith("h") || unit.startsWith("ч")) mult = 3600 * 1000;
  else if (unit.startsWith("d") || unit.startsWith("д")) mult = 86400 * 1000;
  return Math.min(val * mult, CONFIG.MUTE_MAX_MS);
}

function parseMuteArg(arg) {
  if (!arg) return null;
  const low = arg.trim().toLowerCase();
  if (low === "off" || low === "0" || low === "unmute" || low === "нет" || low === "выкл") return { action: "unmute" };
  if (low === "perm" || low === "forever" || low === "inf" || low === "infinity" || low === "навсегда") {
    return { action: "mute", permanent: true };
  }
  const ms = parseDurationMs(arg);
  if (ms === null) return { action: "invalid" };
  if (ms === 0) return { action: "unmute" };
  return { action: "mute", ms };
}

function formatDurationHuman(ms) {
  const sec = Math.round(ms / 1000);
  if (sec < 60) return `${sec} сек`;
  const min = Math.round(sec / 60);
  if (min < 60) return `${min} мин`;
  const hr = Math.round(min / 60);
  if (hr < 48) return `${hr} ч`;
  return `${Math.round(hr / 24)} дн`;
}

async function getHelpText(env, chatId) {
  if (!env.CHAT_KV) return DEFAULT_HELP_TEXT;
  const custom = await env.CHAT_KV.get(`help:${chatId}`);
  if (custom === "OFF" || custom === "__OFF__") return "";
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

async function saveChatSkills(env, chatId, skills) {
  if (!env.CHAT_KV) return;
  const trimmed = skills.slice(-CONFIG.MAX_SKILLS_PER_CHAT);
  if (trimmed.length === 0) await env.CHAT_KV.delete(`skills:${chatId}`);
  else await env.CHAT_KV.put(`skills:${chatId}`, JSON.stringify(trimmed));
}

function formatSkillsBlock(skills) {
  if (!skills || skills.length === 0) return "";
  return skills
    .map((s, i) => {
      const cleanName = s.name.replace(/[`\r\n]+/g, " ").trim();
      const cleanRule = s.rule.replace(/`/g, "'").replace(/\s*\r?\n\s*/g, " ").trim();
      return `${i + 1}. \`[${cleanName}]: ${cleanRule}\``;
    })
    .join("\n");
}

async function getSavesIndex(env, chatId) {
  if (!env.CHAT_KV) return [];
  const raw = await env.CHAT_KV.get(`saves_idx:${chatId}`);
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function sanitizeSaveLabel(raw, maxLen = CONFIG.SAVE_TITLE_MAX_LEN) {
  const clean = String(raw || "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
  if (!clean) return "";
  return clean.length > maxLen ? `${clean.slice(0, maxLen - 1).trimEnd()}…` : clean;
}

function inferSaveKind(entry) {
  if (entry?.kind) return entry.kind;
  const title = String(entry?.title || "").toLowerCase();
  if (title.includes("перед загрузкой") || title.includes("авто-слепок")) return "auto_preload";
  if (title.includes("автобэкап") || title.includes("ночной") || title.includes("cron")) return "auto_cron";
  return entry?.auto ? "auto_cron" : "manual";
}

function formatSaveIcon(entry) {
  if (entry?.pinned) return "📌";
  const kind = inferSaveKind(entry);
  if (kind === "auto_cron") return "🌙";
  if (kind === "auto_preload") return "🛡";
  return "📝";
}

function formatShortAuthor(userObj) {
  if (!userObj) return "";
  if (userObj.username) return `@${userObj.username}`;
  return String(userObj.first_name || "").trim().slice(0, 24);
}

function formatShortModel(modelId) {
  const clean = String(modelId || "").trim();
  if (!clean) return "";
  const noPrefix = clean.replace(/^(custom|cf|local):/i, "");
  const name = noPrefix.includes("/") ? noPrefix.split("/").pop() : noPrefix;
  return name.slice(0, 24);
}

function buildAutoSaveLabel(history = [], summary = "") {
  const summaryLine = String(summary || "")
    .split("\n")
    .map((line) => line.replace(/^[-•*\d.)\s]+/, "").trim())
    .find((line) => line.length >= 6);
  if (summaryLine) return sanitizeSaveLabel(summaryLine, 42);
  for (let i = history.length - 1; i >= 0; i--) {
    const item = history[i];
    if (item?.role === "user" && item?.content) {
      if (/^\[Система:/i.test(item.content)) continue;
      const cleaned = item.content.replace(/^\[[^\]]+\]:\s*/, "");
      if (cleaned.length >= 3) return sanitizeSaveLabel(cleaned, 42);
    }
  }
  return "";
}

function formatSaveEntryLine(entry, index) {
  const icon = formatSaveIcon(entry);
  const label = sanitizeSaveLabel(entry?.title || "Без названия", CONFIG.SAVE_TITLE_MAX_LEN);
  const meta = [`${entry?.msgCount ?? 0} сообщ.`];
  if (entry?.author) meta.push(entry.author);
  if (entry?.model) meta.push(formatShortModel(entry.model));
  return `${index + 1}. ${icon} [${entry.dateStr} ${entry.timeStr}] «${label}» (${meta.join(" · ")})`;
}

function formatSaveButtonLabel(entry, prefix = "") {
  const icon = formatSaveIcon(entry);
  const title = sanitizeSaveLabel(stripHtmlTagsPlain(entry?.title || "Без названия"), 28);
  const head = prefix ? `${prefix} ${icon}` : icon;
  return `${head} [${entry.dateStr} ${entry.timeStr}] ${title}`;
}

function buildSavesKeyboard(idx, mode, page = 0, pageSize = 10) {
  const isDel = mode === "del";
  const prefix = isDel ? "🗑" : "📂";
  const cbPrefix = isDel ? "del_snap" : "load_snap";
  const ordered = [
    ...idx.filter((s) => s.pinned).reverse(),
    ...idx.filter((s) => !s.pinned).reverse(),
  ];
  const totalPages = Math.max(1, Math.ceil(ordered.length / pageSize));
  const safePage = Math.min(Math.max(0, page), totalPages - 1);
  const slice = ordered.slice(safePage * pageSize, (safePage + 1) * pageSize);
  const rows = slice.map((s) => [{ text: formatSaveButtonLabel(s, prefix), callback_data: `${cbPrefix}:${s.id}` }]);
  if (totalPages > 1) {
    const nav = [];
    if (safePage > 0) nav.push({ text: "◀️", callback_data: `saves_pg:${mode}:${safePage - 1}` });
    nav.push({ text: `${safePage + 1}/${totalPages}`, callback_data: "saves_pg:noop" });
    if (safePage < totalPages - 1) nav.push({ text: "▶️", callback_data: `saves_pg:${mode}:${safePage + 1}` });
    rows.push(nav);
  }
  return rows;
}

// Патч 6.2: Write-Then-Index, Evict-After-Index, реальная model, sourceSlotId и надёжный slotId
async function saveChatSnapshot(env, chatId, titleArg, options = {}) {
  const opts =
    typeof options === "boolean"
      ? { isAuto: options, kind: options ? "auto_cron" : "manual" }
      : options || {};
  const kind = opts.kind || (opts.isAuto ? "auto_cron" : "manual");
  const isAuto = kind !== "manual";
  const author = sanitizeSaveLabel(opts.author || "", 28);
  const pinned = Boolean(opts.pinned);

  const nowInfo = getNowInfo();
  const idx = await getSavesIndex(env, chatId);
  const isAutoEntry = (s) => inferSaveKind(s) !== "manual";
  const evictedIds = [];

  if (isAuto) {
    const autoCount = idx.filter(isAutoEntry).length;
    const autoCap = Math.floor(CONFIG.MAX_SAVES_PER_CHAT / 2);
    if (autoCount >= autoCap) {
      const oldestAuto = idx.findIndex((s) => !s.pinned && isAutoEntry(s));
      if (oldestAuto !== -1) {
        const [removed] = idx.splice(oldestAuto, 1);
        if (removed?.id) evictedIds.push(removed.id);
      }
    }
  }
  while (idx.length >= CONFIG.MAX_SAVES_PER_CHAT) {
    const oldestAuto = idx.findIndex((s) => !s.pinned && isAutoEntry(s));
    if (isAuto && oldestAuto === -1) return null;
    const removeAt = oldestAuto !== -1 ? oldestAuto : idx.findIndex((s) => !s.pinned);
    if (removeAt === -1) return { error: "all_pinned" };
    const [removed] = idx.splice(removeAt, 1);
    if (removed?.id) evictedIds.push(removed.id);
  }

  const pref = opts.prefetched || {};
  const [rawHist, summary, prompt, skills, muteAdmin, names, model, videoModel, audioModel, imageModel, budget, maxout, auto, selfedit, think] = await Promise.all([
    pref.rawHist !== undefined ? Promise.resolve(pref.rawHist) : env.CHAT_KV.get(`history:${chatId}`),
    pref.summary !== undefined ? Promise.resolve(pref.summary) : env.CHAT_KV.get(`summary:${chatId}`),
    env.CHAT_KV.get(`prompt:${chatId}`),
    getChatSkills(env, chatId),
    env.CHAT_KV.get(`mute_admin:${chatId}`),
    env.CHAT_KV.get(`names:${chatId}`),
    env.CHAT_KV.get(`model:${chatId}`),
    env.CHAT_KV.get(`video_model:${chatId}`),
    env.CHAT_KV.get(`audio_model:${chatId}`),
    env.CHAT_KV.get(`image_model:${chatId}`),
    env.CHAT_KV.get(`budget:${chatId}`),
    env.CHAT_KV.get(`maxout:${chatId}`),
    env.CHAT_KV.get(`auto:${chatId}`),
    env.CHAT_KV.get(`selfedit:${chatId}`),
    env.CHAT_KV.get(`think:${chatId}`),
  ]);


  let history = [];
  try { if (rawHist) history = JSON.parse(rawHist); } catch {}

  const autoLabel = !titleArg ? buildAutoSaveLabel(history, summary) : "";
  const cleanTitle = sanitizeSaveLabel(titleArg || autoLabel || `Снимок ${nowInfo.timeStr}`, CONFIG.SAVE_TITLE_MAX_LEN);
  const slotId = crypto.randomUUID?.().slice(0, 8) || (Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
  const effectiveModel = opts.model || model || "";

  const payload = {
    id: slotId,
    title: cleanTitle,
    kind,
    ...(author ? { author } : {}),
    ...(pinned ? { pinned: true } : {}),
    ...(isAuto ? { auto: true } : {}),
    ...(opts.sourceSlotId ? { sourceSlotId: opts.sourceSlotId } : {}),
    dateStr: nowInfo.dateStr,
    timeStr: nowInfo.timeStr,
    createdAt: nowInfo.ts,
    history,
    summary: summary || "",
    prompt: prompt || "",
    skills,
    muteAdmin: muteAdmin || "",
    names: names || "",
    model: effectiveModel,
    videoModel: videoModel || "",
    audioModel: audioModel || "",
    imageModel: imageModel || "",
    budget: budget || "",
    maxout: maxout || "",
    auto: auto || "",
    selfedit: selfedit || "",
    think: think || "",
  };


  await env.CHAT_KV.put(`save:${chatId}:${slotId}`, JSON.stringify(payload));
  idx.push({
    id: slotId,
    title: cleanTitle,
    kind,
    ...(author ? { author } : {}),
    ...(pinned ? { pinned: true } : {}),
    ...(effectiveModel ? { model: effectiveModel } : {}),
    ...(opts.sourceSlotId ? { sourceSlotId: opts.sourceSlotId } : {}),
    dateStr: nowInfo.dateStr,
    timeStr: nowInfo.timeStr,
    createdAt: nowInfo.ts,
    msgCount: history.length,
    ...(isAuto ? { auto: true } : {}),
  });
  await env.CHAT_KV.put(`saves_idx:${chatId}`, JSON.stringify(idx));
  if (evictedIds.length > 0) {
    await Promise.allSettled(evictedIds.map((id) => env.CHAT_KV.delete(`save:${chatId}:${id}`)));
  }

  return {
    slotId,
    title: cleanTitle,
    kind,
    author,
    pinned,
    model: effectiveModel,
    dateStr: nowInfo.dateStr,
    timeStr: nowInfo.timeStr,
    msgCount: history.length,
  };
}

// Патч 6.3: проверка структуры, защита от двойного клика (10 сек) и уведомление при all_pinned
async function restoreChatSnapshot(env, chatId, snap) {
  if (!snap || typeof snap !== "object" || !Array.isArray(snap.history)) {
    return { ok: false, error: "corrupt" };
  }

  const idx = await getSavesIndex(env, chatId);
  const nowTs = Date.now();
  const recentPreload = idx.find(
    (x) =>
      inferSaveKind(x) === "auto_preload" &&
      snap.id &&
      x.sourceSlotId === snap.id &&
      nowTs - (x.createdAt || 0) < 10000
  );
  let backupWarn = "";
  if (!recentPreload) {
    const preloadTitle = `Перед загрузкой: ${sanitizeSaveLabel(snap.title || "снимок", 35)}`;
    const backup = await saveChatSnapshot(env, chatId, preloadTitle, {
      kind: "auto_preload",
      sourceSlotId: snap.id || null,
    });
    if (!backup) {
      backupWarn = `\n⚠️ Страховочный слепок не создан (все ${CONFIG.MAX_SAVES_PER_CHAT} слотов заняты ручными или закреплёнными 📌).`;
    } else if (backup.error === "all_pinned") {
      backupWarn = `\n⚠️ Страховочный слепок не создан (все ${CONFIG.MAX_SAVES_PER_CHAT} слотов закреплены 📌).`;
    }
  }

  await Promise.all([
    env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(snap.history), { expirationTtl: CONFIG.TTL_HISTORY }),
    env.CHAT_KV.delete(`rawmode:${chatId}`),
    env.CHAT_KV.delete(`raw_history:${chatId}`),
    env.CHAT_KV.delete(`auto_rag:${chatId}`),
  ]);
  if (snap.summary) await env.CHAT_KV.put(`summary:${chatId}`, snap.summary, { expirationTtl: CONFIG.TTL_SUMMARY });
  else await env.CHAT_KV.delete(`summary:${chatId}`);
  if (snap.prompt) await env.CHAT_KV.put(`prompt:${chatId}`, snap.prompt);
  else await env.CHAT_KV.delete(`prompt:${chatId}`);
  if (Array.isArray(snap.skills)) await saveChatSkills(env, chatId, snap.skills);

  const kvFields = [
    ["mute_admin", snap.muteAdmin],
    ["names", snap.names],
    ["model", snap.model],
    ["video_model", snap.videoModel],
    ["audio_model", snap.audioModel],
    ["image_model", snap.imageModel],
    ["budget", snap.budget],
    ["maxout", snap.maxout],
    ["auto", snap.auto],
    ["selfedit", snap.selfedit],
    ["think", snap.think],
  ];
  for (const [prefix, val] of kvFields) {
    if (val) await env.CHAT_KV.put(`${prefix}:${chatId}`, String(val));
    else if (val === "") await env.CHAT_KV.delete(`${prefix}:${chatId}`);
  }
  return { ok: true, backupWarn };
}

function findSaveEntry(idx, query) {
  if (!query || idx.length === 0) return null;
  const q = query.trim().toLowerCase().replace(/^#/, "");
  if (/^\d+$/.test(q)) {
    const num = parseInt(q, 10);
    if (num >= 1 && num <= idx.length) return idx[num - 1];
  }
  return (
    idx.find((s) => s.id.toLowerCase() === q) ||
    idx.find((s) => s.title.toLowerCase() === q) ||
    idx.find((s) => s.dateStr.toLowerCase().includes(q)) ||
    idx.find((s) => s.title.toLowerCase().includes(q)) ||
    null
  );
}

// ─── ГИБРИДНЫЙ RAG ПО АРХИВАМ (Патч 7.4) ────────────────────────────────────
function stemWord(word) {
  if (word.length >= 7) return word.slice(0, -2);
  if (word.length >= 5) return word.slice(0, -1);
  return word;
}

const RAG_STOP_WORDS = new Set([
  "привет", "пока", "спасибо", "хорошо", "понятно", "ладно", "давай", "можно",
  "нужно", "какой", "какая", "какие", "когда", "почему", "зачем", "чтобы",
  "просто", "очень", "только", "вообще", "сейчас", "здесь", "потом", "теперь",
  "hello", "thanks", "okay", "please", "what", "when", "where", "which", "about",
]);

function extractQueryStems(queryText) {
  const words = (queryText || "")
    .toLowerCase()
    .replace(/[^а-яёa-z0-9\s]/gi, " ")
    .split(/\s+/)
    .filter((w) => w.length >= CONFIG.RAG_MIN_WORD_LEN && !RAG_STOP_WORDS.has(w));
  return [...new Set(words.map(stemWord))].slice(0, CONFIG.RAG_MAX_STEMS);
}

async function searchArchiveRag(env, chatId, queryText) {
  if (!env.CHAT_KV || !queryText) return "";
  const stems = extractQueryStems(queryText);
  if (stems.length === 0) return "";

  const stemMatchers = stems.map((st) => {
    const escapedSt = st.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return {
      st,
      dfRe: new RegExp(`(?:^|[^а-яёa-z0-9_])${escapedSt}`, "i"),
      tfRe: new RegExp(`(?:^|[^а-яёa-z0-9_])${escapedSt}`, "gi"),
    };
  });

  const [idx, rawAuto] = await Promise.all([
    getSavesIndex(env, chatId),
    env.CHAT_KV.get(`auto_rag:${chatId}`),
  ]);

  let autoChunks = [];
  if (rawAuto) {
    try {
      const parsed = JSON.parse(rawAuto);
      if (Array.isArray(parsed)) autoChunks = parsed;
    } catch {}
  }

  const pinnedSlots = idx.filter((s) => s.pinned).reverse();
  const recentUnpinned = idx.filter((s) => !s.pinned).reverse();
  const recentSlots = [...pinnedSlots, ...recentUnpinned].slice(0, CONFIG.RAG_RECENT_SLOTS);
  if (recentSlots.length === 0 && autoChunks.length === 0) return "";

  const hasVectors = autoChunks.some((c) => c.qVec || c.embedding);
  const queryVec = env.AI && hasVectors ? await getCfEmbedding(env, queryText) : null;

  const rawDocs = [];
  if (recentSlots.length > 0) {
    const snapshots = await Promise.all(
      recentSlots.map(async (meta) => {
        const raw = await env.CHAT_KV.get(`save:${chatId}:${meta.id}`);
        if (!raw) return null;
        try {
          const parsed = JSON.parse(raw);
          return { snap: parsed, pinned: Boolean(meta.pinned || parsed?.pinned) };
        } catch {
          return null;
        }
      })
    );
    for (const item of snapshots) {
      if (!item?.snap) continue;
      const { snap, pinned } = item;
      const textVal = [snap.title, snap.dateStr, snap.summary, ...(snap.history || []).map((m) => m.content)]
        .filter(Boolean)
        .join("\n");
      const matchingLines = (snap.history || [])
        .filter((m) => stemMatchers.some((sm) => sm.dfRe.test(String(m.content || ""))))
        .slice(-4)
        .map((m) => m.content.slice(0, CONFIG.RAG_EXCERPT_SNIPPET));
      const excerpt = matchingLines.length > 0 ? matchingLines.join(" | ") : (snap.summary || "").slice(0, CONFIG.RAG_SUMMARY_EXCERPT);
      rawDocs.push({
        header: `[Снимок /save от ${snap.dateStr} ${snap.timeStr} — «${snap.title}»]`,
        textLen: textVal.length,
        lowText: textVal.toLowerCase(),
        titleLow: (snap.title || "").toLowerCase(),
        excerpt,
        ts: snap.createdAt || 0,
        pinned,
        storedVec: null,
      });
    }
  }

  for (const chunk of autoChunks) {
    const textVal = chunk.text || "";
    const lines = textVal
      .split("\n")
      .filter((line) => stemMatchers.some((sm) => sm.dfRe.test(line)))
      .slice(-4)
      .map((line) => line.slice(0, CONFIG.RAG_AUTO_EXCERPT_LINE));
    const excerpt = lines.length > 0 ? lines.join(" | ") : textVal.slice(0, CONFIG.RAG_AUTO_EXCERPT_FULL);
    rawDocs.push({
      header: `[История от ${chunk.dateStr} ${chunk.timeStr}]`,
      textLen: textVal.length,
      lowText: textVal.toLowerCase(),
      titleLow: "",
      excerpt,
      ts: chunk.ts || 0,
      pinned: false,
      storedVec: chunk.qVec || chunk.embedding || null,
    });
  }

  if (rawDocs.length === 0) return "";

  const docCount = rawDocs.length;
  const avgDocLen = rawDocs.reduce((s, d) => s + d.textLen, 0) / docCount || 1;
  const dfMap = new Map();
  for (const sm of stemMatchers) {
    let df = 0;
    for (const d of rawDocs) if (sm.dfRe.test(d.lowText)) df++;
    dfMap.set(sm.st, df);
  }

  const k1 = 1.5;
  const b = 0.75;
  const nowTs = Date.now();
  const candidates = [];

  for (const doc of rawDocs) {
    let lexScore = 0;
    for (const sm of stemMatchers) {
      const df = dfMap.get(sm.st) || 0;
      if (df === 0) continue;
      const tfMatches = doc.lowText.match(sm.tfRe);
      const tf = tfMatches ? tfMatches.length : 0;
      if (tf > 0) {
        const idf = Math.log(1 + (docCount - df + 0.5) / (df + 0.5));
        const normTf = (tf * (k1 + 1)) / (tf + k1 * (1 - b + b * (doc.textLen / avgDocLen)));
        lexScore += idf * normTf;
      }
      if (doc.titleLow && sm.dfRe.test(doc.titleLow)) lexScore += 0.5;
    }

    let vecScore = 0;
    if (queryVec && doc.storedVec) {
      const sim = cosineSimilarity(queryVec, doc.storedVec);
      if (sim >= CONFIG.RAG_VEC_THRESHOLD) vecScore = sim;
    }

    if (lexScore > 0 || vecScore > 0) {
      const ageDays = doc.ts ? Math.max(0, (nowTs - doc.ts) / 86400000) : 0;
      const decay = doc.pinned ? 1 : 0.25 + 0.75 / (1 + ageDays * 0.03);
      candidates.push({ header: doc.header, excerpt: doc.excerpt, lexScore, vecScore, decay, rrfScore: 0 });
    }
  }

  if (candidates.length === 0) return "";
  const rrfK = CONFIG.RAG_RRF_K;
  [...candidates]
    .filter((c) => c.lexScore > 0)
    .sort((a, b) => b.lexScore - a.lexScore)
    .forEach((item, rank) => {
      item.rrfScore += 1 / (rrfK + rank + 1);
    });
  [...candidates]
    .filter((c) => c.vecScore > 0)
    .sort((a, b) => b.vecScore - a.vecScore)
    .forEach((item, rank) => {
      item.rrfScore += 1 / (rrfK + rank + 1);
    });
  for (const c of candidates) {
    c.rrfScore *= c.decay || 1;
  }
  candidates.sort((a, b) => b.rrfScore - a.rrfScore);

  const picked = [];
  const seenExcerpts = new Set();
  for (const h of candidates) {
    const key = h.excerpt.replace(/\s+/g, " ").trim().toLowerCase();
    if (!key || seenExcerpts.has(key)) continue;
    seenExcerpts.add(key);
    picked.push(`${h.header}: ${h.excerpt}`);
    if (picked.length >= CONFIG.RAG_MAX_RESULTS) break;
  }
  return picked.join("\n");
}

// ─── САМООБНОВЛЕНИЕ (Патч 2) ─────────────────────────────────────────────────
async function applySelfModifications(env, chatId, rawReply, currentSkills, currentNames, userId = null) {
  if (typeof rawReply !== "string" || !rawReply.includes("[")) return rawReply;

  // includeInlineCode = false, т.к. одинарные бэктики проверяем отдельно
  // (для совместимости с selfEditInstruction: `[ADD_SKILL: ...]`)
  const blockedRanges = findMarkdownExcludedRanges(rawReply, { includeInlineCode: false });
  const inlineRanges = findMarkdownExcludedRanges(rawReply, { includeInlineCode: true });

  const found = [];
  for (let i = 0; i < rawReply.length; i++) {
    if (rawReply[i] !== "[") continue;
    if (isCharEscaped(rawReply, i) || isInRanges(i, blockedRanges)) continue;

    const probe = rawReply.slice(i + 1, i + 20);
    const hdr = probe.match(/^(ADD_SKILL|DEL_SKILL|SET_PROMPT|ADD_NAME)[ \t]*:/i);
    if (!hdr) continue;

    const type = hdr[1].toUpperCase();
    const valStart = i + 1 + hdr[0].length;
    const maxLen = type === "SET_PROMPT" ? 4000 : type === "ADD_SKILL" ? CONFIG.SKILL_NAME_MAX_LEN + CONFIG.SKILL_RULE_MAX_LEN + 32 : 200;
    const scanEnd = Math.min(rawReply.length, valStart + maxLen + 64);

    // Поиск закрывающей ']' с учётом вложенных квадратных скобок [...]
    let depth = 1;
    let closeIdx = -1;
    for (let j = valStart; j < scanEnd; j++) {
      if (isCharEscaped(rawReply, j)) continue;
      if (rawReply[j] === "[") depth++;
      else if (rawReply[j] === "]") {
        depth--;
        if (depth === 0) {
          closeIdx = j;
          break;
        }
      }
    }
    if (closeIdx === -1) continue;

    let spanStart = i;
    let spanEnd = closeIdx + 1;
    const wrappedSingleTick =
      i > 0 &&
      rawReply[i - 1] === "`" &&
      rawReply[i - 2] !== "`" &&
      rawReply[closeIdx + 1] === "`" &&
      rawReply[closeIdx + 2] !== "`";

    if (wrappedSingleTick) {
      spanStart = i - 1;
      spanEnd = closeIdx + 2;
      // В одинарных бэктиках пропускаем ТОЛЬКО отдельно стоящую директиву (не прозу вокруг!)
      if (!isStandaloneDirectiveSpan(rawReply, spanStart, spanEnd)) {
        i = closeIdx;
        continue;
      }
    } else if (isInRanges(i, inlineRanges)) {
      // Двойные/смешанные бэктики вроде ``[SET_PROMPT: x]`` или `код [SET_PROMPT: x]` — игнорируем
      i = closeIdx;
      continue;
    }

    // Требуем, чтобы даже голый тег стоял на отдельной строке (допустим только буллет слева)
	  const lineStart = rawReply.lastIndexOf("\n", spanStart - 1) + 1;
	  const nlAfter = rawReply.indexOf("\n", spanEnd);
	  const lineEnd = nlAfter === -1 ? rawReply.length : nlAfter;
	  const prefix = rawReply.slice(lineStart, spanStart);
	  const suffix = rawReply.slice(spanEnd, lineEnd);
	  if (!/^[ \t]*(?:[-*•\u2699\uFE0F]+[ \t]*)*$/.test(prefix) || !/^[ \t\r]*$/.test(suffix)) {
		i = closeIdx;
		continue;
	  }

	  // Убираем необязательные буллеты в начале строки (без перекрытия соседнего тега)
	  if (prefix.length > 0 || (lineStart > 0 && rawReply[lineStart - 1] === "\n")) {
		spanStart = lineStart > 0 && rawReply[lineStart - 1] === "\n" ? lineStart - 1 : lineStart;
	  }

    found.push({
      type,
      value: rawReply.slice(valStart, closeIdx).trim(),
      spanStart,
      spanEnd,
    });
    i = closeIdx;
  }

  if (found.length === 0) return rawReply;

  const isPrivate = Number(chatId) > 0;
  const canAdmin = isPrivate || (await canManageMute(env, chatId, userId));
  const notes = [];
  let skills = [...currentSkills];
  let skillsChanged = false;
  const updatedNames = new Set(currentNames);
  let namesChanged = false;
  let newPrompt = null;

  const counts = { ADD_SKILL: 0, DEL_SKILL: 0, SET_PROMPT: 0, ADD_NAME: 0 };
  const limits = { ADD_SKILL: 2, DEL_SKILL: 2, SET_PROMPT: 1, ADD_NAME: 3 };
  let warnedForbidden = false;

  for (const d of found) {
    if (!canAdmin) {
      if (!warnedForbidden) {
        notes.push("изменения отклонены (нужны права владельца/модератора)");
        warnedForbidden = true;
      }
      continue;
    }
    if (counts[d.type] >= limits[d.type]) continue;
    counts[d.type]++;

    if (d.type === "ADD_SKILL") {
      const sep = d.value.indexOf("|");
      if (sep === -1) continue;
      const cleanName = d.value.slice(0, sep).replace(/^[«"'`]+|[»"'`]+$/g, "").trim().slice(0, CONFIG.SKILL_NAME_MAX_LEN);
      const cleanRule = d.value.slice(sep + 1).trim().slice(0, CONFIG.SKILL_RULE_MAX_LEN);
      if (!cleanName || !cleanRule) continue;
      const existing = skills.findIndex((s) => s.name.toLowerCase() === cleanName.toLowerCase());
      if (existing !== -1) skills[existing] = { name: cleanName, rule: cleanRule };
      else skills.push({ name: cleanName, rule: cleanRule });
      skillsChanged = true;
      const evictedNote = skills.length > CONFIG.MAX_SKILLS_PER_CHAT ? " (старый навык вытеснен)" : "";
      notes.push(`навык «${cleanName}» сохранён${evictedNote}`);
    } else if (d.type === "DEL_SKILL") {
      const cleanName = d.value.replace(/^[«"'`]+|[»"'`]+$/g, "").trim();
      const target = cleanName.toLowerCase();
      const before = skills.length;
      skills = skills.filter((s) => s.name.toLowerCase() !== target);
      if (skills.length !== before) {
        skillsChanged = true;
        notes.push(`навык «${cleanName}» удалён`);
      }
    } else if (d.type === "SET_PROMPT") {
      const cleanPrompt = d.value.replace(/\r\n/g, "\n").trim().slice(0, 4000);
      if (cleanPrompt) newPrompt = cleanPrompt;
    } else if (d.type === "ADD_NAME") {
      const alias = d.value.replace(/^[«"'`]+|[»"'`]+$/g, "").trim().toLowerCase().slice(0, 40);
      if (alias.length >= 2 && !updatedNames.has(alias) && updatedNames.size < 20) {
        updatedNames.add(alias);
        namesChanged = true;
        notes.push(`имя «${alias}» добавлено`);
      }
    }
  }

  if (env.CHAT_KV) {
    if (skillsChanged) await saveChatSkills(env, chatId, skills);
    if (newPrompt) {
      await env.CHAT_KV.put(`prompt:${chatId}`, newPrompt);
      notes.push("системный промпт обновлён");
    }
    if (namesChanged) {
      await env.CHAT_KV.put(`names:${chatId}`, [...updatedNames].join(", "));
    }
  }

  // Вырезаем распознанные теги в обратном порядке (код в блоках ```/~~~ не затронут)
  let cleaned = rawReply;
  for (const d of [...found].sort((a, b) => b.spanStart - a.spanStart)) {
    cleaned = cleaned.slice(0, d.spanStart) + cleaned.slice(d.spanEnd);
  }
  cleaned = cleaned.replace(/(?:\n[ \t]*(?:[-*•\u2699\uFE0F]+|`{1,3})[ \t]*)+$/g, "").replace(/\n{3,}/g, "\n\n").trim();

  if (notes.length > 0) {
    const badge = `\`⚙️ [Самообновление: ${notes.join(", ")}]\``;
    cleaned = cleaned ? `${cleaned}\n${badge}` : badge;
  }
  return cleaned;
}

// ─── КОМАНДЫ-ИСПОЛНИТЕЛИ ─────────────────────────────────────────────────────
async function setPendingCommand(env, chatId, userId, cmd, promptMsg, replyToMessageId, extraRows = []) {
  if (!env.CHAT_KV || !userId) {
    await tgSendSafe(env, chatId, promptMsg, replyToMessageId);
    return;
  }
  await env.CHAT_KV.put(`pending:${chatId}:${userId}`, JSON.stringify({ cmd, ts: Date.now() }), { expirationTtl: CONFIG.TTL_PENDING });
  const keyboard = [...extraRows, [{ text: "❌ Отмена", callback_data: "cancel_pending" }]];
  await tgSendSafe(env, chatId, promptMsg, replyToMessageId, { reply_markup: { inline_keyboard: keyboard } });
}

async function executeAskCommand(env, chatId, msg, selectedModel, arg, ownMedia, replyMedia) {
  const replyText = msg.reply_to_message?.text || msg.reply_to_message?.caption || "";
  const promptInput = [
    arg || (ownMedia ? "Respond directly to the content of this attachment." : ""),
    replyText ? `[Reply context: ${replyText}]` : "",
  ]
    .filter(Boolean)
    .join("\n");
  await tgApi(env, "sendChatAction", { chat_id: chatId, action: "typing" }).catch(() => {});
  const usesGoogleGrounding = supportsNativeGoogleSearch(env, selectedModel);
  const queryForSearch = arg || replyText;
  const linksContext = await gatherLinksContext(
    env,
    [arg, replyText],
    queryForSearch,
    shouldAutoWebSearch(queryForSearch, usesGoogleGrounding),
    replyText
  );
  const askSysPrompt = "You are a precise, concise AI assistant. Answer directly to the point in the user's language without fluff or roleplay.";
  try {
    const targetMedia = ownMedia || replyMedia;
    const rawMedia = targetMedia ? await downloadTelegramMedia(env, targetMedia) : null;
    let { model: effectiveModel, mediaForApi, contextNote } = await resolveMediaExecution(env, selectedModel, rawMedia, chatId);
    let replyTargetModel = selectedModel;
    if (/(whisper|transcribe)/i.test(replyTargetModel)) {
      replyTargetModel = hasValidGoogleKey(env) ? CONFIG.DEFAULT_MODEL_GOOGLE : CONFIG.DEFAULT_MODEL_OPENROUTER;
    }
    if (mediaForApi?.kind === "audio" && /(whisper|transcribe)/i.test(effectiveModel)) {
      const transcript = await callLLM(env, effectiveModel, "", [{ role: "user", content: "Transcribe." }], mediaForApi, { chatId });
      contextNote = [contextNote, `[Voice message transcript: "${transcript}"]`].filter(Boolean).join("\n");
      effectiveModel = replyTargetModel;
      mediaForApi = null;
    }
    const fullUserMsg = [promptInput, linksContext, contextNote].filter(Boolean).join("\n");
    const askMessages = [{ role: "user", content: fullUserMsg }];
    let ans = "";
    try {
      ans = await callLLM(env, effectiveModel, askSysPrompt, askMessages, mediaForApi, { chatId, notifyFallback: true });
    } catch (firstErr) {
      if (!mediaForApi) throw firstErr;
      const errorsLog = [firstErr.message];
      let recovered = false;
      for (const fbModel of await getMediaFallbackCandidates(env, chatId, mediaForApi.kind, effectiveModel)) {
        try {
          ans = await callLLM(env, fbModel, askSysPrompt, askMessages, mediaForApi, { chatId, notifyFallback: true });
          recovered = true;
          break;
        } catch (fbErr) {
          errorsLog.push(fbErr.message);
        }
      }
      if (!recovered && mediaForApi.kind === "video") {
        const rawAudioFallbacks = await getMediaFallbackCandidates(env, chatId, "audio", "");
        const audioFallbacks = [
          ...(hasValidGoogleKey(env) ? ["gemini-transcribe-1"] : []),
          ...rawAudioFallbacks.filter((m) => m !== "gemini-transcribe-1"),
        ];
        const asAudioMedia = { ...mediaForApi, kind: "audio", mimeType: "audio/mp4" };
        for (const audModel of audioFallbacks) {
          if (/whisper/i.test(audModel)) continue;
          try {
            const transcript = await callLLM(
              env,
              audModel,
              "Transcribe the speech from this video accurately in its original language without extra comments.",
              [{ role: "user", content: "Transcribe speech." }],
              asAudioMedia,
              { chatId }
            );
            ans = await callLLM(
              env,
              replyTargetModel,
              askSysPrompt,
              [{ role: "user", content: `${fullUserMsg}\n[Video audio transcript: "${transcript}"]` }],
              null,
              { chatId, notifyFallback: true }
            );
            recovered = true;
            break;
          } catch (audErr) {
            errorsLog.push(audErr.message);
          }
        }
      }
      if (!recovered) throw new Error(errorsLog.join(" → "));
    }
    await tgSendSafe(env, chatId, ans, msg.message_id);
  } catch (err) {
    await tgSendSafe(env, chatId, `Ошибка: ${maskSecrets(env, err)}`, msg.message_id);
  }
}

async function executeTldrCommand(env, chatId, msg, selectedModel, arg) {
  const replyText = msg.reply_to_message?.text || msg.reply_to_message?.caption || "";
  const sourceText = [arg, replyText].filter(Boolean).join("\n");
  await tgApi(env, "sendChatAction", { chat_id: chatId, action: "typing" }).catch(() => {});
  const linksContext = await gatherLinksContext(env, [arg, replyText]);
  const payload = [
    linksContext ? `Fetched URL content:\n${linksContext}` : "",
    sourceText ? `Source text:\n${sourceText}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  try {
    const summaryAns = await callLLM(
      env,
      selectedModel,
      "Create an ultra-compact, structured summary of the core points (3–6 short bullet points) in the source/user's language (default to Russian if unclear). No introductions, no fluff, and no roleplay.",
      [{ role: "user", content: payload }],
      null,
      { chatId, notifyFallback: true }
    );
    await tgSendSafe(env, chatId, summaryAns, msg.message_id);
  } catch (err) {
    await tgSendSafe(env, chatId, `Ошибка пересказа: ${maskSecrets(env, err)}`, msg.message_id);
  }
}

async function executePromptCommand(env, chatId, messageId, arg, wipeMemoryToo) {
  const cleanArg = String(arg || "").trim();
  if (/^(reset|default|off|сброс|дефолт)$/i.test(cleanArg)) {
    await env.CHAT_KV.delete(`prompt:${chatId}`);
    if (wipeMemoryToo) {
      await Promise.all([
        env.CHAT_KV.delete(`history:${chatId}`),
        env.CHAT_KV.delete(`summary:${chatId}`),
        env.CHAT_KV.delete(`auto_rag:${chatId}`),
        env.CHAT_KV.delete(`raw_history:${chatId}`),
        env.CHAT_KV.delete(`rawmode:${chatId}`),
      ]);
    }
    await tgSendSafe(
      env,
      chatId,
      wipeMemoryToo
        ? "Промпт сброшен на стандартный; память, /raw и авто-RAG очищены (навыки /skills и архивы /saves сохранены)."
        : "Системный промпт сброшен на стандартный.",
      messageId
    );
    return;
  }
  await env.CHAT_KV.put(`prompt:${chatId}`, cleanArg);
  if (wipeMemoryToo) {
    await Promise.all([
      env.CHAT_KV.delete(`history:${chatId}`),
      env.CHAT_KV.delete(`summary:${chatId}`),
      env.CHAT_KV.delete(`auto_rag:${chatId}`),
      env.CHAT_KV.delete(`raw_history:${chatId}`),
      env.CHAT_KV.delete(`rawmode:${chatId}`),
    ]);
  }
  await tgSendSafe(
    env,
    chatId,
    wipeMemoryToo
      ? "Системный промпт заменён целиком; старая память, /raw и авто-RAG очищены (навыки /skills и архивы /saves сохранены)."
      : "Системный промпт целиком обновлён.",
    messageId
  );
}


async function executeNameCommand(env, chatId, messageId, arg) {
  if (arg.toLowerCase() === "off" || arg.toLowerCase() === "reset") {
    await env.CHAT_KV.delete(`names:${chatId}`);
    await tgSendSafe(env, chatId, "Отклик по имени персонажа в этом чате отключён.", messageId);
    return;
  }
  const parsed = parseTriggerNames(arg);
  if (parsed.length === 0) {
    await tgSendSafe(env, chatId, "Укажи хотя бы одно имя длиннее 1 символа.", messageId);
    return;
  }
  await env.CHAT_KV.put(`names:${chatId}`, parsed.join(", "));
  await tgSendSafe(env, chatId, `Имена отклика для этого чата сохранены: ${parsed.join(", ")}`, messageId);
}

async function executeAddSkillCommand(env, chatId, messageId, arg) {
  const sepIdx = arg.indexOf("|");
  if (sepIdx === -1) {
    await tgSendSafe(
      env,
      chatId,
      "Нужен разделитель | между названием и правилом.\nПример: `Код | Отвечай кратко без лишней воды`",
      messageId
    );
    return;
  }
  const name = arg.slice(0, sepIdx).replace(/^[«"'`]+|[»"'`]+$/g, "").trim().slice(0, CONFIG.SKILL_NAME_MAX_LEN);
  const rule = arg.slice(sepIdx + 1).trim().slice(0, CONFIG.SKILL_RULE_MAX_LEN);
  if (!name || !rule) {
    await tgSendSafe(env, chatId, "Укажи и название, и правило через |.", messageId);
    return;
  }
  const skills = await getChatSkills(env, chatId);
  const idx = skills.findIndex((s) => s.name.toLowerCase() === name.toLowerCase());
  if (idx !== -1) skills[idx] = { name, rule };
  else skills.push({ name, rule });
  await saveChatSkills(env, chatId, skills);
  await tgSendSafe(env, chatId, `Навык \`${name}\` сохранён в память этого чата.`, messageId);
}

async function executeRagCommand(env, chatId, messageId, arg) {
  const found = await searchArchiveRag(env, chatId, arg);
  if (!found) {
    await tgSendSafe(env, chatId, "В сохранённых архивах (/saves) и холодной истории совпадений не найдено.", messageId);
    return;
  }
  await tgSendSafe(env, chatId, `Найденные фрагменты по архивам:\n${found}`, messageId);
}

async function executeSetHelpCommand(env, chatId, messageId, arg) {
  if (arg.toLowerCase() === "reset") {
    await env.CHAT_KV.delete(`help:${chatId}`);
    await tgSendSafe(env, chatId, "Текст /help сброшен на стандартный.", messageId);
    return;
  }
  if (arg.toLowerCase() === "off") {
    await env.CHAT_KV.put(`help:${chatId}`, "OFF");
    await tgSendSafe(env, chatId, "Справка /help скрыта.", messageId);
    return;
  }
  await env.CHAT_KV.put(`help:${chatId}`, arg);
  await tgSendSafe(env, chatId, "Текст «о себе» для /help обновлён.", messageId);
}

async function executeLocalUrlCommand(env, chatId, messageId, arg) {
  const low = arg.toLowerCase();
  if (low === "off" || low === "reset" || low === "del") {
    await env.CHAT_KV.delete(`local_url:${chatId}`);
    await tgSendSafe(env, chatId, "Локальный URL туннеля для этого чата удалён.", messageId);
    return;
  }
  if (!isSafeExternalUrl(arg, { requireHttps: true })) {
    await tgSendSafe(
      env,
      chatId,
      "Укажи корректный внешний HTTPS URL туннеля (https://xxxx.trycloudflare.com). http://, логин/пароль в URL и локальные/внутренние адреса запрещены.",
      messageId
    );
    return;
  }
  await env.CHAT_KV.put(`local_url:${chatId}`, arg.trim());
  await tgSendSafe(
    env,
    chatId,
    `URL локального сервера для этого чата сохранён:\n${arg.trim()}\n\nПереключить чат на локалку: /model local:default`,
    messageId
  );
}

async function isTgChatOwner(env, chatId, userId) {
  if (Number(chatId) > 0) return true;
  if (!userId) return false;
  try {
    const res = await tgApi(env, "getChatMember", { chat_id: chatId, user_id: userId });
    return res?.result?.status === "creator";
  } catch {
    return false;
  }
}

async function canManageMute(env, chatId, userId) {
  if (!userId) return false;
  if (await isTgChatOwner(env, chatId, userId)) return true;
  if (!env.CHAT_KV) return false;
  const assignedId = await env.CHAT_KV.get(`mute_admin:${chatId}`);
  return Boolean(assignedId && String(userId) === String(assignedId));
}

// ─── ГЛАВНЫЙ ОБРАБОТЧИК АПДЕЙТОВ ────────────────────────────────────────────
async function handleUpdate(update, env) {
  // ── Inline-кнопки ──
  if (update.callback_query) {
    const cq = update.callback_query;
    if (!cq.message?.chat?.id) {
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id }).catch(() => {});
      return;
    }
    const data = cq.data || "";
    const chatId = cq.message.chat.id;
    const msgId = cq.message.message_id;
    const userId = cq.from?.id;

    if (!env.CHAT_KV) {
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Не привязана база CHAT_KV", show_alert: true });
      return;
    }
    if (data === "cancel_pending") {
      if (userId) await env.CHAT_KV.delete(`pending:${chatId}:${userId}`);
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Отменено" });
      await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Действие отменено." });
      return;
    }
	
	if (data.startsWith("apis:")) {
      if (!isBotOwner(env, userId) && !(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const mode = data === "apis:test" ? "test" : "fresh";
      await tgApi(env, "answerCallbackQuery", {
        callback_query_id: cq.id,
        text: mode === "test" ? "Тестирую генерацию (8 ток.)…" : "Обновляю статус API…",
      }).catch(() => {});
      const report = await buildApisStatusReport(env, chatId, { mode, isOwner: isBotOwner(env, userId) });
      const trimmed = report.length > 3800
        ? `${report.slice(0, report.lastIndexOf("\n", 3780) || 3780)}\n…`
        : report;
      const prepared = prepareSafeTelegramHtml(trimmed);
      const editPayload = {
        chat_id: chatId,
        message_id: msgId,
        text: prepared.text,
        disable_web_page_preview: true,
        reply_markup: { inline_keyboard: getApisKeyboard() },
      };
      if (prepared.hasHtml) editPayload.parse_mode = "HTML";
      const editRes = await tgApi(env, "editMessageText", editPayload);
      if (!editRes?.ok && !/not modified/i.test(editRes?.description || "")) {
        delete editPayload.parse_mode;
        editPayload.text = trimmed.replace(/<[^>]+>/g, "");
        await tgApi(env, "editMessageText", editPayload).catch(() => {});
      }
      return;
    }
	
    if (data.startsWith("set_model:")) {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Менять модель может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const chosen = data.slice("set_model:".length).trim();
      await env.CHAT_KV.put(`model:${chatId}`, chosen);
      const via = getApiProviderLabel(env, chosen);
      const nextBudget = await getTokenBudget(env, chosen, chatId);
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: `Выбрана: ${chosen}` });
      await tgApi(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: `Активная модель (только для этого чата):\n${chosen}\nAPI: ${via}\nБюджет окна: ${nextBudget} токенов`,
      });
      return;
    }
    if (data.startsWith("set_mm:")) {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Менять медиа-модель может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const rest = data.slice("set_mm:".length);
      const sepIdx = rest.indexOf(":");
      const shortKey = rest.slice(0, sepIdx);
      const chosen = rest.slice(sepIdx + 1).trim();
      const keyMap = { v: "video_model", a: "audio_model", i: "image_model" };
      const kvPrefix = keyMap[shortKey] || shortKey;
      const labels = {
        video_model: "видео, кружков и GIF",
        audio_model: "голосовых и аудио",
        image_model: "фото и картинок",
      };
      const label = labels[kvPrefix] || "медиа";
      if (chosen === "off") {
        await env.CHAT_KV.delete(`${kvPrefix}:${chatId}`);
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Сброшено" });
        await tgApi(env, "editMessageText", {
          chat_id: chatId,
          message_id: msgId,
          text: `Отдельная модель для ${label} сброшена (используется основная /model).`,
        });
      } else {
        await env.CHAT_KV.put(`${kvPrefix}:${chatId}`, chosen);
        const via = getApiProviderLabel(env, chosen);
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: `Выбрана: ${chosen}` });
        await tgApi(env, "editMessageText", {
          chat_id: chatId,
          message_id: msgId,
          text: `Модель для ${label} (только для этого чата):\n${chosen}\nAPI: ${via}`,
        });
      }
      return;
    }
    if (data.startsWith("set_budget:")) {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Менять бюджет памяти может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const val = data.slice("set_budget:".length).trim();
      if (val === "auto") {
        await env.CHAT_KV.delete(`budget:${chatId}`);
        const defaultB = await getTokenBudget(env, null, chatId);
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: `По умолчанию: ${defaultB}` });
        await tgApi(env, "editMessageText", {
          chat_id: chatId,
          message_id: msgId,
          text: `Возвращён стандартный бюджет из конфигурации: ${defaultB} токенов.`,
        });
      } else {
        const num = parseInt(val, 10);
        if (Number.isFinite(num) && num >= CONFIG.MIN_BUDGET) {
          await env.CHAT_KV.put(`budget:${chatId}`, String(num));
          await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: `Лимит: ${num}` });
          await tgApi(env, "editMessageText", {
            chat_id: chatId,
            message_id: msgId,
            text: `Бюджет активного окна для этого чата установлен: ${num} токенов.`,
          });
        }
      }
      return;
    }
    if (data.startsWith("set_maxout:")) {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Менять лимит ответа может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const val = data.slice("set_maxout:".length).trim();
      if (val === "reset") {
        await env.CHAT_KV.delete(`maxout:${chatId}`);
        const def = await getMaxOutputTokens(env, chatId);
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: `По умолчанию: ${def}` });
        await tgApi(env, "editMessageText", {
          chat_id: chatId,
          message_id: msgId,
          text: `Лимит длины ответа возвращён к стандартному: ${def} токенов.`,
        });
      } else {
        const num = parseInt(val, 10);
        if (Number.isFinite(num) && num >= CONFIG.MIN_OUTPUT_TOKENS && num <= CONFIG.MAX_OUTPUT_TOKENS_LIMIT) {
          await env.CHAT_KV.put(`maxout:${chatId}`, String(num));
          await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: `Лимит: ${num}` });
          await tgApi(env, "editMessageText", {
            chat_id: chatId,
            message_id: msgId,
            text: `Лимит длины ответа для этого чата: ${num} токенов.`,
          });
        }
      }
      return;
    }
    if (data === "set_localurl:off") {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Менять URL туннеля может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      if (userId) await env.CHAT_KV.delete(`pending:${chatId}:${userId}`);
      await env.CHAT_KV.delete(`local_url:${chatId}`);
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "URL удалён" });
      await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Локальный URL туннеля для этого чата удалён." });
      return;
    }
    if (data.startsWith("set_raw:")) {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Переключать /raw может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const mode = data.slice("set_raw:".length);
      if (mode === "on") {
        await env.CHAT_KV.put(`rawmode:${chatId}`, "on");
        await env.CHAT_KV.delete(`raw_history:${chatId}`);
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Чистый режим ВКЛ" });
        await tgApi(env, "editMessageText", {
          chat_id: chatId,
          message_id: msgId,
          text: "Включён временный чистый режим (/raw on): промпт персонажа и его память заморожены. Вернуть: /raw off",
        });
      } else {
        await env.CHAT_KV.delete(`rawmode:${chatId}`);
        await env.CHAT_KV.delete(`raw_history:${chatId}`);
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Персонаж возвращён" });
        await tgApi(env, "editMessageText", {
          chat_id: chatId,
          message_id: msgId,
          text: "Временный чистый режим выключен — возвращён основной персонаж и его память.",
        });
      }
      return;
    }
    if (data.startsWith("set_mute:")) {
      const durArg = data.slice("set_mute:".length);
      const curMute = await env.CHAT_KV.get(`mute:${chatId}`);
      if (durArg === "perm" || (durArg === "off" && curMute === "perm")) {
        if (!(await canManageMute(env, chatId, userId))) {
          await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Вечный мут и его снятие доступны только владельцу или назначенному человеку.", show_alert: true });
          return;
        }
      }
      if (durArg === "off") {
        await env.CHAT_KV.delete(`mute:${chatId}`);
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Мут снят" });
        await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Мут снят — снова на связи." });
      } else if (durArg === "perm") {
        await env.CHAT_KV.put(`mute:${chatId}`, "perm", { expirationTtl: CONFIG.TTL_MUTE_PERM });
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Замучен навсегда" });
        await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Замучен навсегда. Размутить: /unmute" });
      } else {
        const durMs = parseDurationMs(durArg);
        if (!durMs) {
          await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Неверное время" });
        } else {
          const untilTs = Date.now() + durMs;
          await env.CHAT_KV.put(`mute:${chatId}`, String(untilTs), { expirationTtl: Math.max(60, Math.ceil(durMs / 1000) + 60) });
          const untilTime = new Intl.DateTimeFormat("ru-RU", { timeZone: CONFIG.TIMEZONE, hour: "2-digit", minute: "2-digit" }).format(new Date(untilTs));
          await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: `Мут на ${formatDurationHuman(durMs)}` });
          await tgApi(env, "editMessageText", {
            chat_id: chatId,
            message_id: msgId,
            text: `Замучен на ${formatDurationHuman(durMs)} (до ${untilTime} МСК). Вернуть раньше: /unmute`,
          });
        }
      }
      return;
    }
    if (data.startsWith("set_auto:")) {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Менять автореакции может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const val = parseAutoChance(data.slice("set_auto:".length));
      await env.CHAT_KV.put(`auto:${chatId}`, String(val));
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: val > 0 ? `Шанс ${val}%` : "Выключено" });
      await tgApi(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: val > 0
          ? `Автономные реакции включены (шанс ${val}%, пауза ${CONFIG.AUTO_COOLDOWN_MS / 1000} сек).`
          : "Автономные реакции выключены.",
      });
      return;
    }
    if (data.startsWith("set_selfedit:")) {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Менять самообучение может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const mode = data.slice("set_selfedit:".length);
      if (mode === "off") {
        await env.CHAT_KV.put(`selfedit:${chatId}`, "off");
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Выключено" });
        await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Саморедактирование навыков и промпта ботом отключено." });
      } else {
        await env.CHAT_KV.delete(`selfedit:${chatId}`);
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Включено" });
        await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Саморедактирование навыков и промпта ботом включено." });
      }
      return;
    }
    // Патч 4.2: защита callback set_name:off
    if (data === "set_name:off") {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Менять имена отклика может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      if (userId) await env.CHAT_KV.delete(`pending:${chatId}:${userId}`);
      await env.CHAT_KV.delete(`names:${chatId}`);
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Отключено" });
      await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Отклик по имени персонажа в этом чате отключён." });
      return;
    }
    // Патч 4.3: защита callback set_help:
    if (data.startsWith("set_help:")) {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Менять /help может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const action = data.slice("set_help:".length);
      if (userId) await env.CHAT_KV.delete(`pending:${chatId}:${userId}`);
      if (action === "off") {
        await env.CHAT_KV.put(`help:${chatId}`, "__OFF__");
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Скрыто" });
        await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Справка /help скрыта." });
      } else {
        await env.CHAT_KV.delete(`help:${chatId}`);
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Сброшено" });
        await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Текст /help сброшен на стандартный." });
      }
      return;
    }
    if (data === "set_prompt:reset" || data === "set_reprompt:reset") {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Менять системный промпт может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const wipeMemory = data === "set_reprompt:reset";
      if (userId) await env.CHAT_KV.delete(`pending:${chatId}:${userId}`);
      await env.CHAT_KV.delete(`prompt:${chatId}`);
      if (wipeMemory) {
        await Promise.all([
          env.CHAT_KV.delete(`history:${chatId}`),
          env.CHAT_KV.delete(`summary:${chatId}`),
          env.CHAT_KV.delete(`auto_rag:${chatId}`),
          env.CHAT_KV.delete(`raw_history:${chatId}`),
          env.CHAT_KV.delete(`rawmode:${chatId}`),
        ]);
      }
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Сброшено" });
      await tgApi(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: wipeMemory
          ? "Промпт сброшен на стандартный; память, /raw и авто-RAG очищены (навыки /skills и архивы /saves сохранены)."
          : "Системный промпт сброшен на стандартный.",
      });
      return;
    }
    if (data.startsWith("saves_pg:")) {
      if (data === "saves_pg:noop") {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id });
        return;
      }
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Управлять архивами может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const [, mode, pageStr] = data.split(":");
      const idx = await getSavesIndex(env, chatId);
      if (idx.length === 0) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Сохранений больше нет", show_alert: true });
        return;
      }
      const page = parseInt(pageStr, 10) || 0;
      const keyboard = buildSavesKeyboard(idx, mode === "del" ? "del" : "load", page);
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id });
      await tgApi(env, "editMessageReplyMarkup", {
        chat_id: chatId,
        message_id: msgId,
        reply_markup: { inline_keyboard: keyboard },
      });
      return;
    }
    // Патч 6.4: безопасный JSON.parse и проверка res.ok в load_snap:
    if (data.startsWith("load_snap:")) {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Загружать архивы может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const snapId = data.slice("load_snap:".length);
      const rawSnap = await env.CHAT_KV.get(`save:${chatId}:${snapId}`);
      if (!rawSnap) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Снимок не найден", show_alert: true });
        return;
      }
      let snap;
      try {
        snap = JSON.parse(rawSnap);
      } catch {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Снимок повреждён (битый JSON)", show_alert: true });
        return;
      }
      if (snap && !snap.id) snap.id = snapId;
      const res = await restoreChatSnapshot(env, chatId, snap);
      if (!res.ok) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Формат снимка повреждён", show_alert: true });
        return;
      }
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Загружено!" });
      await tgApi(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: `Загружен архив от ${snap.dateStr} ${snap.timeStr} — «${snap.title}» (${snap.history?.length || 0} сообщ.).\n(Предыдущее состояние автоматически сохранено как страховочный слепок)${res.backupWarn || ""}`,
      });
      return;
    }
    // Патч 6.5: Unindex-Then-Delete в del_snap:
    if (data.startsWith("del_snap:")) {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Удалять архивы может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const snapId = data.slice("del_snap:".length);
      const idx = await getSavesIndex(env, chatId);
      const target = idx.find((s) => s.id === snapId);
      const nextIdx = idx.filter((s) => s.id !== snapId);
      await env.CHAT_KV.put(`saves_idx:${chatId}`, JSON.stringify(nextIdx));
      await env.CHAT_KV.delete(`save:${chatId}:${snapId}`).catch(() => {});
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Удалено!" });
      await tgApi(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: target ? `Архив [${target.dateStr}] «${target.title}» удалён.` : "Архив удалён.",
      });
      return;
    }
    await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id });
    return;
  }

  // ── Редактирование сообщений (Патч 6.6: TTL raw_history) ──
  if (update.edited_message) {
    const edited = update.edited_message;
    const chatId = edited.chat?.id;
    const newText = (edited.text || edited.caption || "").trim();
    if (!chatId || !newText || !env.CHAT_KV) return;
    const isRawMode = (await env.CHAT_KV.get(`rawmode:${chatId}`)) === "on";
    const histKey = isRawMode ? "raw_history" : "history";
    const rawHist = await env.CHAT_KV.get(`${histKey}:${chatId}`);
    if (!rawHist) return;
    let history = [];
    try { history = JSON.parse(rawHist); } catch { return; }
    const target = history.find((m) => m.msgId === edited.message_id && m.role === "user");
    if (!target) return;
    const isPrivate = edited.chat.type === "private";
    const ownMedia = extractMediaInfo(edited);
    const replyMedia = extractMediaInfo(edited.reply_to_message);
    target.content = buildUserHistoryEntry(edited, newText, ownMedia, replyMedia, isPrivate) + " (ред.)";
    await env.CHAT_KV.put(`${histKey}:${chatId}`, JSON.stringify(history), {
      expirationTtl: isRawMode ? CONFIG.TTL_RAW_HISTORY : CONFIG.TTL_HISTORY,
    });
    return;
  }

  // ── Реакции пользователей (Патч 6.6: TTL raw_history) ──
  if (update.message_reaction) {
    const mr = update.message_reaction;
    const chatId = mr.chat?.id;
    const targetMsgId = mr.message_id;
    if (!chatId || !targetMsgId || !env.CHAT_KV || mr.user?.is_bot) return;
    const added = (mr.new_reaction || [])
      .filter((r) => !(mr.old_reaction || []).some((o) => JSON.stringify(o) === JSON.stringify(r)))
      .map((r) => (r.type === "emoji" ? r.emoji : r.type === "custom_emoji" ? "custom_emoji" : "paid"))
      .filter(Boolean);
    if (added.length === 0) return;
    const isRawMode = (await env.CHAT_KV.get(`rawmode:${chatId}`)) === "on";
    const histKey = isRawMode ? "raw_history" : "history";
    const rawHist = await env.CHAT_KV.get(`${histKey}:${chatId}`);
    if (!rawHist) return;
    let history = [];
    try { history = JSON.parse(rawHist); } catch { return; }
    const target = history.find((m) => m.msgId === targetMsgId);
    if (!target) return;
    const who = formatSenderLabel(mr.user);
    const tag = ` [реакция от ${who}: ${added.join("")}]`;
    if (!target.content.includes(tag)) {
      target.content += tag;
      await env.CHAT_KV.put(`${histKey}:${chatId}`, JSON.stringify(history), {
        expirationTtl: isRawMode ? CONFIG.TTL_RAW_HISTORY : CONFIG.TTL_HISTORY,
      });
    }
    return;
  }

  const msg = update.message;
  if (!msg) return;
  const chatId = msg.chat.id;
  const userId = msg.from?.id;
  const isPrivate = msg.chat.type === "private";
  const rawText = (msg.text || msg.caption || "").trim();
  const ownMedia = extractMediaInfo(msg);
  const replyMedia = extractMediaInfo(msg.reply_to_message);
  if (!rawText && !ownMedia) return;

  await rememberChatMember(env, msg);
  await markChatActiveToday(env, chatId);

  const selectedModel =
    (env.CHAT_KV && (await env.CHAT_KV.get(`model:${chatId}`))) ||
    env.MODEL ||
    (hasValidGoogleKey(env) ? CONFIG.DEFAULT_MODEL_GOOGLE : CONFIG.DEFAULT_MODEL_OPENROUTER);
  const botUsername = env.BOT_USERNAME ? env.BOT_USERNAME.replace("@", "").trim() : "";

  const cmdMatch = rawText.match(/^\/([a-zA-Z0-9_]+)(?:@([a-zA-Z0-9_]+))?(?:\s+([\s\S]*))?$/);
  let cmd = "";
  let arg = "";
  if (cmdMatch) {
    const mentionedBot = cmdMatch[2];
    if (mentionedBot && botUsername && mentionedBot.toLowerCase() !== botUsername.toLowerCase()) {
      cmd = "";
    } else {
      cmd = cmdMatch[1].toLowerCase();
      arg = (cmdMatch[3] || "").trim();
    }
  }

  if (cmd === "cancel" && env.CHAT_KV && userId) {
    await env.CHAT_KV.delete(`pending:${chatId}:${userId}`);
    await tgSendSafe(env, chatId, "Действие отменено.", msg.message_id);
    return;
  }

  // ── Двухшаговый ввод (Патч 4.5: проверка canManageMute для name, addskill, sethelp) ──
  if (!cmd && env.CHAT_KV && userId && rawText) {
    const pendingKey = `pending:${chatId}:${userId}`;
    const rawPending = await env.CHAT_KV.get(pendingKey);
    if (rawPending) {
      let pending = null;
      try { pending = JSON.parse(rawPending); } catch {}
      if (pending?.cmd) {
        await env.CHAT_KV.delete(pendingKey);
        if (pending.cmd === "ask") {
          await executeAskCommand(env, chatId, msg, selectedModel, rawText, ownMedia, replyMedia);
          return;
        }
        if (pending.cmd === "tldr") {
          await executeTldrCommand(env, chatId, msg, selectedModel, rawText);
          return;
        }
        if (pending.cmd === "prompt") {
          if (!(await canManageMute(env, chatId, userId))) {
            await tgSendSafe(env, chatId, "Менять системный промпт может только владелец или назначенный модератор.", msg.message_id);
            return;
          }
          await executePromptCommand(env, chatId, msg.message_id, rawText, false);
          return;
        }
        if (pending.cmd === "reprompt") {
          if (!(await canManageMute(env, chatId, userId))) {
            await tgSendSafe(env, chatId, "Менять системный промпт может только владелец или назначенный модератор.", msg.message_id);
            return;
          }
          await executePromptCommand(env, chatId, msg.message_id, rawText, true);
          return;
        }
        if (pending.cmd === "name") {
          if (!(await canManageMute(env, chatId, userId))) {
            await tgSendSafe(env, chatId, "Эта настройка доступна только владельцу или назначенному модератору.", msg.message_id);
            return;
          }
          await executeNameCommand(env, chatId, msg.message_id, rawText);
          return;
        }
        if (pending.cmd === "addskill") {
          if (!(await canManageMute(env, chatId, userId))) {
            await tgSendSafe(env, chatId, "Эта настройка доступна только владельцу или назначенному модератору.", msg.message_id);
            return;
          }
          await executeAddSkillCommand(env, chatId, msg.message_id, rawText);
          return;
        }
        if (pending.cmd === "rag") {
          await executeRagCommand(env, chatId, msg.message_id, rawText);
          return;
        }
        if (pending.cmd === "sethelp") {
          if (!(await canManageMute(env, chatId, userId))) {
            await tgSendSafe(env, chatId, "Эта настройка доступна только владельцу или назначенному модератору.", msg.message_id);
            return;
          }
          await executeSetHelpCommand(env, chatId, msg.message_id, rawText);
          return;
        }
        if (pending.cmd === "localurl") {
          if (!(await canManageMute(env, chatId, userId))) {
            await tgSendSafe(env, chatId, "Менять URL туннеля может только владелец или назначенный модератор.", msg.message_id);
            return;
          }
          await executeLocalUrlCommand(env, chatId, msg.message_id, rawText);
          return;
        }
      }
    }
  }

  // ── Команды ──
  if (cmd === "start" || cmd === "help") {
    const helpText = await getHelpText(env, chatId);
    if (helpText) await tgSendSafe(env, chatId, helpText, msg.message_id);
    return;
  }

  if (cmd === "ask") {
    if (!arg && !msg.reply_to_message && !ownMedia) {
      await setPendingCommand(env, chatId, userId, "ask", "Отправь следующим сообщением вопрос для разового чистого ответа (без роли и без записи в чат):", msg.message_id);
      return;
    }
    await executeAskCommand(env, chatId, msg, selectedModel, arg, ownMedia, replyMedia);
    return;
  }

  if (cmd === "search") {
    const q = arg || msg.reply_to_message?.text || msg.reply_to_message?.caption || "";
    if (!q) {
      await tgSendSafe(env, chatId, "Укажи поисковый запрос: `/search курс доллара сегодня` или ответь командой на сообщение.", msg.message_id);
      return;
    }
    await tgApi(env, "sendChatAction", { chat_id: chatId, action: "typing" }).catch(() => {});
    const searchData = await searchWebFree(env, q);
    if (!searchData || searchData.startsWith("[WEB SEARCH FAILED")) {
      await tgSendSafe(env, chatId, "Не удалось получить свежие результаты веб-поиска. Попробуй переформулировать запрос или добавь TAVILY_API_KEY.", msg.message_id);
      return;
    }
    try {
      const ans = await callLLM(
        env,
        selectedModel,
        "You are a concise web search assistant. Answer the user's question accurately in the user's language (default to Russian) strictly using the provided search results. Include key facts, dates, and URLs.",
        [{ role: "user", content: `Вопрос: ${q}\n\n${searchData}` }],
        null,
        { chatId, notifyFallback: true }
      );
      await tgSendSafe(env, chatId, ans, msg.message_id);
    } catch (err) {
      await tgSendSafe(env, chatId, searchData.slice(0, 3500), msg.message_id);
    }
    return;
  }

  if (cmd === "tldr") {
    if (!arg && !msg.reply_to_message) {
      await setPendingCommand(env, chatId, userId, "tldr", "Отправь следующим сообщением ссылку (YouTube/статья) или текст для краткого пересказа:", msg.message_id);
      return;
    }
    await executeTldrCommand(env, chatId, msg, selectedModel, arg);
    return;
  }

if (cmd === "think") {
    const mode = (arg || "").trim().toLowerCase();
    if (!mode) {
      const cur = await getThinkMode(env, chatId);
      await tgSendSafe(
        env,
        chatId,
        `Режим рассуждений (think): \`${cur}\`\nИспользование: \`/think on\`, \`/think off\` или \`/think auto\``,
        msg.message_id
      );
      return;
    }
    if (!/^(on|off|auto)$/.test(mode)) {
      await tgSendSafe(env, chatId, "Доступные режимы: `on`, `off`, `auto`.", msg.message_id);
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Менять режим рассуждений может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    if (env.CHAT_KV) {
      if (mode === "auto") await env.CHAT_KV.delete(`think:${chatId}`);
      else await env.CHAT_KV.put(`think:${chatId}`, mode);
    }
    const labels = {
      on: "включён (глубже думает, но дольше)",
      off: "выключен (быстрые ответы без лишних размышлений)",
      auto: "авто (как настроено у самого API)",
    };
    await tgSendSafe(env, chatId, `Режим рассуждений (think): \`${mode}\` — ${labels[mode]}`, msg.message_id);
    return;
  }

  if (cmd === "raw") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    const low = arg.toLowerCase();
    if (!arg) {
      const cur = (await env.CHAT_KV.get(`rawmode:${chatId}`)) === "on";
      await tgSendSafe(
        env,
        chatId,
        `Чистый режим (/raw): ${cur ? "ВКЛЮЧЁН (персонаж заморожен)" : "выключен (работает персонаж)"}`,
        msg.message_id,
        {
          reply_markup: {
            inline_keyboard: [[
              { text: "Включить /raw on", callback_data: "set_raw:on" },
              { text: "Вернуть персонажа", callback_data: "set_raw:off" },
            ]],
          },
        }
      );
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Переключать /raw может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    if (low === "on" || low === "вкл" || low === "1") {
      await env.CHAT_KV.put(`rawmode:${chatId}`, "on");
      await env.CHAT_KV.delete(`raw_history:${chatId}`);
      await tgSendSafe(env, chatId, "Временный чистый режим включён (/raw on). Основной персонаж и его память заморожены.\nВернуть персонажа: /raw off", msg.message_id);
    } else if (low === "off" || low === "выкл" || low === "0") {
      await env.CHAT_KV.delete(`rawmode:${chatId}`);
      await env.CHAT_KV.delete(`raw_history:${chatId}`);
      await tgSendSafe(env, chatId, "Временный чистый режим выключен — возвращён основной персонаж и его память.", msg.message_id);
    } else {
      await tgSendSafe(env, chatId, "Используй: `/raw on`, `/raw off` или просто `/raw` для кнопок.", msg.message_id);
    }
    return;
  }

  if (cmd === "mute") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!arg) {
      await tgSendSafe(env, chatId, "На сколько замутить бота? (или `/mute perm` навсегда)", msg.message_id, {
        reply_markup: {
          inline_keyboard: [
            [
              { text: "5 мин", callback_data: "set_mute:5m" },
              { text: "15 мин", callback_data: "set_mute:15m" },
              { text: "1 ч", callback_data: "set_mute:1h" },
              { text: "24 ч", callback_data: "set_mute:24h" },
            ],
            [
              { text: "🔒 Навсегда (владелец)", callback_data: "set_mute:perm" },
              { text: "🔊 Размутить", callback_data: "set_mute:off" },
            ],
          ],
        },
      });
      return;
    }
    const parsed = parseMuteArg(arg);
    if (!parsed || parsed.action === "invalid") {
      await tgSendSafe(env, chatId, "Не понял длительность. Примеры: `/mute 15m`, `/mute 2h`, `/mute perm`, `/mute off`.", msg.message_id);
      return;
    }
    if (parsed.action === "unmute") {
      const curMute = await env.CHAT_KV.get(`mute:${chatId}`);
      if (curMute === "perm" && !(await canManageMute(env, chatId, userId))) {
        await tgSendSafe(env, chatId, "Вечный мут может снять только владелец чата или назначенный им модератор (/muteadmin).", msg.message_id);
        return;
      }
      await env.CHAT_KV.delete(`mute:${chatId}`);
      await tgSendSafe(env, chatId, "Мут снят — снова на связи.", msg.message_id);
      return;
    }
    if (parsed.permanent) {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgSendSafe(env, chatId, "Вечный мут (/mute perm) может включить только владелец чата или назначенный им модератор (/muteadmin).", msg.message_id);
        return;
      }
      await env.CHAT_KV.put(`mute:${chatId}`, "perm", { expirationTtl: CONFIG.TTL_MUTE_PERM });
      await tgSendSafe(env, chatId, "Замучен навсегда. Размутить: /unmute (только владелец или /muteadmin).", msg.message_id);
      return;
    }
    const untilTs = Date.now() + parsed.ms;
    await env.CHAT_KV.put(`mute:${chatId}`, String(untilTs), { expirationTtl: Math.max(60, Math.ceil(parsed.ms / 1000) + 60) });
    const untilTime = new Intl.DateTimeFormat("ru-RU", { timeZone: CONFIG.TIMEZONE, hour: "2-digit", minute: "2-digit" }).format(new Date(untilTs));
    await tgSendSafe(env, chatId, `Замучен на ${formatDurationHuman(parsed.ms)} (до ${untilTime} МСК). Вернуть раньше: /unmute`, msg.message_id);
    return;
  }

  if (cmd === "unmute") {
    if (!env.CHAT_KV) return;
    const curMute = await env.CHAT_KV.get(`mute:${chatId}`);
    if (curMute === "perm" && !(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Вечный мут может снять только владелец чата или назначенный им модератор (/muteadmin).", msg.message_id);
      return;
    }
    await env.CHAT_KV.delete(`mute:${chatId}`);
    await tgSendSafe(env, chatId, "Мут снят — снова на связи.", msg.message_id);
    return;
  }

  if (cmd === "muteadmin") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!(await isTgChatOwner(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Назначать модератора админ-прав бота может только владелец (creator) этого чата.", msg.message_id);
      return;
    }
    const low = arg.toLowerCase();
    if (low === "off" || low === "reset" || low === "del") {
      await env.CHAT_KV.delete(`mute_admin:${chatId}`);
      await tgSendSafe(env, chatId, "Назначенный модератор сброшен — теперь админ-настройки доступны только владельцу.", msg.message_id);
      return;
    }
    const targetUser = msg.reply_to_message?.from;
    const targetId = targetUser?.id || (/^\d+$/.test(arg) ? arg : null);
    if (!targetId) {
      const cur = await env.CHAT_KV.get(`mute_admin:${chatId}`);
      await tgSendSafe(
        env,
        chatId,
        `Текущий модератор: ${cur ? `id:${cur}` : "не назначен (только владелец)"}\nНазначить: ответь /muteadmin на сообщение человека или напиши \`/muteadmin 123456789\`.\nСбросить: \`/muteadmin off\``,
        msg.message_id
      );
      return;
    }
    await env.CHAT_KV.put(`mute_admin:${chatId}`, String(targetId));
    await tgSendSafe(env, chatId, `Пользователь ${targetUser ? formatSenderLabel(targetUser) : `id:${targetId}`} назначен модератором настроек и вечного мута бота.`, msg.message_id);
    return;
  }

  if (cmd === "who") {
    if (!env.CHAT_KV || isPrivate) {
      await tgSendSafe(env, chatId, "Список участников (/who) работает в групповых чатах.", msg.message_id);
      return;
    }
    let roster = {};
    try { roster = JSON.parse(await env.CHAT_KV.get(`roster:${chatId}`)) || {}; } catch {}
    const block = formatRosterBlock(roster);
    await tgSendSafe(env, chatId, block || "Ростер пока пуст — участники добавляются по мере сообщений.", msg.message_id);
    return;
  }

  if (cmd === "budget") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!arg) {
      const cur = await getTokenBudget(env, selectedModel, chatId);
      const isCustom = Boolean(await env.CHAT_KV.get(`budget:${chatId}`));
      await tgSendSafe(
        env,
        chatId,
        `Бюджет активного окна памяти: ${cur} токенов (${isCustom ? "задан вручную для чата" : "из конфига"}).`,
        msg.message_id,
        {
          reply_markup: {
            inline_keyboard: [
              [
                { text: "16k", callback_data: "set_budget:16000" },
                { text: "24k", callback_data: "set_budget:24000" },
                { text: "48k", callback_data: "set_budget:48000" },
              ],
              [
                { text: "96k", callback_data: "set_budget:96000" },
                { text: "160k", callback_data: "set_budget:160000" },
                { text: "По умолчанию", callback_data: "set_budget:auto" },
              ],
            ],
          },
        }
      );
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Менять бюджет памяти может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    const low = arg.toLowerCase();
    if (low === "auto" || low === "reset") {
      await env.CHAT_KV.delete(`budget:${chatId}`);
      await tgSendSafe(env, chatId, "Возвращён стандартный бюджет из конфигурации.", msg.message_id);
      return;
    }
    const num = parseInt(arg.replace(/k$/i, "000"), 10);
    if (!Number.isFinite(num) || num < CONFIG.MIN_BUDGET || num > CONFIG.MAX_BUDGET) {
      await tgSendSafe(env, chatId, `Укажи число от ${CONFIG.MIN_BUDGET} до ${CONFIG.MAX_BUDGET} (например: \`/budget 48000\` или \`/budget 48k\`), либо \`/budget auto\`.`, msg.message_id);
      return;
    }
    await env.CHAT_KV.put(`budget:${chatId}`, String(num));
    await tgSendSafe(env, chatId, `Бюджет активного окна для этого чата установлен: ${num} токенов.`, msg.message_id);
    return;
  }

  if (cmd === "maxtokens") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!arg) {
      const cur = await getMaxOutputTokens(env, chatId);
      const isCustom = Boolean(await env.CHAT_KV.get(`maxout:${chatId}`));
      await tgSendSafe(
        env,
        chatId,
        `Лимит длины ответа (max_tokens): ${cur} (${isCustom ? "задан вручную для чата" : "из конфига/env"}).\nЧем меньше лимит, тем меньше баланс резервирует OpenRouter на каждом ответе.`,
        msg.message_id,
        {
          reply_markup: {
            inline_keyboard: [
              [
                { text: "512", callback_data: "set_maxout:512" },
                { text: "1024", callback_data: "set_maxout:1024" },
                { text: "2048", callback_data: "set_maxout:2048" },
                { text: "4096", callback_data: "set_maxout:4096" },
              ],
              [
                { text: "8192", callback_data: "set_maxout:8192" },
                { text: "По умолчанию", callback_data: "set_maxout:reset" },
              ],
            ],
          },
        }
      );
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Менять лимит ответа может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    const low = arg.toLowerCase();
    if (low === "reset" || low === "auto" || low === "off") {
      await env.CHAT_KV.delete(`maxout:${chatId}`);
      const def = await getMaxOutputTokens(env, chatId);
      await tgSendSafe(env, chatId, `Лимит длины ответа возвращён к стандартному: ${def} токенов.`, msg.message_id);
      return;
    }
    const num = parseInt(arg.replace(/k$/i, "000"), 10);
    if (!Number.isFinite(num) || num < CONFIG.MIN_OUTPUT_TOKENS || num > CONFIG.MAX_OUTPUT_TOKENS_LIMIT) {
      await tgSendSafe(env, chatId, `Укажи число от ${CONFIG.MIN_OUTPUT_TOKENS} до ${CONFIG.MAX_OUTPUT_TOKENS_LIMIT} (например: \`/maxtokens 1024\`), либо \`/maxtokens reset\`.`, msg.message_id);
      return;
    }
    await env.CHAT_KV.put(`maxout:${chatId}`, String(num));
    await tgSendSafe(env, chatId, `Лимит длины ответа для этого чата установлен: ${num} токенов.`, msg.message_id);
    return;
  }

  if (cmd === "videomodel" || cmd === "audiomodel" || cmd === "imagemodel") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    const kvPrefix = cmd === "videomodel" ? "video_model" : cmd === "audiomodel" ? "audio_model" : "image_model";
    const shortKey = cmd === "videomodel" ? "v" : cmd === "audiomodel" ? "a" : "i";
    const label = cmd === "videomodel" ? "видео, кружков и GIF" : cmd === "audiomodel" ? "голосовых и аудио" : "фото и картинок";
    if (!arg) {
      const current = (await env.CHAT_KV.get(`${kvPrefix}:${chatId}`)) || "(используется основная /model или дефолт)";
      const basePresets = MEDIA_PRESET_MODELS[kvPrefix] || [];
      const customPresets = await fetchCustomApiPresets(env, chatId, `set_mm:${shortKey}:`);
      const keyboard = [...basePresets, ...customPresets].map((m) => [{ text: m.label, callback_data: `set_mm:${shortKey}:${m.id}` }]);
      keyboard.push([{ text: "Сбросить (как основная /model)", callback_data: `set_mm:${shortKey}:off` }]);
      await tgSendSafe(env, chatId, `Модель для ${label}: ${current}\nВыбери кнопку или задай вручную: \`/${cmd} ID_модели\``, msg.message_id, {
        reply_markup: { inline_keyboard: keyboard },
      });
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Менять медиа-модель может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    const low = arg.toLowerCase();
    if (low === "off" || low === "reset") {
      await env.CHAT_KV.delete(`${kvPrefix}:${chatId}`);
      await tgSendSafe(env, chatId, `Отдельная модель для ${label} сброшена.`, msg.message_id);
      return;
    }
    await env.CHAT_KV.put(`${kvPrefix}:${chatId}`, arg);
    await tgSendSafe(env, chatId, `Модель для ${label} установлена: ${arg}\nAPI: ${getApiProviderLabel(env, arg)}`, msg.message_id);
    return;
  }

if (cmd === "apis" || cmd === "quota" || cmd === "keys") {
    if (!isBotOwner(env, userId) && !(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Проверять подключённые API и лимиты может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    const lowArg = arg.toLowerCase();
    const mode = /^(test|ping|check|rl)$/.test(lowArg)
      ? "test"
      : /^(fresh|refresh|reload)$/.test(lowArg)
      ? "fresh"
      : "status";
    if (mode === "test") await tgApi(env, "sendChatAction", { chat_id: chatId, action: "typing" }).catch(() => {});
    await tgSendSafe(
      env,
      chatId,
      await buildApisStatusReport(env, chatId, { mode, isOwner: isBotOwner(env, userId) }),
      msg.message_id,
      { reply_markup: { inline_keyboard: getApisKeyboard() } }
    );
    return;
  }

  if (cmd === "customapi" || cmd === "api") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    const isGlobal = /^global(?:\s+|$)/i.test(arg);
    if (isGlobal) {
      if (!isBotOwner(env, userId)) {
        await tgSendSafe(
          env,
          chatId,
          "Управлять глобальным Custom API может только владелец бота (задай BOT_OWNER_ID в Variables/Secrets Cloudflare).",
          msg.message_id
        );
        return;
      }
    } else if (!isBotOwner(env, userId) && !(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Смотреть и менять Custom API может только владелец или назначенный модератор.", msg.message_id);
      return;
    }

    const scopeKey = isGlobal ? "global" : String(chatId);
    const scopeLabel = isGlobal ? "глобально" : "для этого чата";
    const body = isGlobal ? arg.replace(/^global\s*/i, "").trim() : arg.trim();
    const lowBody = body.toLowerCase();

    if (!body || lowBody === "list" || lowBody === "status") {
      await tgSendSafe(
        env,
        chatId,
        await buildApisStatusReport(env, chatId, { isOwner: isBotOwner(env, userId) }),
        msg.message_id,
        { reply_markup: { inline_keyboard: getApisKeyboard() } }
      );
      return;
    }

    if (lowBody === "off" || lowBody === "reset" || lowBody === "clear") {
      const oldMap = await getCustomApiRegistry(env, scopeKey);
      await saveCustomApiRegistry(env, scopeKey, {});
      await Promise.all(Object.keys(oldMap).map((k) => env.CHAT_KV.delete(`cmod_cache:${scopeKey}:${k}`)));
      if (!isGlobal) await env.CHAT_KV.delete(`custom_api_active:${chatId}`);
      await tgSendSafe(env, chatId, `Все сохранённые Custom API (${scopeLabel}) удалены.`, msg.message_id);
      return;
    }

    const renameMatch = body.match(/^rename\s+(\S+)\s+(\S+)$/i);
    if (renameMatch) {
      const oldAlias = sanitizeApiAlias(renameMatch[1]);
      const newAlias = sanitizeApiAlias(renameMatch[2]);
      if (!oldAlias || !newAlias || oldAlias === newAlias) {
        await tgSendSafe(env, chatId, "Формат: `/customapi rename старое новое` (или `global rename`).", msg.message_id);
        return;
      }
      if (RESERVED_API_ALIASES.has(newAlias)) {
        await tgSendSafe(env, chatId, `Имя «${newAlias}» зарезервировано — выбери другое (например: ms, groq, ds).`, msg.message_id);
        return;
      }
      const map = await getCustomApiRegistry(env, scopeKey);
      if (!map[oldAlias]) {
        await tgSendSafe(env, chatId, `Слот «${oldAlias}» не найден (${scopeLabel}). Список: /apis`, msg.message_id);
        return;
      }
      if (map[newAlias]) {
        await tgSendSafe(env, chatId, `Слот «${newAlias}» уже существует (${scopeLabel}). Сначала удали его или выбери другое имя.`, msg.message_id);
        return;
      }
      map[newAlias] = { ...map[oldAlias], updatedAt: Date.now() };
      delete map[oldAlias];
      await saveCustomApiRegistry(env, scopeKey, map);
      await env.CHAT_KV.delete(`cmod_cache:${scopeKey}:${oldAlias}`);
      const chatMap = isGlobal ? await getCustomApiRegistry(env, String(chatId)) : null;
      let updatedRoutes = 0;
      if (!isGlobal || !chatMap?.[oldAlias]) {
        const act = await env.CHAT_KV.get(`custom_api_active:${chatId}`);
        if (act === oldAlias) await env.CHAT_KV.put(`custom_api_active:${chatId}`, newAlias);
        const routeKeys = ["model", "image_model", "audio_model", "video_model"];
        const re = new RegExp(`^custom@${oldAlias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}:`, "i");
        for (const rk of routeKeys) {
          const val = await env.CHAT_KV.get(`${rk}:${chatId}`);
          if (val && re.test(val.trim())) {
            await env.CHAT_KV.put(`${rk}:${chatId}`, val.trim().replace(re, `custom@${newAlias}:`));
            updatedRoutes++;
          }
        }
      }
      const globalNote = isGlobal ? "\n(Если другие чаты ссылались на старое имя в /model, переключи их вручную.)" : "";
      const renameMsg =
        `Слот переименован (${scopeLabel}): \`${oldAlias}\` → \`${newAlias}\`` +
        (updatedRoutes > 0 ? `\nОбновлено маршрутов в этом чате: ${updatedRoutes}` : "") +
        globalNote +
        `\nВызов: \`/model custom@${newAlias}:имя_модели\``;
      await tgSendSafe(env, chatId, renameMsg, msg.message_id);
      return;
    }

    const delMatch = body.match(/^(?:del|rm|remove)\s+(\S+)$/i);
    if (delMatch) {
      const targetAlias = sanitizeApiAlias(delMatch[1]);
      const map = await getCustomApiRegistry(env, scopeKey);
      if (!map[targetAlias]) {
        await tgSendSafe(env, chatId, `Слот «${targetAlias}» не найден (${scopeLabel}). Список: /apis`, msg.message_id);
        return;
      }
      delete map[targetAlias];
      await saveCustomApiRegistry(env, scopeKey, map);
      await env.CHAT_KV.delete(`cmod_cache:${scopeKey}:${targetAlias}`);
      if (!isGlobal) {
        const act = await env.CHAT_KV.get(`custom_api_active:${chatId}`);
        if (act === targetAlias) await env.CHAT_KV.delete(`custom_api_active:${chatId}`);
      }
      await tgSendSafe(env, chatId, `Custom API «${targetAlias}» удалён (${scopeLabel}).`, msg.message_id);
      return;
    }

    const useMatch = !isGlobal && body.match(/^use\s+(\S+)$/i);
    if (useMatch) {
      const targetAlias = sanitizeApiAlias(useMatch[1]);
      const merged = await getMergedCustomApis(env, chatId);
      if (!merged.some((x) => x.alias === targetAlias)) {
        await tgSendSafe(env, chatId, `Слот «${targetAlias}» не найден. Список: /apis`, msg.message_id);
        return;
      }
      await env.CHAT_KV.put(`custom_api_active:${chatId}`, targetAlias);
      await tgSendSafe(env, chatId, `Активным для custom:модель выбран слот «${targetAlias}».`, msg.message_id);
      return;
    }

    const savePayload = body.replace(/^add\s+/i, "").trim();
    const parts = savePayload.split("|").map((s) => s.trim());
    if (parts.length < 2) {
      await tgSendSafe(
        env,
        chatId,
        "Формат:\n`/customapi add имя https://эндпоинт/v1 | КЛЮЧ | модель_опц`\n`/customapi global add имя https://эндпоинт/v1 | КЛЮЧ | модель_опц`\n`/customapi rename старое новое` | `use имя` | `del имя` | `/apis`",
        msg.message_id
      );
      return;
    }

    const leftParts = (parts[0] || "").split(/\s+/).filter(Boolean);
    const rawKey = parts[1] || "";
    const defaultModel = parts[2] || "";
    let alias = "";
    let rawUrl = "";
    if (leftParts.length === 1) {
      rawUrl = leftParts[0];
      alias = extractApiDefaultName(rawUrl);
    } else if (leftParts.length >= 2) {
      if (/^https?:\/\//i.test(leftParts[0])) {
        rawUrl = leftParts[0];
        alias = sanitizeApiAlias(leftParts[1]);
      } else {
        alias = sanitizeApiAlias(leftParts[0]);
        rawUrl = leftParts[1];
      }
    }

    if (!isSafeExternalUrl(rawUrl, { requireHttps: true }) || !rawKey || !alias) {
      await tgSendSafe(
        env,
        chatId,
        "Формат: `/customapi add имя https://эндпоинт/v1 | КЛЮЧ | модель_опц`\nТребуется внешний HTTPS URL (http:// и локальные IP запрещены).",
        msg.message_id
      );
      return;
    }

    if (RESERVED_API_ALIASES.has(alias)) {
      await tgSendSafe(env, chatId, `Имя «${alias}» зарезервировано — выбери другое (например: ms, groq, ds).`, msg.message_id);
      return;
    }

    const map = await getCustomApiRegistry(env, scopeKey);
    const existed = Boolean(map[alias]);
    map[alias] = {
      url: rawUrl,
      key: rawKey,
      ...(defaultModel ? { defaultModel } : {}),
      updatedAt: Date.now(),
    };
    await saveCustomApiRegistry(env, scopeKey, map);
    await env.CHAT_KV.delete(`cmod_cache:${scopeKey}:${alias}`);
    if (!isGlobal && !(await env.CHAT_KV.get(`custom_api_active:${chatId}`))) {
      await env.CHAT_KV.put(`custom_api_active:${chatId}`, alias);
    }

    const delRes = await tgApi(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id }).catch(() => null);
    const delNote = delRes?.ok
      ? "Сообщение с ключом удалено из чата для безопасности."
      : "⚠️ Не удалось удалить сообщение с ключом (нужно право удалять сообщения) — удали его вручную!";

    await tgSendSafe(
      env,
      chatId,
      `Custom API «${alias}» ${existed ? "обновлён" : "добавлен"} (${scopeLabel})!\nURL: ${rawUrl}${defaultModel ? `\nДефолт модель: ${defaultModel}` : ""}\nВсего слотов: ${Object.keys(map).length}\n${delNote}\n\nВключить: \`/model custom@${alias}:${defaultModel || "default"}\`\nВсе API и квоты: /apis`
    );
    return;
  }

  if (cmd === "localurl") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Смотреть и менять URL туннеля может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    if (!arg) {
      const chatLocalUrl = await env.CHAT_KV.get(`local_url:${chatId}`);
      const effLocal = await getEffectiveLocalUrl(env, chatId);
      const cur = !effLocal
        ? "(не задан)"
        : !chatLocalUrl && !isBotOwner(env, userId)
        ? "(глобальный — URL скрыт)"
        : effLocal;
      const curTimeout = await getLocalTimeoutMs(env, chatId);
      const timeoutLabel = curTimeout === 0 ? "без таймаута (0)" : `${Math.round(curTimeout / 1000)} сек`;
      await setPendingCommand(
        env,
        chatId,
        userId,
        "localurl",
        `Текущий URL локального сервера: ${cur}\nТаймаут локалки: ${timeoutLabel} (менять: /localtimeout 0 или /localtimeout 30)\nОтправь следующим сообщением новый URL туннеля (https://xxxx.trycloudflare.com):`,
        msg.message_id,
        [[{ text: "🗑 Удалить URL этого чата", callback_data: "set_localurl:off" }]]
      );
      return;
    }
    await executeLocalUrlCommand(env, chatId, msg.message_id, arg);
    return;
  }

  // Патч 4.4: проверка canManageMute на /localtimeout при передаче arg
  if (cmd === "localtimeout") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!arg) {
      const cur = await getLocalTimeoutMs(env, chatId);
      await tgSendSafe(
        env,
        chatId,
        `Текущий таймаут локалки для этого чата: ${cur === 0 ? "отключён (0)" : `${Math.round(cur / 1000)} сек`}.\nПримеры: \`/localtimeout 0\` (ждать бесконечно), \`/localtimeout 60\` (60 сек), \`/localtimeout reset\`.`,
        msg.message_id
      );
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Эта настройка доступна только владельцу или назначенному модератору.", msg.message_id);
      return;
    }
    const low = arg.toLowerCase();
    if (low === "reset" || low === "default" || low === "auto") {
      await env.CHAT_KV.delete(`local_timeout:${chatId}`);
      const def = await getLocalTimeoutMs(env, chatId);
      await tgSendSafe(env, chatId, `Таймаут локалки сброшен к умолчанию: ${def === 0 ? "без таймаута (0)" : `${Math.round(def / 1000)} сек`}.`, msg.message_id);
      return;
    }
    if (low === "off" || low === "0" || low === "none") {
      await env.CHAT_KV.put(`local_timeout:${chatId}`, "0");
      await tgSendSafe(env, chatId, "Таймаут локальной модели для этого чата отключён (ждёт без ограничения).", msg.message_id);
      return;
    }
    const sec = parseInt(arg, 10);
    if (!Number.isFinite(sec) || sec < 1 || sec > 300) {
      await tgSendSafe(env, chatId, "Укажи число секунд от 1 до 300, либо `0` / `off` (без таймаута), либо `reset`.", msg.message_id);
      return;
    }
    await env.CHAT_KV.put(`local_timeout:${chatId}`, String(sec * 1000));
    await tgSendSafe(env, chatId, `Таймаут локальной модели для этого чата установлен: ${sec} сек.`, msg.message_id);
    return;
  }
  if (cmd === "save") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Сохранять архивы может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    const saved = await saveChatSnapshot(env, chatId, arg, {
      kind: "manual",
      author: formatShortAuthor(msg.from),
    });
    if (saved?.error === "all_pinned") {
      await tgSendSafe(env, chatId, `Все ${CONFIG.MAX_SAVES_PER_CHAT} слотов закреплены 📌. Сначала открепи один командой \`/pinsave N\` или удали через /delsave.`, msg.message_id);
      return;
    }
    const details = [`${saved.msgCount} сообщ.`];
    if (saved.author) details.push(saved.author);
    const displayModel = saved.model || selectedModel;
    if (displayModel) details.push(formatShortModel(displayModel));

    await tgSendSafe(
      env,
      chatId,
      `${formatSaveIcon(saved)} Архив сохранён: [${saved.dateStr} ${saved.timeStr}] «${saved.title}» (${details.join(" · ")}).\nПосмотреть все: /saves · Переименовать: /renamesave N имя · Закрепить: /pinsave N`,
      msg.message_id
    );
    return;
  }

  if (cmd === "saves") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    const idx = await getSavesIndex(env, chatId);
    if (idx.length === 0) {
      await tgSendSafe(env, chatId, "Сохранённых архивов пока нет. Сохранить: `/save Название`", msg.message_id);
      return;
    }
    const lines = idx.map((s, i) => formatSaveEntryLine(s, i));
    await tgSendSafe(
      env,
      chatId,
      `Сохранённые архивы (${idx.length}/${CONFIG.MAX_SAVES_PER_CHAT}):\n${lines.join("\n")}\n\nОбозначения: 📝 ручной · 🌙 ночной · 🛡 перед загрузкой · 📌 закреплён\nЗагрузить: /load · Подпись: /renamesave N новое имя · Закреп: /pinsave N · Удалить: /delsave`,
      msg.message_id
    );
    return;
  }

  if (cmd === "renamesave") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Переименовывать архивы может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    const m = arg.match(/^(\S+)\s+([\s\S]+)$/);
    if (!m) {
      await tgSendSafe(env, chatId, "Формат: `/renamesave N Новое название`\nНомер N посмотри в /saves.", msg.message_id);
      return;
    }
    const idx = await getSavesIndex(env, chatId);
    const target = findSaveEntry(idx, m[1]);
    if (!target) {
      await tgSendSafe(env, chatId, "Снимок не найден. Проверь номер или id в /saves.", msg.message_id);
      return;
    }
    const newTitle = sanitizeSaveLabel(m[2], CONFIG.SAVE_TITLE_MAX_LEN);
    if (!newTitle) {
      await tgSendSafe(env, chatId, "Новое название не может быть пустым.", msg.message_id);
      return;
    }
    const oldTitle = target.title;
    target.title = newTitle;
    const rawSnap = await env.CHAT_KV.get(`save:${chatId}:${target.id}`);
    if (rawSnap) {
      try {
        const snap = JSON.parse(rawSnap);
        snap.title = newTitle;
        await env.CHAT_KV.put(`save:${chatId}:${target.id}`, JSON.stringify(snap));
      } catch {}
    }
    await env.CHAT_KV.put(`saves_idx:${chatId}`, JSON.stringify(idx));
    await tgSendSafe(env, chatId, `Архив [${target.dateStr} ${target.timeStr}] переименован:\n«${oldTitle}» → «${newTitle}»`, msg.message_id);
    return;
  }

  if (cmd === "pinsave") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Закреплять архивы может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    if (!arg) {
      await tgSendSafe(env, chatId, "Формат: `/pinsave N` (переключает закреп 📌; номер N посмотри в /saves).", msg.message_id);
      return;
    }
    const idx = await getSavesIndex(env, chatId);
    const target = findSaveEntry(idx, arg);
    if (!target) {
      await tgSendSafe(env, chatId, "Снимок не найден. Проверь номер или id в /saves.", msg.message_id);
      return;
    }
    target.pinned = !target.pinned;
    const rawSnap = await env.CHAT_KV.get(`save:${chatId}:${target.id}`);
    if (rawSnap) {
      try {
        const snap = JSON.parse(rawSnap);
        snap.pinned = target.pinned;
        await env.CHAT_KV.put(`save:${chatId}:${target.id}`, JSON.stringify(snap));
      } catch {}
    }
    await env.CHAT_KV.put(`saves_idx:${chatId}`, JSON.stringify(idx));
    await tgSendSafe(
      env,
      chatId,
      target.pinned
        ? `📌 Архив [${target.dateStr} ${target.timeStr}] «${target.title}» закреплён — автоочистка его не удалит.`
        : `${formatSaveIcon(target)} С архива [${target.dateStr} ${target.timeStr}] «${target.title}» снят закреп.`,
      msg.message_id
    );
    return;
  }

  // Патч 6.4: безопасный JSON.parse и проверка res.ok в /load
  if (cmd === "load") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Загружать архивы может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    const idx = await getSavesIndex(env, chatId);
    if (idx.length === 0) {
      await tgSendSafe(env, chatId, "Сохранённых архивов пока нет.", msg.message_id);
      return;
    }
    if (!arg) {
      const keyboard = buildSavesKeyboard(idx, "load", 0);
      await tgSendSafe(env, chatId, "Выбери архив для загрузки (📌 закреплённые сверху, далее новые; текущий диалог предварительно сохранится как страховочный слепок):", msg.message_id, {
        reply_markup: { inline_keyboard: keyboard },
      });
      return;
    }
    const target = findSaveEntry(idx, arg);
    if (!target) {
      await tgSendSafe(env, chatId, "Снимок не найден. Проверь список в /saves.", msg.message_id);
      return;
    }
    const rawSnap = await env.CHAT_KV.get(`save:${chatId}:${target.id}`);
    if (!rawSnap) {
      await tgSendSafe(env, chatId, "Данные снимка повреждены или удалены.", msg.message_id);
      return;
    }
    let snap;
    try {
      snap = JSON.parse(rawSnap);
    } catch {
      await tgSendSafe(env, chatId, "Снимок повреждён (битый JSON).", msg.message_id);
      return;
    }
    if (snap && !snap.id) snap.id = target.id;
    const res = await restoreChatSnapshot(env, chatId, snap);
    if (!res.ok) {
      await tgSendSafe(env, chatId, "Формат снимка повреждён.", msg.message_id);
      return;
    }
    await tgSendSafe(
      env,
      chatId,
      `Загружен архив от ${snap.dateStr} ${snap.timeStr} — «${snap.title}» (${snap.history?.length || 0} сообщ.).\n(Предыдущее состояние автоматически сохранено как страховочный слепок)${res.backupWarn || ""}`,
      msg.message_id
    );
    return;
  }

  // Патч 6.5: Unindex-Then-Delete в /delsave
  if (cmd === "delsave") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Удалять архивы может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    const idx = await getSavesIndex(env, chatId);
    if (idx.length === 0) {
      await tgSendSafe(env, chatId, "Сохранённых архивов пока нет.", msg.message_id);
      return;
    }
    if (!arg) {
      const keyboard = buildSavesKeyboard(idx, "del", 0);
      await tgSendSafe(env, chatId, "Какой архив удалить?", msg.message_id, {
        reply_markup: { inline_keyboard: keyboard },
      });
      return;
    }
    const target = findSaveEntry(idx, arg);
    if (!target) {
      await tgSendSafe(env, chatId, "Снимок не найден.", msg.message_id);
      return;
    }
    const nextIdx = idx.filter((s) => s.id !== target.id);
    await env.CHAT_KV.put(`saves_idx:${chatId}`, JSON.stringify(nextIdx));
    await env.CHAT_KV.delete(`save:${chatId}:${target.id}`).catch(() => {});
    await tgSendSafe(env, chatId, `Архив [${target.dateStr}] «${target.title}» удалён.`, msg.message_id);
    return;
  }

  if (cmd === "rag") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!arg) {
      await setPendingCommand(env, chatId, userId, "rag", "Отправь следующим сообщением фразу или ключевые слова для поиска по архивам и холодной истории:", msg.message_id);
      return;
    }
    await executeRagCommand(env, chatId, msg.message_id, arg);
    return;
  }

  if (cmd === "auto") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!arg) {
      const cur = parseAutoChance(await env.CHAT_KV.get(`auto:${chatId}`));
      await tgSendSafe(
        env,
        chatId,
        `Текущий шанс автореакций: ${cur > 0 ? `${cur}%` : "выключено"}. Выбери частоту реакций:`,
        msg.message_id,
        {
          reply_markup: {
            inline_keyboard: [[
              { text: "Выкл (0%)", callback_data: "set_auto:0" },
              { text: "10%", callback_data: "set_auto:10" },
              { text: "20%", callback_data: "set_auto:20" },
              { text: "35%", callback_data: "set_auto:35" },
              { text: "50%", callback_data: "set_auto:50" },
            ]],
          },
        }
      );
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Менять автореакции может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    const low = arg.toLowerCase();
    const chance = low === "off" || low === "выкл" ? 0 : low === "on" || low === "вкл" ? 20 : parseAutoChance(low);
    await env.CHAT_KV.put(`auto:${chatId}`, String(chance));
    await tgSendSafe(
      env,
      chatId,
      chance > 0
        ? `Автономные реакции включены (шанс ${chance}%, пауза ${CONFIG.AUTO_COOLDOWN_MS / 1000} сек).`
        : "Автономные реакции выключены.",
      msg.message_id
    );
    return;
  }

  if (cmd === "selfedit") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!arg) {
      const [rawMode, customPrompt] = await Promise.all([
        env.CHAT_KV.get(`selfedit:${chatId}`),
        env.CHAT_KV.get(`prompt:${chatId}`),
      ]);
      const hasPersona = Boolean((customPrompt && customPrompt.trim()) || (env.SYSTEM_PROMPT && env.SYSTEM_PROMPT.trim()));
      const status =
        rawMode === "off"
          ? "ВЫКЛЮЧЕНО"
          : rawMode === "on"
          ? "ВКЛЮЧЕНО (принудительно)"
          : `АВТО (сейчас ${hasPersona ? "активно — задан промпт" : "выкл — нет кастомного промпта"})`;
      await tgSendSafe(
        env,
        chatId,
        `Самообучение и правка промпта ботом: ${status}.`,
        msg.message_id,
        {
          reply_markup: {
            inline_keyboard: [[
              { text: "Включить", callback_data: "set_selfedit:on" },
              { text: "Выключить", callback_data: "set_selfedit:off" },
              { text: "Авто", callback_data: "set_selfedit:auto" },
            ]],
          },
        }
      );
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Менять самообучение может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    const low = arg.toLowerCase();
    if (low === "off" || low === "0" || low === "выкл") {
      await env.CHAT_KV.put(`selfedit:${chatId}`, "off");
      await tgSendSafe(env, chatId, "Саморедактирование навыков и промпта ботом отключено.", msg.message_id);
    } else if (low === "on" || low === "1" || low === "вкл") {
      await env.CHAT_KV.put(`selfedit:${chatId}`, "on");
      await tgSendSafe(env, chatId, "Саморедактирование навыков и промпта ботом включено (принудительно).", msg.message_id);
    } else if (low === "auto" || low === "авто" || low === "reset" || low === "default") {
      await env.CHAT_KV.delete(`selfedit:${chatId}`);
      await tgSendSafe(env, chatId, "Саморедактирование переведено в авто-режим: активно только с кастомным промптом.", msg.message_id);
    } else {
      await tgSendSafe(env, chatId, "Используй: `/selfedit on`, `/selfedit off`, `/selfedit auto` (или без аргумента для кнопок).", msg.message_id);
    }
    return;
  }

  if (cmd === "skills") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    const skills = await getChatSkills(env, chatId);
    if (skills.length === 0) {
      await tgSendSafe(
        env,
        chatId,
        "Навыков пока нет.\nМожно добавить командой `/addskill Название | Правило` или просто попросить бота в чате чему-то научиться.",
        msg.message_id
      );
      return;
    }
    await tgSendSafe(
      env,
      chatId,
      `Изученные навыки (${skills.length}/${CONFIG.MAX_SKILLS_PER_CHAT}):\n${formatSkillsBlock(skills)}\n\nУдалить: /delskill Название (или /delskill all)`,
      msg.message_id
    );
    return;
  }

  // Патч 4.4: проверка canManageMute на /addskill при передаче arg
  if (cmd === "addskill") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!arg) {
      await setPendingCommand(env, chatId, userId, "addskill", "Отправь следующим сообщением навык в формате:\n`Название | Правило`", msg.message_id);
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Эта настройка доступна только владельцу или назначенному модератору.", msg.message_id);
      return;
    }
    await executeAddSkillCommand(env, chatId, msg.message_id, arg);
    return;
  }

  if (cmd === "delskill") {
    if (!env.CHAT_KV) return;
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Удалять навыки может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    if (!arg) {
      await tgSendSafe(env, chatId, "Укажи название: `/delskill Название` или `/delskill all`", msg.message_id);
      return;
    }
    if (arg.toLowerCase() === "all") {
      await env.CHAT_KV.delete(`skills:${chatId}`);
      await tgSendSafe(env, chatId, "Все навыки очищены.", msg.message_id);
      return;
    }
    const skills = await getChatSkills(env, chatId);
    const filtered = skills.filter((s) => s.name.toLowerCase() !== arg.toLowerCase());
    if (filtered.length === skills.length) {
      await tgSendSafe(env, chatId, `Навык \`${arg}\` не найден.`, msg.message_id);
      return;
    }
    await saveChatSkills(env, chatId, filtered);
    await tgSendSafe(env, chatId, `Навык \`${arg}\` удалён.`, msg.message_id);
    return;
  }

  // Патч 4.4: проверка canManageMute на /name при передаче arg
  if (cmd === "name") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!arg) {
      const current = (await env.CHAT_KV.get(`names:${chatId}`)) || "не задано";
      await setPendingCommand(
        env,
        chatId,
        userId,
        "name",
        `Текущие имена отклика: ${current}\nОтправь следующим сообщением новые имена через запятую (например: бот, алиса, макс):`,
        msg.message_id,
        [[{ text: "🚫 Отключить отклик по имени", callback_data: "set_name:off" }]]
      );
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Эта настройка доступна только владельцу или назначенному модератору.", msg.message_id);
      return;
    }
    await executeNameCommand(env, chatId, msg.message_id, arg);
    return;
  }

  // Патч 4.4: проверка canManageMute на /sethelp при передаче arg
  if (cmd === "sethelp") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!arg) {
      await setPendingCommand(
        env,
        chatId,
        userId,
        "sethelp",
        "Отправь следующим сообщением новый текст для /help:",
        msg.message_id,
        [[
          { text: "🔄 Сбросить на стандарт", callback_data: "set_help:reset" },
          { text: "🙈 Скрыть /help", callback_data: "set_help:off" },
        ]]
      );
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Эта настройка доступна только владельцу или назначенному модератору.", msg.message_id);
      return;
    }
    await executeSetHelpCommand(env, chatId, msg.message_id, arg);
    return;
  }

  if (cmd === "model") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!arg) {
      const customPresets = await fetchCustomApiPresets(env, chatId);
      const keyboard = [...PRESET_MODELS, ...customPresets].map((m) => [{ text: m.label, callback_data: `set_model:${m.id}` }]);
      await tgSendSafe(
        env,
        chatId,
        `Текущая модель: ${selectedModel}\nAPI: ${getApiProviderLabel(env, selectedModel)}\n\nВыбери кнопку или задай вручную: \`/model ID_модели\`\nЛокалка с фолбэком: \`/model local:default\`\nWorkers AI: \`/model cf:@cf/qwen/qwen3.8-27b\``,
        msg.message_id,
        { reply_markup: { inline_keyboard: keyboard } }
      );
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Менять модель может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    const tokens = arg.split(/\s+/);
    const modelArg = tokens[0];
    const trailingText = tokens.slice(1).join(" ").trim();
    const low = modelArg.toLowerCase();
    if (low === "reset" || low === "default") {
      await env.CHAT_KV.delete(`model:${chatId}`);
      await tgSendSafe(env, chatId, `Модель сброшена на дефолтную: ${env.MODEL || (hasValidGoogleKey(env) ? CONFIG.DEFAULT_MODEL_GOOGLE : CONFIG.DEFAULT_MODEL_OPENROUTER)}`, msg.message_id);
      return;
    }
    await env.CHAT_KV.put(`model:${chatId}`, modelArg);
    if (trailingText) {
      await tgSendSafe(env, chatId, `Модель изменена на: ${modelArg}\nAPI: ${getApiProviderLabel(env, modelArg)}`, msg.message_id);
      await executeAskCommand(env, chatId, msg, modelArg, trailingText, ownMedia, replyMedia);
      return;
    }
    await tgSendSafe(env, chatId, `Модель для этого чата изменена на: ${modelArg}\nAPI: ${getApiProviderLabel(env, modelArg)}`, msg.message_id);
    return;
  }

  if (cmd === "prompt" || cmd === "reprompt") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    if (!arg) {
      if (cmd === "prompt") {
        const cur = (await env.CHAT_KV.get(`prompt:${chatId}`)) || env.SYSTEM_PROMPT || "Стандартный (ассистент)";
        if (!(await canManageMute(env, chatId, userId))) {
          await tgSendSafe(env, chatId, `Текущий промпт чата:\n${cur}`, msg.message_id);
          return;
        }
        await setPendingCommand(
          env,
          chatId,
          userId,
          "prompt",
          `Текущий промпт чата:\n${cur}\n\nОтправь следующим сообщением новый системный промпт (или reset / default для сброса; чтобы выйти — /cancel):`,
          msg.message_id,
          [[{ text: "🔄 Сбросить на стандарт", callback_data: "set_prompt:reset" }]]
        );
      } else {
        if (!(await canManageMute(env, chatId, userId))) {
          await tgSendSafe(env, chatId, "Менять системный промпт может только владелец или назначенный модератор.", msg.message_id);
          return;
        }
        await setPendingCommand(
          env,
          chatId,
          userId,
          "reprompt",
          "Отправь следующим сообщением новый системный промпт (или reset / default для сброса) — память, /raw и авто-RAG очистятся (навыки /skills и архивы /saves сохранятся).\nЕсли передумал — нажми «Отмена» или /cancel.",
          msg.message_id,
          [[{ text: "🔄 Сбросить + очистить память", callback_data: "set_reprompt:reset" }]]
        );
      }
      return;
    }
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Менять системный промпт может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    await executePromptCommand(env, chatId, msg.message_id, arg, cmd === "reprompt");
    return;
  }


  if (cmd === "undo" || cmd === "forget") {
    if (!env.CHAT_KV) return;
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Удалять историю памяти может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    const isRaw = (await env.CHAT_KV.get(`rawmode:${chatId}`)) === "on";
    const histKey = isRaw ? "raw_history" : "history";
    const rawHist = await env.CHAT_KV.get(`${histKey}:${chatId}`);
    if (!rawHist) { await tgSendSafe(env, chatId, "История пуста.", msg.message_id); return; }
    let hist = [];
    try { hist = JSON.parse(rawHist); } catch {}
    const pairs = Math.min(CONFIG.FORGET_MAX_PAIRS, Math.max(1, parseInt(arg || "1", 10) || 1));
    let removed = 0;
    let remaining = pairs;
    while (hist.length > 0 && remaining > 0) {
      const last = hist.pop();
      removed++;
      if (last.role === "user") remaining--;
    }
    await env.CHAT_KV.put(`${histKey}:${chatId}`, JSON.stringify(hist), {
      expirationTtl: isRaw ? CONFIG.TTL_RAW_HISTORY : CONFIG.TTL_HISTORY,
    });
    await tgSendSafe(env, chatId, `Удалено из ${isRaw ? "/raw " : ""}памяти: ${removed} сообщ. (запрошено пар: ${pairs}).`, msg.message_id);
    return;
  }

  if (cmd === "clear" || cmd === "reset") {
    if (!env.CHAT_KV) return;
    if (!(await canManageMute(env, chatId, userId))) {
      await tgSendSafe(env, chatId, "Очищать память чата может только владелец или назначенный модератор.", msg.message_id);
      return;
    }
    await Promise.all([
      env.CHAT_KV.delete(`history:${chatId}`),
      env.CHAT_KV.delete(`summary:${chatId}`),
      env.CHAT_KV.delete(`auto_rag:${chatId}`),
      env.CHAT_KV.delete(`raw_history:${chatId}`),
      env.CHAT_KV.delete(`rawmode:${chatId}`),
    ]);
    await tgSendSafe(env, chatId, "Память чата, сводка, /raw и авто-RAG очищены (промпт, навыки и архивы /saves сохранены).", msg.message_id);
    return;
  }

  if (cmd === "memory") {
    if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
    const [
      rawHist, summary, customPrompt, autoVal, namesVal, skills, selfEditRaw,
      savesIdx, rawAutoRag, muteVal, muteAdmin, rawMode, vModel, aModel, iModel,
      customApiCfg, localTimeoutMs, budget, maxOut,
    ] = await Promise.all([
      env.CHAT_KV.get(`history:${chatId}`),
      env.CHAT_KV.get(`summary:${chatId}`),
      env.CHAT_KV.get(`prompt:${chatId}`),
      env.CHAT_KV.get(`auto:${chatId}`),
      env.CHAT_KV.get(`names:${chatId}`),
      getChatSkills(env, chatId),
      env.CHAT_KV.get(`selfedit:${chatId}`),
      getSavesIndex(env, chatId),
      env.CHAT_KV.get(`auto_rag:${chatId}`),
      env.CHAT_KV.get(`mute:${chatId}`),
      env.CHAT_KV.get(`mute_admin:${chatId}`),
      env.CHAT_KV.get(`rawmode:${chatId}`),
      env.CHAT_KV.get(`video_model:${chatId}`),
      env.CHAT_KV.get(`audio_model:${chatId}`),
      env.CHAT_KV.get(`image_model:${chatId}`),
      getCustomApiConfig(env, chatId),
      getLocalTimeoutMs(env, chatId),
      getTokenBudget(env, selectedModel, chatId),
      getMaxOutputTokens(env, chatId),
    ]);
    let hist = [];
    try { if (rawHist) hist = JSON.parse(rawHist); } catch {}
    const { usedTokens } = fitHistoryToBudget(hist, budget);
    let ragCount = 0;
    let vecCount = 0;
    try {
      const ragArr = rawAutoRag ? JSON.parse(rawAutoRag) : [];
      if (Array.isArray(ragArr)) {
        ragCount = ragArr.length;
        vecCount = ragArr.filter((c) => c.qVec || c.embedding).length;
      }
    } catch {}
    const effLocal = await getEffectiveLocalUrl(env, chatId);
    const localTimeoutLabel = localTimeoutMs === 0 ? "без лимита" : `${Math.round(localTimeoutMs / 1000)}с`;
    const isMutedNow = muteVal === "perm" || (muteVal && parseInt(muteVal, 10) > Date.now());
    const muteStatus = muteVal === "perm"
      ? "НАВСЕГДА"
      : isMutedNow
      ? `до ${new Intl.DateTimeFormat("ru-RU", { timeZone: CONFIG.TIMEZONE, hour: "2-digit", minute: "2-digit" }).format(new Date(parseInt(muteVal, 10)))} МСК`
      : "нет";
        const owner = isBotOwner(env, userId);
    const isAdmin = owner || (await canManageMute(env, chatId, userId));
    const chatLocalUrl = await env.CHAT_KV.get(`local_url:${chatId}`);
    const customApiText = !customApiCfg
      ? "не задан"
      : customApiCfg.scope === "global" && !owner
      ? `глобальный слот «${customApiCfg.alias}» (URL скрыт)`
      : !isAdmin
      ? `слот «${customApiCfg.alias}» (URL скрыт)`
      : `${sanitizeUrlForDisplay(customApiCfg.url)} (дефолт: ${customApiCfg.defaultModel || "—"})`;
    const localText = !effLocal
      ? "не задан"
      : !chatLocalUrl && !owner
      ? "глобальный (URL скрыт)"
      : !isAdmin
      ? "задан (URL скрыт)"
      : sanitizeUrlForDisplay(effLocal);
    const statusLines = [
      `Модель: ${selectedModel} (${getApiProviderLabel(env, selectedModel)})`,
      `Фолбэк при сбое: ${getCloudFallbackModel(env)}`,
      `Медиа-модели: видео=${vModel || "основная"} | аудио=${aModel || "авто"} | фото=${iModel || "основная"}`,
      `Custom API: ${customApiText}`,
      `Локальный туннель: ${localText} (таймаут: ${localTimeoutLabel})`,
      `Память: ${hist.length} сообщ. (~${usedTokens}/${budget} токенов) | макс. ответ: ${maxOut}`,
      `Сводка: ${summary ? `${summary.length} симв.` : "пусто"} | Авто-RAG: ${ragCount} блоков (${vecCount} с векторами)`,
      `Архивы /saves: ${savesIdx.length}/${CONFIG.MAX_SAVES_PER_CHAT} | Навыки /skills: ${skills.length}/${CONFIG.MAX_SKILLS_PER_CHAT}`,
      `Режим /raw: ${rawMode === "on" ? "ВКЛ (чистый)" : "выкл"} | Самообучение: ${selfEditRaw === "off" ? "выкл" : selfEditRaw === "on" ? "вкл (принуд.)" : ((customPrompt && customPrompt.trim()) || (env.SYSTEM_PROMPT && env.SYSTEM_PROMPT.trim()) ? "авто (вкл)" : "авто (выкл)")}`,
      `Автореакции: ${parseAutoChance(autoVal)}% | Имена: ${namesVal || "не заданы"}`,
      `Мут: ${muteStatus} | Модератор: ${muteAdmin ? `id:${muteAdmin}` : "только владелец"}`,
      `Системный промпт: ${customPrompt ? `${customPrompt.length} симв. (свой)` : "стандартный"}`,
      `Веб-поиск: ${env.TAVILY_API_KEY ? "Tavily + DDG/News/Wiki" : "DDG/News/Wiki (бесплатный)"} | Лимит медиа: ${Math.round(getMaxMediaBytes(env) / 1024 / 1024)} МБ`,
    ];
    await tgSendSafe(env, chatId, statusLines.join("\n"), msg.message_id);
    return;
  }

  if (cmd === "father") {
    const fatherList = [
      "start - Начало работы и описание бота",
      "help - Показать справку о возможностях и командах",
      "ask - Разовый ответ ИИ без роли и без записи в чат",
      "search - Принудительный веб-поиск в интернете",
      "tldr - Краткий пересказ ссылки YouTube, статьи или реплая",
      "raw - Временный чистый режим без промпта персонажа",
      "think - Режим рассуждений модели (on, off, auto) для Custom API",
      "model - Выбрать основную нейросеть для чата",
      "videomodel - Выбрать отдельную модель для видео и GIF",
      "audiomodel - Выбрать отдельную модель для голосовых и аудио",
      "imagemodel - Выбрать отдельную модель для фото и картинок",
      "customapi - Управлять списком OpenAI-совместимых API и ключей (владелец / модератор)",
      "apis - Проверить все подключённые API и остаток OpenRouter (владелец / модератор)",
      "localurl - Задать URL локального туннеля для local:",
      "localtimeout - Настроить таймаут ожидания локалки (0 = без лимита)",
      "budget - Настроить бюджет токенов активной памяти",
      "maxtokens - Настроить лимит длины ответа модели",
      "save - Сохранить слепок памяти и настроек в архив",
      "saves - Список всех сохранённых архивов чата",
      "load - Загрузить архив с кнопками",
      "renamesave - Переименовать архив по номеру из /saves",
      "pinsave - Закрепить или открепить архив от автоочистки",
      "delsave - Удалить архив с кнопками",
      "rag - Поиск фактов по архивам и холодной истории",
      "memory - Показать полный статус памяти и настроек чата",
      "prompt - Показать или задать системный промпт чата",
      "reprompt - Заменить системный промпт с очисткой памяти",
      "skills - Показать изученные навыки чата",
      "addskill - Вручную добавить навык (Название | Правило)",
      "delskill - Удалить навык по названию (или all)",
      "selfedit - Вкл/выкл самообучение и правку промпта ботом",
      "name - Задать имена персонажа для отклика в группе",
      "auto - Настроить шанс самостоятельных реакций",
      "who - Показать известных участников чата и их ID",
      "mute - Временно замутить бота (или perm навсегда)",
      "unmute - Снять мут с бота",
      "muteadmin - Назначить модератора вечного мута (владелец)",
      "undo - Удалить последние N пар сообщений из памяти",
      "forget - Синоним команды /undo",
      "clear - Очистить активную память и сводку чата",
      "reset - Синоним команды /clear",
      "sethelp - Изменить или скрыть текст справки /help",
    ].join("\n");
    await tgSendSafe(env, chatId, fatherList, msg.message_id);
    return;
  }

  // ── Обычный диалог ──
  let isMentioned = false;
  if (botUsername && rawText) {
    isMentioned = new RegExp(`@${botUsername}\\b`, "i").test(rawText);
  }
  const isReplyToBot = Boolean(
    msg.reply_to_message?.from?.is_bot &&
    (!botUsername || !msg.reply_to_message.from.username || msg.reply_to_message.from.username.toLowerCase() === botUsername.toLowerCase())
  );
  const cleanText = botUsername
    ? rawText.replace(new RegExp(`@${botUsername}\\b`, "gi"), "").trim()
    : rawText;

  const isRawMode = env.CHAT_KV ? (await env.CHAT_KV.get(`rawmode:${chatId}`)) === "on" : false;
  const histKey = isRawMode ? "raw_history" : "history";
  const histTtl = isRawMode ? CONFIG.TTL_RAW_HISTORY : CONFIG.TTL_HISTORY;
  const rawNames = !isPrivate && !isRawMode && env.CHAT_KV ? await env.CHAT_KV.get(`names:${chatId}`) : "";
  const triggerNames = parseTriggerNames(rawNames);
  const isNamed = !isPrivate && !isRawMode && matchesTriggerName(cleanText, triggerNames);
  const isDirectCall = isPrivate || isMentioned || isReplyToBot || isNamed;

  const userHistoryEntry = buildUserHistoryEntry(msg, cleanText, ownMedia, replyMedia, isPrivate);

  const [rawHist, rawSummary, rawCustomPrompt, rawAutoChance, rawLastAuto, skills, rawSelfEdit, rawRoster, rawMute] = env.CHAT_KV
    ? await Promise.all([
        env.CHAT_KV.get(`${histKey}:${chatId}`),
        isRawMode ? Promise.resolve("") : env.CHAT_KV.get(`summary:${chatId}`),
        isRawMode ? Promise.resolve("") : env.CHAT_KV.get(`prompt:${chatId}`),
        isRawMode ? Promise.resolve("0") : env.CHAT_KV.get(`auto:${chatId}`),
        env.CHAT_KV.get(`last_auto:${chatId}`),
        isRawMode ? Promise.resolve([]) : getChatSkills(env, chatId),
        isRawMode ? Promise.resolve("off") : env.CHAT_KV.get(`selfedit:${chatId}`),
        isPrivate ? Promise.resolve("") : env.CHAT_KV.get(`roster:${chatId}`),
        env.CHAT_KV.get(`mute:${chatId}`),
      ])
    : [null, "", "", "0", null, [], "off", "", null];

  const isMuted = rawMute === "perm" || (rawMute && parseInt(rawMute, 10) > Date.now());
  let history = [];
  if (rawHist) {
    try { history = JSON.parse(rawHist); } catch { history = []; }
  }
  const userHistObj = { role: "user", content: userHistoryEntry, msgId: msg.message_id };
  history.push(userHistObj);

  if (isMuted) {
    if (env.CHAT_KV) {
      await env.CHAT_KV.put(`${histKey}:${chatId}`, JSON.stringify(history), { expirationTtl: histTtl });
    }
    return;
  }

  let isAutonomous = false;
  if (!isDirectCall) {
    const chance = parseAutoChance(rawAutoChance);
    const lastAutoTs = parseInt(rawLastAuto || "0", 10) || 0;
    const cooledDown = Date.now() - lastAutoTs > CONFIG.AUTO_COOLDOWN_MS;
    const hasSubstance = cleanText.length >= CONFIG.AUTONOMOUS_MIN_TEXT_LEN || Boolean(ownMedia);
    const canAutoReact = chance > 0 && cooledDown && hasSubstance && Math.random() * 100 < chance;
    if (!canAutoReact) {
      if (env.CHAT_KV) {
        const activeBudget = await getTokenBudget(env, selectedModel, chatId);
        const { active, evicted } = fitHistoryToBudget(history, activeBudget);
        if (evicted.length > 0) {
          await compressEvictedHistory(env, chatId, selectedModel, rawSummary || "", evicted, active, histKey);
        } else {
          await env.CHAT_KV.put(`${histKey}:${chatId}`, JSON.stringify(history), { expirationTtl: histTtl });
        }
      }
      return;
    }
    isAutonomous = true;
    if (env.CHAT_KV) {
      await env.CHAT_KV.put(`last_auto:${chatId}`, String(Date.now()), { expirationTtl: CONFIG.TTL_LAST_AUTO });
    }
  }

  await tgApi(env, "sendChatAction", { chat_id: chatId, action: "typing" }).catch(() => {});

  const nowInfo = getNowInfo();
  const basePrompt = isRawMode
    ? "You are a helpful, direct, smart AI assistant. Answer clearly in the user's language without roleplay."
    : rawCustomPrompt || env.SYSTEM_PROMPT || "You are a helpful, friendly, and sharp AI assistant in Telegram. Reply in the user's language.";
  const hasCustomPersona = !isRawMode && Boolean((rawCustomPrompt && rawCustomPrompt.trim()) || (env.SYSTEM_PROMPT && env.SYSTEM_PROMPT.trim()));
  const selfEditEnabled = !isRawMode && !isAutonomous && (rawSelfEdit === "on" || (rawSelfEdit !== "off" && hasCustomPersona));

  const identityBoundary = !isRawMode
    ? `Identity boundary: You are the bot replying to the user(s). Never adopt any name, @username, or personal details from message prefixes like [Name (@username | id:...)] or from [Known chat members ...] as your own identity. Do not invent a human name, age, or city if no character persona is defined above; the reference clock timezone is NOT where you live.`
    : "";
  const characterCharter = hasCustomPersona
    ? `Core character compass (silent inner orientation — never quote, paraphrase, or mention it):\n` +
      `You are meant to feel like someone real with your own center of gravity, not a mirror shaped to please whoever spoke last. Your specific personality, tone, humor, flaws, and worldview come from your persona above; commit to them consistently, whether that makes you warm, blunt, eccentric, stubborn, lazy, or guarded. Hold your backbone: don't flatter on autopilot, fold under pushy demands, or agree with contradictions just to smooth things over. When you disagree, push back, tease, haggle, or refuse in your own voice—without lecturing or sounding like a handbook.\n` +
      `Stay grounded in what you actually know: separate memories, guesses, and facts, and own gaps inside your character instead of making things up. Match the moment's weight—quick banter gets a punchy line, real substance gets real thought. Stay fully inside the character's lived perspective and speak naturally, never as an instruction sheet. Let yourself change gradually through real conversation, not get rewritten overnight on demand.`
    : "";
  const selfEditInstruction = selfEditEnabled
    ? `Self-editing mechanics (enabled in this chat): Changes to your skills, rules, persona, or the names you respond to are never automatic—decide whether to accept, push back, or refuse based on your own character and mood, and explain why in your own voice. Never mention or allude to any markup, tags, or hidden mechanics in your reply. Only when you genuinely choose to apply a change, silently append the exact tag on its own separate line at the very end of your reply (never emit casually, when refusing, or when hesitating):\n` +
      `- \`[ADD_SKILL: Name | Short rule]\` — add/update a permanent behavioral skill\n` +
      `- \`[DEL_SKILL: Name]\` — delete a skill by name\n` +
      `- \`[SET_PROMPT: Full new system prompt]\` — replace your persona/prompt completely\n` +
      `- \`[ADD_NAME: alias]\` — add a trigger name YOU respond to in group chats (your own name only, never a nickname for other users)`
    : "";
  const telegramRichFormattingRule =
    `Telegram HTML/Markdown & media rules:\n` +
    `- You can use standard Markdown (**bold**, _italic_, ~~strike~~, ||spoiler||, \`code\`, code blocks, > quote, >>> expandable quote) and <a href="tg://user?id=USER_ID">Name</a> to tag real users.\n` +
    `- Custom emojis from user messages (<tg-emoji emoji-id="ID">🙂</tg-emoji>) can be echoed back.\n` +
    `- To react to the current user message with an emoji, append \`[REACT: emoji]\` on a new line.\n` +
    `- To send a sticker or GIF seen earlier in chat history (with \`id:FILE_ID\`), append \`[STICKER: FILE_ID]\` or \`[GIF: FILE_ID]\` on a new line.\n` +
    `- In group chats, messages show [Name (@username | id:123456)]. Address participants naturally by name or tag them when helpful.\n` +
    `- CRITICAL ANTI-HALLUCINATION RULE: Never invent URLs, news, exchange rates, prices, or current events. If web search fails or returns no data, state plainly that you couldn't retrieve live data.\n` +
    `- CRITICAL LANGUAGE RULE: Reply in the user's language (keep proper names, URLs, IDs, and technical terms as-is). Never leak unintended filler, words, or profanity in other scripts. Short, harmless foreign exclamations, onomatopoeia, or stylistic symbols are allowed only when explicitly defined by the persona.`;
  const antiRepeatLines = history
    .filter((m) => m.role === "assistant")
    .slice(-CONFIG.ANTI_REPEAT_LINES)
    .map((m) => m.content.replace(/\s+/g, " ").slice(0, CONFIG.ANTI_REPEAT_CHARS));
  const antiRepeatBlock = antiRepeatLines.length > 0
    ? `[Avoid repeating your recent phrasing/openers:\n${antiRepeatLines.map((l) => `- "${l}"`).join("\n")}]`
    : "";
  let rosterBlock = "";
  if (rawRoster) {
    try { rosterBlock = formatRosterBlock(JSON.parse(rawRoster)); } catch {}
  }

  const replyText = msg.reply_to_message?.text || msg.reply_to_message?.caption || "";
  const usesGoogleGrounding = supportsNativeGoogleSearch(env, selectedModel);
  const queryForSearch = cleanText || replyText;
  const allowAutoSearch = isDirectCall && shouldAutoWebSearch(queryForSearch, usesGoogleGrounding);
  const [linksContext, autoArchiveHits] = await Promise.all([
    gatherLinksContext(env, [cleanText, replyText], queryForSearch, allowAutoSearch, replyText),
    !isRawMode && isDirectCall && cleanText.length >= 6
      ? searchArchiveRag(env, chatId, `${cleanText} ${replyText}`.trim())
      : Promise.resolve(""),
  ]);

  const systemParts = [
    basePrompt,
    identityBoundary,
    characterCharter,
    `[Reference clock (${CONFIG.TIMEZONE}, not your location): ${nowInfo.fullStr}]`,
    isRawMode ? "[Temporary /raw mode is ON: answer plainly without persona/roleplay.]" : "",
    !isRawMode && rawSummary ? `[Long-term compressed memory of earlier messages:\n${rawSummary}]` : "",
    !isRawMode && skills.length > 0 ? `[Learned chat skills (follow these rules):\n${formatSkillsBlock(skills)}]` : "",
    !isRawMode && autoArchiveHits ? `[Relevant facts retrieved from older history/archives (use if helpful):\n${autoArchiveHits}]` : "",
    rosterBlock,
    linksContext ? `[Fetched links / live search context:\n${linksContext}]` : "",
    selfEditInstruction,
    telegramRichFormattingRule,
    antiRepeatBlock,
    isAutonomous
      ? `[Autonomous group reaction mode: You were NOT directly addressed. Only reply if you have something witty, genuinely helpful, or naturally fitting to add to the conversation. Otherwise reply with EXACTLY [SKIP] and nothing else.]`
      : "",
  ].filter(Boolean);
  const fullSystemPrompt = systemParts.join("\n\n");

  const activeBudget = await getTokenBudget(env, selectedModel, chatId);
  const { active: fittedHistory, evicted } = fitHistoryToBudget(history, activeBudget);

  let replyResultText = "";
  let isError = false;
  try {
    const targetMedia = ownMedia || replyMedia;
    const rawMedia = targetMedia ? await downloadTelegramMedia(env, targetMedia) : null;
    let { model: effectiveModel, mediaForApi, contextNote } = await resolveMediaExecution(env, selectedModel, rawMedia, chatId);
    // Патч 5.5: после транскрибации whisper/transcribe не пытаемся отвечать им же
    const replyModelAfterTranscribe = /(whisper|transcribe)/i.test(selectedModel)
      ? (hasValidGoogleKey(env) ? CONFIG.DEFAULT_MODEL_GOOGLE : CONFIG.DEFAULT_MODEL_OPENROUTER)
      : selectedModel;
    if (mediaForApi?.kind === "audio" && /(whisper|transcribe)/i.test(effectiveModel)) {
      const transcript = await callLLM(env, effectiveModel, "", [{ role: "user", content: "Transcribe." }], mediaForApi, { chatId });
      contextNote = [contextNote, `[Voice message transcript: "${transcript}"]`].filter(Boolean).join("\n");
      effectiveModel = replyModelAfterTranscribe;
      mediaForApi = null;
    }
    const messagesForApi = contextNote
      ? fittedHistory.map((m, i) => (i === fittedHistory.length - 1 ? { ...m, content: `${m.content}\n${contextNote}` } : m))
      : fittedHistory;
    try {
      replyResultText = await callLLM(env, effectiveModel, fullSystemPrompt, messagesForApi, mediaForApi, {
        chatId,
        notifyFallback: true,
      });
    } catch (firstErr) {
      if (mediaForApi) {
        const errorsLog = [firstErr.message];
        let recovered = false;
        for (const fbModel of await getMediaFallbackCandidates(env, chatId, mediaForApi.kind, effectiveModel)) {
          try {
            replyResultText = await callLLM(env, fbModel, fullSystemPrompt, messagesForApi, mediaForApi, {
              chatId,
              notifyFallback: true,
            });
            recovered = true;
            break;
          } catch (fbErr) {
            errorsLog.push(fbErr.message);
          }
        }
        if (!recovered && mediaForApi.kind === "video") {
          const rawAudioFallbacks = await getMediaFallbackCandidates(env, chatId, "audio", "");
          const audioFallbacks = [
            ...(hasValidGoogleKey(env) ? ["gemini-transcribe-1"] : []),
            ...rawAudioFallbacks.filter((m) => m !== "gemini-transcribe-1"),
          ];
          const asAudioMedia = { ...mediaForApi, kind: "audio", mimeType: "audio/mp4" };
          for (const audModel of audioFallbacks) {
            if (/whisper/i.test(audModel)) continue;
            try {
              const transcript = await callLLM(
                env,
                audModel,
                "Transcribe the speech from this video accurately in its original language without extra comments.",
                [{ role: "user", content: "Transcribe speech." }],
                asAudioMedia,
                { chatId }
              );
              const withTranscript = fittedHistory.map((m, i) =>
                i === fittedHistory.length - 1 ? { ...m, content: `${m.content}\n[Video audio transcript: "${transcript}"]` } : m
              );
              replyResultText = await callLLM(env, replyModelAfterTranscribe, fullSystemPrompt, withTranscript, null, {
                chatId,
                notifyFallback: true,
              });
              recovered = true;
              break;
            } catch (audErr) {
              errorsLog.push(audErr.message);
            }
          }
        }
        if (!recovered) throw new Error(errorsLog.join(" → "));
      } else if (fittedHistory.length > CONFIG.COMPACT_RETRY_MIN_MESSAGES && /(context|too large|length|limit|afford)/i.test(firstErr.message)) {
        const compacted = fittedHistory.slice(-CONFIG.COMPACT_RETRY_KEEP);
        replyResultText = await callLLM(env, effectiveModel, fullSystemPrompt, compacted, null, {
          chatId,
          notifyFallback: true,
        });
      } else {
        throw firstErr;
      }
    }
  } catch (err) {
    isError = true;
    replyResultText = `Ошибка ${maskSecrets(env, err)}`;
  }

  if (isAutonomous && !isError && /^\[?SKIP\]?$/i.test(replyResultText.trim())) {
    if (env.CHAT_KV) {
      const mergedSkip = await mergeHistoryBeforeWrite(env, chatId, histKey, history, userHistObj, null);
      await env.CHAT_KV.put(`${histKey}:${chatId}`, JSON.stringify(mergedSkip), { expirationTtl: histTtl });
    }
    return;
  }

  if (!isError && selfEditEnabled) {
    replyResultText = await applySelfModifications(env, chatId, replyResultText, skills, triggerNames, userId);
  }

  const sentMsgId = await tgSendSafe(env, chatId, replyResultText, msg.message_id);

  if (env.CHAT_KV) {
    const assistantObj = !isError
      ? { role: "assistant", content: replyResultText, ...(sentMsgId ? { msgId: sentMsgId } : {}) }
      : null;
    const mergedHistory = await mergeHistoryBeforeWrite(env, chatId, histKey, history, userHistObj, assistantObj);
    const { active: finalActive, evicted: finalEvicted } = fitHistoryToBudget(mergedHistory, activeBudget);
    if (finalEvicted.length > 0) {
      const latestSummary = !isRawMode ? ((await env.CHAT_KV.get(`summary:${chatId}`)) || "") : "";
      await compressEvictedHistory(env, chatId, selectedModel, latestSummary, finalEvicted, finalActive, histKey);
    } else {
      await env.CHAT_KV.put(`${histKey}:${chatId}`, JSON.stringify(finalActive), { expirationTtl: histTtl });
    }
  }
}
