const DEFAULT_GEMINI_MODEL = "gemma-4-31b-it";
const DEFAULT_OPENROUTER_MODEL = "google/gemma-4-31b-it:free";
const DEFAULT_ACTIVE_TOKEN_BUDGET = 24000;
const DEFAULT_MAX_OUTPUT_TOKENS = 2048;
const AUTO_RAG_MAX_CHUNKS = 35;
const SUMMARY_MAX_CHARS = 3000;
const DEFAULT_MAX_MEDIA_MB = 15;
const MAX_WEB_TEXT_CHARS = 12000;
const MAX_DOC_CHARS = 20000;
const LLM_TIMEOUT_MS = 25000;
const LOCAL_TIMEOUT_MS = 10000;
const AUTO_COOLDOWN_MS = 45000;
const MAX_SKILLS_PER_CHAT = 25;
const MAX_SAVES_PER_CHAT = 20;
const MAX_ROSTER_SIZE = 60;
const TIMEZONE = "Europe/Moscow";

// Дедуп апдейтов в памяти изолята: Telegram ретраит вебхук при таймауте,
// Set гасит повторную обработку того же update_id бесплатно (без KV-записей).
const SEEN_UPDATES = new Set();
const SEEN_UPDATES_CAP = 500;

const PRESET_MODELS = [
  { label: "Gemma 4 31B (Google AI Studio)", id: "gemma-4-31b-it" },
  { label: "Gemma 4 26B MoE (Google AI Studio)", id: "gemma-4-26b-a4b-it" },
  { label: "Gemma 4 12B Unified (со слухом)", id: "gemma-4-12b-it" },
  { label: "Gemma 4 31B (OpenRouter Free)", id: "google/gemma-4-31b-it:free" },
  { label: "Gemma 4 26B MoE (OpenRouter Free)", id: "google/gemma-4-26b-a4b-it:free" },
  { label: "OpenRouter Free (Автовыбор)", id: "openrouter/free" },
  { label: "🖥 Local LLM (Туннель + облачный фолбэк)", id: "local:default" },
];

const DEFAULT_HELP_TEXT = `Мои возможности и команды (настраиваются отдельно для каждого чата и ЛС):

• Настраиваемый бюджет памяти (/budget) + холодный авто-RAG вытесненной истории (эмбеддинги + RRF).
• Настраиваемый лимит длины ответа (/maxtokens) — влияет на резерв баланса OpenRouter.
• Ручные архивы (/save, /load, /rag) и ночной автобэкап по Cron.
• Самообучение (/skills) — запоминаю новые правила и меняю характер прямо по ходу диалога.
• Живые теги участников (@username и Telegram ID), ростер чата (/who), чтение ссылок и субтитров YouTube.
• Чтение текстовых файлов-документов (txt, md, json, код, srt и т.п.).
• Настраиваемый медиа-роутинг (AUDIO_MODEL / VIDEO_MODEL в env) и гибридный режим local: с фолбэком.
• Стикер, GIF, цитаты, спойлеры, кастомные эмодзи и реакции на сообщения ([REACT]).
• /ask — разовый быстрый ответ чистого ИИ без промпта персонажа и без записи в чат.
• /search — принудительный веб-поиск актуальной информации в интернете без роли.
• /tldr — краткий компактный пересказ видео YouTube, статьи или реплая без роли.
• /raw — временный чистый режим без промпта (основной персонаж и память сохраняются).
• /save, /saves, /load, /delsave — сохранение и загрузка слепков памяти с датами.
• /rag — поиск фактов по всем сохранённым архивам и холодной истории чата.
• /budget — лимит токенов активного окна; /maxtokens — лимит длины ответа.
• /mute, /mute perm (навсегда), /unmute — замутить бота на время, навсегда или размутить.
• /name — задать имена персонажа для быстрого отклика в группе.
• /auto — настроить шанс самостоятельных реакций в группе.
• /skills, /addskill, /delskill, /selfedit — управление самообучаемыми навыками.
• /prompt, /reprompt — задать системный промпт чата (или с очисткой памяти).
• /forget, /undo, /clear, /reset — управление памятью чата.
• /model — выбрать модель (включая local:); /localurl — URL туннеля; /memory — статус чата.`;

function hasValidGoogleKey(env) {
  return Boolean(env.GEMINI_API_KEY && /^(AIza|AQ\.)/.test(env.GEMINI_API_KEY.trim()));
}

function getMaxMediaBytes(env) {
  const mb = parseFloat(env.MAX_MEDIA_MB || String(DEFAULT_MAX_MEDIA_MB));
  const safeMb = Number.isFinite(mb) && mb > 0 ? Math.min(mb, 20) : DEFAULT_MAX_MEDIA_MB;
  return Math.floor(safeMb * 1024 * 1024);
}

async function getTokenBudget(env, _selectedModel = null, chatId = null) {
  if (env.CHAT_KV && chatId) {
    const chatBudget = parseInt((await env.CHAT_KV.get(`budget:${chatId}`)) || "", 10);
    if (Number.isFinite(chatBudget) && chatBudget >= 2000) return chatBudget;
  }
  const envBudget = parseInt(env.TOKEN_BUDGET || "", 10);
  if (Number.isFinite(envBudget) && envBudget >= 2000) return envBudget;
  return DEFAULT_ACTIVE_TOKEN_BUDGET;
}

// Лимит длины ответа: per-chat KV → env.MAX_OUTPUT_TOKENS → дефолт
async function getMaxOutputTokens(env, chatId = null) {
  if (env.CHAT_KV && chatId) {
    const perChat = parseInt((await env.CHAT_KV.get(`maxout:${chatId}`)) || "", 10);
    if (Number.isFinite(perChat) && perChat >= 64) return perChat;
  }
  const fromEnv = parseInt(env.MAX_OUTPUT_TOKENS || "", 10);
  if (Number.isFinite(fromEnv) && fromEnv > 0) return fromEnv;
  return DEFAULT_MAX_OUTPUT_TOKENS;
}

function getNowInfo(dateObj = new Date()) {
  const dateFmt = new Intl.DateTimeFormat("ru-RU", {
    timeZone: TIMEZONE, day: "2-digit", month: "2-digit", year: "numeric",
  }).format(dateObj);
  const timeFmt = new Intl.DateTimeFormat("ru-RU", {
    timeZone: TIMEZONE, hour: "2-digit", minute: "2-digit",
  }).format(dateObj);
  const fullFmt = new Intl.DateTimeFormat("ru-RU", {
    timeZone: TIMEZONE, weekday: "long", day: "numeric", month: "long",
    year: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(dateObj);
  const isoDay = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE, year: "numeric", month: "2-digit", day: "2-digit",
  }).format(dateObj);
  return { dateStr: dateFmt, timeStr: timeFmt, fullStr: fullFmt, isoDay, ts: dateObj.getTime() };
}

function estimateTokens(text) {
  if (!text) return 0;
  return Math.ceil(text.length / 2.8);
}

