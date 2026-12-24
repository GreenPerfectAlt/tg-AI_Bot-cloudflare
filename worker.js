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
  AFFORD_RETRY_MIN_TOKENS: 512,       // минимум токенов для ретрая
  AFFORD_RETRY_BUFFER: 300,          // буфер безопасности при пересчёте

  // Память и хранение
  SUMMARY_MAX_CHARS: 3000,            // макс. символов в сжатой сводке
  COMPRESS_PROMPT_MAX_CHARS: 2000,    // макс. символов для промпта компрессора
  MAX_SKILLS_PER_CHAT: 25,            // макс. навыков на чат
  MAX_SAVES_PER_CHAT: 20,             // макс. ручных снимков на чат
  MAX_ROSTER_SIZE: 60,                // макс. участников в ростере
  ROSTER_DISPLAY_LIMIT: 15,           // сколько показывать в /who
  AUTO_RAG_MAX_CHUNKS: 120,            // макс. блоков холодной истории
  RAG_RECENT_SLOTS: 12,               // сколько последних снимков искать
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
  TTL_SUMMARY: 2592000,              // 30 дней — сжатая сводка
  TTL_AUTO_RAG: 2592000,             // 30 дней — холодный RAG
  TTL_LAST_AUTO: 86400,              // 1 день — метка авторежима
  TTL_RAW_HISTORY: 86400,            // 1 день — сырая история
  TTL_ACTIVE_DAY: 172800,            // 2 дня — список активных чатов
  TTL_MUTE_PERM: 315360000,          // ~10 лет — перманентный мут
  TTL_PENDING: 300,                  // 5 минут — ожидание ввода
  TTL_AUTOBACKUP_FP: 604800,         // 7 дней — отпечаток автобэкапа
  TTL_ROSTER: 2592000,               // 30 дней — ростер участников

  // Медиа
  MAX_MEDIA_MB: 15,                   // макс. размер файла для скачивания (Bot API лимит 20)
  MAX_MEDIA_MB_HARD_CAP: 20,         // жёсткий потолок (лимит Telegram Bot API)
  MAX_WEB_TEXT_CHARS: 12000,          // макс. символов при чтении веб-страниц
  MAX_DOC_CHARS: 20000,               // макс. символов при чтении документов
  MAX_YOUTUBE_DESC_CHARS: 2000,       // макс. символов описания YouTube

// Сеть и таймауты (мс)
  LLM_TIMEOUT_MS: 0,             // таймаут LLM-запроса (или 0 = без лимита)
  LOCAL_TIMEOUT_MS: 0,               // таймаут локальной модели (0 = без таймаута)
  WEB_FETCH_TIMEOUT_MS: 10000,       // таймаут загрузки веб-страниц
  YOUTUBE_OEMBED_TIMEOUT_MS: 7000,   // таймаут oEmbed
  YOUTUBE_CAPTION_TIMEOUT_MS: 8000,  // таймаут субтитров
  PIPED_TIMEOUT_MS: 6000,            // таймаут Piped/Invidious
  DDG_SEARCH_TIMEOUT_MS: 7500,       // таймаут DuckDuckGo
  GOOGLE_NEWS_TIMEOUT_MS: 7000,      // таймаут Google News RSS
  TAVILY_TIMEOUT_MS: 8000,           // таймаут Tavily
  WIKIPEDIA_TIMEOUT_MS: 6000,        // таймаут Wikipedia
  CBR_TIMEOUT_MS: 5000,              // таймаут ЦБ РФ
  JINA_READER_TIMEOUT_MS: 10000,     // таймаут Jina Reader

  // Поведение
  AUTO_COOLDOWN_MS: 45000,           // пауза между автореакциями
  AUTONOMOUS_MIN_TEXT_LEN: 4,        // мин. длина для автореакции
  REPLY_SNIPPET_CHARS: 250,          // символов в сниппете реплая
  ANTI_REPEAT_LINES: 3,              // сколько последних реплик проверять
  ANTI_REPEAT_CHARS: 140,            // символов из каждой реплики
  SPA_FALLBACK_THRESHOLD: 180,       // порог для SPA-фолбэка через Jina

  // Telegram
  TG_MESSAGE_CHUNK: 3700,            // размер чанка для отправки (лимит 4096, запас на HTML)
  TG_MAX_URLS_PER_MSG: 2,            // макс. ссылок для авто-чтения
  TG_MAX_STICKERS: 2,                // макс. стикеров за раз
  TG_MAX_GIFS: 2,                    // макс. GIF за раз
  TG_MAX_REACTIONS: 2,               // макс. реакций за раз

  // Дедуп и лимиты
  SEEN_UPDATES_CAP: 500,             // макс. update_id в памяти
  NIGHTLY_BACKUP_MAX_CHATS: 50,      // макс. чатов за один крон-прогон
  ACTIVE_DAY_MAX_CHATS: 200,         // макс. чатов в дневном списке
  FORGET_MAX_PAIRS: 50,              // макс. пар для /forget N
  SKILL_NAME_MAX_LEN: 60,            // макс. длина названия навыка
  SKILL_RULE_MAX_LEN: 800,           // макс. длина правила навыка
  SAVE_TITLE_MAX_LEN: 60,            // макс. длина заголовка снимка
  SEARCH_QUERY_MAX_LEN: 200,         // макс. длина поискового запроса
  EMBEDDING_TEXT_MAX_CHARS: 3500,    // макс. символов для эмбеддинга
  EMBEDDING_PRECISION: 100000,       // точность округления эмбеддингов

  // Mute
  MUTE_DEFAULT_MS: 900000,           // 15 минут по умолчанию
  MUTE_MAX_MS: 31536000000,          // 365 дней максимум

  // OpenRouter afford retry
  ESTIMATE_INPUT_OVERHEAD: 300,      // запас при оценке входных токенов

  // Часовой пояс
  TIMEZONE: "Europe/Moscow",
};

// ─── Деструктуризация для удобства ───────────────────────────────────────────
const {
  DEFAULT_MODEL_GOOGLE: DEFAULT_GEMINI_MODEL,
  DEFAULT_MODEL_OPENROUTER: DEFAULT_OPENROUTER_MODEL,
  ACTIVE_TOKEN_BUDGET: DEFAULT_ACTIVE_TOKEN_BUDGET,
  MAX_OUTPUT_TOKENS: DEFAULT_MAX_OUTPUT_TOKENS,
  AUTO_RAG_MAX_CHUNKS,
  SUMMARY_MAX_CHARS,
  MAX_MEDIA_MB: DEFAULT_MAX_MEDIA_MB,
  MAX_WEB_TEXT_CHARS,
  MAX_DOC_CHARS,
  LLM_TIMEOUT_MS,
  LOCAL_TIMEOUT_MS,
  AUTO_COOLDOWN_MS,
  MAX_SKILLS_PER_CHAT,
  MAX_SAVES_PER_CHAT,
  MAX_ROSTER_SIZE,
  TIMEZONE,
  SEEN_UPDATES_CAP,
} = CONFIG;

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

• Настраиваемый бюджет памяти (/budget) + холодный авто-RAG вытесненной истории (эмбеддинги + RRF).
• Настраиваемый лимит длины ответа (/maxtokens) — влияет на резерв баланса OpenRouter.
• Ручные архивы (/save, /load, /rag) и ночной автобэкап по Cron.
• Самообучение (/skills) — запоминаю новые правила и меняю характер прямо по ходу диалога.
• Живые теги участников (@username и Telegram ID), ростер чата (/who), чтение ссылок и субтитров YouTube.
• Чтение текстовых файлов-документов (txt, md, json, код, srt и т.п.).
• Раздельный роутинг моделей (/videomodel, /audiomodel, /imagemodel) и гибридный режим local: с фолбэком.
• Стикер, GIF, цитаты, спойлеры, кастомные эмодзи, отправка и просмотр реакций на сообщения ([REACT]).
• /ask — разовый быстрый ответ чистого ИИ без промпта персонажа и без записи в чат.
• /search — принудительный веб-поиск актуальной информации в интернете без роли.
• /tldr — краткий компактный пересказ видео YouTube, статьи или реплая без роли.
• /raw — временный чистый режим без промпта (основной персонаж и память сохраняются).
• /save, /saves, /load, /renamesave, /pinsave, /delsave — сохранение, подпись, закреп и загрузка слепков памяти и настроек.
• /rag — поиск фактов по всем сохранённым архивам и холодной истории чата.
• /budget — лимит токенов активного окна; /maxtokens — лимит длины ответа.
• /mute, /mute perm (навсегда), /unmute, /muteadmin — мут бота и назначение модератора (владельцем).
• /name — задать имена персонажа для быстрого отклика в группе.
• /auto — настроить шанс самостоятельных реакций в группе.
• /skills, /addskill, /delskill, /selfedit — управление самообучаемыми навыками.
• /prompt, /reprompt — задать системный промпт чата (или с очисткой памяти).
• /forget, /undo, /clear, /reset — управление памятью чата.
• /model — выбрать основную модель; /customapi — свой OpenAI API; /localurl — туннель; /memory — статус.`;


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
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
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

function prepareSafeTelegramHtml(text) {
  const tokens = [];
  const pushToken = (html) => {
    const idx = tokens.length;
    tokens.push(html);
    return `\uE000T${idx}\uE001`;
  };
  let working = text.replace(
    /<a\s+href=["']tg:\/\/user\?id=(\d+)["']\s*>([\s\S]*?)<\/a>/gi,
    (_, userId, label) => pushToken(`<a href="tg://user?id=${userId}">${escapeHtml(label.trim() || "user")}</a>`)
  );
  working = working.replace(
    /<tg-emoji\s+emoji-id=["'](\d+)["']\s*>([\s\S]*?)<\/tg-emoji>/gi,
    (_, emojiId, fallbackEmoji) =>
      pushToken(`<tg-emoji emoji-id="${emojiId}">${escapeHtml(fallbackEmoji.trim() || "⭐")}</tg-emoji>`)
  );
  working = working.replace(/```([a-z0-9_+\-]*)\n?([\s\S]*?)```/gi, (_, lang, code) => {
    const cleanCode = escapeHtml(code.replace(/\n$/, ""));
    if (lang) return pushToken(`<pre><code class="language-${escapeHtmlAttr(lang)}">${cleanCode}</code></pre>`);
    return pushToken(`<pre>${cleanCode}</pre>`);
  });
  working = working.replace(/`([^`\n]+?)`/g, (_, code) => pushToken(`<code>${escapeHtml(code)}</code>`));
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
  working = working.replace(/\*\*([^\n*](?:[\s\S]*?[^\n*])?)\*\*/g, "<b>$1</b>");
  working = working.replace(/__([^\n_](?:[\s\S]*?[^\n_])?)__/g, "<b>$1</b>");
  working = working.replace(/(^|[^*\w])\*([^*\n]+?)\*(?!\*)/g, "$1<i>$2</i>");
  working = working.replace(/~~([^~\n]+?)~~/g, "<s>$1</s>");
  working = working.replace(/\|\|([^|\n]+?)\|\|/g, "<tg-spoiler>$1</tg-spoiler>");
  working = working.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
    const rawUrl = decodeHtmlEntities(url);
    return `<a href="${escapeHtmlAttr(rawUrl)}">${label}</a>`;
  });
  tokens.forEach((html, idx) => {
    working = working.replace(`\uE000T${idx}\uE001`, () => html);
  });
  const hasHtml = /<(b|i|u|s|code|pre|a|blockquote|tg-spoiler|tg-emoji)(\s|>)/i.test(working);
  return { text: working, hasHtml };
}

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
    let txt = (await res.text()).trim();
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
  const ytId = parseYouTubeId(rawUrl);
  if (ytId) return fetchYouTubeInfo(ytId);
  let targetUrl = rawUrl;
  const ghBlobMatch = rawUrl.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/i);
  if (ghBlobMatch) {
    targetUrl = `https://raw.githubusercontent.com/${ghBlobMatch[1]}/${ghBlobMatch[2]}/${ghBlobMatch[3]}`;
  }
  try {
    const res = await fetchWithTimeout(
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
      const fallbackText = await fetchViaJinaReader(targetUrl);
      if (fallbackText) return `[Web page content (via reader): ${rawUrl}]\n${fallbackText}`;
      return `[Link ${rawUrl}: server returned HTTP ${res.status}]`;
    }
    const ctype = (res.headers.get("content-type") || "").toLowerCase();
    if (!/(text|json|xml|javascript|markdown)/i.test(ctype)) {
      return `[Link ${rawUrl}: binary content (${ctype})]`;
    }
    const rawBody = await res.text();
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
    const fallbackText = await fetchViaJinaReader(targetUrl);
    if (fallbackText) return `[Web page content (via reader): ${rawUrl}]\n${fallbackText}`;
    return `[Link ${rawUrl}: fetch error (${err.message})]`;
  }
}

function cleanSearchQuery(raw, fallbackContext = "") {
  let q = raw
    .replace(/https?:\/\/\S+/gi, "")
    .replace(
      /^[\s\S]*?(?:погугли|загугли|нагугли|поищи|найди|google|web\s*search|look\s*up|search(?:\s+the\s+web)?(?:\s+for)?)\s*[:,—-]?\s*/i,
      ""
    )
    .replace(/^(?:просто|это|ещё|еще|инфу|информацию|мне|нам|в\s+сети|в\s+интернете)\s*$/i, "")
    .trim();
  if (q.length < 3 && fallbackContext) {
    q = fallbackContext
      .replace(/^\[[^\]]+\]:\s*/, "")
      .replace(/https?:\/\/\S+/gi, "")
      .replace(/^[\s\S]*?(?:погугли|загугли|нагугли|поищи|найди|google)\s*/i, "")
      .trim();
  }
  return q.slice(0, CONFIG.SEARCH_QUERY_MAX_LEN);
}

