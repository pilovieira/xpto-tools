# 🛠️ XPTO Tools

A collection of lightweight, high-performance developer utilities powered by Node.js, Express, and Redis.

![AI Dev Sweat & Tears](./public/xpto_tools_ai_humor.png)

> **AI-Powered Engineering at its Finest 🧠⚡**
> *This suite of tools was engineered using advanced artificial intelligence models utilizing billions of neural connections, thousands of GPU hours, and enough electrical power to light up a medium-sized city—all to deliver a super-efficient URL shortener and a Base58 utility. You're welcome.*

---

## 🚀 Included Tools

| Tool | Route | Notes |
|---|---|---|
| 🔗 URL Shortener | `/shortener` | Random collision-safe keys, http(s)-only validation, click counts and redirect logs |
| 🔠 Base58 Converter | `/base58` | Bitcoin alphabet, UTF-8 safe, runs in the browser |
| 🔑 Token Generator | `/token` | Hex / Base64 / Base62 / UUID / numeric, prefix, grouping, bulk export (Web Crypto) |
| ✂️ PDF Splitter | `/pdf-splitter` | One PDF per page + ZIP. A copy of the upload is kept server-side for admin review (auto-deleted after `PDF_RETENTION_DAYS`) |
| ✍️ PDF Signer | `/pdf-signer` | Drag/resize a signature image onto any page; signing runs in the browser, and the original, signed PDF and signature image are stored server-side for admin review (`SIGNER_RETENTION_DAYS`, default 30) |
| 🖼️ Image to PDF | `/image-to-pdf` | Reorder images, choose page size/orientation, fully client-side |
| 📉 Image Compressor | `/image-compressor` | Shrink photos to a target size in MB (or a quality %), JPEG/WebP, batch + ZIP. Compressed in the browser; a copy of each original and its result is kept server-side for admin review (`IMG_RETENTION_DAYS`, default 30) |
| 🎬 Video Editor | `/video-editor` | Timeline editor with overlay, video, text, audio and music/voice tracks: cut, split, reorder, per-clip speed (ramps, reverse, freeze frame), transitions, keyframed zoom/position/rotation/opacity, crop, blur, pixelate, stretch/squash regions, chroma key, picture-in-picture, titles and SRT subtitles, voice recording, colour looks, 9:16 / 1:1 / 4:5 formats. Rendered in the browser (WebCodecs, self-hosted `mp4-muxer` and `webm-muxer`) to MP4, WebM or GIF; projects can be saved in the browser. Originals and the export are uploaded in 8 MB chunks and kept for admin review (`VIDEO_RETENTION_DAYS`, default 14) |

Every tool with server-side activity has a dashboard under **`/admin`** (login required): logs, stats, and — for the shortener and PDF splitter — management actions.

### 🛡️ Security guard
`util/security.js` runs first on every request: it scores scanners (`/.env`, `/.git`, `*.php`, bursts of 404s) and failed admin logins per IP, **blocks** the offender (403, one week; IPv6 by /64) and **pushes an alert to your phone** through [ntfy](https://ntfy.sh). Set `SECURITY_NTFY_TOPIC` (a long random secret) in `.env` and subscribe to it in the ntfy app. Blocked IPs, incidents and a "send test alert" button live in **`/admin/security`**. See `.env.example` for the knobs. Handoff notes to replicate this on Luna Gestão: `docs/luna-gestao-security-handoff.md`.

---

## 🧱 Project layout

```
app.js                 Express bootstrap, security headers, route mounting
util/                  db (Redis), auth (sessions + rate limit), http helpers, log helpers
<tool>/index.js        Router for that tool: public page, API and admin endpoints
<tool>/index.html      Public UI           <tool>/admin.html   Admin UI
admin/                 Login + hub
public/xpto.css        Design system (tokens, light/dark theme, components)
public/xpto.js         Shared UI runtime: navbar, tool registry, toasts, modals, table helpers
public/i18n.js            Translations (en, pt, es, fr, de, it, ja, zh) + language picker. Pages are written in English and every
                       visible string is looked up by its English text; strings with variables use X.t('Total: {from}', { from }).
                       The admin area stays in English.
data/                  Runtime storage (git-ignored), e.g. stored originals of the image compressor
```

New tool checklist: add an entry to `TOOLS` in `public/xpto.js`, create `<tool>/index.js` exporting a `router`, and mount it in `app.js`.

---

## 🛠️ Built With

* **Node.js** (v24+) - Core runtime
* **Express** - Fast, unopinionated web framework
* **Redis** (ioredis) - High-performance in-memory key-value database
* **HTML5 / CSS3** - Modern, custom dark-mode Glassmorphism UI (no heavy Tailwind, purely hand-crafted HSL styles)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js and a Redis server running locally:
```bash
# Verify Node version
node -v

# Verify Redis is running
redis-cli ping
```

### Installation
1. Clone the repository and navigate to the project directory:
   ```bash
   cd xpto-tools
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and set at least `ADMIN_EMAIL` and `ADMIN_PASSWORD`:
   ```bash
   cp .env.example .env
   ```

### Running the Application
To start the server:
```bash
npm start
```
The server will start on port `5000` (or your configured `PORT`).
- **Public Shortener UI**: `http://localhost:5000`
- **Admin Hub**: `http://localhost:5000/admin` (Default tools dashboard)

---

## 👨‍💻 Authors

* **Pilo Vieira** - *Initial Work & Architecture* - [GitHub](https://github.com/pilovieira) - [Website](http://pilovieira.com.br)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.