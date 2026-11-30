// Lapisan penyimpanan ObrolanKu
// - Jika MONGODB_URI diisi  -> data & file disimpan di MongoDB (cocok untuk Render/hosting gratis)
// - Jika tidak               -> data disimpan di folder data/ dan file di uploads/ (untuk di komputer sendiri)

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const COLLECTIONS = ['users', 'chats', 'messages'];
const INLINE_EXT = /\.(png|jpe?g|gif|webp|mp4|webm|mov|ogg|oga|mp3|m4a|wav|aac)$/i;
const MIME = {
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.mov': 'video/quicktime', '.ogg': 'audio/ogg', '.oga': 'audio/ogg',
  '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.wav': 'audio/wav', '.aac': 'audio/aac',
};

function safeHeaders(res, name, mime) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  if (INLINE_EXT.test(name)) {
    res.setHeader('Content-Type', MIME[path.extname(name).toLowerCase()] || mime || 'application/octet-stream');
  } else {
    // File lain (html, svg, exe, dll.) selalu diunduh, tidak ditampilkan -> mencegah XSS
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Disposition', 'attachment');
  }
}

// ======================= MODE LOKAL (file) =======================
function createLocalStore(baseDir) {
  const DATA_DIR = path.join(baseDir, 'data');
  const UPLOAD_DIR = path.join(baseDir, 'uploads');
  const DB_FILE = path.join(DATA_DIR, 'db.json');
  const SECRET_FILE = path.join(DATA_DIR, 'secret.key');

  return {
    mode: 'lokal (folder data/ & uploads/)',
    async init() {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
      const db = fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE, 'utf8')) : {};
      for (const c of COLLECTIONS) db[c] = db[c] || [];
      let secret = process.env.JWT_SECRET;
      if (!secret) {
        if (!fs.existsSync(SECRET_FILE)) fs.writeFileSync(SECRET_FILE, crypto.randomBytes(48).toString('hex'));
        secret = fs.readFileSync(SECRET_FILE, 'utf8');
      }
      return { db, secret };
    },
    async persist(db) {
      fs.writeFileSync(DB_FILE + '.tmp', JSON.stringify(db));
      fs.renameSync(DB_FILE + '.tmp', DB_FILE);
    },
    async saveFile(buffer, name) {
      await fs.promises.writeFile(path.join(UPLOAD_DIR, name), buffer);
    },
    async deleteFile(name) {
      await fs.promises.unlink(path.join(UPLOAD_DIR, path.basename(name))).catch(() => {});
    },
    serveFile(name, req, res) {
      const p = path.join(UPLOAD_DIR, path.basename(name));
      if (!fs.existsSync(p)) return res.status(404).end();
      safeHeaders(res, name);
      res.sendFile(p);
    },
  };
}

// ======================= MODE MONGODB =======================
function createMongoStore(uri) {
  const { MongoClient, GridFSBucket } = require('mongodb');
  const client = new MongoClient(uri);
  let mdb;
  let bucket;
  const written = new Map(); // "koleksi:id" -> JSON terakhir yang tersimpan

  return {
    mode: 'MongoDB',
    async init() {
      await client.connect();
      mdb = client.db(process.env.MONGODB_DB || 'obrolanku');
      bucket = new GridFSBucket(mdb, { bucketName: 'uploads' });
      const db = {};
      for (const c of COLLECTIONS) {
        const col = mdb.collection(c);
        await col.createIndex({ id: 1 }, { unique: true });
        db[c] = await col.find({}, { projection: { _id: 0 } }).toArray();
        for (const doc of db[c]) written.set(`${c}:${doc.id}`, JSON.stringify(doc));
      }
      db.messages.sort((a, b) => a.createdAt - b.createdAt);

      // Secret JWT disimpan di database supaya login tidak hilang saat server restart
      let secret = process.env.JWT_SECRET;
      if (!secret) {
        const meta = mdb.collection('meta');
        const found = await meta.findOne({ _id: 'jwtSecret' });
        if (found) secret = found.value;
        else {
          secret = crypto.randomBytes(48).toString('hex');
          await meta.insertOne({ _id: 'jwtSecret', value: secret });
        }
      }
      return { db, secret };
    },
    // Hanya dokumen yang berubah yang dikirim ke MongoDB
    async persist(db) {
      for (const c of COLLECTIONS) {
        const ops = [];
        const pending = [];
        for (const doc of db[c]) {
          const key = `${c}:${doc.id}`;
          const json = JSON.stringify(doc);
          if (written.get(key) === json) continue;
          ops.push({ replaceOne: { filter: { id: doc.id }, replacement: JSON.parse(json), upsert: true } });
          pending.push([key, json]);
        }
        if (!ops.length) continue;
        await mdb.collection(c).bulkWrite(ops, { ordered: false });
        for (const [k, v] of pending) written.set(k, v);
      }
    },
    saveFile(buffer, name, mime) {
      return new Promise((resolve, reject) => {
        const up = bucket.openUploadStream(name, { metadata: { contentType: mime } });
        up.on('finish', resolve);
        up.on('error', reject);
        up.end(buffer);
      });
    },
    async deleteFile(name) {
      const files = await bucket.find({ filename: path.basename(name) }).toArray();
      for (const f of files) await bucket.delete(f._id).catch(() => {});
    },
    async serveFile(name, req, res) {
      try {
        const f = (await bucket.find({ filename: name }).limit(1).toArray())[0];
        if (!f) return res.status(404).end();
        safeHeaders(res, name, f.metadata?.contentType);
        res.setHeader('Accept-Ranges', 'bytes');
        const size = f.length;
        const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
        let start = 0;
        let end = size - 1;
        if (m && size > 0) {
          if (m[1] === '' && m[2] !== '') start = Math.max(0, size - Number(m[2]));
          else {
            start = Number(m[1] || 0);
            if (m[2] !== '') end = Math.min(Number(m[2]), size - 1);
          }
          if (start > end || start >= size) {
            res.setHeader('Content-Range', `bytes */${size}`);
            return res.status(416).end();
          }
          res.status(206).setHeader('Content-Range', `bytes ${start}-${end}/${size}`);
        }
        res.setHeader('Content-Length', size ? end - start + 1 : 0);
        if (req.method === 'HEAD' || size === 0) return res.end();
        bucket
          .openDownloadStream(f._id, { start, end: end + 1 })
          .on('error', () => res.destroy())
          .pipe(res);
      } catch (e) {
        console.error('Gagal mengambil file:', e.message);
        if (!res.headersSent) res.status(500).end();
      }
    },
  };
}

module.exports = function createStore(baseDir) {
  return process.env.MONGODB_URI ? createMongoStore(process.env.MONGODB_URI) : createLocalStore(baseDir);
};
