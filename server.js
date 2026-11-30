// ObrolanKu - server chat realtime (Express + Socket.IO)
// Login hanya dengan username & password, tanpa nomor HP.

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const createStore = require('./store');

const PORT = process.env.PORT || 3000;
const store = createStore(__dirname);

// Data dimuat ke memori saat start, lalu disimpan ke penyimpanan (file/MongoDB)
let db = { users: [], chats: [], messages: [] };
let JWT_SECRET = '';

// ---------- Penyimpanan (berurutan, tidak tumpang tindih) ----------
let saveTimer = null;
let saving = null;
let saveAgain = false;
async function flush() {
  if (saving) {
    saveAgain = true;
    return saving;
  }
  saving = (async () => {
    do {
      saveAgain = false;
      try {
        await store.persist(db);
      } catch (e) {
        console.error('Gagal menyimpan data:', e.message);
        await new Promise((r) => setTimeout(r, 2000));
        saveAgain = true;
      }
    } while (saveAgain);
  })();
  await saving;
  saving = null;
}
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 300);
}
const newId = () => crypto.randomUUID();
const getUser = (id) => db.users.find((u) => u.id === id);
const getChat = (id) => db.chats.find((c) => c.id === id);
const nameOf = (id) => getUser(id)?.name || 'Pengguna';

const online = new Map(); // userId -> jumlah koneksi socket

function publicUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    username: u.username,
    name: u.name,
    avatar: u.avatar || null,
    about: u.about || '',
    lastSeen: u.lastSeen || null,
    online: online.has(u.id),
  };
}

function previewOf(m) {
  if (m.deleted) return 'Pesan dihapus';
  if (m.type === 'image') return '📷 Foto' + (m.text ? ' ' + m.text : '');
  if (m.type === 'video') return '🎥 Video' + (m.text ? ' ' + m.text : '');
  if (m.type === 'audio') return '🎤 Pesan suara';
  if (m.type === 'file') return '📄 ' + (m.fileName || 'Dokumen');
  return m.text;
}

function messageView(m) {
  return { ...m, senderName: m.senderId ? nameOf(m.senderId) : '' };
}

function chatView(c, uid) {
  const msgs = db.messages.filter((m) => m.chatId === c.id);
  const last = msgs[msgs.length - 1];
  const unread = msgs.filter(
    (m) => m.senderId !== uid && m.type !== 'system' && !m.readBy.includes(uid)
  ).length;
  const members = c.members.map((id) => publicUser(getUser(id))).filter(Boolean);
  let name = c.name;
  let avatar = c.avatar || null;
  if (c.type === 'private') {
    const o = members.find((m) => m.id !== uid) || members[0];
    name = o?.name || 'Pengguna';
    avatar = o?.avatar || null;
  }
  return {
    id: c.id,
    type: c.type,
    name,
    avatar,
    members,
    admins: c.admins || [],
    createdAt: c.createdAt,
    lastMessage: last ? messageView(last) : null,
    unread,
  };
}

// ---------- App & upload ----------
const app = express();
const server = http.createServer(app);
const io = new Server(server, { maxHttpBufferSize: 1e6 });

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Cek server hidup (dipakai juga untuk "ping" agar server gratis tidak tidur)
app.get('/health', (req, res) => res.json({ ok: true, storage: store.mode }));

// File yang aman ditampilkan langsung di browser; lainnya dipaksa download (mencegah XSS)
const INLINE_EXT = /\.(png|jpe?g|gif|webp|mp4|webm|mov|ogg|oga|mp3|m4a|wav|aac)$/i;
app.get('/uploads/:name', (req, res) => {
  if (!/^[\w-]+(\.[a-z0-9]+)?$/.test(req.params.name)) return res.status(404).end();
  store.serveFile(req.params.name, req, res);
});

// Batas ukuran file: 25 MB di komputer sendiri, 10 MB di MongoDB gratis (kapasitas 512 MB)
const MAX_FILE_MB = Number(process.env.MAX_FILE_MB) || (process.env.MONGODB_URI ? 10 : 25);
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_FILE_MB * 1024 * 1024 } });
// Terima file -> beri nama acak -> simpan ke penyimpanan
const uploadFile = [
  upload.single('file'),
  async (req, res, next) => {
    if (!req.file) return next();
    try {
      const ext = path
        .extname(req.file.originalname)
        .toLowerCase()
        .replace(/[^.a-z0-9]/g, '')
        .slice(0, 10);
      req.file.filename = newId() + ext;
      await store.saveFile(req.file.buffer, req.file.filename, req.file.mimetype);
      req.file.buffer = null;
      next();
    } catch (e) {
      next(e);
    }
  },
];