function fitHistoryToBudget(history, budgetTokens) {
  let used = 0;
  let cutIndex = history.length;
  for (let i = history.length - 1; i >= 0; i--) {
    const msgTokens = estimateTokens(history[i].content) + 6;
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

// Markdown + tg://user + кастомные эмодзи + цитаты/спойлеры → валидный Telegram HTML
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
    working = working.replace(`\uE000T${idx}\uE001`, html);
  });
  const hasHtml = /<(b|i|u|s|code|pre|a|blockquote|tg-spoiler|tg-emoji)(\s|>)/i.test(working);
  return { text: working, hasHtml };
}

function extractUrls(text) {
  if (!text) return [];
  const matches = text.match(/https?:\/\/[^\s<>()"]+/gi) || [];
  const cleaned = matches.map((u) => u.replace(/[.,!?;:)]+$/, ""));
  return [...new Set(cleaned)].slice(0, 2);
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

async function fetchWithTimeout(url, options = {}, timeoutMs = LLM_TIMEOUT_MS) {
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

async function fetchViaJinaReader(targetUrl, timeoutMs = 10000) {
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
    return txt.slice(0, MAX_WEB_TEXT_CHARS);
  } catch {
    return "";
  }
}

// Скобочный сканер: целостный JSON-блок после маркера (не режется по первой ])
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
  return lines.filter(Boolean).join(" ").replace(/\s+/g, " ").slice(0, MAX_WEB_TEXT_CHARS);
}

async function tryFetchCaptions(url, timeoutMs = 8000) {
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
          return txt.replace(/\s+/g, " ").slice(0, MAX_WEB_TEXT_CHARS);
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
      7000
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
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          "Accept-Language": "ru-RU,ru;q=0.9,en;q=0.8",
          Cookie: "CONSENT=YES+cb.20210328-17-p0.en+FX+419; SOCS=CAI",
        },
      },
      10000
    );
    if (pageRes.ok) {
      const html = await pageRes.text();
      const descMatch = html.match(/"shortDescription":"((?:\\.|[^"\\])*)"/);
      if (descMatch) {
        try { description = JSON.parse(`"${descMatch[1]}"`).slice(0, 2000); } catch {}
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
        const res = await fetchWithTimeout(`${inst}/streams/${videoId}`, {}, 6000);
        if (!res.ok) continue;
        const data = await res.json();
        if (!description && data?.description) description = String(data.description).slice(0, 2000);
        if (!title && data?.title) title = data.title;
        if (!transcript && Array.isArray(data?.subtitles)) {
          const sub =
            data.subtitles.find((s) => s.code === "ru") ||
            data.subtitles.find((s) => s.code?.startsWith("en")) ||
            data.subtitles[0];
          if (sub?.url) transcript = await tryFetchCaptions(sub.url, 6000);
        }
        if (transcript && description) break;
      } catch {}
    }
  }
  if (!transcript) {
    for (const inst of INVIDIOUS_INSTANCES) {
      try {
        const res = await fetchWithTimeout(`${inst}/api/v1/videos/${videoId}?fields=captions,description`, {}, 6000);
        if (!res.ok) continue;
        const data = await res.json();
        if (!description && data?.description) description = String(data.description).slice(0, 2000);
        if (Array.isArray(data?.captions)) {
          const cap =
            data.captions.find((c) => c.languageCode === "ru") ||
            data.captions.find((c) => c.languageCode?.startsWith("en")) ||
            data.captions[0];
          if (cap?.url) transcript = await tryFetchCaptions(inst + cap.url, 6000);
        }
        if (transcript) break;
      } catch {}
    }
  }
  if (!description && !transcript) {
    const readerDump = await fetchViaJinaReader(canonicalUrl, 10000);
    if (readerDump) description = readerDump.slice(0, MAX_WEB_TEXT_CHARS);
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
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Accept: "text/html,text/plain,application/json;q=0.9,*/*;q=0.8",
        },
      },
      10000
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
      if (text.length < 180) {
        const spaFallback = await fetchViaJinaReader(targetUrl);
        if (spaFallback.length > text.length) {
          return `[Web page content (via reader): ${rawUrl}]\n${spaFallback}`;
        }
      }
    }
    const clipped = text.slice(0, MAX_WEB_TEXT_CHARS);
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
  return q.slice(0, 200);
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
      6000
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
    const res = await fetchWithTimeout("https://www.cbr-xml-daily.ru/daily_json.js", {}, 5000);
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
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        },
        body: `q=${encodeURIComponent(query)}`,
      },
      7500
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
      7000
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
        8000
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
  const limited = allUrls.slice(0, 2);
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
  // Текстовые документы: читаем содержимое как текст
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
    const snippet = replyContent.slice(0, 250);
    entryBody = `(replying to ${replyAuthor}: "${snippet}") ${entryBody}`;
  } else if (replyMedia) {
    const replyAuthor = formatSenderLabel(msg.reply_to_message.from);
    entryBody = `(replying to ${replyMedia.tag} from ${replyAuthor}) ${entryBody}`;
  }
  return isPrivate ? entryBody : `[${senderLabel}]: ${entryBody}`;
}

async function safeFetchJson(url, options, label, timeoutMs = LLM_TIMEOUT_MS) {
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
  const infoRes = await fetch(
    `https://api.telegram.org/bot${env.BOT_TOKEN}/getFile?file_id=${encodeURIComponent(mediaInfo.fileId)}`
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
  const fileRes = await fetch(`https://api.telegram.org/file/bot${env.BOT_TOKEN}/${filePath}`);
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
    const text = new TextDecoder("utf-8").decode(buffer).slice(0, MAX_DOC_CHARS);
    return { kind: "text_doc", text, tag: mediaInfo.tag, mimeType: mediaInfo.mimeType };
  }
  return { kind: mediaInfo.kind, mimeType: mediaInfo.mimeType, base64: arrayBufferToBase64(buffer), tag: mediaInfo.tag };
}

