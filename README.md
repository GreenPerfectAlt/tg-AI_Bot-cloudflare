# tg-AI_Bot-cloudflare

<img width="942" height="710" alt="100247f31b6685391f56029ef436d2b0" src="https://github.com/user-attachments/assets/add3c385-874c-4c6c-9091-2d655e100d19" />

![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

A serverless, autonomous AI agent and character bot for Telegram running in a **single Cloudflare Worker file (`worker.js`)** — zero npm dependencies, zero external databases, zero Docker or GPU rental required.

Built for both private chats and active group chats, it pairs a **3-tier memory & hybrid RAG pipeline on Cloudflare KV** with **5 pluggable inference providers**, **per-modality media routing with cascading fallbacks**, **web/GitHub/YouTube ingestion**, and **two-tier role-based access control**.

---

## Highlights

- **Single-file, zero-dependency deployment** — All constants live in one `CONFIG` block; per-chat state and settings are isolated in Workers KV.
- **3-Tier Memory & Hybrid RAG on pure KV** — Sliding token window + LLM summary compression + cold vector/lexical RAG (`BM25` + `Int8`-quantized `@cf/baai/bge-m3` embeddings + temporal decay + `RRF`).
- **5 Inference Contours** — Google AI Studio, OpenRouter, Cloudflare Workers AI, any OpenAI-compatible API (`/customapi`), and local GPU inference over Cloudflare Tunnel (`local:`).
- **Split Media Routing & Cascading Fallbacks** — Dedicated slots for video, audio, and image models (`/videomodel`, `/audiomodel`, `/imagemodel`) with automatic failover and video-to-audio transcription fallback.
- **Snapshots & Cron Auto-Backups** — Up to 20 save slots per chat with pinning (`/pinsave`), safety pre-load backups, and cursor-based daily Cron backups that skip unchanged chats.
- **Web, GitHub, YouTube & Document Ingestion** — Reads up to 2 URLs per message (SSRF-guarded, 1 MB streaming cap), fetches YouTube metadata/transcripts across mirrors, reads attached text/code files (up to 20,000 chars), and runs multi-source web search.
- **Group-Native UX** — Reacts to `message_reaction` updates, sends `[REACT:]` / `[STICKER:]` / `[GIF:]`, tracks a 60-member chat roster (`/who`), supports clean utility commands (`/ask`, `/tldr`, `/raw`), and enforces owner/moderator access controls.

---

## Architecture Overview

### 3-Tier Memory & Hybrid RAG

```text
Incoming Message
      │
      ▼
[Tier 1] Active Window (history:{chatId})
      │  • Dynamic budget via /budget: 2,000 – 500,000 tokens (default: 24,000)
      │  • Heuristic: ceil(len / 2.8) + 6 service tokens per message
      │  • Output cap via /maxtokens: 64 – 32,000
      │
      │  (evicted messages)
      ├────────────────────────────────────────┐
      ▼                                        ▼
[Tier 2] Rolling Summary                [Tier 3] Cold Hybrid RAG
(summary:{chatId}, 30-day TTL)          (auto_rag:{chatId}, up to 120 chunks)
• LLM-merged facts, names & plans       • 2-line chunk overlap for continuity
• ≤ 2,000 chars in prompt (3,000 cap)   • @cf/baai/bge-m3 (1024-dim) embeddings
                                        • Int8 maxAbs quantization → base64 (~1.3 KB/chunk)
                                        • Combined with manual /save snapshots
                                          via BM25 + Cosine + Temporal Decay + RRF
```

Retrieval runs automatically on direct questions and manually via `/rag`:
- **Temporal Decay**: `1 / (1 + ageDays * 0.03)` favors recent facts and decisions over stale ones.
- **Reciprocal Rank Fusion (RRF)**: merges lexical (`BM25`) and vector (Int8 cosine similarity) rankings without external vector databases.

### 5 Inference Providers

| Provider | Prefix / Setup | Notes |
| --- | --- | --- |
| **Google AI Studio** | Bare `gemini-*` / `gemma-*` IDs (`GEMINI_API_KEY`) | Direct `v1beta` API, native `systemInstruction`, thought-token filtering, Google Search Grounding. |
| **OpenRouter** | `vendor/model` & `:free` (`OPENROUTER_API_KEY`) | Auto-inlines system prompts for models without `system` role; auto-adjusts `max_tokens` on credit errors (*afford retry*). |
| **Cloudflare Workers AI** | `cf:` (`AI` binding) | Free 10,000 neurons/day tier with automatic cloud fallback on quota exhaustion (error `4006`). |
| **Custom OpenAI-Compatible** | `/customapi` (per-chat or global) | Works with ModelScope, Groq, Together, DeepSeek, SiliconFlow, etc. Queries `/v1/models` to build inline model pickers, defaults to a 20s timeout (fits Workers Free `waitUntil`), and supports `/think` (`on` / `off` / `auto`). |
| **Local Tunnel** | `local:` via `/localurl` | Connects to a local LLM server (e.g., via Cloudflare Tunnel) with configurable `/localtimeout` and automatic cloud fallback when offline. |

### Media Pipeline

- **Per-modality slots**: `/videomodel`, `/audiomodel`, and `/imagemodel` independently route attachments or defer to `/model`.
- **Cascading failover**: `resolveMediaExecution` and `getMediaFallbackCandidates` walk available keys/models on quota, balance, or encoder failures.
- **Video-to-audio fallback**: if video models fail, audio is routed to transcription and the transcript is passed to the primary text model.
- **Worker RAM protection**: for `/customapi` and `local:`, videos pass a direct temporary Telegram HTTPS `video_url` instead of buffering large `.mp4` files inside the 128 MB isolate limit. Google AI Studio (`inlineData`) and OpenRouter download and base64-encode files up to **15 MB**.
- **Text & code attachments**: extracts `.txt`, `.md`, `.json`, `.py`, `.js`, `.cpp`, `.sql`, `.log`, `.srt`, and similar text files (up to **20,000 characters**) directly into context.

### Web Search, URLs & YouTube

- **URL Reader**: fetches up to 2 URLs per message, rewrites GitHub `blob` URLs to `raw`, enforces `isSafeExternalUrl` / `fetchSafeExternal` (SSRF protection) and `readTextWithByteLimit` (**1 MB** cap), and falls back to Jina Reader for SPAs.
- **YouTube Parser**: YouTube page + oEmbed → Piped API mirrors → Invidious API mirrors → Jina Reader.
- **Web Search (`searchWebFree`)**: triggered automatically by search-intent keywords or explicitly via `/search`: `Tavily API` → parallel `DuckDuckGo HTML` (targeted anti-captcha filter) & `Google News RSS` → `Wikipedia API` + official CBR currency rates for financial queries.

---

## Quick Start

### 1. Create the Worker & Bindings

1. Create a new **Cloudflare Worker** and paste the contents of `worker.js`.
2. Create a **Workers KV** namespace and bind it as `CHAT_KV`.
3. *(Optional)* Add a **Workers AI** binding named `AI` to enable `cf:` models and `@cf/baai/bge-m3` embeddings for cold RAG.
4. Configure your secrets and environment variables (see the table below).
5. *(Optional)* Add a **Cron Trigger** (e.g., `0 3 * * *` daily UTC) in **Settings → Triggers** to enable nightly automatic backups via `scheduled(event, env)`.

### 2. Register the Telegram Webhook

Set your webhook pointing to the Worker URL (include `WEBHOOK_SECRET` if configured):

```bash
curl -X POST "[https://api.telegram.org/bot](https://api.telegram.org/bot)<BOT_TOKEN>/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://<YOUR_WORKER_URL>",
    "secret_token": "<WEBHOOK_SECRET>"
  }'
```

### 3. Configure BotFather Commands

Send `/father` to your bot in Telegram — it outputs the up-to-date command list ready to paste into `@BotFather` → `/setcommands`.

---

## Bindings & Environment Variables

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `CHAT_KV` | KV Namespace | Yes | Stores chat history, summaries, cold RAG, snapshots, prompts, skills, and per-chat config. |
| `AI` | Workers AI | No | Enables `cf:` inference and `@cf/baai/bge-m3` embeddings for cold RAG. |
| `BOT_TOKEN` | Secret | Yes | Telegram Bot API token from `@BotFather`. |
| `GEMINI_API_KEY` | Secret | One LLM key* | Google AI Studio API key (`gemini-*` / `gemma-*` direct calls). |
| `OPENROUTER_API_KEY` | Secret | One LLM key* | OpenRouter API key (`vendor/model` and `:free` models). |
| `BOT_USERNAME` | Var | Recommended | Bot handle (without `@`) so reply-to-bot detection does not trigger on other bots in groups. |
| `BOT_OWNER_ID` | Secret / Var | Recommended | Telegram numeric user ID of the bot owner; locks global `/apis` details, balances, tests, and global URLs. |
| `WEBHOOK_SECRET` | Secret | Recommended | Verifies Telegram webhook requests against `X-Telegram-Bot-Api-Secret-Token`. |
| `TAVILY_API_KEY` | Secret | No | Primary web search backend (falls back to DuckDuckGo HTML / Google News / Wikipedia without it). |
| `MODEL` | Var | No | Default primary model override. |
| `AUDIO_MODEL` | Var | No | Default audio routing model override. |
| `SYSTEM_PROMPT` | Var | No | Default global system prompt / persona. |

*\*At least one inference backend (`GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `AI` binding, `/customapi`, or `/localurl`) is needed. Check the `CONFIG` block at the top of `worker.js` for tunable limits, TTLs, and defaults.*

---

## Commands

Commands supporting two-step input (`/ask`, `/search`, `/tldr`, `/prompt`, `/reprompt`, `/name`, `/addskill`, `/rag`, `/sethelp`, `/localurl`) can be sent without arguments — the bot waits 5 minutes for your next message with an inline **Cancel** button.

### Utilities & Conversation
| Command | Description |
| --- | --- |
| `/ask [query]` | One-shot clean question without persona or polluting chat history. |
| `/tldr [text/url]` | Summarizes long text, articles, or YouTube links into 3–6 bullet points. |
| `/search [query]` | Forces web search (Tavily / DDG / Google News / Wikipedia / CBR). |
| `/raw` | Temporarily toggles raw assistant mode without the character prompt. |
| `/auto [0-100]` | Sets autonomous reply chance in groups. |
| `/who` | Shows the tracked group roster (up to 60 active members). |
| `/cancel` | Cancels a pending two-step input prompt. |

### Models, Providers & Diagnostics
| Command | Description |
| --- | --- |
| `/model` | Selects the primary LLM for the chat. |
| `/videomodel` | Assigns a dedicated video model (or Auto). |
| `/audiomodel` | Assigns a dedicated audio model (or Auto). |
| `/imagemodel` | Assigns a dedicated image model (or Auto). |
| `/think [on\|off\|auto]` | Controls reasoning mode for Custom OpenAI-compatible APIs *(owner/mod)*. |
| `/customapi` | Connects, lists, or removes OpenAI-compatible API slots *(owner/mod)*. |
| `/localurl` | Configures the local tunnel endpoint for `local:` *(owner/mod)*. |
| `/localtimeout` | Sets the timeout for local tunnel requests. |
| `/apis [fresh\|test]` | Shows provider statuses, OpenRouter balance/usage, and scoped `API_TELEMETRY`. |

### Memory, Context & Snapshots
| Command | Description |
| --- | --- |
| `/budget` | Sets active context token budget (`2,000` – `500,000`, default `24,000`). |
| `/maxtokens` | Sets max output tokens (`64` – `32,000`). |
| `/memory` | Displays current memory/config state for the chat. |
| `/rag [query]` | Searches cold RAG and saved archives using BM25 + Int8 vectors + RRF. |
| `/save [label]` | Saves a snapshot (history, summary, and chat settings; up to 20 slots). |
| `/saves` | Lists saved snapshots. |
| `/load` | Restores a snapshot after creating a safety backup *(owner/mod)*. |
| `/delsave` | Deletes a snapshot *(owner/mod)*. |
| `/pinsave [N]` | Pins/unpins a snapshot to protect it from rotation. |
| `/undo` / `/forget` | Removes recent turns from active memory. |
| `/clear` / `/reset` | Wipes chat history / resets chat state *(owner/mod)*. |

### Persona & Skills
| Command | Description |
| --- | --- |
| `/prompt` / `/reprompt` | Sets or rewrites the system prompt / character persona. |
| `/name` | Sets trigger names for the bot in groups. |
| `/addskill` / `/skills` | Adds or inspects stored bot skills. |
| `/selfedit` | Toggles bot self-editing of prompts and skills. |

### Moderation & Setup
| Command | Description |
| --- | --- |
| `/mute` | Mutes the bot temporarily (or permanently via `/mute perm`, *owner/mod*). |
| `/muteadmin` | Assigns or removes chat moderators *(group `creator` only)*. |
| `/sethelp` / `/help` | Customizes or displays the help message. |
| `/father` | Outputs the command list formatted for `@BotFather` → `/setcommands`. |

---

## Security & Engineering Details

- **Two-tier access control**: `BOT_OWNER_ID` protects global resources (provider balances/statuses, tests in `/apis`, global URLs in `/memory`). Group ownership is verified via Telegram `getChatMember` (`creator`), who can delegate moderators via `/muteadmin` for `/mute perm`, `/load`, `/delsave`, `/clear`, `/reset`, `/customapi`, `/localurl`, and `/think`.
- **Secret protection**: Custom API keys are passed to `maskSecrets(..., [cfg.key])` before telemetry logging or error formatting; messages submitting keys via `/customapi` are automatically deleted from chat.
- **Tenant-isolated telemetry**: `API_TELEMETRY` keys include `scopeKey` so identical Custom API aliases in different chats never bleed latency, token counts, or errors into each other.
- **SSRF & OOM guards**: external URL fetching enforces `isSafeExternalUrl`, `fetchSafeExternal`, and a streaming 1 MB limit (`readTextWithByteLimit`).
- **Safe HTML rendering**: `prepareSafeTelegramHtml` tokenizes `<pre>`, `<code>`, `<tg-emoji>`, and `tg://user?id=...`, decodes high code-point emoji safely via `String.fromCodePoint`, splits chunks at 3,700 characters with a loop guard for oversized tags, and falls back to plain text if Telegram rejects HTML.
- **Reliability**: auto-compact retry (trims to last 4 messages on context overflow), 64-byte `callback_data` validation on the full `set_model:` prefix, explicit `res.body?.cancel?.()` on retries/errors, `SEEN_UPDATES` deduplication (500 `update_id`s), anti-repetition (injects last 3 bot reply openings), and cursor-based Cron backups bounded by `CRON_MAX_SUBREQUESTS`.

---

## Honest Limitations

- **`video_url` exposes `BOT_TOKEN` in the temporary URL**: when forwarding videos directly by link to `/customapi` or `local:`, Telegram's file URL includes the bot token. Use this mode only with trusted gateways.
- **Open group commands**: in the current baseline, `/prompt`, `/model`, `/localtimeout`, `/skills`, and `/save` remain accessible to any member in a group chat.
- **Scope of `/think`**: affects Custom OpenAI-compatible APIs only (not Google AI Studio, OpenRouter, Workers AI, or `local:`).
- **Single-key cold RAG**: `auto_rag:{chatId}` stores up to 120 chunks in one KV key and is subject to KV eventual consistency and Workers KV / Workers AI free-tier quotas.
- **Reply detection**: leave `BOT_USERNAME` configured so replies to *other* bots in group chats don't trigger this bot.

---

## Roadmap

- Modular split into ES modules (`config`, `providers`, `rag`, `telegram`) built via Wrangler.
- Image generation and TTS voice output slots (`/genimage`, `/ttsvoice`) using the same split media-routing architecture.
- Optional local runtime adapter (Node.js / Bun + SQLite + long polling) for running the core outside Cloudflare.

---

## License

Released under the [MIT License](LICENSE) by **GreenPerfectAlt**.