function fileKind(file) {
  if (!INLINE_EXT.test(file.filename)) return 'file';
  const t = file.mimetype || '';
  if (t.startsWith('image/')) return 'image';
  if (t.startsWith('video/')) return 'video';
  if (t.startsWith('audio/')) return 'audio';
  return 'file';
}

function auth(req, res, next) {
  const token = (req.headers.authorization || '').replace(/^Bearer /, '');
  try {
    const { uid } = jwt.verify(token, JWT_SECRET);
    req.user = getUser(uid);
    if (!req.user) throw new Error();
    next();
  } catch {
    res.status(401).json({ error: 'Sesi tidak valid, silakan masuk lagi' });
  }
}

const sign = (u) => jwt.sign({ uid: u.id }, JWT_SECRET, { expiresIn: '30d' });
const fail = (res, msg, code = 400) => res.status(code).json({ error: msg });

// Helper realtime
const joinChat = (uid, chatId) => io.in(`u:${uid}`).socketsJoin(chatId);
const leaveChat = (uid, chatId) => io.in(`u:${uid}`).socketsLeave(chatId);
const notifyChatUpdate = (userIds) => userIds.forEach((id) => io.to(`u:${id}`).emit('chat:update'));
function addSystem(chat, text) {
  const m = {
    id: newId(),
    chatId: chat.id,
    senderId: null,
    type: 'system',
    text,
    createdAt: Date.now(),
    readBy: [],
    deliveredTo: [],
    deleted: false,
  };
  db.messages.push(m);
  io.to(chat.id).emit('message:new', messageView(m));
}
function broadcastUser(u) {
  io.emit('user:update', publicUser(u));
}

// ---------- Auth ----------
app.post('/api/register', async (req, res) => {
  const username = String(req.body.username || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const name = String(req.body.name || '').trim().slice(0, 40) || username;
  if (!/^[a-z0-9_.]{3,20}$/.test(username))
    return fail(res, 'Username 3-20 karakter: huruf kecil, angka, titik, atau garis bawah');
  if (password.length < 6) return fail(res, 'Password minimal 6 karakter');
  if (db.users.some((u) => u.username === username)) return fail(res, 'Username sudah dipakai');
  const u = {
    id: newId(),
    username,
    name,
    passwordHash: await bcrypt.hash(password, 10),
    avatar: null,
    about: 'Hai! Saya pakai ObrolanKu.',
    createdAt: Date.now(),
    lastSeen: null,
  };
  db.users.push(u);
  save();
  res.json({ token: sign(u), user: publicUser(u) });
});

app.post('/api/login', async (req, res) => {
  const username = String(req.body.username || '').trim().toLowerCase();
  const u = db.users.find((x) => x.username === username);
  if (!u || !(await bcrypt.compare(String(req.body.password || ''), u.passwordHash)))
    return fail(res, 'Username atau password salah', 401);
  res.json({ token: sign(u), user: publicUser(u) });
});

// ---------- Profil ----------
app.get('/api/me', auth, (req, res) => res.json(publicUser(req.user)));

app.put('/api/me', auth, (req, res) => {
  const name = String(req.body.name ?? req.user.name).trim().slice(0, 40);
  if (!name) return fail(res, 'Nama tidak boleh kosong');
  req.user.name = name;
  req.user.about = String(req.body.about ?? req.user.about).slice(0, 140);
  save();
  broadcastUser(req.user);
  res.json(publicUser(req.user));
});

app.post('/api/me/avatar', auth, uploadFile, (req, res) => {
  if (!req.file || fileKind(req.file) !== 'image') {
    if (req.file) store.deleteFile(req.file.filename);
    return fail(res, 'File harus berupa gambar');
  }
  req.user.avatar = '/uploads/' + req.file.filename;
  save();
  broadcastUser(req.user);
  res.json(publicUser(req.user));
});

app.get('/api/users/search', auth, (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase().replace(/^@/, '');
  if (!q) return res.json([]);
  const out = db.users
    .filter(
      (u) =>
        u.id !== req.user.id &&
        (u.username.includes(q) || u.name.toLowerCase().includes(q))
    )
    .slice(0, 20)
    .map(publicUser);
  res.json(out);
});

// ---------- Chat ----------
app.get('/api/chats', auth, (req, res) => {
  res.json(db.chats.filter((c) => c.members.includes(req.user.id)).map((c) => chatView(c, req.user.id)));
});

app.post('/api/chats/private', auth, (req, res) => {
  const other = getUser(req.body.userId);
  if (!other || other.id === req.user.id) return fail(res, 'Pengguna tidak ditemukan');
  let chat = db.chats.find(
    (c) => c.type === 'private' && c.members.includes(req.user.id) && c.members.includes(other.id)
  );
  if (!chat) {
    chat = {
      id: newId(),
      type: 'private',
      members: [req.user.id, other.id],
      admins: [],
      createdAt: Date.now(),
    };
    db.chats.push(chat);
    save();
    chat.members.forEach((m) => joinChat(m, chat.id));
    notifyChatUpdate(chat.members);
  }
  res.json(chatView(chat, req.user.id));
});

app.post('/api/chats/group', auth, (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 50);
  if (!name) return fail(res, 'Nama grup wajib diisi');
  const ids = [...new Set((req.body.memberIds || []).filter((id) => getUser(id) && id !== req.user.id))];
  if (!ids.length) return fail(res, 'Pilih minimal 1 anggota');
  const chat = {
    id: newId(),
    type: 'group',
    name,
    avatar: null,
    members: [req.user.id, ...ids],
    admins: [req.user.id],
    createdAt: Date.now(),
  };
  db.chats.push(chat);
  chat.members.forEach((m) => joinChat(m, chat.id));
  addSystem(chat, `${req.user.name} membuat grup "${name}"`);
  save();
  notifyChatUpdate(chat.members);
  res.json(chatView(chat, req.user.id));
});