// Медиа-роутинг без захардкоженных резервных моделей: всё через env
function resolveMediaExecution(env, selectedModel, mediaData) {
  if (!mediaData) return { model: selectedModel, mediaForApi: null, contextNote: "" };
  if (mediaData.tooLarge) return { model: selectedModel, mediaForApi: null, contextNote: mediaData.note };
  if (mediaData.kind === "text_doc") {
    return {
      model: selectedModel,
      mediaForApi: null,
      contextNote: `[Attached file content ${mediaData.tag}]:\n${mediaData.text}`,
    };
  }
  const clean = selectedModel.trim();
  const isLocal = /^local:/i.test(clean);
  const isGoogleDirect = shouldUseGoogleDirect(env, clean);
  if (mediaData.kind === "audio") {
    const configuredAudioModel = (env.AUDIO_MODEL || "").trim();
    const currentSupportsAudio = isLocal
      ? String(env.LOCAL_AUDIO || "").toLowerCase() === "true"
      : /^(gemini-|google\/gemini-|.*gemma-4-(e2b|e4b|12b)|.*gpt-4o|.*gpt-audio)/i.test(clean);
    if (currentSupportsAudio) return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
    if (configuredAudioModel) return { model: configuredAudioModel, mediaForApi: mediaData, contextNote: "" };
    return {
      model: selectedModel,
      mediaForApi: null,
      contextNote: `[System note: User sent a voice/audio message, but the active model (${selectedModel}) has no audio encoder and AUDIO_MODEL is not set in environment variables. Politely tell the user in their language that voice messages aren't supported on this model right now unless they switch /model or configure AUDIO_MODEL.]`,
    };
  }
  if (mediaData.kind === "video") {
    const configuredVideoModel = (env.VIDEO_MODEL || "").trim();
    if (configuredVideoModel) return { model: configuredVideoModel, mediaForApi: mediaData, contextNote: "" };
    if (isLocal) {
      if (String(env.LOCAL_VIDEO || "").toLowerCase() === "true") {
        return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
      }
      return {
        model: selectedModel,
        mediaForApi: null,
        contextNote: `[System note: User sent ${mediaData.tag}, but LOCAL_VIDEO is not enabled for local models. Respond to their caption or explain how to enable VIDEO_MODEL / LOCAL_VIDEO.]`,
      };
    }
    if (isGoogleDirect) return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
    if (String(env.OPENROUTER_VIDEO || "").toLowerCase() === "true") {
      return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
    }
    return {
      model: selectedModel,
      mediaForApi: null,
      contextNote: `[System note: User sent ${mediaData.tag}, but video input is disabled for OpenRouter free tier (requires balance >= $1.00 or VIDEO_MODEL / direct Google AI Studio key). Respond to their text/caption or briefly explain this.]`,
    };
  }
  return { model: selectedModel, mediaForApi: mediaData, contextNote: "" };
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

function normalizeLocalEndpoint(rawUrl) {
  const clean = rawUrl.trim().replace(/\/+$/, "");
  if (/\/chat\/completions$/i.test(clean)) return clean;
  if (/\/v1$/i.test(clean)) return `${clean}/chat/completions`;
  return `${clean}/v1/chat/completions`;
}

// Ростер участников чата: учим имена/id/юзернеймы из входящих сообщений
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
    Object.entries(roster).sort((a, b) => (b[1].ts || 0) - (a[1].ts || 0)).slice(0, MAX_ROSTER_SIZE)
  );
  await env.CHAT_KV.put(`roster:${chatId}`, JSON.stringify(trimmed), { expirationTtl: 2592000 });
}

function formatRosterBlock(roster) {
  const entries = Object.entries(roster).slice(0, 15);
  if (entries.length === 0) return "";
  return `[Known chat members (name — id — @username):\n${entries
    .map(([id, u]) => `• ${u.name} — ${id}${u.username ? ` — @${u.username}` : ""}`)
    .join("\n")}]`;
}