function shouldAutoWebSearch(text, usesGoogleGrounding) {
  if (usesGoogleGrounding) return false;
  if (!text || text.length < 3) return false;
  const clean = text.replace(/https?:\/\/\S+/gi, "").trim();
  if (!clean) return false;
  if (
    /(погугли|загугли|поищи|найди в (?:сети|интернете)|в интернете|google|web search|look up|search the web)/i.test(clean)
  ) {
    return true;
  }
  return /(курс|погода|новости|релиз|вышел|вышла|когда выйдет|сколько стоит|цена|сегодня|сейчас|последн|актуальн|weather|news|price|release|latest|current|today)/i.test(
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
    if (/anomaly|captcha|bot/i.test(html.slice(0, 800))) return "";
    const titles = [...html.matchAll(/<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)];
    const snippets = [...html.matchAll(/<a[^>]+class="result__snippet"[^>]*>([\s\S]*?)<\/a>/gi)];
    if (titles.length === 0) return "";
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

async function safeFetchJson(url, options, label, timeoutMs = CONFIG.LLM_TIMEOUT_MS) {
  const res = await fetchWithTimeout(url, options, timeoutMs);
  const rawText = await res.text();
  let data;
  try {
    data = JSON.parse(rawText);
  } catch {
    throw new Error(`${label}: HTTP ${res.status} (не-JSON ответ: ${rawText.slice(0, 180)})`);
  }
  return { res, data };
}

async function downloadTelegramMedia(env, mediaInfo) {
  if (!mediaInfo || !mediaInfo.fileId) return null;
  const maxBytes = getMaxMediaBytes(env);
  if (mediaInfo.fileSize && mediaInfo.fileSize > maxBytes) {
    const sizeMb = (mediaInfo.fileSize / 1024 / 1024).toFixed(1);
    return {
      tooLarge: true,
      kind: mediaInfo.kind,
      tag: mediaInfo.tag,
      note: `[System note: User attached ${mediaInfo.tag} (${sizeMb} MB), which exceeds the ${Math.round(maxBytes / 1024 / 1024)} MB Bot API download limit. Do not claim you watched/heard/read it; respond to their text/caption or politely mention the size limit.]`,
    };
  }
  const tgBase = `https://${"api.telegram.org"}`;
  const infoRes = await fetch(
    `${tgBase}/bot${env.BOT_TOKEN}/getFile?file_id=${encodeURIComponent(mediaInfo.fileId)}`
  );
  const infoData = await infoRes.json();
  const filePath = infoData.result?.file_path;
  if (!filePath) {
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
  const fileRes = await fetch(directUrl);
  if (!fileRes.ok) throw new Error(`Ошибка скачивания файла из Telegram: HTTP ${fileRes.status}`);
  const buffer = await fileRes.arrayBuffer();
  if (buffer.byteLength > maxBytes) {
    const sizeMb = (buffer.byteLength / 1024 / 1024).toFixed(1);
    return {
      tooLarge: true,
      kind: mediaInfo.kind,
      tag: mediaInfo.tag,
      note: `[System note: User attached ${mediaInfo.tag} (${sizeMb} MB), exceeding the ${Math.round(maxBytes / 1024 / 1024)} MB limit. Respond based on text/caption.]`,
    };
  }
  if (mediaInfo.kind === "text_doc") {
    const text = new TextDecoder("utf-8").decode(buffer).slice(0, CONFIG.MAX_DOC_CHARS);
    return { kind: "text_doc", text, tag: mediaInfo.tag, mimeType: mediaInfo.mimeType };
  }
  return { kind: mediaInfo.kind, mimeType: mediaInfo.mimeType, base64: arrayBufferToBase64(buffer), directUrl, tag: mediaInfo.tag };
}


async function resolveMediaExecution(env, selectedModel, mediaData, chatId = null) {
  if (!mediaData) return { model: selectedModel, mediaForApi: null, contextNote: "" };
  if (mediaData.tooLarge) return { model: selectedModel, mediaForApi: null, contextNote: mediaData.note };
  if (mediaData.kind === "text_doc") {
    return {
      model: selectedModel,
      mediaForApi: null,
      contextNote: `[Attached file content ${mediaData.tag}]:\n${mediaData.text}`,
    };
  }

  const kvImageModel = env.CHAT_KV && chatId ? ((await env.CHAT_KV.get(`image_model:${chatId}`)) || "").trim() : "";
  const kvAudioModel = env.CHAT_KV && chatId ? ((await env.CHAT_KV.get(`audio_model:${chatId}`)) || "").trim() : "";
  const kvVideoModel = env.CHAT_KV && chatId ? ((await env.CHAT_KV.get(`video_model:${chatId}`)) || "").trim() : "";

  if (mediaData.kind === "image") {
    const targetImageModel = kvImageModel || (env.IMAGE_MODEL || "").trim();
    if (targetImageModel) return { model: targetImageModel, mediaForApi: mediaData, contextNote: "" };
    return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
  }

  const clean = selectedModel.trim();
  const isLocal = /^local:/i.test(clean);
  const isCf = /^cf:/i.test(clean);
  const isCustom = /^custom:/i.test(clean);
  const isGoogleDirect = shouldUseGoogleDirect(env, clean);

  if (mediaData.kind === "audio") {
    const configuredAudioModel = kvAudioModel || (env.AUDIO_MODEL || "").trim();
    if (configuredAudioModel) return { model: configuredAudioModel, mediaForApi: mediaData, contextNote: "" };

    const currentSupportsAudio = isLocal
      ? String(env.LOCAL_AUDIO || "").toLowerCase() === "true"
      : isGoogleDirect
      ? /^gemini-/i.test(clean)
      : /^(google\/gemini-|.*omni|.*gpt-4o|.*gpt-audio)/i.test(clean);
    if (currentSupportsAudio) return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };

    if (hasValidGoogleKey(env)) return { model: CONFIG.DEFAULT_AUDIO_MODEL_GOOGLE, mediaForApi: mediaData, contextNote: "" };
    if (env.OPENROUTER_API_KEY) return { model: CONFIG.DEFAULT_AUDIO_MODEL_OPENROUTER, mediaForApi: mediaData, contextNote: "" };
    if (env.AI) return { model: "cf:@cf/openai/whisper-large-v3-turbo", mediaForApi: mediaData, contextNote: "" };
    return {
      model: selectedModel,
      mediaForApi: null,
      contextNote: `[System note: User sent a voice/audio message, but no audio-capable API key or model is configured.]`,
    };
  }

  if (mediaData.kind === "video") {
    const configuredVideoModel = kvVideoModel || (env.VIDEO_MODEL || "").trim();
    if (configuredVideoModel) return { model: configuredVideoModel, mediaForApi: mediaData, contextNote: "" };

    if (isGoogleDirect) return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
    if (isLocal && String(env.LOCAL_VIDEO || "").toLowerCase() === "true") {
      return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
    }
    if (!isLocal && !isCf && !isCustom && String(env.OPENROUTER_VIDEO || "").toLowerCase() === "true") {
      return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
    }

    if (hasValidGoogleKey(env)) return { model: CONFIG.DEFAULT_MODEL_GOOGLE, mediaForApi: mediaData, contextNote: "" };
    if (String(env.OPENROUTER_VIDEO || "").toLowerCase() === "true" && env.OPENROUTER_API_KEY) {
      return { model: CONFIG.DEFAULT_MODEL_OPENROUTER, mediaForApi: mediaData, contextNote: "" };
    }
    if ((await getEffectiveLocalUrl(env, chatId)) && String(env.LOCAL_VIDEO || "").toLowerCase() === "true") {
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
  const clean = rawUrl.trim().replace(/\/+$/, "");
  if (/\/chat\/completions$/i.test(clean)) return clean;
  if (/\/v1$/i.test(clean)) return `${clean}/chat/completions`;
  return `${clean}/v1/chat/completions`;
}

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
  return `[Known chat members (name — id — @username):\n${entries
    .map(([id, u]) => `• ${u.name} — ${id}${u.username ? ` — @${u.username}` : ""}`)
    .join("\n")}]`;
}

export default {
  async fetch(request, env, ctx) {
    if (request.method !== "POST") return new Response("Worker is active (v1.1.0)");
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
          await tgSendSafe(env, chatId, `Внутренняя ошибка воркера: ${err.message}`);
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
  for (const chatId of [...chatIds].slice(0, CONFIG.NIGHTLY_BACKUP_MAX_CHATS)) {
    try {
      const [rawHist, rawSummary] = await Promise.all([
        env.CHAT_KV.get(`history:${chatId}`),
        env.CHAT_KV.get(`summary:${chatId}`),
      ]);
      if (!rawHist) continue;
      const hist = JSON.parse(rawHist);
      if (!Array.isArray(hist) || hist.length < 2) continue;
      const fingerprint = `${hist.length}:${hist[hist.length - 1]?.content?.slice(0, 40) || ""}`;
      const lastSavedFp = await env.CHAT_KV.get(`last_autobackup_fp:${chatId}`);
      if (lastSavedFp === fingerprint) continue;
      const autoLabel = buildAutoSaveLabel(hist, rawSummary || "");
      const cronTitle = autoLabel ? `Ночной · ${autoLabel}` : `Автобэкап ${nowInfo.dateStr}`;
      const saved = await saveChatSnapshot(env, chatId, cronTitle, { kind: "auto_cron" });
      if (saved && !saved.error) {
        await env.CHAT_KV.put(`last_autobackup_fp:${chatId}`, fingerprint, { expirationTtl: CONFIG.TTL_AUTOBACKUP_FP });
      }
    } catch {}
  }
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
  if (!list.includes(strId)) {
    list.push(strId);
    await env.CHAT_KV.put(key, JSON.stringify(list.slice(-CONFIG.ACTIVE_DAY_MAX_CHATS)), { expirationTtl: CONFIG.TTL_ACTIVE_DAY });
  }
}

async function tgApi(env, method, payload) {
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

async function dispatchMediaDirectives(env, chatId, text, replyToMessageId = null) {
  let cleaned = text;
  const stickers = [];
  const gifs = [];
  const reactions = [];
  cleaned = cleaned.replace(/`{0,3}\[STICKER:\s*([^\]]+?)\s*\]`{0,3}/gi, (_, id) => {
    const cleanId = id.trim();
    if (cleanId) stickers.push(cleanId);
    return "";
  });
  cleaned = cleaned.replace(/`{0,3}\[GIF:\s*([^\]]+?)\s*\]`{0,3}/gi, (_, id) => {
    const cleanId = id.trim();
    if (cleanId) gifs.push(cleanId);
    return "";
  });
  cleaned = cleaned.replace(/`{0,3}\[REACT:\s*([^\]]+?)\s*\]`{0,3}/gi, (_, emoji) => {
    const cleanEmoji = emoji.trim().replace(/\uFE0F/g, "").slice(0, 8);
    if (cleanEmoji) reactions.push(cleanEmoji);
    return "";
  });
  cleaned = cleaned.replace(/\n{3,}/g, "\n").trim();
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
  let firstSentMsgId = null;
  for (let i = 0; i < rawSafe.length; i += CONFIG.TG_MESSAGE_CHUNK) {
    const chunk = rawSafe.slice(i, i + CONFIG.TG_MESSAGE_CHUNK);
    const prepared = prepareSafeTelegramHtml(chunk);
    const payload = { chat_id: chatId, text: prepared.text, disable_web_page_preview: true, ...extra };
    if (prepared.hasHtml) payload.parse_mode = "HTML";
    if (replyToMessageId) payload.reply_parameters = { message_id: replyToMessageId };
    let res = await tgApi(env, "sendMessage", payload);
    if (!res.ok) {
      delete payload.parse_mode;
      delete payload.reply_parameters;
      payload.text = chunk.replace(/<[^>]+>/g, "");
      res = await tgApi(env, "sendMessage", payload);
    }
    if (!firstSentMsgId && res?.result?.message_id) firstSentMsgId = res.result.message_id;
  }
  return firstSentMsgId;
}

function shouldUseGoogleDirect(env, modelId) {
  if (!hasValidGoogleKey(env)) return false;
  const clean = modelId.trim();
  if (clean.includes("/") || clean.endsWith(":free") || /^(local|cf|custom):/i.test(clean)) return false;
  return /^(gemini|gemma)-/i.test(clean);
}

function getApiProviderLabel(env, modelId) {
  const clean = modelId.trim();
  if (/^local:/i.test(clean)) return "Локальный туннель (с фолбэком в облако)";
  if (/^cf:/i.test(clean)) return "Cloudflare Workers AI (Free)";
  if (/^custom:/i.test(clean)) return "Custom OpenAI API";
  if (shouldUseGoogleDirect(env, clean)) return "Google AI Studio (прямой)";
  return "OpenRouter";
}

function getCloudFallbackModel(env) {
  const envModel = (env.MODEL || "").trim();
  if (envModel && !/^(local|custom|cf):/i.test(envModel)) return envModel;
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
  const contentLen = parseInt(fileRes.headers.get("content-length") || "0", 10);
  if (contentLen > maxBytes) {
    throw new Error(`Файл превышает лимит ${Math.round(maxBytes / 1024 / 1024)} МБ`);
  }
  const buffer = await fileRes.arrayBuffer();
  if (buffer.byteLength > maxBytes) {
    throw new Error(`Файл превышает лимит ${Math.round(maxBytes / 1024 / 1024)} МБ`);
  }
  mediaData.base64 = arrayBufferToBase64(buffer);
  return mediaData;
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
    timeoutMs
  );
  const content = data.choices?.[0]?.message?.content;
  if (!content || !content.trim()) throw new Error(`Local LLM вернул пустой ответ`);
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
      `Google AI Studio (${cleanModel})`
    );
    if (enableGoogleSearch && data.error?.message && /(tool|search|unsupported|unknown name)/i.test(data.error.message)) {
      ({ data } = await safeFetchJson(
        endpoint,
        { method: "POST", headers, body: JSON.stringify(baseBody) },
        `Google AI Studio (${cleanModel})`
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
      throw new Error(`Google AI Studio (${cleanModel}): ${reason}`);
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
        `OpenRouter (${targetModel})`
      );
      const errMsg = data.error?.message || "";
      const affordMatch = errMsg.match(/can only afford\s+(\d+)/i);
      if (affordMatch && !overrideMaxTokens) {
        const affordableTotal = parseInt(affordMatch[1], 10);
        const estInput = apiMessages.reduce((sum, m) => {
          if (typeof m.content === "string") return sum + estimateTokens(m.content);
          if (Array.isArray(m.content)) {
            return sum + m.content.reduce((ps, p) => ps + (p.type === "text" ? estimateTokens(p.text) : 500), 0);
          }
          return sum;
        }, CONFIG.ESTIMATE_INPUT_OVERHEAD);
        const safeMax = affordableTotal - estInput - CONFIG.AFFORD_RETRY_BUFFER;
        if (safeMax >= CONFIG.AFFORD_RETRY_MIN_TOKENS) return sendOpenRouter(targetModel, safeMax);
      }
      const choice = data.choices?.[0];
      const content = choice?.message?.content;
      if (!content || !content.trim()) {
        const rawReason =
          data.error?.metadata?.raw ||
          data.error?.message ||
          (choice?.finish_reason ? `пустой ответ (finish_reason: ${choice.finish_reason})` : null) ||
          JSON.stringify(data).slice(0, 250);
        throw new Error(`OpenRouter (${targetModel}): ${rawReason}`);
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
  if (/whisper/i.test(cleanId) && mediaData?.kind === "audio") {
    const res = await env.AI.run(cleanId, { audio: mediaData.base64 });
    const transcript = (res?.text || "").trim();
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
  if (!content || !content.trim()) {
    throw new Error(`Cloudflare AI (${cleanId}) вернул пустой ответ`);
  }
  return content;
}


async function getCustomApiConfig(env, chatId) {
  if (!env.CHAT_KV) return null;
  const raw = (chatId && (await env.CHAT_KV.get(`custom_api:${chatId}`))) || (await env.CHAT_KV.get("custom_api:global"));
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function fetchCustomApiPresets(env, chatId) {
  const cfg = await getCustomApiConfig(env, chatId);
  if (!cfg?.url || !cfg?.key) return [];
  const modelsUrl = normalizeLocalEndpoint(cfg.url).replace(/\/chat\/completions$/i, "/models");
  try {
    const res = await fetchWithTimeout(
      modelsUrl,
      { headers: { Authorization: `Bearer ${cfg.key.trim()}` } },
      4000
    );
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data?.data) ? data.data : [];
    const filtered = list.filter((m) => {
      const id = m.id || "";
      if (!id || /ambassador|-pt$|-preview$|image-edit|judger|ea-/i.test(id)) return false;
      return /(qwen4|qwen3\.8|deepseek-v4\.1-flash-\d+|glm-4\.7|omni|vl|audio|whisper)/i.test(id);
    });
    const pool = filtered.length > 0 ? filtered : list;
    pool.sort((a, b) => (b.created || 0) - (a.created || 0));
    return pool
      .slice(0, 8)
      .map((m) => ({
        label: `⚡ ${m.id} (Custom API)`,
        id: `custom:${m.id}`,
      }))
      .filter((item) => `set_mm:v:${item.id}`.length <= 64);
  } catch {
    return [];
  }
}



async function callCustomOpenAICompat(env, chatId, customModelName, systemPrompt, messages, mediaData = null, maxOut = CONFIG.MAX_OUTPUT_TOKENS) {
  const cfg = await getCustomApiConfig(env, chatId);
  if (!cfg?.url || !cfg?.key) {
    throw new Error("Кастомный API не настроен. Задай через: /customapi https://groq.com | ВАШ_КЛЮЧ");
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
  const { data } = await safeFetchJson(
    endpoint,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${cfg.key.trim()}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: modelToUse, messages: apiMessages, max_tokens: maxOut }),
    },
    `Custom API (${modelToUse})`
  );
  const content = data.choices?.[0]?.message?.content;
  if (!content || !content.trim()) {
    const errReason = data.error?.message || JSON.stringify(data).slice(0, 200);
    throw new Error(`Custom API (${modelToUse}): ${errReason}`);
  }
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
        const fbModel = mediaData?.kind === "audio"
          ? ((envAudio && !/^(cf|local|custom):/i.test(envAudio) ? envAudio : "") ||
             (hasValidGoogleKey(env) ? CONFIG.DEFAULT_AUDIO_MODEL_GOOGLE : CONFIG.DEFAULT_AUDIO_MODEL_OPENROUTER))
          : cloudFallbackModel;
        const fbSystem = systemPrompt || "Transcribe this audio accurately in its original language without adding extra comments.";
        try {
          const fbAns = await callCloudLLM(env, fbModel, fbSystem, messages, mediaData, maxOut);
          if (options.notifyFallback) {
            const safeCfErr = String(cfErr.message || "").replace(/[\*\[\]\r\n]+/g, " ").trim().slice(0, 120);
            return `${fbAns}\n\n☁️ *[Workers AI (${cfModelId}) упал (${safeCfErr}) — ответ через ${fbModel}]*`;
          }
          return fbAns;
        } catch (fbErr) {
          throw new Error(`Workers AI (${cfModelId}): ${cfErr.message} → фолбэк ${fbModel}: ${fbErr.message}`);
        }
      }
      throw cfErr;
    }
  }

  if (/^custom:/i.test(cleanModel)) {
    const customModelName = cleanModel.slice("custom:".length).trim();
    return callCustomOpenAICompat(env, options.chatId, customModelName, systemPrompt, messages, mediaData, maxOut);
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
            const safeErr = String(localErr.message || "").replace(/[\*\[\]\r\n]+/g, " ").trim();
            return `${fallbackAns}\n\n☁️ *[Локалка упала (${safeErr}) — ответ через облако: ${fbModel}]*`;
          }
          return fallbackAns;
        } catch (fbErr) {
          throw new Error(`локалка: ${localErr.message} | фолбэк: ${fbErr.message}`);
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
  const prevTail = chunks.length > 0 ? (chunks[chunks.length - 1].text || "").split("\n").slice(-2).join("\n") : "";
  const freshBlock = evictedMessages
    .map((m) => `${m.role === "assistant" ? "Assistant" : "User"}: ${m.content}`)
    .join("\n");
  const textBlock = [prevTail, freshBlock].filter(Boolean).join("\n").slice(0, CONFIG.EMBEDDING_TEXT_MAX_CHARS);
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
  const title = sanitizeSaveLabel(entry?.title || "Без названия", 28);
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

  if (isAuto) {
    const autoCount = idx.filter(isAutoEntry).length;
    const autoCap = Math.floor(CONFIG.MAX_SAVES_PER_CHAT / 2);
    if (autoCount >= autoCap) {
      const oldestAuto = idx.findIndex((s) => !s.pinned && isAutoEntry(s));
      if (oldestAuto !== -1) {
        const [removed] = idx.splice(oldestAuto, 1);
        if (removed?.id) await env.CHAT_KV.delete(`save:${chatId}:${removed.id}`);
      }
    }
  }
  while (idx.length >= CONFIG.MAX_SAVES_PER_CHAT) {
    const oldestAuto = idx.findIndex((s) => !s.pinned && isAutoEntry(s));
    if (isAuto && oldestAuto === -1) return null;
    const removeAt = oldestAuto !== -1 ? oldestAuto : idx.findIndex((s) => !s.pinned);
    if (removeAt === -1) return { error: "all_pinned" };
    const [removed] = idx.splice(removeAt, 1);
    if (removed?.id) await env.CHAT_KV.delete(`save:${chatId}:${removed.id}`);
  }

  const [rawHist, summary, prompt, skills, muteAdmin, names, model, videoModel, audioModel, imageModel, budget, maxout, auto, selfedit] = await Promise.all([
    env.CHAT_KV.get(`history:${chatId}`),
    env.CHAT_KV.get(`summary:${chatId}`),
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
  ]);

  let history = [];
  try { if (rawHist) history = JSON.parse(rawHist); } catch {}

  const autoLabel = !titleArg ? buildAutoSaveLabel(history, summary) : "";
  const cleanTitle = sanitizeSaveLabel(titleArg || autoLabel || `Снимок ${nowInfo.timeStr}`, CONFIG.SAVE_TITLE_MAX_LEN);
  const slotId = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 4)}`;

  const payload = {
    id: slotId,
    title: cleanTitle,
    kind,
    ...(author ? { author } : {}),
    ...(pinned ? { pinned: true } : {}),
    ...(isAuto ? { auto: true } : {}),
    dateStr: nowInfo.dateStr,
    timeStr: nowInfo.timeStr,
    createdAt: nowInfo.ts,
    history,
    summary: summary || "",
    prompt: prompt || "",
    skills,
    muteAdmin: muteAdmin || "",
    names: names || "",
    model: model || "",
    videoModel: videoModel || "",
    audioModel: audioModel || "",
    imageModel: imageModel || "",
    budget: budget || "",
    maxout: maxout || "",
    auto: auto || "",
    selfedit: selfedit || "",
  };
  await env.CHAT_KV.put(`save:${chatId}:${slotId}`, JSON.stringify(payload));
  idx.push({
    id: slotId,
    title: cleanTitle,
    kind,
    ...(author ? { author } : {}),
    ...(pinned ? { pinned: true } : {}),
    ...(model ? { model } : {}),
    dateStr: nowInfo.dateStr,
    timeStr: nowInfo.timeStr,
    msgCount: history.length,
    ...(isAuto ? { auto: true } : {}),
  });
  await env.CHAT_KV.put(`saves_idx:${chatId}`, JSON.stringify(idx));
  return {
    slotId,
    title: cleanTitle,
    kind,
    author,
    pinned,
    model: model || "",
    dateStr: nowInfo.dateStr,
    timeStr: nowInfo.timeStr,
    msgCount: history.length,
  };
}

async function restoreChatSnapshot(env, chatId, snap) {
  const preloadTitle = `Перед загрузкой: ${sanitizeSaveLabel(snap.title || "снимок", 35)}`;
  await saveChatSnapshot(env, chatId, preloadTitle, { kind: "auto_preload" });
  await Promise.all([
    env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(snap.history || []), { expirationTtl: CONFIG.TTL_HISTORY }),
    env.CHAT_KV.delete(`rawmode:${chatId}`),
    env.CHAT_KV.delete(`raw_history:${chatId}`),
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
  ];
  for (const [prefix, val] of kvFields) {
    if (val) await env.CHAT_KV.put(`${prefix}:${chatId}`, String(val));
    else if (val === "") await env.CHAT_KV.delete(`${prefix}:${chatId}`);
  }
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
        try { return JSON.parse(raw); } catch { return null; }
      })
    );
    for (const snap of snapshots) {
      if (!snap) continue;
      const textVal = [snap.title, snap.dateStr, snap.summary, ...(snap.history || []).map((m) => m.content)]
        .filter(Boolean)
        .join("\n");
      const matchingLines = (snap.history || [])
        .filter((m) => stems.some((st) => m.content.toLowerCase().includes(st)))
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
        storedVec: null,
      });
    }
  }

  for (const chunk of autoChunks) {
    const textVal = chunk.text || "";
    const lines = textVal
      .split("\n")
      .filter((line) => stems.some((st) => line.toLowerCase().includes(st)))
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
      storedVec: chunk.qVec || chunk.embedding || null,
    });
  }

  if (rawDocs.length === 0) return "";

  const docCount = rawDocs.length;
  const avgDocLen = rawDocs.reduce((s, d) => s + d.textLen, 0) / docCount || 1;
  const dfMap = new Map();
  for (const st of stems) {
    let df = 0;
    for (const d of rawDocs) if (d.lowText.includes(st)) df++;
    dfMap.set(st, df);
  }

  const k1 = 1.5;
  const b = 0.75;
  const nowTs = Date.now();
  const candidates = [];

  for (const doc of rawDocs) {
    let lexScore = 0;
    for (const st of stems) {
      const df = dfMap.get(st) || 0;
      if (df === 0) continue;
      const tf = doc.lowText.split(st).length - 1;
      if (tf > 0) {
        const idf = Math.log(1 + (docCount - df + 0.5) / (df + 0.5));
        const normTf = (tf * (k1 + 1)) / (tf + k1 * (1 - b + b * (doc.textLen / avgDocLen)));
        lexScore += idf * normTf;
      }
      if (doc.titleLow && doc.titleLow.includes(st)) lexScore += 0.5;
    }

    let vecScore = 0;
    if (queryVec && doc.storedVec) {
      const sim = cosineSimilarity(queryVec, doc.storedVec);
      if (sim >= CONFIG.RAG_VEC_THRESHOLD) vecScore = sim;
    }

    if (lexScore > 0 || vecScore > 0) {
      const ageDays = doc.ts ? Math.max(0, (nowTs - doc.ts) / 86400000) : 0;
      const decay = 1 / (1 + ageDays * 0.03);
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

async function applySelfModifications(env, chatId, rawReply, currentSkills, currentNames, userId = null) {
  const codeBlocks = [];
  let cleaned = rawReply.replace(/```[\s\S]*?```/g, (block) => {
    const idx = codeBlocks.length;
    codeBlocks.push(block);
    return `\uE010C${idx}\uE011`;
  });
  const notes = [];
  let skills = [...currentSkills];
  let skillsChanged = false;
  cleaned = cleaned.replace(
    /(?:^|\n)?[ \t]*(?:[-*•⚙️]+[ \t]*)*`{0,3}\[ADD_SKILL:\s*([^|\]]+?)\s*\|\s*([^\]]+?)\s*\]`{0,3}/gi,
    (_, name, rule) => {
      const cleanName = name.replace(/^[«"'`]+|[»"'`]+$/g, "").trim().slice(0, CONFIG.SKILL_NAME_MAX_LEN);
      const cleanRule = rule.trim().slice(0, CONFIG.SKILL_RULE_MAX_LEN);
      if (cleanName && cleanRule) {
        const idx = skills.findIndex((s) => s.name.toLowerCase() === cleanName.toLowerCase());
        if (idx !== -1) skills[idx] = { name: cleanName, rule: cleanRule };
        else skills.push({ name: cleanName, rule: cleanRule });
        skillsChanged = true;
        notes.push(`навык «${cleanName}» сохранён`);
      }
      return "";
    }
  );
  cleaned = cleaned.replace(
    /(?:^|\n)?[ \t]*(?:[-*•⚙️]+[ \t]*)*`{0,3}\[DEL_SKILL:\s*([^\]]+?)\s*\]`{0,3}/gi,
    (_, name) => {
      const cleanName = name.replace(/^[«"'`]+|[»"'`]+$/g, "").trim();
      const target = cleanName.toLowerCase();
      const before = skills.length;
      skills = skills.filter((s) => s.name.toLowerCase() !== target);
      if (skills.length !== before) {
        skillsChanged = true;
        notes.push(`навык «${cleanName}» удалён`);
      }
      return "";
    }
  );
  if (skillsChanged && env.CHAT_KV) await saveChatSkills(env, chatId, skills);
  const promptRegex = /(?:^|\n)?[ \t]*(?:[-*•⚙️]+[ \t]*)*`{0,3}\[SET_PROMPT:\s*([\s\S]+?)\s*\]`{0,3}/gi;
  const promptMatches = [...cleaned.matchAll(promptRegex)];
  if (promptMatches.length > 0 && env.CHAT_KV) {
    const canEditPrompt = Number(chatId) > 0 || (await canManageMute(env, chatId, userId));
    if (canEditPrompt) {
      const lastPrompt = promptMatches[promptMatches.length - 1][1].trim().slice(0, 4000);
      if (lastPrompt) {
        await env.CHAT_KV.put(`prompt:${chatId}`, lastPrompt);
        notes.push("системный промпт обновлён");
      }
    } else {
      notes.push("смена промпта отклонена (нужны права владельца/модератора)");
    }
    cleaned = cleaned.replace(promptRegex, "");
  }
  const nameRegex = /(?:^|\n)?[ \t]*(?:[-*•⚙️]+[ \t]*)*`{0,3}\[ADD_NAME:\s*([^\]]+?)\s*\]`{0,3}/gi;
  const nameMatches = [...cleaned.matchAll(nameRegex)];
  if (nameMatches.length > 0 && env.CHAT_KV) {
    const updatedNames = new Set(currentNames);
    for (const m of nameMatches) {
      const alias = m[1].replace(/^[«"'`]+|[»"'`]+$/g, "").trim().toLowerCase();
      if (alias.length >= 2) updatedNames.add(alias);
    }
    await env.CHAT_KV.put(`names:${chatId}`, [...updatedNames].join(", "));
    notes.push("добавлено имя отклика");
    cleaned = cleaned.replace(nameRegex, "");
  }
  codeBlocks.forEach((block, idx) => {
    cleaned = cleaned.replace(`\uE010C${idx}\uE011`, () => block);
  });
  cleaned = cleaned.replace(/(?:\n[ \t]*(?:[-*•⚙️]+|`{1,3})[ \t]*)+$/g, "").replace(/\n{3,}/g, "\n").trim();
  if (notes.length > 0) {
    const badge = `\`⚙️ [Самообновление: ${notes.join(", ")}]\``;
    cleaned = cleaned ? `${cleaned}\n${badge}` : badge;
  }
  return cleaned;
}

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
    await tgSendSafe(env, chatId, `Ошибка: ${err.message}`, msg.message_id);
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
    await tgSendSafe(env, chatId, `Ошибка пересказа: ${err.message}`, msg.message_id);
  }
}

async function executePromptCommand(env, chatId, messageId, arg, wipeMemoryToo) {
  if (arg.toLowerCase() === "reset") {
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
  await env.CHAT_KV.put(`prompt:${chatId}`, arg);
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
  if (!/^https?:\/\//i.test(arg)) {
    await tgSendSafe(
      env,
      chatId,
      "Укажи корректный URL туннеля, начинающийся с http:// или https:// (например: https://xxxx.trycloudflare.com).",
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


async function handleUpdate(update, env) {
  // ── Inline-кнопки ──
  if (update.callback_query) {
    const cq = update.callback_query;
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
    if (data === "set_name:off") {
      if (userId) await env.CHAT_KV.delete(`pending:${chatId}:${userId}`);
      await env.CHAT_KV.delete(`names:${chatId}`);
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Отключено" });
      await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Отклик по имени персонажа в этом чате отключён." });
      return;
    }
    if (data.startsWith("set_help:")) {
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
      const snap = JSON.parse(rawSnap);
      await restoreChatSnapshot(env, chatId, snap);
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Загружено!" });
      await tgApi(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: `Загружен архив от ${snap.dateStr} ${snap.timeStr} — «${snap.title}» (${(snap.history || []).length} сообщ. + настройки чата).`,
      });
      return;
    }

    if (data.startsWith("del_snap:")) {
      if (!(await canManageMute(env, chatId, userId))) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Удалять архивы может только владелец или назначенный модератор.", show_alert: true });
        return;
      }
      const snapId = data.slice("del_snap:".length);
      const idx = await getSavesIndex(env, chatId);
      const target = idx.find((s) => s.id === snapId);
      const nextIdx = idx.filter((s) => s.id !== snapId);
      await Promise.all([
        env.CHAT_KV.delete(`save:${chatId}:${snapId}`),
        env.CHAT_KV.put(`saves_idx:${chatId}`, JSON.stringify(nextIdx)),
      ]);
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Удалено" });
      await tgApi(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: target ? `Удалено сохранение [${target.dateStr}] «${target.title}».` : "Сохранение удалено.",
      });
      return;
    }
	if (data.startsWith("del_skill:")) {
		if (!(await canManageMute(env, chatId, userId))) {
		  await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Удалять навыки может только владелец или назначенный модератор.", show_alert: true });
		  return;
		}
		const target = data.slice("del_skill:".length);
      if (target === "all") {
        await env.CHAT_KV.delete(`skills:${chatId}`);
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Все навыки удалены" });
        await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Все навыки этого чата удалены." });
        return;
      }
      const skillIdx = parseInt(target, 10);
      const skills = await getChatSkills(env, chatId);
      const removed = skills[skillIdx];
      if (removed) {
        skills.splice(skillIdx, 1);
        await saveChatSkills(env, chatId, skills);
      }
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Навык удалён" });
      await tgApi(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: removed ? `Навык «${removed.name}» удалён.` : "Навык удалён.",
      });
      return;
    }
    return;
  }

  // ── Редактирование сообщения ──
  if (update.edited_message && env.CHAT_KV) {
    const edited = update.edited_message;
    const rawEdited = edited.text || edited.caption || "";
    const ownMedia = extractMediaInfo(edited);
    if (!rawEdited && !ownMedia) return;
    const chatId = edited.chat.id;
    const botUser = (env.BOT_USERNAME || "").replace(/^@/, "").toLowerCase();
    const isPrivate = edited.chat.type === "private";
    const cleanEdited = botUser ? rawEdited.replace(new RegExp("@" + botUser, "ig"), "").trim() : rawEdited.trim();
    if (cleanEdited.startsWith("/")) return;
    const isRawMode = (await env.CHAT_KV.get(`rawmode:${chatId}`)) === "on";
    const histKey = isRawMode ? `raw_history:${chatId}` : `history:${chatId}`;
    const rawHist = await env.CHAT_KV.get(histKey);
    if (!rawHist) return;
    try {
      const hist = JSON.parse(rawHist);
      const idx = hist.findIndex((m) => m.msgId === edited.message_id && m.role === "user");
      if (idx !== -1) {
        const replyMedia = extractMediaInfo(edited.reply_to_message);
        hist[idx].content = buildUserHistoryEntry(edited, cleanEdited, ownMedia, replyMedia, isPrivate);
        await env.CHAT_KV.put(histKey, JSON.stringify(hist), { expirationTtl: CONFIG.TTL_HISTORY });
      }
    } catch {}
    return;
  }

  // ── Реакции пользователей на сообщения ──
  if (update.message_reaction && env.CHAT_KV) {
    const mr = update.message_reaction;
    const actor = mr.user;
    if (!actor || actor.is_bot) return;
    const chatId = mr.chat.id;
    const isPrivate = mr.chat.type === "private";
    const targetMsgId = mr.message_id;

    await rememberChatMember(env, { chat: mr.chat, from: actor });

    const oldSet = new Set((mr.old_reaction || []).map((r) => r.emoji || r.custom_emoji_id || ""));
    const added = (mr.new_reaction || [])
      .map((r) => (r.type === "emoji" ? r.emoji : r.custom_emoji_id ? `[кастом-эмодзи:${r.custom_emoji_id}]` : ""))
      .filter((val) => val && !oldSet.has(val));

    if (added.length === 0) return;

    const isRawMode = (await env.CHAT_KV.get(`rawmode:${chatId}`)) === "on";
    const histKey = isRawMode ? `raw_history:${chatId}` : `history:${chatId}`;
    const rawHist = await env.CHAT_KV.get(histKey);
    if (!rawHist) return;

    try {
      const hist = JSON.parse(rawHist);
      const targetMsg = hist.find((m) => m.msgId === targetMsgId);
      if (!targetMsg) return;

      const who = isPrivate ? "Пользователь" : formatSenderLabel(actor);
      const snippet = targetMsg.content.replace(/\s+/g, " ").slice(0, 100);
      const whoseMsg = targetMsg.role === "assistant" ? "твоё сообщение" : "сообщение";
      const note = `[Система: ${who} поставил(а) реакцию ${added.join(" ")} на ${whoseMsg} "${snippet}${targetMsg.content.length > 100 ? "..." : ""}"]`;

      hist.push({ role: "user", content: note });
      const chatTokenBudget = await getTokenBudget(env, null, chatId);
      const { active } = fitHistoryToBudget(hist, chatTokenBudget);
      await env.CHAT_KV.put(histKey, JSON.stringify(active), { expirationTtl: CONFIG.TTL_HISTORY });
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
  const userId = msg.from?.id;
  const botUser = (env.BOT_USERNAME || "").replace(/^@/, "").toLowerCase();
  const isPrivate = msg.chat.type === "private";
  const isMentioned = botUser && rawText.toLowerCase().includes("@" + botUser);
  const isReplyToBot = botUser && msg.reply_to_message?.from?.username?.toLowerCase() === botUser;
  let cleanText = botUser ? rawText.replace(new RegExp("@" + botUser, "ig"), "").trim() : rawText.trim();

  await rememberChatMember(env, msg);

  const googleReady = hasValidGoogleKey(env);
  const defaultModel = googleReady ? CONFIG.DEFAULT_MODEL_GOOGLE : CONFIG.DEFAULT_MODEL_OPENROUTER;
  const selectedModel = (env.CHAT_KV && (await env.CHAT_KV.get(`model:${chatId}`))) || env.MODEL || defaultModel;
  const cmdMatch = cleanText.match(/^\/([a-z0-9_!]+)(?:@([a-z0-9_]+))?(?:\s+([\s\S]*))?$/i);

  if (cmdMatch && env.CHAT_KV && userId) await env.CHAT_KV.delete(`pending:${chatId}:${userId}`);

  // ── Двухшаговый ввод ──
  if (!cmdMatch && env.CHAT_KV && userId) {
    const pendingRaw = await env.CHAT_KV.get(`pending:${chatId}:${userId}`);
    if (pendingRaw) {
      await env.CHAT_KV.delete(`pending:${chatId}:${userId}`);
      let pending = null;
      try { pending = JSON.parse(pendingRaw); } catch {}
      if (pending?.cmd) {
        if (pending.cmd === "ask") { await executeAskCommand(env, chatId, msg, selectedModel, cleanText, ownMedia, replyMedia); return; }
        if (pending.cmd === "tldr") { await executeTldrCommand(env, chatId, msg, selectedModel, cleanText); return; }
        if (pending.cmd === "search" && cleanText) { await executeAskCommand(env, chatId, msg, selectedModel, `погугли ${cleanText}`, ownMedia, replyMedia); return; }
        if (pending.cmd === "prompt" && cleanText) {
		if (!(await canManageMute(env, chatId, userId))) { await tgSendSafe(env, chatId, "Менять системный промпт может только владелец или назначенный модератор.", msg.message_id); return; }
				await executePromptCommand(env, chatId, msg.message_id, cleanText, false);
				return;
			  }
        if (pending.cmd === "reprompt" && cleanText) {
          if (!(await canManageMute(env, chatId, userId))) { await tgSendSafe(env, chatId, "Замена промпта с очисткой памяти доступна только владельцу или модератору.", msg.message_id); return; }
          await executePromptCommand(env, chatId, msg.message_id, cleanText, true);
          return;
        }
        if (pending.cmd === "name" && cleanText) { await executeNameCommand(env, chatId, msg.message_id, cleanText); return; }
        if (pending.cmd === "addskill" && cleanText) { await executeAddSkillCommand(env, chatId, msg.message_id, cleanText); return; }
        if (pending.cmd === "rag" && cleanText) { await executeRagCommand(env, chatId, msg.message_id, cleanText); return; }
        if (pending.cmd === "sethelp" && cleanText) { await executeSetHelpCommand(env, chatId, msg.message_id, cleanText); return; }
        if (pending.cmd === "localurl" && cleanText) {
          if (!(await canManageMute(env, chatId, userId))) { await tgSendSafe(env, chatId, "Менять URL туннеля может только владелец или назначенный модератор.", msg.message_id); return; }
          await executeLocalUrlCommand(env, chatId, msg.message_id, cleanText);
          return;
        }
      }
    }
  }

  // ── Команды ──
  if (cmdMatch) {
    const cmd = cmdMatch[1].toLowerCase();
    const targetBot = (cmdMatch[2] || "").toLowerCase();
    const arg = (cmdMatch[3] || "").trim();
    if (!targetBot || !botUser || targetBot === botUser) {
      if (cmd === "cancel") { await tgSendSafe(env, chatId, "Текущее ожидание ввода отменено.", msg.message_id); return; }
      if (cmd === "help" || cmd === "start") {
        const helpText = await getHelpText(env, chatId);
        await tgSendSafe(env, chatId, helpText || "Справка /help в этом чате скрыта. Вернуть: /sethelp reset", msg.message_id);
        return;
      }
      if (cmd === "who") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        let roster = {};
        try { roster = JSON.parse(await env.CHAT_KV.get(`roster:${chatId}`)) || {}; } catch {}
        const entries = Object.entries(roster);
        if (entries.length === 0) {
          await tgSendSafe(env, chatId, "В этом чате я пока никого не запомнил.", msg.message_id);
          return;
        }
        const lines = entries.map(([id, u]) => `• ${u.name}${u.username ? ` (@${u.username})` : ""} — id ${id}`);
        await tgSendSafe(env, chatId, `Кого я знаю в этом чате (${entries.length}):\n${lines.join("\n")}`, msg.message_id);
        return;
      }
      if (cmd === "maxtokens" || cmd === "maxout") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const cur = await getMaxOutputTokens(env, chatId);
        if (!arg) {
          await tgSendSafe(env, chatId,
            `Лимит длины ответа этого чата: ${cur} токенов.\nOpenRouter резервирует баланс под этот лимит ДО генерации: меньше лимит — дешевле запрос, но длинные ответы обрежутся.\nВыбери или задай вручную (/maxtokens 1500, /maxtokens reset):`,
            msg.message_id,
            {
              reply_markup: {
                inline_keyboard: [
                  [
                    { text: "500", callback_data: "set_maxout:500" },
                    { text: "1000", callback_data: "set_maxout:1000" },
                    { text: "2000", callback_data: "set_maxout:2000" },
                  ],
                  [
                    { text: "4000", callback_data: "set_maxout:4000" },
                    { text: "8000", callback_data: "set_maxout:8000" },
                    { text: "🔄 Сброс", callback_data: "set_maxout:reset" },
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
      if (arg.toLowerCase() === "reset" || arg.toLowerCase() === "off") {
          await env.CHAT_KV.delete(`maxout:${chatId}`);
          await tgSendSafe(env, chatId, `Лимит длины ответа сброшен на стандартный (${await getMaxOutputTokens(env, chatId)} токенов).`, msg.message_id);
          return;
        }
        const v = parseInt(arg, 10);
        if (!Number.isFinite(v) || v < CONFIG.MIN_OUTPUT_TOKENS || v > CONFIG.MAX_OUTPUT_TOKENS_LIMIT) {
          await tgSendSafe(env, chatId, `Нужно число от ${CONFIG.MIN_OUTPUT_TOKENS} до ${CONFIG.MAX_OUTPUT_TOKENS_LIMIT} (например: /maxtokens 1500).`, msg.message_id);
          return;
        }
        await env.CHAT_KV.put(`maxout:${chatId}`, String(v));
        await tgSendSafe(env, chatId, `Лимит длины ответа этого чата: ${v} токенов.`, msg.message_id);
        return;
      }
      if (cmd === "customapi" || cmd === "api") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!(await canManageMute(env, chatId, userId))) {
          await tgSendSafe(env, chatId, "Настраивать Custom API может только владелец или назначенный модератор.", msg.message_id);
          return;
        }
        if (!arg) {

          const cur = await getCustomApiConfig(env, chatId);
          await tgSendSafe(
            env,
            chatId,
            `Кастомный OpenAI-совместимый API: ${cur ? `${cur.url} (ключ задан)` : "не задан"}.\n\nЗадать для этого чата:\n/customapi https://groq.com | gsk_ваш_ключ\n\nЗадать глобально для всех чатов:\n/customapi global https://groq.com | gsk_ваш_ключ\n\nПосле этого выбери модель:\n/model custom:qwen/qwen3-32b\n\nУдалить: /customapi off`,
            msg.message_id
          );
          return;
        }
        if (arg.toLowerCase() === "off" || arg.toLowerCase() === "del") {
          await env.CHAT_KV.delete(`custom_api:${chatId}`);
          await tgSendSafe(env, chatId, "Кастомный API для этого чата удалён.", msg.message_id);
          return;
        }
        const isGlobal = /^global\s+/i.test(arg);
        const cleanArg = isGlobal ? arg.replace(/^global\s+/i, "").trim() : arg;
        const [rawUrl, rawKey] = cleanArg.split("|").map((s) => s.trim());
        if (!rawUrl || !rawKey || !/^https?:\/\//i.test(rawUrl)) {
          await tgSendSafe(env, chatId, "Формат: `/customapi https://адрес_api/v1 | ВАШ_API_КЛЮЧ`", msg.message_id);
          return;
        }
        const targetKey = isGlobal ? "custom_api:global" : `custom_api:${chatId}`;
        await env.CHAT_KV.put(targetKey, JSON.stringify({ url: rawUrl, key: rawKey }));
        const delRes = await tgApi(env, "deleteMessage", { chat_id: chatId, message_id: msg.message_id }).catch(() => null);
        const delNote = delRes?.ok
          ? "Сообщение с ключом удалено из чата для безопасности."
          : "⚠️ Не удалось удалить сообщение с ключом (нужно право удалять сообщения) — удали его вручную!";
        await tgSendSafe(
          env,
          chatId,
          `Кастомный API сохранён (${isGlobal ? "глобально" : "для этого чата"}): ${rawUrl}\n${delNote}\nВыбрать модель: /model custom:имя_модели`
        );
        return;
      }

      if (cmd === "father" || cmd === "botfather") {
        // Готовый список команд для вставки в @BotFather -> /setcommands
        const botFatherCommands = [
          "model - Выбрать модель (cf:, custom:, local:, Google, OpenRouter)",
          "videomodel - Задать отдельную модель для видео, кружков и GIF",
          "audiomodel - Задать отдельную модель для голосовых и аудио",
          "imagemodel - Задать отдельную модель для фото и картинок",
          "customapi - Подключить любой OpenAI-совместимый API и ключ",
          "localurl - Задать URL локального туннеля",
          "localtimeout - Настроить таймаут локальной модели",
          "prompt - Задать системный промпт чата",
          "reprompt - Заменить промпт и очистить память",
          "memory - Статус памяти, модели и настроек чата",
          "budget - Лимит токенов активного окна",
          "maxtokens - Лимит длины ответа",
          "mute - Замутить бота (на время или perm навсегда)",
          "unmute - Размутить бота",
          "muteadmin - Назначить модератора мута и архивов (владелец)",
          "name - Задать имена персонажа для отклика в группе",
          "auto - Настроить шанс самостоятельных реакций в группе",
          "who - Список запомненных участников чата",
          "skills - Список навыков чата",
          "addskill - Добавить новый навык (Название | Правило)",
          "delskill - Удалить навык из памяти чата",
          "selfedit - Включить или выключить самообучение бота",
          "save - Сохранить слепок памяти и настроек",
          "saves - Список сохранённых слепков памяти",
          "load - Загрузить слепок памяти (владелец / модератор)",
          "renamesave - Переименовать слепок памяти (владелец / модератор)",
          "pinsave - Закрепить или открепить слепок памяти (владелец / модератор)",
          "delsave - Удалить слепок памяти (владелец / модератор)",
          "rag - Поиск по архивам и холодной истории чата",
          "ask - Разовый ответ чистого ИИ без роли",
          "search - Принудительный веб-поиск в интернете",
          "tldr - Краткий пересказ ссылки, видео или текста",
          "raw - Временный чистый режим без промпта",
          "undo - Забыть последнее сообщение и ответ",
          "clear - Очистить память и авто-RAG (владелец / модератор)",
          "reset - Полный сброс чата (владелец / модератор)",
          "sethelp - Изменить или скрыть текст справки /help",
          "father - Получить список команд для @BotFather",
          "cancel - Отменить текущее ожидание ввода",
          "help - Справка по возможностям",
        ].join("\n");
        await tgSendSafe(
          env,
          chatId,
          `Список команд для меню Telegram (скопируй и отправь в @BotFather → /setcommands):\n\n\`\`\`\n${botFatherCommands}\n\`\`\``,
          msg.message_id
        );
        return;
      }	  
      if (cmd === "localurl" || cmd === "tunnel") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!(await canManageMute(env, chatId, userId))) {
          await tgSendSafe(env, chatId, "Настраивать URL локального туннеля может только владелец или назначенный модератор.", msg.message_id);
          return;
        }
        if (!arg) {
          const curUrl = await getEffectiveLocalUrl(env, chatId);
          await setPendingCommand(
            env, chatId, userId, "localurl",
            `Текущий URL локального сервера: ${curUrl || "не задан"}.\n\nОтправь адрес туннеля следующим сообщением (например: https://xxxx.trycloudflare.com):`,
            msg.message_id,
            [[{ text: "🗑 Удалить URL туннеля", callback_data: "set_localurl:off" }]]
          );
          return;
        }
        await executeLocalUrlCommand(env, chatId, msg.message_id, arg);
        return;
      }
      if (cmd === "localtimeout" || cmd === "timeout") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!arg) {
          const curMs = await getLocalTimeoutMs(env, chatId);
          const curLabel = curMs === 0 ? "выключен (0)" : `${Math.round(curMs / 1000)} сек (${curMs} мс)`;
          await tgSendSafe(
            env,
            chatId,
            `Таймаут локальной модели: ${curLabel}.\n\n/localtimeout 60 — 60 сек\n/localtimeout 0 (или off) — убрать таймаут\n/localtimeout reset — вернуть дефолт`,
            msg.message_id
          );
          return;
        }
        const low = arg.toLowerCase();
        if (low === "reset") {
          await env.CHAT_KV.delete(`local_timeout:${chatId}`);
          const defMs = await getLocalTimeoutMs(env, chatId);
          await tgSendSafe(env, chatId, `Таймаут локалки сброшен на дефолт: ${defMs === 0 ? "выключен" : `${Math.round(defMs / 1000)} сек`}.`, msg.message_id);
          return;
        }
        if (low === "off" || low === "0" || low === "none" || low === "inf" || low === "выкл") {
          await env.CHAT_KV.put(`local_timeout:${chatId}`, "0");
          await tgSendSafe(env, chatId, "Таймаут локальной модели выключен (0).", msg.message_id);
          return;
        }
        const sec = parseInt(low, 10);
        if (!Number.isFinite(sec) || sec < 1) {
          await tgSendSafe(env, chatId, "Укажи секунды (например: /localtimeout 60), 0 / off (убрать) или reset.", msg.message_id);
          return;
        }
        await env.CHAT_KV.put(`local_timeout:${chatId}`, String(sec * 1000));
        await tgSendSafe(env, chatId, `Таймаут локальной модели: ${sec} сек.`, msg.message_id);
        return;
      }
      if (cmd === "muteadmin") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!(await isTgChatOwner(env, chatId, userId))) {
          await tgSendSafe(env, chatId, "Назначать ответственного за мут может только владелец группы.", msg.message_id);
          return;
        }
        const low = arg.toLowerCase();
        if (low === "off" || low === "reset" || low === "del") {
          await env.CHAT_KV.delete(`mute_admin:${chatId}`);
          await tgSendSafe(env, chatId, "Ограничение снято: теперь мутить и размучивать бота могут все.", msg.message_id);
          return;
        }
        const replyUser = msg.reply_to_message?.from;
        if (replyUser && !replyUser.is_bot) {
          await env.CHAT_KV.put(`mute_admin:${chatId}`, String(replyUser.id));
          await tgSendSafe(env, chatId, `Ответственный за мут назначен: ${formatSenderLabel(replyUser)}`, msg.message_id);
          return;
        }
        if (/^\d+$/.test(arg)) {
          await env.CHAT_KV.put(`mute_admin:${chatId}`, arg);
          await tgSendSafe(env, chatId, `Ответственный за мут назначен (id:${arg}).`, msg.message_id);
          return;
        }
        const curAdmin = await env.CHAT_KV.get(`mute_admin:${chatId}`);
        await tgSendSafe(
          env,
          chatId,
          `Ответственный за мут: ${curAdmin ? `id:${curAdmin}` : "не назначен (доступно всем)"}.\n\nКак назначить:\n• Ответом на сообщение нужного человека: /muteadmin\n• По ID: /muteadmin 123456789\n• Сбросить: /muteadmin off`,
          msg.message_id
        );
        return;
      }
      if (cmd === "unmute") {
        if (env.CHAT_KV) {
          const curMute = await env.CHAT_KV.get(`mute:${chatId}`);
          if (curMute === "perm" && !(await canManageMute(env, chatId, userId))) {
            await tgSendSafe(env, chatId, "Снять вечный мут может только владелец или назначенный человек.", msg.message_id);
            return;
          }
          await env.CHAT_KV.delete(`mute:${chatId}`);
        }
        await tgSendSafe(env, chatId, "Мут снят — снова на связи.", msg.message_id);
        return;
      }
      if (cmd === "mute") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const parsed = parseMuteArg(arg);
        const curMute = await env.CHAT_KV.get(`mute:${chatId}`);
        if (parsed?.permanent || ((parsed?.action === "unmute" || parsed?.action === "mute") && curMute === "perm")) {
          if (!(await canManageMute(env, chatId, userId))) {
            await tgSendSafe(env, chatId, "Вечный мут и управление им доступны только владельцу или назначенному человеку.", msg.message_id);
            return;
          }
        }
        if (!parsed) {
          await tgSendSafe(env, chatId, "На сколько замутить бота в этом чате?", msg.message_id, {
            reply_markup: {
              inline_keyboard: [
                [
                  { text: "15 мин", callback_data: "set_mute:15m" },
                  { text: "1 час", callback_data: "set_mute:1h" },
                  { text: "4 часа", callback_data: "set_mute:4h" },
                ],
                [
                  { text: "1 день", callback_data: "set_mute:1d" },
                  { text: "7 дней", callback_data: "set_mute:7d" },
                  { text: "♾ Навсегда", callback_data: "set_mute:perm" },
                ],
                [{ text: "🔊 Размутить", callback_data: "set_mute:off" }],
              ],
            },
          });
          return;
        }
        if (parsed.action === "invalid") {
          await tgSendSafe(env, chatId, "Укажи время: /mute 15m, /mute 2h, /mute 1d, /mute perm или /unmute.", msg.message_id);
          return;
        }
        if (parsed.action === "unmute") {
          await env.CHAT_KV.delete(`mute:${chatId}`);
          await tgSendSafe(env, chatId, "Мут снят — снова на связи.", msg.message_id);
          return;
        }
        if (parsed.permanent) {
          await env.CHAT_KV.put(`mute:${chatId}`, "perm", { expirationTtl: CONFIG.TTL_MUTE_PERM });
          await tgSendSafe(env, chatId, "Замучен навсегда. Размутить: /unmute", msg.message_id);
          return;
        }
        const untilTs = Date.now() + parsed.ms;
        await env.CHAT_KV.put(`mute:${chatId}`, String(untilTs), { expirationTtl: Math.max(60, Math.ceil(parsed.ms / 1000) + 60) });
        const untilTime = new Intl.DateTimeFormat("ru-RU", { timeZone: CONFIG.TIMEZONE, hour: "2-digit", minute: "2-digit" }).format(new Date(untilTs));
        await tgSendSafe(env, chatId, `Замучен на ${formatDurationHuman(parsed.ms)} (до ${untilTime} МСК). Вернуть раньше: /unmute`, msg.message_id);
        return;
      }
      if (cmd === "ask" || cmd === "fast" || cmd === "q") {
        const hasReplyContent = Boolean(msg.reply_to_message?.text || msg.reply_to_message?.caption || replyMedia);
        if (!arg && !ownMedia && !hasReplyContent) {
          await setPendingCommand(env, chatId, userId, "ask", "Напиши свой вопрос следующим сообщением (можно с фото, голосом или ссылкой) — отвечу чисто без промпта персонажа:", msg.message_id);
          return;
        }
        await executeAskCommand(env, chatId, msg, selectedModel, arg, ownMedia, replyMedia);
        return;
      }
      if (cmd === "search" || cmd === "google" || cmd === "web") {
        if (!arg) {
          await setPendingCommand(env, chatId, userId, "search", "Напиши поисковый запрос следующим сообщением — найду актуальную информацию в сети:", msg.message_id);
          return;
        }
        await executeAskCommand(env, chatId, msg, selectedModel, `погугли ${arg}`, ownMedia, replyMedia);
        return;
      }
      if (cmd === "tldr" || cmd === "sum" || cmd === "yt" || cmd === "read") {
        const hasReplyContent = Boolean(msg.reply_to_message?.text || msg.reply_to_message?.caption);
        if (!arg && !hasReplyContent) {
          await setPendingCommand(env, chatId, userId, "tldr", "Отправь ссылку на YouTube/статью или длинный текст следующим сообщением — сделаю краткую выжимку без роли:", msg.message_id);
          return;
        }
        await executeTldrCommand(env, chatId, msg, selectedModel, arg);
        return;
      }
      if (cmd === "raw" || cmd === "pure") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const low = arg.toLowerCase();
      if (low === "on" || low === "вкл" || low === "1" || low === "off" || low === "выкл" || low === "0") {
        if (!(await canManageMute(env, chatId, userId))) {
          await tgSendSafe(env, chatId, "Переключать /raw может только владелец или назначенный модератор.", msg.message_id);
          return;
        }
      }
      if (low === "on" || low === "вкл" || low === "1") {
          await env.CHAT_KV.put(`rawmode:${chatId}`, "on");
          await env.CHAT_KV.delete(`raw_history:${chatId}`);
          await tgSendSafe(env, chatId, "Включён временный чистый режим (/raw on): промпт персонажа и его память заморожены. Вернуть: /raw off", msg.message_id);
          return;
        }
        if (low === "off" || low === "выкл" || low === "0") {
          await env.CHAT_KV.delete(`rawmode:${chatId}`);
          await env.CHAT_KV.delete(`raw_history:${chatId}`);
          await tgSendSafe(env, chatId, "Временный чистый режим выключен — возвращён основной персонаж и его память.", msg.message_id);
          return;
        }
        const isRaw = (await env.CHAT_KV.get(`rawmode:${chatId}`)) === "on";
        await tgSendSafe(env, chatId, `Временный чистый режим (/raw): ${isRaw ? "ВКЛЮЧЁН (персонаж заморожен)" : "выключен (активен персонаж)"}.`, msg.message_id, {
          reply_markup: { inline_keyboard: [[
            { text: "🧹 Включить чистый режим", callback_data: "set_raw:on" },
            { text: "🎭 Вернуть персонажа", callback_data: "set_raw:off" },
          ]]},
        });
        return;
      }
      if (cmd === "save") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const saved = await saveChatSnapshot(env, chatId, arg, {
          kind: "manual",
          author: formatShortAuthor(msg.from),
        });
        if (!saved || saved.error === "all_pinned") {
          await tgSendSafe(
            env,
            chatId,
            `Лимит сохранений (${CONFIG.MAX_SAVES_PER_CHAT}) заполнен закреплёнными 📌 слепками. Открепи (/pinsave) или удали (/delsave) один из них.`,
            msg.message_id
          );
          return;
        }
        await tgSendSafe(
          env,
          chatId,
          `Сохранено в архив:\n• Тип: ${formatSaveIcon(saved)} ручной\n• Дата: ${saved.dateStr} (${saved.timeStr})\n• Название: «${saved.title}»${saved.author ? `\n• Автор: ${saved.author}` : ""}\n• Сообщений в слепке: ${saved.msgCount}\n\nСписок: /saves · Переименовать: /renamesave · Закрепить: /pinsave`,
          msg.message_id
        );
        return;
      }
      if (cmd === "saves") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const idx = await getSavesIndex(env, chatId);
        if (idx.length === 0) { await tgSendSafe(env, chatId, "В этом чате пока нет сохранений. Создать: /save название", msg.message_id); return; }
        const lines = idx.map((s, i) => formatSaveEntryLine(s, i));
        await tgSendSafe(
          env,
          chatId,
          `Сохранённые точки памяти (${idx.length}/${CONFIG.MAX_SAVES_PER_CHAT}):\n\n${lines.join("\n")}\n\n📌 закреп · 📝 ручной · 🌙 ночной · 🛡 перед загрузкой\n/load — загрузить · /renamesave N текст · /pinsave N`,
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
        const sp = arg.search(/\s/);
        if (sp === -1) {
          await tgSendSafe(env, chatId, "Формат: /renamesave 2 Новое название (номер или id из /saves).", msg.message_id);
          return;
        }
        const targetQuery = arg.slice(0, sp).trim();
        const newTitle = sanitizeSaveLabel(arg.slice(sp).trim(), CONFIG.SAVE_TITLE_MAX_LEN);
        if (!newTitle) {
          await tgSendSafe(env, chatId, "Укажи непустое название.", msg.message_id);
          return;
        }
        const idx = await getSavesIndex(env, chatId);
        const target = findSaveEntry(idx, targetQuery);
        if (!target) {
          await tgSendSafe(env, chatId, `Сохранение «${targetQuery}» не найдено. Список: /saves`, msg.message_id);
          return;
        }
        target.title = newTitle;
        const ops = [env.CHAT_KV.put(`saves_idx:${chatId}`, JSON.stringify(idx))];
        const rawSnap = await env.CHAT_KV.get(`save:${chatId}:${target.id}`);
        if (rawSnap) {
          try {
            const snap = JSON.parse(rawSnap);
            snap.title = newTitle;
            ops.push(env.CHAT_KV.put(`save:${chatId}:${target.id}`, JSON.stringify(snap)));
          } catch {}
        }
        await Promise.all(ops);
        await tgSendSafe(env, chatId, `Переименовано: ${formatSaveIcon(target)} «${newTitle}»`, msg.message_id);
        return;
      }
      if (cmd === "pinsave") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!(await canManageMute(env, chatId, userId))) {
          await tgSendSafe(env, chatId, "Закреплять архивы может только владелец или назначенный модератор.", msg.message_id);
          return;
        }
        if (!arg) {
          await tgSendSafe(env, chatId, "Формат: /pinsave 2 (номер или id из /saves — переключит закреп 📌).", msg.message_id);
          return;
        }
        const idx = await getSavesIndex(env, chatId);
        const target = findSaveEntry(idx, arg);
        if (!target) {
          await tgSendSafe(env, chatId, `Сохранение «${arg}» не найдено. Список: /saves`, msg.message_id);
          return;
        }
        if (target.pinned) delete target.pinned;
        else target.pinned = true;
        const ops = [env.CHAT_KV.put(`saves_idx:${chatId}`, JSON.stringify(idx))];
        const rawSnap = await env.CHAT_KV.get(`save:${chatId}:${target.id}`);
        if (rawSnap) {
          try {
            const snap = JSON.parse(rawSnap);
            if (target.pinned) snap.pinned = true;
            else delete snap.pinned;
            ops.push(env.CHAT_KV.put(`save:${chatId}:${target.id}`, JSON.stringify(snap)));
          } catch {}
        }
        await Promise.all(ops);
        await tgSendSafe(
          env,
          chatId,
          target.pinned
            ? `📌 Слепок «${target.title}» закреплён (защищён от автовытеснения).`
            : `Закреп снят со слепка «${target.title}».`,
          msg.message_id
        );
        return;
      }
      if (cmd === "load") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!(await canManageMute(env, chatId, userId))) {
          await tgSendSafe(env, chatId, "Загружать архивы может только владелец или назначенный модератор.", msg.message_id);
          return;
        }
        const idx = await getSavesIndex(env, chatId);
        if (idx.length === 0) { await tgSendSafe(env, chatId, "В этом чате пока нет сохранений.", msg.message_id); return; }
        if (!arg) {
          const keyboard = buildSavesKeyboard(idx, "load", 0);
          await tgSendSafe(env, chatId, "Выбери сохранённую ветку для загрузки:", msg.message_id, { reply_markup: { inline_keyboard: keyboard } });
          return;
        }
        const target = findSaveEntry(idx, arg);
        if (!target) { await tgSendSafe(env, chatId, `Сохранение «${arg}» не найдено. Список: /saves`, msg.message_id); return; }
        const rawSnap = await env.CHAT_KV.get(`save:${chatId}:${target.id}`);
        if (!rawSnap) { await tgSendSafe(env, chatId, "Данные этого сохранения повреждены или удалены.", msg.message_id); return; }
        const snap = JSON.parse(rawSnap);
        await restoreChatSnapshot(env, chatId, snap);
        await tgSendSafe(env, chatId, `Загружен архив от ${snap.dateStr} ${snap.timeStr} — «${snap.title}» (${(snap.history || []).length} сообщ. + настройки чата).`, msg.message_id);
        return;
      }
      if (cmd === "delsave") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!(await canManageMute(env, chatId, userId))) {
          await tgSendSafe(env, chatId, "Удалять архивы может только владелец или назначенный модератор.", msg.message_id);
          return;
        }
        const idx = await getSavesIndex(env, chatId);
        if (idx.length === 0) { await tgSendSafe(env, chatId, "В этом чате нет сохранений.", msg.message_id); return; }
        if (!arg) {
          const keyboard = buildSavesKeyboard(idx, "del", 0);
          await tgSendSafe(env, chatId, "Выбери сохранение для удаления:", msg.message_id, { reply_markup: { inline_keyboard: keyboard } });
          return;
        }
        const target = findSaveEntry(idx, arg);
        if (!target) { await tgSendSafe(env, chatId, "Сохранение не найдено. Список: /saves", msg.message_id); return; }
        const nextIdx = idx.filter((s) => s.id !== target.id);
        await Promise.all([
          env.CHAT_KV.delete(`save:${chatId}:${target.id}`),
          env.CHAT_KV.put(`saves_idx:${chatId}`, JSON.stringify(nextIdx)),
        ]);
        await tgSendSafe(env, chatId, `Удалено сохранение [${target.dateStr}] «${target.title}».`, msg.message_id);
        return;
      }
      if (cmd === "rag") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!arg) {
          await setPendingCommand(env, chatId, userId, "rag", "Напиши следующим сообщением, что найти в сохранённых архивах и истории чата:", msg.message_id);
          return;
        }
        await executeRagCommand(env, chatId, msg.message_id, arg);
        return;
      }
      if (cmd === "budget" || cmd === "tokens" || cmd === "limit") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const low = arg.toLowerCase();
        if (!low) {
          const curBudget = await getTokenBudget(env, selectedModel, chatId);
          const customBudget = await env.CHAT_KV.get(`budget:${chatId}`);
          await tgSendSafe(
            env,
            chatId,
            `Бюджет активного окна: ${curBudget} токенов (${customBudget ? "задан вручную" : "по умолчанию"}).\nВыбери лимит или введи вручную (/budget 12000, /budget 64000, /budget auto):`,
            msg.message_id,
            {
              reply_markup: {
                inline_keyboard: [
                  [
                    { text: "12K", callback_data: "set_budget:12000" },
                    { text: "24K", callback_data: "set_budget:24000" },
                  ],
                  [
                    { text: "48K", callback_data: "set_budget:48000" },
                    { text: "64K", callback_data: "set_budget:64000" },
                  ],
                  [{ text: "🔄 По умолчанию (из env)", callback_data: "set_budget:auto" }],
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
      if (low === "auto" || low === "reset" || low === "off") {
          await env.CHAT_KV.delete(`budget:${chatId}`);
          const defaultBudget = await getTokenBudget(env, selectedModel, chatId);
          await tgSendSafe(env, chatId, `Возвращён стандартный бюджет из конфигурации: ${defaultBudget} токенов.`, msg.message_id);
          return;
        }
        const num = parseInt(low, 10);
        if (!Number.isFinite(num) || num < CONFIG.MIN_BUDGET || num > CONFIG.MAX_BUDGET) {
          await tgSendSafe(env, chatId, `Укажи число от ${CONFIG.MIN_BUDGET} до ${CONFIG.MAX_BUDGET} или /budget auto.`, msg.message_id);
          return;
        }
        await env.CHAT_KV.put(`budget:${chatId}`, String(num));
        await tgSendSafe(env, chatId, `Бюджет активного окна для этого чата установлен: ${num} токенов.`, msg.message_id);
        return;
      }
      if (cmd === "skills") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const skills = await getChatSkills(env, chatId);
        const selfEditEnabled = (await env.CHAT_KV.get(`selfedit:${chatId}`)) !== "off";
        const body = skills.length > 0 ? `Активные навыки этого чата (skills.md):\n\n${formatSkillsBlock(skills)}` : "В этом чате пока нет сохранённых навыков.";
        await tgSendSafe(env, chatId, `${body}\n\nСамообучение в диалоге: ${selfEditEnabled ? "включено" : "выключено"}`, msg.message_id);
        return;
      }
      if (cmd === "addskill") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!arg) {
          await setPendingCommand(env, chatId, userId, "addskill", "Отправь новый навык следующим сообщением в формате:\nНазвание | Правило\n\nПример: Код | Отвечай коротким кодом без лишней воды", msg.message_id);
          return;
        }
        await executeAddSkillCommand(env, chatId, msg.message_id, arg);
        return;
      }
      if (cmd === "delskill") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const skills = await getChatSkills(env, chatId);
        if (skills.length === 0) { await tgSendSafe(env, chatId, "Список навыков этого чата пуст.", msg.message_id); return; }
        if (!arg) {
          const keyboard = skills.map((s, i) => [{ text: `🗑 ${s.name}`, callback_data: `del_skill:${i}` }]);
          keyboard.push([{ text: "💥 Удалить все навыки", callback_data: "del_skill:all" }]);
          await tgSendSafe(env, chatId, "Выбери навык для удаления:", msg.message_id, { reply_markup: { inline_keyboard: keyboard } });
          return;
        }
        if (!(await canManageMute(env, chatId, userId))) {
        await tgSendSafe(env, chatId, "Удалять навыки может только владелец или назначенный модератор.", msg.message_id);
        return;
      }
      if (arg.toLowerCase() === "all") {
          await env.CHAT_KV.delete(`skills:${chatId}`);
          await tgSendSafe(env, chatId, "Все навыки этого чата удалены.", msg.message_id);
          return;
        }
        const cleanArg = arg.replace(/^[«"'`]+|[»"'`]+$/g, "").trim();
        const filtered = skills.filter((s) => s.name.toLowerCase() !== cleanArg.toLowerCase());
        if (filtered.length === skills.length) { await tgSendSafe(env, chatId, `Навык \`${cleanArg}\` не найден. Список: /skills`, msg.message_id); return; }
        await saveChatSkills(env, chatId, filtered);
        await tgSendSafe(env, chatId, `Навык \`${cleanArg}\` удалён.`, msg.message_id);
        return;
      }
      if (cmd === "selfedit") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const low = arg.toLowerCase();
      if (low === "off" || low === "выкл" || low === "on" || low === "вкл") {
        if (!(await canManageMute(env, chatId, userId))) {
          await tgSendSafe(env, chatId, "Менять режим самообучения может только владелец или назначенный модератор.", msg.message_id);
          return;
        }
      }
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
        await tgSendSafe(env, chatId, `Самообучение и правка себя ботом: ${cur ? "включено" : "выключено"}.`, msg.message_id, {
          reply_markup: { inline_keyboard: [[
            { text: "✅ Включить", callback_data: "set_selfedit:on" },
            { text: "🚫 Выключить", callback_data: "set_selfedit:off" },
          ]]},
        });
        return;
      }
      if (cmd === "name" || cmd === "names") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!arg) {
          const curNames = parseTriggerNames(await env.CHAT_KV.get(`names:${chatId}`));
          await setPendingCommand(
            env, chatId, userId, "name",
            `Имена отклика в этом чате: ${curNames.length > 0 ? curNames.join(", ") : "не заданы"}.\n\nОтправь новые имена через запятую следующим сообщением (например: Алиса, бот):`,
            msg.message_id,
            [[{ text: "🚫 Отключить отклик по имени", callback_data: "set_name:off" }]]
          );
          return;
        }
        await executeNameCommand(env, chatId, msg.message_id, arg);
        return;
      }
      if (cmd === "sethelp" || cmd === "about") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!arg) {
          const cur = await getHelpText(env, chatId);
          await setPendingCommand(
            env, chatId, userId, "sethelp",
            `Текущий текст «о себе» (/help):\n\n${cur || "(Скрыто)"}\n\nОтправь новый текст следующим сообщением:`,
            msg.message_id,
            [[
              { text: "🙈 Скрыть /help", callback_data: "set_help:off" },
              { text: "🔄 Вернуть стандартный", callback_data: "set_help:reset" },
            ]]
          );
          return;
        }
        await executeSetHelpCommand(env, chatId, msg.message_id, arg);
        return;
      }
      if (cmd === "clear") {
        if (!(await canManageMute(env, chatId, userId))) {
          await tgSendSafe(env, chatId, "Очищать память чата может только владелец или назначенный модератор.", msg.message_id);
          return;
        }
        if (env.CHAT_KV) {
          await env.CHAT_KV.delete(`history:${chatId}`);
          await env.CHAT_KV.delete(`summary:${chatId}`);
          await env.CHAT_KV.delete(`raw_history:${chatId}`);
          await env.CHAT_KV.delete(`auto_rag:${chatId}`);
        }
        await tgSendSafe(env, chatId, "Оперативная, сжатая память и холодный RAG этого чата очищены.", msg.message_id);
        return;
      }
      if (cmd === "reset" || cmd === "wipe") {
        if (!(await canManageMute(env, chatId, userId))) {
          await tgSendSafe(env, chatId, "Выполнять полный сброс чата может только владелец или назначенный модератор.", msg.message_id);
          return;
        }
        if (env.CHAT_KV) {
          await Promise.all([
            env.CHAT_KV.delete(`history:${chatId}`),
            env.CHAT_KV.delete(`summary:${chatId}`),
            env.CHAT_KV.delete(`auto_rag:${chatId}`),
            env.CHAT_KV.delete(`prompt:${chatId}`),
            env.CHAT_KV.delete(`help:${chatId}`),
            env.CHAT_KV.delete(`names:${chatId}`),
            env.CHAT_KV.delete(`skills:${chatId}`),
            env.CHAT_KV.delete(`rawmode:${chatId}`),
            env.CHAT_KV.delete(`raw_history:${chatId}`),
            env.CHAT_KV.delete(`mute:${chatId}`),
            env.CHAT_KV.delete(`budget:${chatId}`),
            env.CHAT_KV.delete(`maxout:${chatId}`),
            env.CHAT_KV.delete(`audio_model:${chatId}`),
            env.CHAT_KV.delete(`video_model:${chatId}`),
            env.CHAT_KV.delete(`image_model:${chatId}`),
          ]);
        }
        await tgSendSafe(env, chatId, "Полный сброс чата выполнен (ручные архивы /saves и ростер /who не тронуты).", msg.message_id);
        return;
      }
      if (cmd === "undo" || cmd === "forget" || cmd === "del") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const isRaw = (await env.CHAT_KV.get(`rawmode:${chatId}`)) === "on";
        const histKey = isRaw ? `raw_history:${chatId}` : `history:${chatId}`;
        const rawHist = await env.CHAT_KV.get(histKey);
        let hist = [];
        try { if (rawHist) hist = JSON.parse(rawHist); } catch {}
        if (hist.length === 0) { await tgSendSafe(env, chatId, "Память чата и так пуста.", msg.message_id); return; }
        if (msg.reply_to_message) {
          const targetId = msg.reply_to_message.message_id;
          const idx = hist.findIndex((m) => m.msgId === targetId);
          if (idx === -1) {
            await tgSendSafe(env, chatId, "Не нашёл это сообщение в активной памяти (возможно, оно уже удалено или сжато в сводку).", msg.message_id);
            return;
          }
          if (hist[idx].role === "assistant" && idx > 0 && hist[idx - 1]?.role === "user") hist.splice(idx - 1, 2);
          else if (hist[idx].role === "user" && hist[idx + 1]?.role === "assistant") hist.splice(idx, 2);
          else hist.splice(idx, 1);
          await env.CHAT_KV.put(histKey, JSON.stringify(hist), { expirationTtl: CONFIG.TTL_HISTORY });
          await tgSendSafe(env, chatId, "Удалил этот обмен сообщениями из памяти.", msg.message_id);
          return;
        }
        const pairsToRemove = /^\d+$/.test(arg) ? Math.min(CONFIG.FORGET_MAX_PAIRS, Math.max(1, parseInt(arg, 10))) : 1;
        if (pairsToRemove > 1 && !(await canManageMute(env, chatId, userId))) {
          await tgSendSafe(env, chatId, "Удалять больше 1 обмена за раз (/forget N) может только владелец или назначенный модератор.", msg.message_id);
          return;
        }
        let removedPairs = 0;
        for (let i = 0; i < pairsToRemove && hist.length > 0; i++) {
          if (hist[hist.length - 1]?.role === "assistant") hist.pop();
          if (hist[hist.length - 1]?.role === "user") hist.pop();
          removedPairs++;
        }
        await env.CHAT_KV.put(histKey, JSON.stringify(hist), { expirationTtl: CONFIG.TTL_HISTORY });
        await tgSendSafe(env, chatId, removedPairs === 1 ? "Забыл последнее сообщение и мой ответ на него." : `Забыл последних обменов сообщениями: ${removedPairs}.`, msg.message_id);
        return;
      }
      if (cmd === "auto") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!arg) {
          const curAuto = parseAutoChance(await env.CHAT_KV.get(`auto:${chatId}`));
          await tgSendSafe(env, chatId, `Автономный режим: ${curAuto > 0 ? `включён (${curAuto}%, пауза ${CONFIG.AUTO_COOLDOWN_MS / 1000} сек)` : "выключен (0%)"}. Выбери частоту реакций:`, msg.message_id, {
            reply_markup: { inline_keyboard: [[
              { text: "Выкл", callback_data: "set_auto:0" },
              { text: "15%", callback_data: "set_auto:15" },
              { text: "25%", callback_data: "set_auto:25" },
              { text: "50%", callback_data: "set_auto:50" },
              { text: "75%", callback_data: "set_auto:75" },
            ]]},
          });
          return;
        }
        if (!(await canManageMute(env, chatId, userId))) {
        await tgSendSafe(env, chatId, "Менять шанс автореакций может только владелец или назначенный модератор.", msg.message_id);
        return;
      }
      const lowArg = arg.toLowerCase().replace("%", "").trim();
        let newChance = null;
        if (lowArg === "off" || lowArg === "нет" || lowArg === "выкл") newChance = 0;
        else if (lowArg === "on" || lowArg === "да" || lowArg === "вкл" || lowArg === "normal") newChance = 35;
        else if (lowArg === "low") newChance = 15;
        else if (lowArg === "high") newChance = 70;
        else if (/^\d{1,3}$/.test(lowArg)) newChance = Math.min(100, Math.max(0, parseInt(lowArg, 10)));
        if (newChance === null) { await tgSendSafe(env, chatId, "Укажи on, off или число от 0 до 100 (например: /auto 25).", msg.message_id); return; }
        await env.CHAT_KV.put(`auto:${chatId}`, String(newChance));
        await tgSendSafe(env, chatId, newChance > 0 ? `Автономные реакции включены (шанс ${newChance}%, пауза ${CONFIG.AUTO_COOLDOWN_MS / 1000} сек).` : "Автономные реакции выключены.", msg.message_id);
        return;
      }
      if (cmd === "memory") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const [raw, summaryRaw, autoRaw, namesRaw, skills, savesIdx, rawModeVal, muteVal, localUrlVal, rawAutoRag, chatTokenBudget, maxOutNow, rawRoster] = await Promise.all([
          env.CHAT_KV.get(`history:${chatId}`),
          env.CHAT_KV.get(`summary:${chatId}`),
          env.CHAT_KV.get(`auto:${chatId}`),
          env.CHAT_KV.get(`names:${chatId}`),
          getChatSkills(env, chatId),
          getSavesIndex(env, chatId),
          env.CHAT_KV.get(`rawmode:${chatId}`),
          env.CHAT_KV.get(`mute:${chatId}`),
          getEffectiveLocalUrl(env, chatId),
          env.CHAT_KV.get(`auto_rag:${chatId}`),
          getTokenBudget(env, selectedModel, chatId),
          getMaxOutputTokens(env, chatId),
          env.CHAT_KV.get(`roster:${chatId}`),
        ]);
        const summary = summaryRaw || "Пока пусто";
        const activeProvider = /^local:/i.test(selectedModel)
          ? `Локальный туннель (${localUrlVal ? "URL задан" : "URL не задан"}) → фолбэк: ${getCloudFallbackModel(env)}`
          : getApiProviderLabel(env, selectedModel);
        const autoChance = parseAutoChance(autoRaw);
        const triggerNames = parseTriggerNames(namesRaw);
        const isMutedNow = muteVal === "perm" || Boolean(muteVal && Number(muteVal) > Date.now());
        let hist = [];
        try { if (raw) hist = JSON.parse(raw); } catch {}
        let autoRagCount = 0;
        try { if (rawAutoRag) autoRagCount = JSON.parse(rawAutoRag).length; } catch {}
        let rosterCount = 0;
        try { if (rawRoster) rosterCount = Object.keys(JSON.parse(rawRoster)).length; } catch {}
        const { usedTokens } = fitHistoryToBudget(hist, chatTokenBudget);
        const [kvAudio, kvVideo, kvImage] = await Promise.all([
          env.CHAT_KV.get(`audio_model:${chatId}`),
          env.CHAT_KV.get(`video_model:${chatId}`),
          env.CHAT_KV.get(`image_model:${chatId}`),
        ]);
        const audioCfg = (kvAudio || env.AUDIO_MODEL || "").trim() || "по /model";
        const videoCfg = (kvVideo || env.VIDEO_MODEL || "").trim() || "по /model";
        const imageCfg = (kvImage || env.IMAGE_MODEL || "").trim() || "по /model";
        await tgSendSafe(
          env,
          chatId,
          `Чат: ${isPrivate ? "Личные сообщения (ЛС)" : `Группа (${chatId})`}\nАктивный API: ${activeProvider}\nМодель: ${selectedModel}\nМедиа: фото → ${imageCfg} | аудио → ${audioCfg} | видео → ${videoCfg}\nРежим /raw: ${rawModeVal === "on" ? "ВКЛ (без промпта)" : "выкл (персонаж)"}\nМут: ${isMutedNow ? (muteVal === "perm" ? "да (навсегда, /unmute — снять)" : `да (ещё ${formatDurationHuman(Number(muteVal) - Date.now())})`) : "нет"}\nИмена (/name): ${triggerNames.length > 0 ? triggerNames.join(", ") : "не заданы"} | Ростер (/who): ${rosterCount}\nНавыки (/skills): ${skills.length} шт. | Архивы (/saves): ${savesIdx.length} шт. | Авто-RAG: ${autoRagCount} блоков\nАвтореакции (/auto): ${autoChance > 0 ? `${autoChance}%` : "выкл"}\nАктивное окно (/budget): ${hist.length} сообщ. (~${usedTokens} / ${chatTokenBudget} токенов)\nЛимит ответа (/maxtokens): ${maxOutNow} токенов\n\nСжатая долгосрочная память:\n${summary}`,
          msg.message_id
        );

        return;
      }
      if (cmd === "prompt" || cmd === "promt" || cmd === "prompt!" || cmd === "reprompt") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "Не привязана KV-база CHAT_KV.", msg.message_id); return; }
	const wipeMemoryToo = cmd === "prompt!" || cmd === "reprompt";
		  if (!(await canManageMute(env, chatId, userId))) {
			await tgSendSafe(
			  env,
			  chatId,
			  wipeMemoryToo
				? "Заменять промпт с очисткой памяти может только владелец или назначенный модератор."
				: "Менять системный промпт может только владелец или назначенный модератор.",
			  msg.message_id
			);
			return;
		  }        if (!arg) {
          const current = (await env.CHAT_KV.get(`prompt:${chatId}`)) || env.SYSTEM_PROMPT || "Не задан";
          await setPendingCommand(env, chatId, userId, wipeMemoryToo ? "reprompt" : "prompt", `Текущий системный промпт:\n\n${current}\n\nОтправь новый текст промпта следующим сообщением${wipeMemoryToo ? " (память при этом очистится)" : ""}:`, msg.message_id);
          return;
        }
        await executePromptCommand(env, chatId, msg.message_id, arg, wipeMemoryToo);
        return;
      }
      if (cmd === "videomodel" || cmd === "audiomodel" || cmd === "imagemodel") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const mediaMap = {
          videomodel: { kv: "video_model", envKey: "VIDEO_MODEL", label: "видео, кружков и GIF" },
          audiomodel: { kv: "audio_model", envKey: "AUDIO_MODEL", label: "голосовых и аудио" },
          imagemodel: { kv: "image_model", envKey: "IMAGE_MODEL", label: "фото и картинок" },
        };
        const meta = mediaMap[cmd];
        if (!arg) {
          const curKv = ((await env.CHAT_KV.get(`${meta.kv}:${chatId}`)) || "").trim();
          const curEnv = (env[meta.envKey] || "").trim();
          const status = curKv
            ? `${curKv} (задана для этого чата)`
            : curEnv
            ? `${curEnv} (из env.${meta.envKey})`
            : "по умолчанию (используется основная модель /model)";
          const shortMap = { video_model: "v", audio_model: "a", image_model: "i" };
          const sk = shortMap[meta.kv] || "v";
          const customPresets = await fetchCustomApiPresets(env, chatId);
          const presets = [...customPresets, ...(MEDIA_PRESET_MODELS[meta.kv] || [])];
          if (curKv && !presets.some((p) => p.id === curKv) && `set_mm:${sk}:${curKv}`.length <= 64) {
            presets.unshift({ label: `⚡ ${curKv}`, id: curKv });
          }
          const keyboard = presets.map((m) => [
            {
              text: m.id === curKv ? `✅ ${m.label}` : m.label,
              callback_data: `set_mm:${sk}:${m.id}`,
            },
          ]);
          keyboard.push([{ text: "🔄 Сбросить (по /model)", callback_data: `set_mm:${sk}:off` }]);
          await tgSendSafe(
            env,
            chatId,
            `Модель для ${meta.label}: ${status}\n\nВыбери кнопкой или впиши любую модель вручную:\n/${cmd} custom:имя_модели`,
            msg.message_id,
            { reply_markup: { inline_keyboard: keyboard } }
          );
          return;
        }
        if (!(await canManageMute(env, chatId, userId))) {
        await tgSendSafe(env, chatId, `Менять модель для ${meta.label} может только владелец или назначенный модератор.`, msg.message_id);
        return;
      }
      const low = arg.toLowerCase();
      if (low === "off" || low === "reset" || low === "del") {
          await env.CHAT_KV.delete(`${meta.kv}:${chatId}`);
          await tgSendSafe(env, chatId, `Отдельная модель для ${meta.label} сброшена.`, msg.message_id);
          return;
        }
        const chosenMediaModel = arg.split(/\s+/)[0].trim();
        await env.CHAT_KV.put(`${meta.kv}:${chatId}`, chosenMediaModel);
        await tgSendSafe(
          env,
          chatId,
          `Модель для ${meta.label} (только для этого чата): ${chosenMediaModel}\nAPI: ${getApiProviderLabel(env, chosenMediaModel)}`,
          msg.message_id
        );
        return;
      }
      if (cmd === "model") {
        if (arg) {
          if (!(await canManageMute(env, chatId, userId))) {
            await tgSendSafe(env, chatId, "Менять модель чата может только владелец или назначенный модератор.", msg.message_id);
            return;
          }
          const spaceIdx = arg.search(/\s/);
          const chosenModel = (spaceIdx === -1 ? arg : arg.slice(0, spaceIdx)).trim();
          const trailingText = spaceIdx === -1 ? "" : arg.slice(spaceIdx).trim();
          if (env.CHAT_KV) await env.CHAT_KV.put(`model:${chatId}`, chosenModel);
          const via = getApiProviderLabel(env, chosenModel);
          const nextBudget = await getTokenBudget(env, chosenModel, chatId);
          await tgSendSafe(env, chatId, `Модель изменена (только для этого чата): ${chosenModel}\nAPI: ${via}\nБюджет окна: ${nextBudget} токенов`, msg.message_id);
          if (!trailingText && !ownMedia) return;
          cleanText = trailingText;
        } else {
          const keyboard = PRESET_MODELS.map((m) => [{ text: m.id === selectedModel ? `✅ ${m.label}` : m.label, callback_data: `set_model:${m.id}` }]);
          await tgSendSafe(env, chatId, `Модель этого чата: ${selectedModel}\n\nВыбери из списка или впиши любую модель вручную:\n/model gemma-4-31b-it\n/model local:gemma-4-31b-it`, msg.message_id, { reply_markup: { inline_keyboard: keyboard } });
          return;
        }
      }
    }
  }

  // ── Основной поток разговора ──
  let history = [];
  let longTermSummary = "";
  let autoChance = 0;
  let lastAutoTs = 0;
  let triggerNames = [];
  let chatSkills = [];
  let selfEditEnabled = true;
  let isRawMode = false;
  let isMuted = false;
  let roster = {};

  if (env.CHAT_KV) {
    const [rawModeVal, muteVal] = await Promise.all([
      env.CHAT_KV.get(`rawmode:${chatId}`),
      env.CHAT_KV.get(`mute:${chatId}`),
    ]);
    isRawMode = rawModeVal === "on";
    isMuted = muteVal === "perm" || Boolean(muteVal && Number(muteVal) > Date.now());
    const histKey = isRawMode ? `raw_history:${chatId}` : `history:${chatId}`;
    const [rawHist, rawSummary, autoRaw, lastAutoRaw, namesRaw, skillsArr, selfEditRaw, rawRoster] = await Promise.all([
      env.CHAT_KV.get(histKey),
      isRawMode ? Promise.resolve("") : env.CHAT_KV.get(`summary:${chatId}`),
      isPrivate ? Promise.resolve("0") : env.CHAT_KV.get(`auto:${chatId}`),
      isPrivate ? Promise.resolve("0") : env.CHAT_KV.get(`last_auto:${chatId}`),
      isPrivate ? Promise.resolve("") : env.CHAT_KV.get(`names:${chatId}`),
      isRawMode ? Promise.resolve([]) : getChatSkills(env, chatId),
      env.CHAT_KV.get(`selfedit:${chatId}`),
      isPrivate ? Promise.resolve("") : env.CHAT_KV.get(`roster:${chatId}`),
    ]);
    if (rawHist) { try { history = JSON.parse(rawHist); } catch {} }
    if (rawSummary) longTermSummary = rawSummary;
    autoChance = parseAutoChance(autoRaw);
    lastAutoTs = parseInt(lastAutoRaw || "0", 10) || 0;
    triggerNames = parseTriggerNames(namesRaw);
    chatSkills = skillsArr;
    selfEditEnabled = !isRawMode && selfEditRaw !== "off";
    if (rawRoster) { try { roster = JSON.parse(rawRoster) || {}; } catch {} }
  }

  const userEntry = buildUserHistoryEntry(msg, cleanText, ownMedia, replyMedia, isPrivate);
  history.push({ role: "user", content: userEntry, msgId: msg.message_id });
  const storageKey = isRawMode ? "raw_history" : "history";
  const chatTokenBudget = await getTokenBudget(env, selectedModel, chatId);
  if (!isRawMode && env.CHAT_KV) await markChatActiveToday(env, chatId);

  if (isMuted && !isPrivate) {
    const { active } = fitHistoryToBudget(history, chatTokenBudget);
    if (env.CHAT_KV) await env.CHAT_KV.put(`${storageKey}:${chatId}`, JSON.stringify(active), { expirationTtl: CONFIG.TTL_HISTORY });
    return;
  }

  const isCalledByName = !isPrivate && matchesTriggerName(cleanText, triggerNames);
  const isDirectCall = isPrivate || isMentioned || isReplyToBot || isCalledByName;
  let isAutonomousTrigger = false;

  if (!isDirectCall) {
    const now = Date.now();
    const canAutoReact =
      autoChance > 0 &&
      cleanText.length >= CONFIG.AUTONOMOUS_MIN_TEXT_LEN &&
      now - lastAutoTs >= CONFIG.AUTO_COOLDOWN_MS &&
      Math.random() * 100 < autoChance;
    if (!canAutoReact) {
      const { active, evicted } = fitHistoryToBudget(history, chatTokenBudget);
      if (evicted.length > 0) {
        await compressEvictedHistory(env, chatId, selectedModel, longTermSummary, evicted, active, storageKey);
      } else if (env.CHAT_KV) {
        await env.CHAT_KV.put(`${storageKey}:${chatId}`, JSON.stringify(active), { expirationTtl: CONFIG.TTL_HISTORY });
      }
      return;
    }
    isAutonomousTrigger = true;
  }

  if (isDirectCall) await tgApi(env, "sendChatAction", { chat_id: chatId, action: "typing" }).catch(() => {});

  const nowInfo = getNowInfo();
  const basePrompt = isRawMode
    ? "You are a helpful, accurate AI assistant. Reply clearly, naturally, and to the point in the user's language without roleplay."
    : (env.CHAT_KV && (await env.CHAT_KV.get(`prompt:${chatId}`))) || env.SYSTEM_PROMPT || "You are a helpful AI assistant in a Telegram chat.";
  const helpInfo = isRawMode ? "" : await getHelpText(env, chatId);
  const skillsBlock = isRawMode ? "" : formatSkillsBlock(chatSkills);

  let linksContext = "";
  let ragContext = "";
  if (isDirectCall) {
    const replyText = msg.reply_to_message?.text || msg.reply_to_message?.caption || "";
    let queryText = cleanText;
    if (!isPrivate && triggerNames.length > 0) {
      const low = queryText.toLowerCase();
      for (const n of triggerNames) {
        if (low.startsWith(n)) {
          queryText = queryText.slice(n.length).replace(/^[\s,!?]+/, "");
          break;
        }
      }
    }
    const prevUserMsg = [...history].slice(0, -1).reverse().find((m) => m.role === "user")?.content || "";
    const usesGoogleGrounding = supportsNativeGoogleSearch(env, selectedModel);
    linksContext = await gatherLinksContext(
      env,
      [cleanText, replyText],
      queryText,
      shouldAutoWebSearch(queryText, usesGoogleGrounding),
      replyText || prevUserMsg
    );
    if (!isRawMode && env.CHAT_KV && extractQueryStems(queryText).length > 0) {
      ragContext = await searchArchiveRag(env, chatId, queryText);
    }
  }

  const rosterBlock = !isPrivate ? formatRosterBlock(roster) : "";

  const lastAssistantLines = history
    .filter((m) => m.role === "assistant")
    .slice(-CONFIG.ANTI_REPEAT_LINES)
    .map((m) => m.content.slice(0, CONFIG.ANTI_REPEAT_CHARS));
  const antiRepeatRule =
    lastAssistantLines.length >= 2
      ? `[Anti-repetition: your recent replies began with: ${lastAssistantLines.map((t) => `"${t}..."`).join(" | ")}. Do not repeat these phrasings or open the same way again.]`
      : "";

  const socialMentionsRule = !isPrivate
    ? `[Group chat addressing & mention rules: • Each message in history is prefixed as [Name (@username | id:DIGITS)]. • When replying to someone in an active conversation, address them simply by name without unnecessary tags. • When you need to ping, mention, or draw a specific member's attention naturally, use their @username (if shown in parentheses) or insert a clickable link <a href="tg://user?id=DIGITS">Name</a>.]`
    : "";

  const telegramRichFormattingRule = `[Telegram formatting & media capabilities: • Supported formatting: **bold**, *italic*, ~~strikethrough~~, ||spoiler||, > quote, >>> expandable quote, \`inline code\`, and \`\`\`code blocks\`\`\`. • If a sticker or GIF file_id appears in history (e.g. [Стикер ... | id:FILE_ID] or [GIF | id:FILE_ID]) and fits the context, you can send it by appending [STICKER: FILE_ID] or [GIF: FILE_ID] on a new line. • To put an emoji reaction on the message you are replying to, append [REACT: emoji] on a new line (e.g. [REACT: 🔥]).]`;

  const selfEditInstruction =
    selfEditEnabled && env.CHAT_KV
      ? `[Self-learning tools (skills.md equivalent): 1) Whenever you mention or list your skills in a reply, ALWAYS format their names in monospace backticks: \`skill_name\`. 2) When the user asks you to remember a permanent rule/skill, delete a skill, change your persona/behavior, or add a trigger alias, append a hidden tag at the very end of your reply wrapped strictly in backticks: \`[ADD_SKILL: name | rule]\`, \`[DEL_SKILL: name]\`, \`[SET_PROMPT: new system prompt]\`, \`[ADD_NAME: new_alias]\`. NEVER place the ⚙️ emoji before tags — the system adds the gear badge automatically.]`
      : "";

  const autonomousRule = isAutonomousTrigger
    ? "[Autonomous group participation mode: you were NOT called directly. If you have something relevant to add or a fitting in-character remark, write a natural reply. If a reply would be unnecessary or people are just exchanging casual small talk, respond strictly with a single token: [SKIP]]"
    : "";

  const fullSystemPrompt = [
    basePrompt,
    `[Current date and time (Europe/Moscow): ${nowInfo.fullStr}]`,
    socialMentionsRule,
    telegramRichFormattingRule,
    rosterBlock,
    antiRepeatRule,
    skillsBlock ? `[Your learned skills and rules in this chat (skills.md):\n${skillsBlock}]` : "",
    selfEditInstruction,
    autonomousRule,
    helpInfo ? `[Command & capability reference — rely on this when asked about your features:\n${helpInfo}]` : "",
    longTermSummary ? `[Compressed summary of earlier conversation in this chat:\n${longTermSummary}]` : "",
    ragContext ? `[Retrieved records from saved chat archives and past history:\n${ragContext}]` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  let replyText = "";
  let isError = false;
  try {
    const targetMedia = isDirectCall ? (ownMedia || replyMedia) : null;
    const rawMedia = targetMedia ? await downloadTelegramMedia(env, targetMedia) : null;
    let { model: effectiveModel, mediaForApi, contextNote } = await resolveMediaExecution(env, selectedModel, rawMedia, chatId);
    if (mediaForApi?.kind === "audio" && /(whisper|transcribe)/i.test(effectiveModel)) {
      const transcript = await callLLM(env, effectiveModel, "", [{ role: "user", content: "Transcribe." }], mediaForApi, { chatId });
      contextNote = [contextNote, `[Voice message transcript: "${transcript}"]`].filter(Boolean).join("\n");
      history[history.length - 1].content += ` (расшифровка: "${transcript}")`;
      effectiveModel = selectedModel;
      mediaForApi = null;
    }
    const { active: contextMessages } = fitHistoryToBudget(history, chatTokenBudget);
    const cleanMessagesForApi = contextMessages.map((m, idx) => {
      if (idx === contextMessages.length - 1) {
        const extra = [linksContext, contextNote].filter(Boolean).join("\n");
        if (extra) return { role: m.role, content: `${m.content}\n${extra}` };
      }
      return { role: m.role, content: m.content };
    });
    try {
      replyText = await callLLM(env, effectiveModel, fullSystemPrompt, cleanMessagesForApi, mediaForApi, {
        chatId,
        notifyFallback: isDirectCall,
      });
    } catch (firstErr) {
      if (mediaForApi) {
        const fallbacks = await getMediaFallbackCandidates(env, chatId, mediaForApi.kind, effectiveModel);
        let recovered = false;
        const errorsLog = [firstErr.message];
        for (const fbModel of fallbacks) {
          try {
            replyText = await callLLM(env, fbModel, fullSystemPrompt, cleanMessagesForApi, mediaForApi, {
              chatId,
              notifyFallback: isDirectCall,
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
              const withTranscript = cleanMessagesForApi.map((m, i) =>
                i === cleanMessagesForApi.length - 1
                  ? { ...m, content: `${m.content}\n[Video audio transcript: "${transcript}"]` }
                  : m
              );
              replyText = await callLLM(env, selectedModel, fullSystemPrompt, withTranscript, null, {
                chatId,
                notifyFallback: isDirectCall,
              });
              recovered = true;
              break;
            } catch (audErr) {
              errorsLog.push(audErr.message);
            }
          }
        }
        if (!recovered) throw new Error(errorsLog.join(" → "));
      } else if (/input_token_count|context.*length|too many tokens|maximum context|prompt tokens limit/i.test(firstErr.message) && cleanMessagesForApi.length > CONFIG.COMPACT_RETRY_MIN_MESSAGES) {
        const compactMessages = cleanMessagesForApi.slice(-CONFIG.COMPACT_RETRY_KEEP);
        replyText = await callLLM(env, effectiveModel, fullSystemPrompt, compactMessages, mediaForApi, {
          chatId,
          notifyFallback: isDirectCall,
        });
      } else {
        throw firstErr;
      }
    }
  } catch (err) {
    isError = true;
    replyText = `Ошибка ${err.message}`;
  }


  if (isAutonomousTrigger && (isError || /\[SKIP\]/i.test(replyText.trim()))) {
    const { active } = fitHistoryToBudget(history, chatTokenBudget);
    if (env.CHAT_KV) await env.CHAT_KV.put(`${storageKey}:${chatId}`, JSON.stringify(active), { expirationTtl: CONFIG.TTL_HISTORY });
    return;
  }

  if (!isError && selfEditEnabled && env.CHAT_KV) {
    replyText = await applySelfModifications(env, chatId, replyText, chatSkills, triggerNames, userId);
  }

  if (isAutonomousTrigger && env.CHAT_KV) {
    await env.CHAT_KV.put(`last_auto:${chatId}`, String(Date.now()), { expirationTtl: CONFIG.TTL_LAST_AUTO });
  }

  const sentMsgId = await tgSendSafe(env, chatId, replyText, msg.message_id);

  if (!isError) {
    const cleanForHistory = replyText.replace(/\n\n☁️ \*\[[^\]]*\]\*/, "");
    history.push({ role: "assistant", content: cleanForHistory, ...(sentMsgId ? { msgId: sentMsgId } : {}) });
    const { active, evicted } = fitHistoryToBudget(history, chatTokenBudget);
    if (evicted.length > 0) {
      await compressEvictedHistory(env, chatId, selectedModel, longTermSummary, evicted, active, storageKey);
    } else if (env.CHAT_KV) {
      await env.CHAT_KV.put(`${storageKey}:${chatId}`, JSON.stringify(active), { expirationTtl: CONFIG.TTL_HISTORY });
    }
  }
}