function groupGuard(req, res, adminOnly) {
  const chat = getChat(req.params.id);
  if (!chat || chat.type !== 'group' || !chat.members.includes(req.user.id)) {
    fail(res, 'Grup tidak ditemukan', 404);
    return null;
  }
  if (adminOnly && !chat.admins.includes(req.user.id)) {
    fail(res, 'Hanya admin yang bisa melakukan ini', 403);
    return null;
  }
  return chat;
}

app.put('/api/chats/:id', auth, (req, res) => {
  const chat = groupGuard(req, res, true);
  if (!chat) return;
  const name = String(req.body.name || '').trim().slice(0, 50);
  if (!name) return fail(res, 'Nama grup wajib diisi');
  chat.name = name;
  addSystem(chat, `${req.user.name} mengubah nama grup menjadi "${name}"`);
  save();
  notifyChatUpdate(chat.members);
  res.json(chatView(chat, req.user.id));
});

app.post('/api/chats/:id/avatar', auth, uploadFile, (req, res) => {
  const chat = groupGuard(req, res, true);
  if (!chat) return;
  if (!req.file || fileKind(req.file) !== 'image') {
    if (req.file) store.deleteFile(req.file.filename);
    return fail(res, 'File harus berupa gambar');
  }
  chat.avatar = '/uploads/' + req.file.filename;
  addSystem(chat, `${req.user.name} mengganti foto grup`);
  save();
  notifyChatUpdate(chat.members);
  res.json(chatView(chat, req.user.id));
});

app.post('/api/chats/:id/members', auth, (req, res) => {
  const chat = groupGuard(req, res, true);
  if (!chat) return;
  const ids = [...new Set(req.body.userIds || [])].filter((id) => getUser(id) && !chat.members.includes(id));
  if (!ids.length) return fail(res, 'Tidak ada anggota baru');
  chat.members.push(...ids);
  ids.forEach((id) => joinChat(id, chat.id));
  addSystem(chat, `${req.user.name} menambahkan ${ids.map(nameOf).join(', ')}`);
  save();
  notifyChatUpdate(chat.members);
  res.json(chatView(chat, req.user.id));
});

app.delete('/api/chats/:id/members/:userId', auth, (req, res) => {
  const self = req.params.userId === req.user.id;
  const chat = groupGuard(req, res, !self);
  if (!chat) return;
  const target = req.params.userId;
  if (!chat.members.includes(target)) return fail(res, 'Bukan anggota grup');
  const before = [...chat.members];
  chat.members = chat.members.filter((m) => m !== target);
  chat.admins = chat.admins.filter((m) => m !== target);
  if (!chat.admins.length && chat.members.length) chat.admins.push(chat.members[0]);
  addSystem(chat, self ? `${nameOf(target)} keluar` : `${req.user.name} mengeluarkan ${nameOf(target)}`);
  leaveChat(target, chat.id);
  save();
  notifyChatUpdate(before);
  res.json({ ok: true });
});