export default {
  async fetch(request, env, ctx) {
    if (request.method !== "POST") return new Response("Worker is active (v2.8 Full Stack)");
    const update = await request.json();
    // Дедуп: Telegram может доставить тот же update повторно при таймауте вебхука
    const uid = update.update_id;
    if (typeof uid === "number") {
      if (SEEN_UPDATES.has(uid)) return new Response("OK");
      if (SEEN_UPDATES.size >= SEEN_UPDATES_CAP) {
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
  for (const chatId of [...chatIds].slice(0, 50)) {
    try {
      const rawHist = await env.CHAT_KV.get(`history:${chatId}`);
      if (!rawHist) continue;
      const hist = JSON.parse(rawHist);
      if (!Array.isArray(hist) || hist.length < 2) continue;
      const fingerprint = `${hist.length}:${hist[hist.length - 1]?.content?.slice(0, 40) || ""}`;
      const lastSavedFp = await env.CHAT_KV.get(`last_autobackup_fp:${chatId}`);
      if (lastSavedFp === fingerprint) continue;
      await saveChatSnapshot(env, chatId, `Автобэкап ${nowInfo.dateStr}`);
      await env.CHAT_KV.put(`last_autobackup_fp:${chatId}`, fingerprint, { expirationTtl: 604800 });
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
    await env.CHAT_KV.put(key, JSON.stringify(list.slice(-200)), { expirationTtl: 172800 });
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

// [STICKER: id], [GIF: id], [REACT: emoji] → Bot API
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
  for (const stickerId of stickers.slice(0, 2)) {
    const payload = { chat_id: chatId, sticker: stickerId };
    if (replyToMessageId) payload.reply_parameters = { message_id: replyToMessageId };
    await tgApi(env, "sendSticker", payload).catch(() => {});
  }
  for (const gifId of gifs.slice(0, 2)) {
    const payload = { chat_id: chatId, animation: gifId };
    if (replyToMessageId) payload.reply_parameters = { message_id: replyToMessageId };
    await tgApi(env, "sendAnimation", payload).catch(() => {});
  }
  if (reactions.length > 0 && replyToMessageId) {
    await tgApi(env, "setMessageReaction", {
      chat_id: chatId,
      message_id: replyToMessageId,
      reaction: reactions.slice(0, 2).map((e) => ({ type: "emoji", emoji: e })),
    }).catch(() => {});
  }
  return { cleanedText: cleaned, sentMedia: stickers.length > 0 || gifs.length > 0 };
}

async function tgSendSafe(env, chatId, text, replyToMessageId = null, extra = {}) {
  const { cleanedText, sentMedia } = await dispatchMediaDirectives(env, chatId, text || "", replyToMessageId);
  if (!cleanedText && sentMedia) return null;
  const rawSafe = cleanedText && cleanedText.trim() ? cleanedText : "(Модель вернула пустой ответ)";
  let firstSentMsgId = null;
  for (let i = 0; i < rawSafe.length; i += 3700) {
    const chunk = rawSafe.slice(i, i + 3700);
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
  if (clean.includes("/") || clean.endsWith(":free") || /^local:/i.test(clean)) return false;
  return /^(gemini|gemma)-/i.test(clean);
}

function supportsNativeGoogleSearch(env, modelId) {
  if (!shouldUseGoogleDirect(env, modelId)) return false;
  if (String(env.DISABLE_GOOGLE_SEARCH || "").toLowerCase() === "true") return false;
  return /^gemini-/i.test(modelId.trim());
}

async function callLocalOpenAICompat(env, localUrl, localModelName, systemPrompt, messages, mediaData = null, maxOut = DEFAULT_MAX_OUTPUT_TOKENS) {
  const endpoint = normalizeLocalEndpoint(localUrl);
  const timeoutMs = parseInt(env.LOCAL_TIMEOUT_MS || String(LOCAL_TIMEOUT_MS), 10) || LOCAL_TIMEOUT_MS;
  const apiKey = (env.LOCAL_API_KEY || "sk-no-key-required").trim();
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
          : "ogg";
        return {
          role: m.role,
          content: [
            { type: "text", text: m.content },
            { type: "input_audio", input_audio: { data: mediaData.base64, format: fmt } },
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

async function callCloudLLM(env, selectedModel, systemPrompt, messages, mediaData = null, maxOut = DEFAULT_MAX_OUTPUT_TOKENS) {
  const cleanModel = selectedModel.trim();
  if (shouldUseGoogleDirect(env, cleanModel)) {
    const contents = messages.map((m, idx) => {
      const parts = [{ text: m.content }];
      if (idx === messages.length - 1 && mediaData) {
        parts.push({ inlineData: { mimeType: mediaData.mimeType, data: mediaData.base64 } });
      }
      return { role: m.role === "assistant" ? "model" : "user", parts };
    });
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent`;
    const headers = { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY.trim() };
    const baseBody = {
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
    const content = textParts.join("") || candidate?.content?.parts?.[0]?.text;
    if (!content || !content.trim()) {
      const reason = data.error?.message || candidate?.finishReason || JSON.stringify(data).slice(0, 250);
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
        const estInput = apiMessages.reduce(
          (sum, m) => sum + estimateTokens(typeof m.content === "string" ? m.content : JSON.stringify(m.content)),
          0
        );
        const safeMax = affordableTotal - estInput - 300;
        if (safeMax >= 512) return sendOpenRouter(targetModel, safeMax);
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

async function callLLM(env, selectedModel, systemPrompt, messages, mediaData = null, options = {}) {
  const cleanModel = selectedModel.trim();
  const maxOut = await getMaxOutputTokens(env, options.chatId || null);
  const cloudFallbackModel =
    (env.MODEL && !/^local:/i.test(env.MODEL) ? env.MODEL.trim() : "") ||
    (hasValidGoogleKey(env) ? DEFAULT_GEMINI_MODEL : DEFAULT_OPENROUTER_MODEL);
  if (/^local:/i.test(cleanModel)) {
    const localModelName = cleanModel.slice("local:".length).trim() || "default";
    const localUrl = await getEffectiveLocalUrl(env, options.chatId);
    if (localUrl) {
      try {
        return await callLocalOpenAICompat(env, localUrl, localModelName, systemPrompt, messages, mediaData, maxOut);
      } catch {
        const { model: fbModel, mediaForApi, contextNote } = resolveMediaExecution(env, cloudFallbackModel, mediaData);
        const fbMessages = contextNote
          ? messages.map((m, i) => (i === messages.length - 1 ? { ...m, content: `${m.content}\n${contextNote}` } : m))
          : messages;
        const fallbackAns = await callCloudLLM(env, fbModel, systemPrompt, fbMessages, mediaForApi, maxOut);
        if (options.notifyFallback) {
          return `${fallbackAns}\n\n☁️ <i>[Локальный сервер недоступен — ответ через облако: ${fbModel}]</i>`;
        }
        return fallbackAns;
      }
    } else {
      const { model: fbModel, mediaForApi, contextNote } = resolveMediaExecution(env, cloudFallbackModel, mediaData);
      const fbMessages = contextNote
        ? messages.map((m, i) => (i === messages.length - 1 ? { ...m, content: `${m.content}\n${contextNote}` } : m))
        : messages;
      const fallbackAns = await callCloudLLM(env, fbModel, systemPrompt, fbMessages, mediaForApi, maxOut);
      if (options.notifyFallback) {
        return `${fallbackAns}\n\n☁️ <i>[URL локального туннеля не задан (/localurl) — ответ через облако]</i>`;
      }
      return fallbackAns;
    }
  }
  return callCloudLLM(env, cleanModel, systemPrompt, messages, mediaData, maxOut);
}

async function getCfEmbedding(env, text) {
  if (!env?.AI || !text) return null;
  try {
    const res = await env.AI.run("@cf/baai/bge-m3", { text: [text.slice(0, 3500)] });
    const vec = res?.data?.[0];
    if (!Array.isArray(vec) || vec.length === 0) return null;
    return vec.map((v) => Math.round(v * 1e5) / 1e5);
  } catch {
    return null;
  }
}

function cosineSimilarity(vecA, vecB) {
  if (!Array.isArray(vecA) || !Array.isArray(vecB) || vecA.length !== vecB.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dot += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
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
  const textBlock = evictedMessages
    .map((m) => `${m.role === "assistant" ? "Assistant" : "User"}: ${m.content}`)
    .join("\n")
    .slice(0, 3500);
  const embedding = await getCfEmbedding(env, textBlock);
  chunks.push({
    dateStr: nowInfo.dateStr,
    timeStr: nowInfo.timeStr,
    text: textBlock,
    ...(embedding ? { embedding } : {}),
  });
  await env.CHAT_KV.put(key, JSON.stringify(chunks.slice(-AUTO_RAG_MAX_CHUNKS)), { expirationTtl: 2592000 });
}

async function compressEvictedHistory(env, chatId, selectedModel, oldSummary, evictedMessages, activeMessages, historyKey = "history") {
  if (!env.CHAT_KV || evictedMessages.length === 0) return;
  if (historyKey !== "history") {
    await env.CHAT_KV.put(`${historyKey}:${chatId}`, JSON.stringify(activeMessages), { expirationTtl: 86400 });
    return;
  }
  await appendAutoRagChunk(env, chatId, evictedMessages);
  const dialogDump = evictedMessages
    .map((m) => `${m.role === "assistant" ? "Assistant" : "User"}: ${m.content}`)
    .join("\n");
  const compressPrompt =
    "You are a chat memory compression module. Merge the existing summary and the new messages into a dense, factual list of key facts, names, topics, and agreements in the conversation's primary language without fluff. Maximum 2000 characters.";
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
    await env.CHAT_KV.put(`summary:${chatId}`, newSummary.slice(0, SUMMARY_MAX_CHARS), { expirationTtl: 2592000 });
    await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(activeMessages), { expirationTtl: 604800 });
  } catch {
    await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(activeMessages), { expirationTtl: 604800 });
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
  if (!arg) return 15 * 60 * 1000;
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
  return Math.min(val * mult, 365 * 86400 * 1000);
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
  const trimmed = skills.slice(-MAX_SKILLS_PER_CHAT);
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

async function saveChatSnapshot(env, chatId, titleArg) {
  const nowInfo = getNowInfo();
  const idx = await getSavesIndex(env, chatId);
  const slotId = `${Date.now().toString(36)}`;
  const cleanTitle = titleArg ? titleArg.slice(0, 60) : `Снимок ${nowInfo.timeStr}`;
  const [rawHist, summary, prompt, skills] = await Promise.all([
    env.CHAT_KV.get(`history:${chatId}`),
    env.CHAT_KV.get(`summary:${chatId}`),
    env.CHAT_KV.get(`prompt:${chatId}`),
    getChatSkills(env, chatId),
  ]);
  let history = [];
  try { if (rawHist) history = JSON.parse(rawHist); } catch {}
  const payload = {
    id: slotId,
    title: cleanTitle,
    dateStr: nowInfo.dateStr,
    timeStr: nowInfo.timeStr,
    createdAt: nowInfo.ts,
    history,
    summary: summary || "",
    prompt: prompt || "",
    skills,
  };
  await env.CHAT_KV.put(`save:${chatId}:${slotId}`, JSON.stringify(payload));
  idx.push({ id: slotId, title: cleanTitle, dateStr: nowInfo.dateStr, timeStr: nowInfo.timeStr, msgCount: history.length });
  while (idx.length > MAX_SAVES_PER_CHAT) {
    const removed = idx.shift();
    if (removed?.id) await env.CHAT_KV.delete(`save:${chatId}:${removed.id}`);
  }
  await env.CHAT_KV.put(`saves_idx:${chatId}`, JSON.stringify(idx));
  return { slotId, title: cleanTitle, dateStr: nowInfo.dateStr, timeStr: nowInfo.timeStr, msgCount: history.length };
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
    .filter((w) => w.length >= 4 && !RAG_STOP_WORDS.has(w));
  return [...new Set(words.map(stemWord))].slice(0, 14);
}

async function searchArchiveRag(env, chatId, queryText) {
  if (!env.CHAT_KV || !queryText) return "";
  const stems = extractQueryStems(queryText);
  const queryVec = env.AI && queryText.trim().length >= 4 ? await getCfEmbedding(env, queryText) : null;
  if (stems.length === 0 && !queryVec) return "";
  const candidates = [];
  const idx = await getSavesIndex(env, chatId);
  const recentSlots = idx.slice(-12).reverse();
  if (recentSlots.length > 0 && stems.length > 0) {
    const snapshots = await Promise.all(
      recentSlots.map(async (meta) => {
        const raw = await env.CHAT_KV.get(`save:${chatId}:${meta.id}`);
        if (!raw) return null;
        try { return JSON.parse(raw); } catch { return null; }
      })
    );
    for (const snap of snapshots) {
      if (!snap) continue;
      const lowTitle = (snap.title || "").toLowerCase();
      const corpus = [snap.title, snap.dateStr, snap.summary, ...(snap.history || []).map((m) => m.content)]
        .filter(Boolean)
        .join("\n");
      const lowCorpus = corpus.toLowerCase();
      let lexScore = 0;
      for (const st of stems) {
        if (lowTitle.includes(st)) lexScore += 3;
        if (lowCorpus.includes(st)) lexScore += 2;
      }
      if (lexScore > 0) {
        const matchingLines = (snap.history || [])
          .filter((m) => stems.some((st) => m.content.toLowerCase().includes(st)))
          .slice(-4)
          .map((m) => m.content.slice(0, 220));
        const excerpt = matchingLines.length > 0 ? matchingLines.join(" | ") : (snap.summary || "").slice(0, 350);
        candidates.push({ header: `[Снимок /save от ${snap.dateStr} ${snap.timeStr} — «${snap.title}»]`, excerpt, lexScore, vecScore: 0, rrfScore: 0 });
      }
    }
  }
  try {
    const rawAuto = await env.CHAT_KV.get(`auto_rag:${chatId}`);
    if (rawAuto) {
      const autoChunks = JSON.parse(rawAuto);
      if (Array.isArray(autoChunks)) {
        for (const chunk of autoChunks) {
          const lowText = (chunk.text || "").toLowerCase();
          let lexScore = 0;
          for (const st of stems) {
            if (lowText.includes(st)) lexScore += 2;
          }
          let vecScore = 0;
          if (queryVec && Array.isArray(chunk.embedding)) {
            const sim = cosineSimilarity(queryVec, chunk.embedding);
            if (sim >= 0.38) vecScore = sim;
          }
          if (lexScore > 0 || vecScore > 0) {
            const lines =
              stems.length > 0
                ? (chunk.text || "")
                    .split("\n")
                    .filter((line) => stems.some((st) => line.toLowerCase().includes(st)))
                    .slice(-4)
                    .map((line) => line.slice(0, 240))
                : [];
            const excerpt = lines.length > 0 ? lines.join(" | ") : (chunk.text || "").slice(0, 1000);
            candidates.push({ header: `[История от ${chunk.dateStr} ${chunk.timeStr}]`, excerpt, lexScore, vecScore, rrfScore: 0 });
          }
        }
      }
    }
  } catch {}
  if (candidates.length === 0) return "";
  const rrfK = 60;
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
  candidates.sort((a, b) => b.rrfScore - a.rrfScore);
  return candidates.slice(0, 3).map((h) => `${h.header}: ${h.excerpt}`).join("\n");
}

async function applySelfModifications(env, chatId, rawReply, currentSkills, currentNames) {
  let cleaned = rawReply;
  const notes = [];
  let skills = [...currentSkills];
  let skillsChanged = false;
  cleaned = cleaned.replace(
    /(?:^|\n)?[ \t]*(?:[-*•⚙️]+[ \t]*)*`{0,3}\[ADD_SKILL:\s*([^|\]]+?)\s*\|\s*([^\]]+?)\s*\]`{0,3}/gi,
    (_, name, rule) => {
      const cleanName = name.replace(/^[«"'`]+|[»"'`]+$/g, "").trim().slice(0, 60);
      const cleanRule = rule.trim().slice(0, 800);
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
    const lastPrompt = promptMatches[promptMatches.length - 1][1].trim();
    if (lastPrompt) {
      await env.CHAT_KV.put(`prompt:${chatId}`, lastPrompt);
      notes.push("системный промпт обновлён");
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
  cleaned = cleaned.replace(/(?:\n[ \t]*(?:[-*•⚙️]+|`{1,3})[ \t]*)+$/g, "").replace(/\n{3,}/g, "\n\n").trim();
  if (notes.length > 0) {
    const badge = `\`⚙️ [Самообновление: ${notes.join(", ")}]\``;
    cleaned = cleaned ? `${cleaned}\n\n${badge}` : badge;
  }
  return cleaned;
}

async function setPendingCommand(env, chatId, userId, cmd, promptMsg, replyToMessageId, extraRows = []) {
  if (!env.CHAT_KV || !userId) {
    await tgSendSafe(env, chatId, promptMsg, replyToMessageId);
    return;
  }
  await env.CHAT_KV.put(`pending:${chatId}:${userId}`, JSON.stringify({ cmd, ts: Date.now() }), { expirationTtl: 300 });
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
    .join("\n\n");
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
  try {
    const targetMedia = ownMedia || replyMedia;
    const rawMedia = targetMedia ? await downloadTelegramMedia(env, targetMedia) : null;
    const { model: effectiveModel, mediaForApi, contextNote } = resolveMediaExecution(env, selectedModel, rawMedia);
    const fullUserMsg = [promptInput, linksContext, contextNote].filter(Boolean).join("\n\n");
    const ans = await callLLM(
      env,
      effectiveModel,
      "You are a precise, concise AI assistant. Answer directly to the point in the user's language without fluff or roleplay.",
      [{ role: "user", content: fullUserMsg }],
      mediaForApi,
      { chatId, notifyFallback: true }
    );
    await tgSendSafe(env, chatId, ans, msg.message_id);
  } catch (err) {
    await tgSendSafe(env, chatId, `Ошибка: ${err.message}`, msg.message_id);
  }
}

async function executeTldrCommand(env, chatId, msg, selectedModel, arg) {
  const replyText = msg.reply_to_message?.text || msg.reply_to_message?.caption || "";
  const sourceText = [arg, replyText].filter(Boolean).join("\n\n");
  await tgApi(env, "sendChatAction", { chat_id: chatId, action: "typing" }).catch(() => {});
  const linksContext = await gatherLinksContext(env, [arg, replyText]);
  const payload = [
    linksContext ? `Fetched URL content:\n${linksContext}` : "",
    sourceText ? `Source text:\n${sourceText}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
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
      await env.CHAT_KV.delete(`history:${chatId}`);
      await env.CHAT_KV.delete(`summary:${chatId}`);
    }
    await tgSendSafe(
      env,
      chatId,
      wipeMemoryToo ? "Промпт сброшен на стандартный, память чата очищена." : "Системный промпт сброшен на стандартный.",
      messageId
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
    wipeMemoryToo ? "Системный промпт заменён целиком, старая память очищена." : "Системный промпт целиком обновлён.",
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
  const name = arg.slice(0, sepIdx).replace(/^[«"'`]+|[»"'`]+$/g, "").trim().slice(0, 60);
  const rule = arg.slice(sepIdx + 1).trim().slice(0, 800);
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
  await tgSendSafe(env, chatId, `Найденные фрагменты по архивам:\n\n${found}`, messageId);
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
      const chosen = data.slice("set_model:".length).trim();
      await env.CHAT_KV.put(`model:${chatId}`, chosen);
      const via = /^local:/i.test(chosen)
        ? "Локальный туннель (с фолбэком в облако)"
        : shouldUseGoogleDirect(env, chosen)
        ? "Google AI Studio (прямой)"
        : "OpenRouter";
      const nextBudget = await getTokenBudget(env, chosen, chatId);
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: `Выбрана: ${chosen}` });
      await tgApi(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: `Активная модель (только для этого чата):\n${chosen}\nAPI: ${via}\nБюджет окна: ${nextBudget} токенов`,
      });
      return;
    }
    if (data.startsWith("set_budget:")) {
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
        if (Number.isFinite(num) && num >= 2000) {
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
        if (Number.isFinite(num) && num >= 64 && num <= 32000) {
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
      if (userId) await env.CHAT_KV.delete(`pending:${chatId}:${userId}`);
      await env.CHAT_KV.delete(`local_url:${chatId}`);
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "URL удалён" });
      await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Локальный URL туннеля для этого чата удалён." });
      return;
    }
    if (data.startsWith("set_raw:")) {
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
      if (durArg === "off") {
        await env.CHAT_KV.delete(`mute:${chatId}`);
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Мут снят" });
        await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Мут снят — снова на связи." });
      } else if (durArg === "perm") {
        await env.CHAT_KV.put(`mute:${chatId}`, "perm", { expirationTtl: 315360000 });
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Замучен навсегда" });
        await tgApi(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "Замучен навсегда. Размутить: /unmute" });
      } else {
        const durMs = parseDurationMs(durArg);
        if (!durMs) {
          await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Неверное время" });
        } else {
          const untilTs = Date.now() + durMs;
          await env.CHAT_KV.put(`mute:${chatId}`, String(untilTs), { expirationTtl: Math.max(60, Math.ceil(durMs / 1000) + 60) });
          const untilTime = new Intl.DateTimeFormat("ru-RU", { timeZone: TIMEZONE, hour: "2-digit", minute: "2-digit" }).format(new Date(untilTs));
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
      const val = parseAutoChance(data.slice("set_auto:".length));
      await env.CHAT_KV.put(`auto:${chatId}`, String(val));
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: val > 0 ? `Шанс ${val}%` : "Выключено" });
      await tgApi(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: val > 0
          ? `Автономные реакции включены (шанс ${val}%, пауза ${AUTO_COOLDOWN_MS / 1000} сек).`
          : "Автономные реакции выключены.",
      });
      return;
    }
    if (data.startsWith("set_selfedit:")) {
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
    if (data.startsWith("load_snap:")) {
      const snapId = data.slice("load_snap:".length);
      const rawSnap = await env.CHAT_KV.get(`save:${chatId}:${snapId}`);
      if (!rawSnap) {
        await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Снимок не найден", show_alert: true });
        return;
      }
      const snap = JSON.parse(rawSnap);
      await saveChatSnapshot(env, chatId, "Авто-слепок перед загрузкой");
      await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(snap.history || []), { expirationTtl: 604800 });
      if (snap.summary) await env.CHAT_KV.put(`summary:${chatId}`, snap.summary, { expirationTtl: 2592000 });
      else await env.CHAT_KV.delete(`summary:${chatId}`);
      if (snap.prompt) await env.CHAT_KV.put(`prompt:${chatId}`, snap.prompt);
      if (Array.isArray(snap.skills)) await saveChatSkills(env, chatId, snap.skills);
      await tgApi(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Загружено!" });
      await tgApi(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: `Загружен архив от ${snap.dateStr} ${snap.timeStr} — «${snap.title}» (${(snap.history || []).length} сообщ.).`,
      });
      return;
    }
    if (data.startsWith("del_snap:")) {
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
        await env.CHAT_KV.put(histKey, JSON.stringify(hist), { expirationTtl: 604800 });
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
  const userId = msg.from?.id;
  const botUser = (env.BOT_USERNAME || "").replace(/^@/, "").toLowerCase();
  const isPrivate = msg.chat.type === "private";
  const isMentioned = botUser && rawText.toLowerCase().includes("@" + botUser);
  const isReplyToBot = botUser && msg.reply_to_message?.from?.username?.toLowerCase() === botUser;
  let cleanText = botUser ? rawText.replace(new RegExp("@" + botUser, "ig"), "").trim() : rawText.trim();

  await rememberChatMember(env, msg);

  const googleReady = hasValidGoogleKey(env);
  const defaultModel = googleReady ? DEFAULT_GEMINI_MODEL : DEFAULT_OPENROUTER_MODEL;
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
        if (pending.cmd === "prompt" && cleanText) { await executePromptCommand(env, chatId, msg.message_id, cleanText, false); return; }
        if (pending.cmd === "reprompt" && cleanText) { await executePromptCommand(env, chatId, msg.message_id, cleanText, true); return; }
        if (pending.cmd === "name" && cleanText) { await executeNameCommand(env, chatId, msg.message_id, cleanText); return; }
        if (pending.cmd === "addskill" && cleanText) { await executeAddSkillCommand(env, chatId, msg.message_id, cleanText); return; }
        if (pending.cmd === "rag" && cleanText) { await executeRagCommand(env, chatId, msg.message_id, cleanText); return; }
        if (pending.cmd === "sethelp" && cleanText) { await executeSetHelpCommand(env, chatId, msg.message_id, cleanText); return; }
        if (pending.cmd === "localurl" && cleanText) { await executeLocalUrlCommand(env, chatId, msg.message_id, cleanText); return; }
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
        if (arg.toLowerCase() === "reset" || arg.toLowerCase() === "off") {
          await env.CHAT_KV.delete(`maxout:${chatId}`);
          await tgSendSafe(env, chatId, `Лимит длины ответа сброшен на стандартный (${await getMaxOutputTokens(env, chatId)} токенов).`, msg.message_id);
          return;
        }
        const v = parseInt(arg, 10);
        if (!Number.isFinite(v) || v < 64 || v > 32000) {
          await tgSendSafe(env, chatId, "Нужно число от 64 до 32000 (например: /maxtokens 1500).", msg.message_id);
          return;
        }
        await env.CHAT_KV.put(`maxout:${chatId}`, String(v));
        await tgSendSafe(env, chatId, `Лимит длины ответа этого чата: ${v} токенов.`, msg.message_id);
        return;
      }
      if (cmd === "localurl" || cmd === "tunnel") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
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
      if (cmd === "unmute") {
        if (env.CHAT_KV) await env.CHAT_KV.delete(`mute:${chatId}`);
        await tgSendSafe(env, chatId, "Мут снят — снова на связи.", msg.message_id);
        return;
      }
      if (cmd === "mute") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const parsed = parseMuteArg(arg);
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
          await env.CHAT_KV.put(`mute:${chatId}`, "perm", { expirationTtl: 315360000 });
          await tgSendSafe(env, chatId, "Замучен навсегда. Размутить: /unmute", msg.message_id);
          return;
        }
        const untilTs = Date.now() + parsed.ms;
        await env.CHAT_KV.put(`mute:${chatId}`, String(untilTs), { expirationTtl: Math.max(60, Math.ceil(parsed.ms / 1000) + 60) });
        const untilTime = new Intl.DateTimeFormat("ru-RU", { timeZone: TIMEZONE, hour: "2-digit", minute: "2-digit" }).format(new Date(untilTs));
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
        const saved = await saveChatSnapshot(env, chatId, arg);
        await tgSendSafe(env, chatId, `Сохранено в архив:\n• Дата: ${saved.dateStr} (${saved.timeStr})\n• Название: «${saved.title}»\n• Сообщений в слепке: ${saved.msgCount}\n\nЗагрузить позже: /load`, msg.message_id);
        return;
      }
      if (cmd === "saves") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const idx = await getSavesIndex(env, chatId);
        if (idx.length === 0) { await tgSendSafe(env, chatId, "В этом чате пока нет сохранений. Создать: /save", msg.message_id); return; }
        const lines = idx.map((s, i) => `${i + 1}. [${s.dateStr} ${s.timeStr}] «${s.title}» (${s.msgCount} сообщ.)`);
        await tgSendSafe(env, chatId, `Сохранённые точки памяти этого чата:\n\n${lines.join("\n")}\n\nНажми /load чтобы выбрать кнопкой.`, msg.message_id);
        return;
      }
      if (cmd === "load") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const idx = await getSavesIndex(env, chatId);
        if (idx.length === 0) { await tgSendSafe(env, chatId, "В этом чате пока нет сохранений.", msg.message_id); return; }
        if (!arg) {
          const keyboard = idx.slice(-10).reverse().map((s) => [{ text: `📂 [${s.dateStr} ${s.timeStr}] ${s.title}`, callback_data: `load_snap:${s.id}` }]);
          await tgSendSafe(env, chatId, "Выбери сохранённую ветку для загрузки:", msg.message_id, { reply_markup: { inline_keyboard: keyboard } });
          return;
        }
        const target = findSaveEntry(idx, arg);
        if (!target) { await tgSendSafe(env, chatId, `Сохранение «${arg}» не найдено. Список: /saves`, msg.message_id); return; }
        const rawSnap = await env.CHAT_KV.get(`save:${chatId}:${target.id}`);
        if (!rawSnap) { await tgSendSafe(env, chatId, "Данные этого сохранения повреждены или удалены.", msg.message_id); return; }
        const snap = JSON.parse(rawSnap);
        await saveChatSnapshot(env, chatId, "Авто-слепок перед загрузкой");
        await env.CHAT_KV.put(`history:${chatId}`, JSON.stringify(snap.history || []), { expirationTtl: 604800 });
        if (snap.summary) await env.CHAT_KV.put(`summary:${chatId}`, snap.summary, { expirationTtl: 2592000 });
        else await env.CHAT_KV.delete(`summary:${chatId}`);
        if (snap.prompt) await env.CHAT_KV.put(`prompt:${chatId}`, snap.prompt);
        if (Array.isArray(snap.skills)) await saveChatSkills(env, chatId, snap.skills);
        await tgSendSafe(env, chatId, `Загружен архив от ${snap.dateStr} ${snap.timeStr} — «${snap.title}» (${(snap.history || []).length} сообщ.).`, msg.message_id);
        return;
      }
      if (cmd === "delsave") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        const idx = await getSavesIndex(env, chatId);
        if (idx.length === 0) { await tgSendSafe(env, chatId, "В этом чате нет сохранений.", msg.message_id); return; }
        if (!arg) {
          const keyboard = idx.slice(-10).reverse().map((s) => [{ text: `🗑 [${s.dateStr} ${s.timeStr}] ${s.title}`, callback_data: `del_snap:${s.id}` }]);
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
        if (low === "auto" || low === "reset" || low === "off") {
          await env.CHAT_KV.delete(`budget:${chatId}`);
          const defaultBudget = await getTokenBudget(env, selectedModel, chatId);
          await tgSendSafe(env, chatId, `Возвращён стандартный бюджет из конфигурации: ${defaultBudget} токенов.`, msg.message_id);
          return;
        }
        const num = parseInt(low, 10);
        if (!Number.isFinite(num) || num < 2000 || num > 500000) {
          await tgSendSafe(env, chatId, "Укажи число от 2000 до 500000 или /budget auto.", msg.message_id);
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
          await env.CHAT_KV.put(histKey, JSON.stringify(hist), { expirationTtl: 604800 });
          await tgSendSafe(env, chatId, "Удалил этот обмен сообщениями из памяти.", msg.message_id);
          return;
        }
        const pairsToRemove = /^\d+$/.test(arg) ? Math.min(50, Math.max(1, parseInt(arg, 10))) : 1;
        let removedPairs = 0;
        for (let i = 0; i < pairsToRemove && hist.length > 0; i++) {
          if (hist[hist.length - 1]?.role === "assistant") hist.pop();
          if (hist[hist.length - 1]?.role === "user") hist.pop();
          removedPairs++;
        }
        await env.CHAT_KV.put(histKey, JSON.stringify(hist), { expirationTtl: 604800 });
        await tgSendSafe(env, chatId, removedPairs === 1 ? "Забыл последнее сообщение и мой ответ на него." : `Забыл последних обменов сообщениями: ${removedPairs}.`, msg.message_id);
        return;
      }
      if (cmd === "auto") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "База CHAT_KV не привязана.", msg.message_id); return; }
        if (!arg) {
          const curAuto = parseAutoChance(await env.CHAT_KV.get(`auto:${chatId}`));
          await tgSendSafe(env, chatId, `Автономный режим: ${curAuto > 0 ? `включён (${curAuto}%, пауза ${AUTO_COOLDOWN_MS / 1000} сек)` : "выключен (0%)"}.\nВыбери частоту реакций:`, msg.message_id, {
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
        const lowArg = arg.toLowerCase().replace("%", "").trim();
        let newChance = null;
        if (lowArg === "off" || lowArg === "нет" || lowArg === "выкл") newChance = 0;
        else if (lowArg === "on" || lowArg === "да" || lowArg === "вкл" || lowArg === "normal") newChance = 35;
        else if (lowArg === "low") newChance = 15;
        else if (lowArg === "high") newChance = 70;
        else if (/^\d{1,3}$/.test(lowArg)) newChance = Math.min(100, Math.max(0, parseInt(lowArg, 10)));
        if (newChance === null) { await tgSendSafe(env, chatId, "Укажи on, off или число от 0 до 100 (например: /auto 25).", msg.message_id); return; }
        await env.CHAT_KV.put(`auto:${chatId}`, String(newChance));
        await tgSendSafe(env, chatId, newChance > 0 ? `Автономные реакции включены (шанс ${newChance}%, пауза ${AUTO_COOLDOWN_MS / 1000} сек).` : "Автономные реакции выключены.", msg.message_id);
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
          ? `Локальный туннель (${localUrlVal ? "URL задан" : "URL не задан"}) → фолбэк: ${defaultModel}`
          : shouldUseGoogleDirect(env, selectedModel)
          ? "Google AI Studio (прямой)"
          : "OpenRouter";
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
        const audioCfg = (env.AUDIO_MODEL || "").trim() || "не задана";
        const videoCfg = (env.VIDEO_MODEL || "").trim() || "авто / по API";
        await tgSendSafe(
          env,
          chatId,
          `Чат: ${isPrivate ? "Личные сообщения (ЛС)" : `Группа (${chatId})`}\nАктивный API: ${activeProvider}\nМодель: ${selectedModel}\nМедиа (env): аудио → ${audioCfg} | видео → ${videoCfg}\nРежим /raw: ${rawModeVal === "on" ? "ВКЛ (без промпта)" : "выкл (персонаж)"}\nМут: ${isMutedNow ? (muteVal === "perm" ? "да (навсегда, /unmute — снять)" : `да (ещё ${formatDurationHuman(Number(muteVal) - Date.now())})`) : "нет"}\nИмена (/name): ${triggerNames.length > 0 ? triggerNames.join(", ") : "не заданы"} | Ростер (/who): ${rosterCount}\nНавыки (/skills): ${skills.length} шт. | Архивы (/saves): ${savesIdx.length} шт. | Авто-RAG: ${autoRagCount} блоков\nАвтореакции (/auto): ${autoChance > 0 ? `${autoChance}%` : "выкл"}\nАктивное окно (/budget): ${hist.length} сообщ. (~${usedTokens} / ${chatTokenBudget} токенов)\nЛимит ответа (/maxtokens): ${maxOutNow} токенов\n\nСжатая долгосрочная память:\n${summary}`,
          msg.message_id
        );
        return;
      }
      if (cmd === "prompt" || cmd === "promt" || cmd === "prompt!" || cmd === "reprompt") {
        if (!env.CHAT_KV) { await tgSendSafe(env, chatId, "Не привязана KV-база CHAT_KV.", msg.message_id); return; }
        const wipeMemoryToo = cmd === "prompt!" || cmd === "reprompt";
        if (!arg) {
          const current = (await env.CHAT_KV.get(`prompt:${chatId}`)) || env.SYSTEM_PROMPT || "Не задан";
          await setPendingCommand(env, chatId, userId, wipeMemoryToo ? "reprompt" : "prompt", `Текущий системный промпт:\n\n${current}\n\nОтправь новый текст промпта следующим сообщением${wipeMemoryToo ? " (память при этом очистится)" : ""}:`, msg.message_id);
          return;
        }
        await executePromptCommand(env, chatId, msg.message_id, arg, wipeMemoryToo);
        return;
      }
      if (cmd === "model") {
        if (arg) {
          const spaceIdx = arg.search(/\s/);
          const chosenModel = (spaceIdx === -1 ? arg : arg.slice(0, spaceIdx)).trim();
          const trailingText = spaceIdx === -1 ? "" : arg.slice(spaceIdx).trim();
          if (env.CHAT_KV) await env.CHAT_KV.put(`model:${chatId}`, chosenModel);
          const via = /^local:/i.test(chosenModel)
            ? "Локальный туннель (с фолбэком в облако)"
            : shouldUseGoogleDirect(env, chosenModel)
            ? "Google AI Studio (прямой)"
            : "OpenRouter";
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
    if (env.CHAT_KV) await env.CHAT_KV.put(`${storageKey}:${chatId}`, JSON.stringify(active), { expirationTtl: 604800 });
    return;
  }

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
    if (!canAutoReact) {
      const { active, evicted } = fitHistoryToBudget(history, chatTokenBudget);
      if (evicted.length > 0) {
        await compressEvictedHistory(env, chatId, selectedModel, longTermSummary, evicted, active, storageKey);
      } else if (env.CHAT_KV) {
        await env.CHAT_KV.put(`${storageKey}:${chatId}`, JSON.stringify(active), { expirationTtl: 604800 });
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
    if (!isRawMode && env.CHAT_KV && (extractQueryStems(queryText).length > 0 || (env.AI && queryText.trim().length >= 4))) {
      ragContext = await searchArchiveRag(env, chatId, queryText);
    }
  }

  const rosterBlock = !isPrivate ? formatRosterBlock(roster) : "";

  // Анти-повтор: показываем модели начала её последних реплик, чтобы не открывала одинаково
  const lastAssistantLines = history
    .filter((m) => m.role === "assistant")
    .slice(-3)
    .map((m) => m.content.slice(0, 140));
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
    const { model: effectiveModel, mediaForApi, contextNote } = resolveMediaExecution(env, selectedModel, rawMedia);
    const { active: contextMessages } = fitHistoryToBudget(history, chatTokenBudget);
    const cleanMessagesForApi = contextMessages.map((m, idx) => {
      if (idx === contextMessages.length - 1) {
        const extra = [linksContext, contextNote].filter(Boolean).join("\n\n");
        if (extra) return { role: m.role, content: `${m.content}\n\n${extra}` };
      }
      return { role: m.role, content: m.content };
    });
    try {
      replyText = await callLLM(env, effectiveModel, fullSystemPrompt, cleanMessagesForApi, mediaForApi, {
        chatId,
        notifyFallback: isDirectCall,
      });
    } catch (firstErr) {
      if (/input_token_count|context.*length|too many tokens|maximum context/i.test(firstErr.message) && cleanMessagesForApi.length > 4) {
        const compactMessages = cleanMessagesForApi.slice(-4);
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
    if (env.CHAT_KV) await env.CHAT_KV.put(`${storageKey}:${chatId}`, JSON.stringify(active), { expirationTtl: 604800 });
    return;
  }

  if (!isError && selfEditEnabled && env.CHAT_KV) {
    replyText = await applySelfModifications(env, chatId, replyText, chatSkills, triggerNames);
  }

  if (isAutonomousTrigger && env.CHAT_KV) {
    await env.CHAT_KV.put(`last_auto:${chatId}`, String(Date.now()), { expirationTtl: 86400 });
  }

  const sentMsgId = await tgSendSafe(env, chatId, replyText, msg.message_id);

  if (!isError) {
    history.push({ role: "assistant", content: replyText, ...(sentMsgId ? { msgId: sentMsgId } : {}) });
    const { active, evicted } = fitHistoryToBudget(history, chatTokenBudget);
    if (evicted.length > 0) {
      await compressEvictedHistory(env, chatId, selectedModel, longTermSummary, evicted, active, storageKey);
    } else if (env.CHAT_KV) {
      await env.CHAT_KV.put(`${storageKey}:${chatId}`, JSON.stringify(active), { expirationTtl: 604800 });
    }
  }
}
