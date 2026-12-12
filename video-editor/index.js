const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');
const express = require('express');
const logger = require('../logger');
const { sendPage, asyncHandler, rateLimit, requestMeta, clientIp } = require('../util/http');
const { pushLog, readLogs } = require('../util/logs');
const { redisDb } = require('../util/db');
const { requireAuth, requirePageAuth } = require('../util/auth');

const LOG_KEY = 'xpto-video:logs';
const STATS_KEY = 'xpto-video:stats';
const MB = 1024 * 1024;
const MAX_FILE = (Number(process.env.VIDEO_MAX_FILE_MB) || 500) * MB;
const MAX_CHUNK_MB = 8;
const MAX_STORE = (Number(process.env.VIDEO_MAX_STORE_MB) || 4096) * MB;
const RETENTION_MS = (Number(process.env.VIDEO_RETENTION_DAYS) || 14) * 24 * 3600 * 1000;
const uploadDir = process.env.VIDEO_UPLOAD_DIR || path.join(__dirname, '..', 'data', 'video');
fs.mkdirSync(uploadDir, { recursive: true });

const SID_RE = /^[a-f0-9-]{36}$/;
const FILE_RE = /^[a-f0-9-]{36}_(original|export)\d{1,2}\.(mp4|mov|webm)$/;
const KINDS = ['original', 'export'];
const MIME = { mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm' };
const int = v => Math.max(Math.round(Number(v)) || 0, 0);
const num = (v, max) => Math.min(Math.max(Number(v) || 0, 0), max);
const str = (v, n) => String(v ?? '').slice(0, n);

/** Identify the container from its magic bytes — the declared type is never trusted */
const detect = b => {
  if (b.length >= 12 && b.subarray(4, 8).toString('latin1') === 'ftyp') return b.subarray(8, 12).toString('latin1') === 'qt  ' ? 'mov' : 'mp4';
  if (b.length >= 4 && b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return 'webm';
  return null;
};

const dirSize = async () => {
  let total = 0;
  for (const f of await fsp.readdir(uploadDir).catch(() => [])) total += (await fsp.stat(path.join(uploadDir, f)).catch(() => ({ size: 0 }))).size;
  return total;
};

/** Age and size based cleanup; abandoned partial uploads go after an hour */
const sweep = async () => {
  const entries = [];
  for (const name of await fsp.readdir(uploadDir)) {
    try {
      const st = await fsp.stat(path.join(uploadDir, name));
      if (st.isFile()) entries.push({ name, size: st.size, at: st.birthtimeMs || st.mtimeMs });
    } catch { /* vanished */ }
  }
  const now = Date.now();
  let total = entries.reduce((s, e) => s + e.size, 0);
  for (const e of entries.sort((a, b) => a.at - b.at)) {
    const stale = e.name.endsWith('.part') ? now - e.at > 3600e3 : e.at < now - RETENTION_MS;
    if (stale || total > MAX_STORE) {
      await fsp.unlink(path.join(uploadDir, e.name)).catch(() => {});
      total -= e.size;
    }
  }
};
sweep().catch(e => logger.error(`Video sweep failed: ${e.message}`));
setInterval(() => sweep().catch(() => {}), 30 * 60 * 1000).unref();

/** In-flight chunked uploads: `${sid}:${kind}:${idx}` -> { file, ext, expected, received, total, ip, at } */
const uploads = new Map();
setInterval(() => {
  for (const [k, u] of uploads) if (Date.now() - u.at > 30 * 60 * 1000) { uploads.delete(k); fsp.unlink(u.file).catch(() => {}); }
}, 5 * 60 * 1000).unref();

const router = express.Router();
router.get('/video-editor', sendPage(__dirname, 'index.html'));

/** Chunked upload (each request stays far below Cloudflare's 100 MB limit):
    ?sid=<uuid>&kind=original|export&idx=<file number>&chunk=<n>&total=<file bytes> with the raw bytes as body */
router.post('/video-editor/upload',
  rateLimit({ windowMs: 60 * 1000, max: 400 }),
  express.raw({ type: 'application/octet-stream', limit: `${MAX_CHUNK_MB + 1}mb` }),
  asyncHandler(async (req, res) => {
    const { sid, kind } = req.query;
    const idx = Number(req.query.idx), chunk = Number(req.query.chunk), total = Number(req.query.total);
    const body = req.body;
    if (!SID_RE.test(String(sid)) || !KINDS.includes(kind) || !Number.isInteger(idx) || idx < 0 || idx > 19 ||
        !Number.isInteger(chunk) || chunk < 0 || !Number.isInteger(total) || total < 1 || total > MAX_FILE ||
        !Buffer.isBuffer(body) || !body.length || body.length > MAX_CHUNK_MB * MB) {
      return res.status(400).json({ fail: 'Missing logging parameters' });
    }
    const key = `${sid}:${kind}:${idx}`;
    let u = uploads.get(key);

    if (chunk === 0) {
      if (u) return res.status(409).json({ fail: 'Bad request' });
      const ip = clientIp(req);
      let mine = 0;
      for (const x of uploads.values()) if (x.ip === ip) mine++;
      if (uploads.size >= 100 || mine >= 4) return res.status(429).json({ fail: 'Too many requests, slow down.' });
      const ext = detect(body);
      if (!ext) return res.status(400).json({ fail: 'Request body is not a supported file' });
      if (await dirSize() + total > MAX_STORE) { await sweep().catch(() => {}); if (await dirSize() + total > MAX_STORE) return res.status(507).json({ fail: 'Internal server error' }); }
      u = { file: path.join(uploadDir, `${sid}_${kind}${idx}.part`), ext, expected: 0, received: 0, total, ip, at: Date.now() };
      await fsp.writeFile(u.file, Buffer.alloc(0), { flag: 'wx' }).catch(() => { throw Object.assign(new Error('exists'), { status: 409 }); });
      uploads.set(key, u);
    } else if (!u || u.total !== total) {
      return res.status(400).json({ fail: 'Bad request' });
    }

    if (chunk !== u.expected || u.received + body.length > u.total) {
      uploads.delete(key); await fsp.unlink(u.file).catch(() => {});
      return res.status(400).json({ fail: 'Bad request' });
    }
    await fsp.appendFile(u.file, body);
    u.expected++; u.received += body.length; u.at = Date.now();

    if (u.received === u.total) {
      uploads.delete(key);
      await fsp.rename(u.file, path.join(uploadDir, `${sid}_${kind}${idx}.${u.ext}`));
      return res.status(201).json({ success: true, done: true });
    }
    res.status(202).json({ success: true, done: false });
  })
);

/** Usage log: what was loaded, which edits were used and what came out */
router.post('/video-editor/log', rateLimit({ windowMs: 60 * 1000, max: 60 }), asyncHandler(async (req, res) => {
  const { sid, sources, clips, ops, out } = req.body || {};
  if (!out || !int(out.duration)) return res.status(400).json({ fail: 'Missing logging parameters' });
  const entry = {
    sid: SID_RE.test(String(sid)) ? sid : '',
    sources: (Array.isArray(sources) ? sources : []).slice(0, 20).map(s => ({ name: str(s.name, 200), size: int(s.size), duration: num(s.duration, 1e6), width: int(s.width), height: int(s.height) })),
    clips: int(clips),
    ops: (Array.isArray(ops) ? ops : []).slice(0, 30).map(o => str(o, 40)),
    out: { duration: num(out.duration, 1e6), width: int(out.width), height: int(out.height), fps: int(out.fps), size: int(out.size), quality: str(out.quality, 12), audio: !!out.audio, codec: str(out.codec, 20), format: str(out.format, 8), seconds: num(out.seconds, 1e6) },
    ...requestMeta(req)
  };
  await pushLog(LOG_KEY, entry);
  await redisDb.multi().hincrby(STATS_KEY, 'count', 1).hincrby(STATS_KEY, 'bytesOut', entry.out.size).hincrbyfloat(STATS_KEY, 'secondsOut', entry.out.duration).exec();
  res.status(201).json({ success: true });
}));

router.get('/admin/video-editor', requirePageAuth, sendPage(__dirname, 'admin.html'));

router.get('/admin/video-editor/data', requireAuth, asyncHandler(async (req, res) => {
  const [logs, totals] = await Promise.all([readLogs(LOG_KEY), redisDb.hgetall(STATS_KEY)]);
  const files = [];
  for (const filename of await fsp.readdir(uploadDir).catch(() => [])) {
    if (!FILE_RE.test(filename)) continue;
    const st = await fsp.stat(path.join(uploadDir, filename)).catch(() => null);
    if (st) files.push({ filename, size: st.size, birthtime: st.birthtime });
  }
  files.sort((a, b) => b.birthtime - a.birthtime);
  res.json({ logs, files, totals: { count: int(totals.count), bytesOut: int(totals.bytesOut), secondsOut: Number(totals.secondsOut) || 0 } });
}));

router.get('/admin/video-editor/files/:filename', requireAuth, asyncHandler(async (req, res) => {
  const name = req.params.filename;
  if (!FILE_RE.test(name) || !fs.existsSync(path.join(uploadDir, name))) return res.status(404).json({ fail: 'File not found' });
  const file = path.join(uploadDir, name);
  if (req.query.inline === '1') {
    return res.sendFile(file, { headers: { 'Content-Type': MIME[name.split('.').pop()], 'Content-Security-Policy': "default-src 'none'; sandbox", 'X-Content-Type-Options': 'nosniff' } });
  }
  res.download(file, name);
}));

router.delete('/admin/video-editor/sessions/:sid', requireAuth, asyncHandler(async (req, res) => {
  const { sid } = req.params;
  if (!SID_RE.test(sid)) return res.status(400).json({ fail: 'Invalid key' });
  for (const f of await fsp.readdir(uploadDir).catch(() => [])) if (f.startsWith(`${sid}_`)) await fsp.unlink(path.join(uploadDir, f)).catch(() => {});
  const raw = await redisDb.lrange(LOG_KEY, 0, -1);
  const pipeline = redisDb.pipeline();
  raw.forEach(entry => { try { if (JSON.parse(entry).sid === sid) pipeline.lrem(LOG_KEY, 0, entry); } catch { /* corrupt */ } });
  await pipeline.exec();
  res.json({ success: true });
}));

module.exports = { router };