app.get('/api/chats/:id/messages', auth, (req, res) => {
  const chat = getChat(req.params.id);
  if (!chat || !chat.members.includes(req.user.id)) return fail(res, 'Chat tidak ditemukan', 404);
  const before = Number(req.query.before) || Infinity;
  const msgs = db.messages.filter((m) => m.chatId === chat.id && m.createdAt < before);
  res.json(msgs.slice(-50).map(messageView));
});

app.post('/api/upload', auth, uploadFile, (req, res) => {
  if (!req.file) return fail(res, 'File tidak ada');
  res.json({
    url: '/uploads/' + req.file.filename,
    name: Buffer.from(req.file.originalname, 'latin1').toString('utf8').slice(0, 200),
    size: req.file.size,
    mime: req.file.mimetype,
    kind: fileKind(req.file),
  });
});

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError)
    return fail(res, err.code === 'LIMIT_FILE_SIZE' ? `Ukuran file maksimal ${MAX_FILE_MB} MB` : err.message);
  console.error(err);
  fail(res, 'Terjadi kesalahan server', 500);
});

// ---------- Socket.IO ----------
io.use((socket, next) => {
  try {
    const { uid } = jwt.verify(socket.handshake.auth?.token, JWT_SECRET);
    if (!getUser(uid)) throw new Error();
    socket.uid = uid;
    next();
  } catch {
    next(new Error('unauthorized'));
  }
});

const TYPES = ['text', 'image', 'video', 'audio', 'file'];
const sharesChat = (a, b) => db.chats.some((c) => c.members.includes(a) && c.members.includes(b));

io.on('connection', (socket) => {
  const uid = socket.uid;
  socket.join(`u:${uid}`);
  const myChats = db.chats.filter((c) => c.members.includes(uid));
  myChats.forEach((c) => socket.join(c.id));

  online.set(uid, (online.get(uid) || 0) + 1);
  if (online.get(uid) === 1) io.emit('presence', { userId: uid, online: true });

  // Tandai pesan yang tertunda sebagai "terkirim" (centang dua abu-abu)
  const chatIds = new Set(myChats.map((c) => c.id));
  const pending = new Map();
  for (const m of db.messages) {
    if (chatIds.has(m.chatId) && m.senderId && m.senderId !== uid && !m.deliveredTo.includes(uid)) {
      m.deliveredTo.push(uid);
      if (!pending.has(m.chatId)) pending.set(m.chatId, []);
      pending.get(m.chatId).push(m.id);
    }
  }
  if (pending.size) {
    save();
    for (const [chatId, messageIds] of pending)
      io.to(chatId).emit('message:status', { chatId, userId: uid, kind: 'delivered', messageIds });
  }

  socket.on('message:send', (d = {}, cb = () => {}) => {
    if (typeof cb !== 'function') cb = () => {};
    const chat = getChat(d.chatId);
    if (!chat || !chat.members.includes(uid)) return cb({ error: 'Chat tidak ditemukan' });
    const type = TYPES.includes(d.type) ? d.type : 'text';
    const text = String(d.text || '').slice(0, 5000);
    if (type === 'text' && !text.trim()) return cb({ error: 'Pesan kosong' });
    let fileUrl = null;
    if (type !== 'text') {
      if (!/^\/uploads\/[\w.-]+$/.test(d.fileUrl || '')) return cb({ error: 'File tidak valid' });
      fileUrl = d.fileUrl;
    }
    let replyTo = null;
    if (d.replyTo) {
      const r = db.messages.find((x) => x.id === d.replyTo && x.chatId === chat.id);
      if (r && r.type !== 'system')
        replyTo = { id: r.id, senderId: r.senderId, senderName: nameOf(r.senderId), text: previewOf(r) };
    }
    const msg = {
      id: newId(),
      chatId: chat.id,
      senderId: uid,
      type,
      text,
      fileUrl,
      fileName: fileUrl ? String(d.fileName || 'file').slice(0, 200) : null,
      fileSize: fileUrl ? Number(d.fileSize) || null : null,
      replyTo,
      createdAt: Date.now(),
      readBy: [],
      deliveredTo: chat.members.filter((m) => m !== uid && online.has(m)),
      deleted: false,
    };
    db.messages.push(msg);
    save();
    io.to(chat.id).emit('message:new', messageView(msg));
    cb({ ok: true, id: msg.id });
  });

  socket.on('message:read', (d = {}) => {
    const chat = getChat(d.chatId);
    if (!chat || !chat.members.includes(uid)) return;
    const ids = [];
    for (const m of db.messages) {
      if (m.chatId === chat.id && m.senderId && m.senderId !== uid && !m.readBy.includes(uid)) {
        m.readBy.push(uid);
        if (!m.deliveredTo.includes(uid)) m.deliveredTo.push(uid);
        ids.push(m.id);
      }
    }
    if (ids.length) {
      save();
      io.to(chat.id).emit('message:status', { chatId: chat.id, userId: uid, kind: 'read', messageIds: ids });
    }
  });

  socket.on('message:delete', (d = {}) => {
    const m = db.messages.find((x) => x.id === d.messageId);
    if (!m || m.senderId !== uid || m.deleted) return;
    if (m.fileUrl) store.deleteFile(path.basename(m.fileUrl));
    Object.assign(m, { deleted: true, text: '', fileUrl: null, fileName: null, fileSize: null, replyTo: null });
    save();
    io.to(m.chatId).emit('message:deleted', { chatId: m.chatId, messageId: m.id });
  });

  socket.on('typing', (d = {}) => {
    const chat = getChat(d.chatId);
    if (!chat || !chat.members.includes(uid)) return;
    socket.to(chat.id).emit('typing', { chatId: chat.id, userId: uid, isTyping: !!d.isTyping });
  });

  // ---- Signaling panggilan suara/video (WebRTC) ----
  socket.on('call:offer', (d = {}) => {
    if (!getUser(d.to) || !sharesChat(uid, d.to)) return;
    if (!online.has(d.to)) return socket.emit('call:reject', { reason: 'offline' });
    io.to(`u:${d.to}`).emit('call:offer', { from: publicUser(getUser(uid)), sdp: d.sdp, video: !!d.video });
  });
  socket.on('call:answer', (d = {}) => {
    if (!sharesChat(uid, d.to)) return;
    io.to(`u:${d.to}`).emit('call:answer', { sdp: d.sdp });
    socket.to(`u:${uid}`).emit('call:end', { elsewhere: true }); // hentikan dering di tab lain
  });
  socket.on('call:ice', (d = {}) => {
    if (sharesChat(uid, d.to)) io.to(`u:${d.to}`).emit('call:ice', { candidate: d.candidate });
  });
  socket.on('call:reject', (d = {}) => {
    if (!sharesChat(uid, d.to)) return;
    io.to(`u:${d.to}`).emit('call:reject', { reason: d.reason || 'rejected' });
    socket.to(`u:${uid}`).emit('call:end', { elsewhere: true });
  });
  socket.on('call:end', (d = {}) => {
    if (sharesChat(uid, d.to)) io.to(`u:${d.to}`).emit('call:end', {});
  });

  socket.on('disconnect', () => {
    const n = (online.get(uid) || 1) - 1;
    if (n > 0) return online.set(uid, n);
    online.delete(uid);
    const u = getUser(uid);
    if (u) {
      u.lastSeen = Date.now();
      save();
    }
    io.emit('presence', { userId: uid, online: false, lastSeen: u?.lastSeen });
  });
});

// ---------- Start ----------
(async () => {
  const loaded = await store.init();
  db = loaded.db;
  JWT_SECRET = loaded.secret;
  console.log(`Penyimpanan: ${store.mode} — ${db.users.length} pengguna, ${db.messages.length} pesan`);
  server.listen(PORT, () => console.log(`ObrolanKu berjalan di http://localhost:${PORT}`));
})().catch((e) => {
  console.error('Gagal start server:', e.message);
  if (process.env.MONGODB_URI) console.error('Periksa MONGODB_URI, password, dan Network Access (0.0.0.0/0) di MongoDB Atlas.');
  process.exit(1);
});

// Simpan data terakhir sebelum server dimatikan (misalnya saat Render deploy ulang)
for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, async () => {
    clearTimeout(saveTimer);
    await flush().catch(() => {});
    process.exit(0);
  });
}
