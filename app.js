// ObrolanKu - client
'use strict';

const $ = (s) => document.querySelector(s);

// ---------- Ikon (Material Icons) ----------
const ICON = {
  send: 'M2.01 21L23 12 2.01 3 2 10l15 2-15 2z',
  mic: 'M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z',
  attach: 'M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z',
  emoji: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z',
  phone: 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z',
  video: 'M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z',
  info: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  chat: 'M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z',
  group: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  moon: 'M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z',
  logout: 'M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z',
  close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  callEnd: 'M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.956.956 0 0 1-.29-.7c0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.71l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28a11.27 11.27 0 0 0-2.67-1.85.996.996 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z',
  check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  dcheck: 'M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z',
  file: 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
  trash: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
};
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24"><path d="${ICON[n]}"/></svg>`;

const EMOJIS = '😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 😉 😍 🥰 😘 😋 😜 🤪 😎 🤩 🥳 😏 😒 😞 😔 😟 😕 🙁 😣 😫 😩 🥺 😢 😭 😤 😠 😡 🤯 😳 😱 😨 😰 🤗 🤔 🤭 🤫 😶 😐 😑 😬 🙄 😴 🤤 😪 🤒 🤕 🤑 🤠 😈 👻 💀 🤖 💩 🙈 🙉 🙊 👍 👎 👌 ✌️ 🤞 🤟 🤙 👋 👏 🙌 🙏 💪 ❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💔 💯 🔥 ✨ 🎉 🎂 🎁 ⭐ 🌙 ☀️ 🌈 ☕ 🍕 🍔 🍜 🍚 ⚽ 🏆 🎵 📷 📌 ✅ ❌'.split(' ');

const state = {
  token: localStorage.getItem('token'),
  me: null,
  chats: new Map(),
  messages: new Map(),
  noMore: new Set(),
  current: null,
  typing: new Map(), // chatId -> Map(userId -> timeout)
  replyTo: null,
  socket: null,
  filter: '',
};

// ---------- Utilitas ----------
const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const linkify = (s) => s.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
const debounce = (fn, ms) => {
  let t;
  return (...a) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...a), ms);
  };
};
const pad = (n) => String(n).padStart(2, '0');
const fmtTime = (ts) => {
  const d = new Date(ts);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const sameDay = (a, b) => a.toDateString() === b.toDateString();
function dayLabel(ts) {
  const d = new Date(ts);
  const now = new Date();
  const y = new Date();
  y.setDate(now.getDate() - 1);
  if (sameDay(d, now)) return 'Hari ini';
  if (sameDay(d, y)) return 'Kemarin';
  return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
function fmtListTime(ts) {
  const d = new Date(ts);
  const now = new Date();
  const y = new Date();
  y.setDate(now.getDate() - 1);
  if (sameDay(d, now)) return fmtTime(ts);
  if (sameDay(d, y)) return 'Kemarin';
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: '2-digit' });
}
function fmtSize(b) {
  if (!b) return '';
  if (b < 1024) return b + ' B';
  if (b < 1048576) return (b / 1024).toFixed(0) + ' KB';
  return (b / 1048576).toFixed(1) + ' MB';
}
function color(id = '') {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return `hsl(${h}, 55%, 45%)`;
}
function avatarHTML(e, size = 40, dot = false) {
  const st = `width:${size}px;height:${size}px;font-size:${Math.round(size * 0.4)}px`;
  const d = dot && e.online ? '<span class="online-dot"></span>' : '';
  if (e.avatar) return `<span class="av" style="${st}"><img src="${esc(e.avatar)}" class="av" style="${st}" alt="">${d}</span>`;
  const initials = (e.name || '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const bg = e.group ? '#7f8c8d' : color(e.id || e.name);
  return `<span class="av" style="${st};background:${bg}">${e.group ? ic('group') : esc(initials)}${d}</span>`;
}
function toast(msg, ms = 2500) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), ms);
}
let audioCtx;
function beep(freq = 880, dur = 0.12) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.15, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g).connect(audioCtx.destination);
    o.start();
    o.stop(audioCtx.currentTime + dur);
  } catch {}
}

async function api(path, opts = {}) {
  const isForm = opts.body instanceof FormData;
  const headers = isForm ? {} : { 'Content-Type': 'application/json' };
  if (state.token) headers.Authorization = 'Bearer ' + state.token;
  const res = await fetch('/api' + path, {
    method: opts.method || 'GET',
    headers,
    body: opts.body ? (isForm ? opts.body : JSON.stringify(opts.body)) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== '/login') logout();
  if (!res.ok) throw new Error(data.error || 'Terjadi kesalahan');
  return data;
}

// ---------- Helper chat ----------
const other = (c) => c.members.find((m) => m.id !== state.me.id) || c.members[0] || { name: '?' };
const chatAvatar = (c) => (c.type === 'group' ? { id: c.id, name: c.name, avatar: c.avatar, group: !c.avatar } : other(c));
function previewText(m) {
  if (m.deleted) return '🚫 Pesan ini telah dihapus';
  if (m.type === 'image') return '📷 ' + (m.text || 'Foto');
  if (m.type === 'video') return '🎥 ' + (m.text || 'Video');
  if (m.type === 'audio') return '🎤 Pesan suara';
  if (m.type === 'file') return '📄 ' + (m.fileName || 'Dokumen');
  return m.text;
}
function presenceText(u) {
  if (u.online) return 'online';
  if (!u.lastSeen) return '';
  const d = new Date(u.lastSeen);
  const day = dayLabel(u.lastSeen).toLowerCase();
  return `terakhir dilihat ${sameDay(d, new Date()) ? 'hari ini' : day} pukul ${fmtTime(u.lastSeen)}`;
}
function typingText(c) {
  const ids = [...(state.typing.get(c.id)?.keys() || [])];
  if (!ids.length) return '';
  if (c.type === 'private') return 'sedang mengetik...';
  const names = ids.map((id) => c.members.find((m) => m.id === id)?.name || 'Seseorang');
  return names.join(', ') + ' sedang mengetik...';
}
function ticksHTML(m, c) {
  const others = c.members.filter((x) => x.id !== state.me.id).map((x) => x.id);
  if (!others.length) return `<span class="ticks">${ic('check')}</span>`;
  if (others.every((id) => m.readBy.includes(id))) return `<span class="ticks read">${ic('dcheck')}</span>`;
  if (others.every((id) => m.deliveredTo.includes(id))) return `<span class="ticks">${ic('dcheck')}</span>`;
  return `<span class="ticks">${ic('check')}</span>`;
}
function updateTitle() {
  const total = [...state.chats.values()].reduce((s, c) => s + (c.unread || 0), 0);
  document.title = total ? `(${total}) ObrolanKu` : 'ObrolanKu';
}

// ---------- Auth ----------
let authMode = 'login';
$('#authTabs').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  authMode = b.dataset.mode;
  document.querySelectorAll('#authTabs button').forEach((x) => x.classList.toggle('active', x === b));
  $('#auth').classList.toggle('register', authMode === 'register');
  $('#authSubmit').textContent = authMode === 'login' ? 'Masuk' : 'Daftar';
  $('#fPass').autocomplete = authMode === 'login' ? 'current-password' : 'new-password';
  $('#authErr').textContent = '';
};
$('#authForm').onsubmit = async (e) => {
  e.preventDefault();
  $('#authErr').textContent = '';
  try {
    const r = await api('/' + authMode, {
      method: 'POST',
      body: { username: $('#fUser').value, password: $('#fPass').value, name: $('#fName').value },
    });
    state.token = r.token;
    localStorage.setItem('token', r.token);
    $('#fPass').value = '';
    start();
  } catch (err) {
    $('#authErr').textContent = err.message;
  }
};
function logout() {
  localStorage.removeItem('token');
  state.token = null;
  if (state.socket) state.socket.disconnect();
  location.reload();
}

async function start() {
  if (!state.token) {
    $('#auth').classList.remove('hidden');
    return;
  }
  try {
    state.me = await api('/me');
  } catch {
    return;
  }
  $('#auth').classList.add('hidden');
  $('#app').classList.remove('hidden');
  renderMe();
  await loadChats();
  connectSocket();
  if ('Notification' in window && Notification.permission === 'default') {
    document.addEventListener('click', () => Notification.requestPermission(), { once: true });
  }
}

function renderMe() {
  $('#meBtn').innerHTML = avatarHTML(state.me, 40);
}

async function loadChats() {
  const list = await api('/chats');
  state.chats = new Map(list.map((c) => [c.id, c]));
  if (state.current && !state.chats.has(state.current)) closeChat();
  renderChatList();
  if (state.current) renderHeader();
  updateTitle();
}

// ---------- Daftar chat ----------
function renderChatList() {
  const q = state.filter.toLowerCase();
  const chats = [...state.chats.values()]
    .filter((c) => c.name.toLowerCase().includes(q))
    .sort((a, b) => (b.lastMessage?.createdAt || b.createdAt) - (a.lastMessage?.createdAt || a.createdAt));
  $('#chatList').innerHTML = chats.length
    ? chats
        .map((c) => {
          const lm = c.lastMessage;
          const typing = typingText(c);
          let preview = '';
          if (typing) preview = `<span class="typing">${esc(typing)}</span>`;
          else if (lm) {
            if (lm.senderId === state.me.id && lm.type !== 'system' && !lm.deleted) preview += ticksHTML(lm, c);
            const who = c.type === 'group' && lm.senderId && lm.senderId !== state.me.id && !lm.deleted ? esc(lm.senderName) + ': ' : '';
            preview += `<span style="overflow:hidden;text-overflow:ellipsis">${who}${esc(previewText(lm))}</span>`;
          }
          return `<div class="chat-item ${c.id === state.current ? 'active' : ''}" data-id="${c.id}">
            ${avatarHTML(chatAvatar(c), 49, c.type === 'private')}
            <div class="ci-body">
              <div class="ci-top"><span class="ci-name">${esc(c.name)}</span><span class="ci-time ${c.unread ? 'unread' : ''}">${lm ? fmtListTime(lm.createdAt) : ''}</span></div>
              <div class="ci-bottom"><span class="ci-preview">${preview}</span>${c.unread ? `<span class="badge">${c.unread}</span>` : ''}</div>
            </div></div>`;
        })
        .join('')
    : `<div class="list-empty">${q ? 'Tidak ada chat yang cocok.' : 'Belum ada chat.<br>Klik ikon 💬 di atas untuk mencari teman berdasarkan username.'}</div>`;
}
$('#chatList').onclick = (e) => {
  const it = e.target.closest('.chat-item');
  if (it) openChat(it.dataset.id);
};
$('#chatSearch').oninput = (e) => {
  state.filter = e.target.value;
  renderChatList();
};

// ---------- Ruang chat ----------
async function openChat(id) {
  state.current = id;
  state.replyTo = null;
  renderReply();
  $('#emojiPanel').classList.add('hidden');
  $('#empty').classList.add('hidden');
  $('#chat').classList.remove('hidden');
  $('#app').classList.add('show-chat');
  renderHeader();
  renderChatList();
  if (!state.messages.has(id)) {
    $('#messages').innerHTML = '<div class="loading">Memuat pesan...</div>';
    try {
      const msgs = await api(`/chats/${id}/messages`);
      state.messages.set(id, msgs);
      if (msgs.length < 50) state.noMore.add(id);
    } catch (e) {
      return toast(e.message);
    }
  }
  if (state.current !== id) return;
  renderMessages(true);
  markRead(id);
  if (window.innerWidth > 760) $('#input').focus();
}
function closeChat() {
  state.current = null;
  $('#chat').classList.add('hidden');
  $('#empty').classList.remove('hidden');
  $('#app').classList.remove('show-chat');
  renderChatList();
}
$('#backBtn').onclick = closeChat;

function markRead(id) {
  const c = state.chats.get(id);
  if (!c || document.hidden) return;
  state.socket?.emit('message:read', { chatId: id });
  if (c.unread) {
    c.unread = 0;
    renderChatList();
    updateTitle();
  }
}

function renderHeader() {
  const c = state.chats.get(state.current);
  if (!c) return;
  $('#chatAvatar').innerHTML = avatarHTML(chatAvatar(c), 40);
  $('#chatName').textContent = c.name;
  const typing = typingText(c);
  let sub;
  if (typing) sub = `<span class="typing">${esc(typing)}</span>`;
  else if (c.type === 'private') sub = esc(presenceText(other(c)));
  else sub = esc(c.members.map((m) => (m.id === state.me.id ? 'Anda' : m.name)).join(', '));
  $('#chatSub').innerHTML = sub;
  $('#callBtns').style.display = c.type === 'private' ? '' : 'none';
}

function quoteHTML(r) {
  const name = r.senderId === state.me.id ? 'Anda' : r.senderName;
  return `<div class="quote" data-jump="${esc(r.id)}"><b>${esc(name)}</b><span>${esc(r.text)}</span></div>`;
}

function msgHTML(m, c) {
  if (m.type === 'system') return `<div class="sys"><span>${esc(m.text)}</span></div>`;
  const mine = m.senderId === state.me.id;
  let body = '';
  if (m.deleted) {
    body = `<div class="deleted">🚫 ${mine ? 'Anda menghapus pesan ini' : 'Pesan ini telah dihapus'}</div>`;
  } else {
    if (m.replyTo) body += quoteHTML(m.replyTo);
    const url = esc(m.fileUrl);
    if (m.type === 'image') body += `<img class="media" src="${url}" data-view="${url}" loading="lazy" alt="">`;
    else if (m.type === 'video') body += `<video class="media" src="${url}" controls preload="metadata"></video>`;
    else if (m.type === 'audio') body += `<audio controls preload="metadata" src="${url}"></audio>`;
    else if (m.type === 'file')
      body += `<a class="file" href="${url}" download="${esc(m.fileName)}" target="_blank">${ic('file')}<div><div class="fname">${esc(m.fileName)}</div><div class="fsize">${fmtSize(m.fileSize)}</div></div></a>`;
    if (m.text) body += `<div class="text">${linkify(esc(m.text))}</div>`;
  }
  const sender = c.type === 'group' && !mine ? `<div class="sender" style="color:${color(m.senderId)}">${esc(m.senderName)}</div>` : '';
  const menu = m.deleted ? '' : '<button class="mbtn" data-menu title="Menu">▾</button>';
  return `<div class="msg ${mine ? 'out' : 'in'}" data-id="${m.id}"><div class="bubble">${menu}${sender}${body}<div class="meta">${fmtTime(m.createdAt)} ${mine && !m.deleted ? ticksHTML(m, c) : ''}</div></div></div>`;
}

function renderMessages(scrollToBottom) {
  const box = $('#messages');
  const msgs = state.messages.get(state.current) || [];
  const c = state.chats.get(state.current);
  if (!c) return;
  const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 120;
  let html = '';
  let lastDay = '';
  for (const m of msgs) {
    const day = dayLabel(m.createdAt);
    if (day !== lastDay) {
      html += `<div class="day"><span>${day}</span></div>`;
      lastDay = day;
    }
    html += msgHTML(m, c);
  }
  box.innerHTML = html || '<div class="day"><span>Belum ada pesan. Sapa duluan! 👋</span></div>';
  if (scrollToBottom || nearBottom) {
    box.scrollTop = box.scrollHeight;
    box.querySelectorAll('img.media').forEach((img) =>
      img.addEventListener('load', () => (box.scrollTop = box.scrollHeight), { once: true })
    );
  }
}

// Muat pesan lama saat scroll ke atas
$('#messages').addEventListener('scroll', async (e) => {
  const box = e.target;
  const id = state.current;
  if (box.scrollTop > 40 || !id || state.noMore.has(id) || box._loading) return;
  const msgs = state.messages.get(id);
  if (!msgs?.length) return;
  box._loading = true;
  try {
    const older = await api(`/chats/${id}/messages?before=${msgs[0].createdAt}`);
    if (older.length < 50) state.noMore.add(id);
    if (older.length && state.current === id) {
      const prevH = box.scrollHeight;
      state.messages.set(id, [...older, ...msgs]);
      renderMessages(false);
      box.scrollTop = box.scrollHeight - prevH;
    }
  } finally {
    box._loading = false;
  }
});

// Klik di area pesan: menu, kutipan, gambar
$('#messages').addEventListener('click', (e) => {
  const menuBtn = e.target.closest('[data-menu]');
  if (menuBtn) return showMsgMenu(menuBtn.closest('.msg').dataset.id, e.clientX, e.clientY);
  const q = e.target.closest('[data-jump]');
  if (q) return jumpTo(q.dataset.jump);
  const img = e.target.closest('[data-view]');
  if (img) return viewImage(img.dataset.view);
});
$('#messages').addEventListener('contextmenu', (e) => {
  const msg = e.target.closest('.msg');
  if (!msg || e.target.closest('a,video,audio')) return;
  const m = findMsg(msg.dataset.id);
  if (!m || m.deleted) return;
  e.preventDefault();
  showMsgMenu(msg.dataset.id, e.clientX, e.clientY);
});

const findMsg = (id) => (state.messages.get(state.current) || []).find((m) => m.id === id);
function jumpTo(id) {
  const el = document.querySelector(`.msg[data-id="${CSS.escape(id)}"]`);
  if (!el) return toast('Pesan asli ada di riwayat lama');
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.remove('hl');
  void el.offsetWidth;
  el.classList.add('hl');
}

function showMsgMenu(id, x, y) {
  const m = findMsg(id);
  if (!m || m.deleted) return;
  const mine = m.senderId === state.me.id;
  const menu = $('#ctxMenu');
  menu.innerHTML =
    `<button data-act="reply">↩️ Balas</button>` +
    (m.text ? `<button data-act="copy">📋 Salin teks</button>` : '') +
    (m.fileUrl ? `<button data-act="download">⬇️ Unduh</button>` : '') +
    (mine ? `<button data-act="info">ℹ️ Info pesan</button><button data-act="delete" class="danger">🗑️ Hapus untuk semua</button>` : '');
  menu.classList.remove('hidden');
  const r = menu.getBoundingClientRect();
  menu.style.left = Math.min(x, innerWidth - r.width - 8) + 'px';
  menu.style.top = Math.min(y, innerHeight - r.height - 8) + 'px';
  menu.onclick = (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    hideMenu();
    if (act === 'reply') {
      state.replyTo = m;
      renderReply();
      $('#input').focus();
    } else if (act === 'copy') {
      navigator.clipboard?.writeText(m.text).then(() => toast('Teks disalin'));
    } else if (act === 'download') {
      const a = document.createElement('a');
      a.href = m.fileUrl;
      a.download = m.fileName || '';
      a.click();
    } else if (act === 'info') {
      showMsgInfo(m);
    } else if (act === 'delete') {
      if (confirm('Hapus pesan ini untuk semua orang?')) state.socket.emit('message:delete', { messageId: m.id });
    }
  };
}
const hideMenu = () => $('#ctxMenu').classList.add('hidden');
document.addEventListener('click', (e) => {
  if (!e.target.closest('#ctxMenu') && !e.target.closest('[data-menu]')) hideMenu();
  if (!e.target.closest('#emojiPanel') && !e.target.closest('#emojiBtn')) $('#emojiPanel').classList.add('hidden');
});

function showMsgInfo(m) {
  const c = state.chats.get(state.current);
  const others = c.members.filter((x) => x.id !== state.me.id);
  const row = (u, st) => userRowHTML(u, `<span class="tag">${st}</span>`);
  openModal(
    'Info pesan',
    `<div class="hint">${esc(previewText(m))}</div>
     <label class="lbl">Dibaca oleh</label>${others.filter((u) => m.readBy.includes(u.id)).map((u) => row(u, 'Dibaca')).join('') || '<div class="hint">Belum ada</div>'}
     <label class="lbl">Terkirim ke</label>${others.filter((u) => m.deliveredTo.includes(u.id) && !m.readBy.includes(u.id)).map((u) => row(u, 'Terkirim')).join('') || '<div class="hint">-</div>'}`
  );
}

function renderReply() {
  const bar = $('#replyBar');
  if (!state.replyTo) return bar.classList.add('hidden');
  const r = state.replyTo;
  bar.innerHTML = `${quoteHTML({ id: r.id, senderId: r.senderId, senderName: r.senderName, text: previewText(r) })}<button class="icon-btn" id="replyClose">${ic('close')}</button>`;
  bar.classList.remove('hidden');
  $('#replyClose').onclick = () => {
    state.replyTo = null;
    renderReply();
  };
}

// ---------- Mengirim pesan ----------
function sendMessage(payload) {
  if (!state.current) return;
  state.socket.emit('message:send', { chatId: state.current, replyTo: state.replyTo?.id, ...payload }, (res) => {
    if (res?.error) toast(res.error);
  });
  state.replyTo = null;
  renderReply();
  stopTyping();
}
function sendText() {
  const text = $('#input').value.trim();
  if (!text) return;
  sendMessage({ type: 'text', text });
  $('#input').value = '';
  updateComposer();
}

async function uploadAndSend(file, forced) {
  if (file.size > 25 * 1024 * 1024) return toast('Ukuran file maksimal 25 MB');
  const fd = new FormData();
  fd.append('file', file);
  toast('Mengunggah ' + (file.name || 'file') + '...', 60000);
  try {
    const r = await api('/upload', { method: 'POST', body: fd });
    const type = forced || r.kind;
    let text = '';
    if (type !== 'audio') {
      text = $('#input').value.trim();
      $('#input').value = '';
      updateComposer();
    }
    sendMessage({ type, fileUrl: r.url, fileName: r.name, fileSize: r.size, text });
    toast('Terkirim', 1000);
  } catch (e) {
    toast(e.message);
  }
}

const input = $('#input');
function updateComposer() {
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 140) + 'px';
  const hasText = input.value.trim().length > 0;
  $('#sendBtn').innerHTML = ic(hasText ? 'send' : 'mic');
  $('#sendBtn').title = hasText ? 'Kirim' : 'Rekam pesan suara';
}
input.addEventListener('input', () => {
  updateComposer();
  startTyping();
});
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && window.innerWidth > 760) {
    e.preventDefault();
    sendText();
  }
});
input.addEventListener('paste', (e) => {
  const files = [...(e.clipboardData?.files || [])];
  if (files.length) {
    e.preventDefault();
    files.forEach((f) => uploadAndSend(f));
  }
});
$('#sendBtn').onclick = () => (input.value.trim() ? sendText() : toggleRecord());
$('#attachBtn').onclick = () => $('#fileInput').click();
$('#fileInput').onchange = (e) => {
  [...e.target.files].forEach((f) => uploadAndSend(f));
  e.target.value = '';
};

// Drag & drop file
const chatEl = $('#chat');
let dragDepth = 0;
chatEl.addEventListener('dragenter', (e) => {
  if (!e.dataTransfer?.types?.includes('Files')) return;
  dragDepth++;
  $('#dropHint').classList.remove('hidden');
});
chatEl.addEventListener('dragleave', () => {
  if (--dragDepth <= 0) {
    dragDepth = 0;
    $('#dropHint').classList.add('hidden');
  }
});
chatEl.addEventListener('dragover', (e) => e.preventDefault());
chatEl.addEventListener('drop', (e) => {
  e.preventDefault();
  dragDepth = 0;
  $('#dropHint').classList.add('hidden');
  [...(e.dataTransfer?.files || [])].forEach((f) => uploadAndSend(f));
});

// Emoji
$('#emojiPanel').innerHTML = EMOJIS.map((e) => `<button type="button">${e}</button>`).join('');
$('#emojiBtn').onclick = () => $('#emojiPanel').classList.toggle('hidden');
$('#emojiPanel').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const s = input.selectionStart ?? input.value.length;
  input.value = input.value.slice(0, s) + b.textContent + input.value.slice(input.selectionEnd ?? s);
  input.selectionStart = input.selectionEnd = s + b.textContent.length;
  input.focus();
  updateComposer();
};

// Indikator mengetik
let typingSent = false;
let typingTimer;
function startTyping() {
  if (!state.current) return;
  if (!typingSent) {
    state.socket.emit('typing', { chatId: state.current, isTyping: true });
    typingSent = true;
  }
  clearTimeout(typingTimer);
  typingTimer = setTimeout(stopTyping, 2500);
}
function stopTyping() {
  clearTimeout(typingTimer);
  if (typingSent && state.current) state.socket.emit('typing', { chatId: state.current, isTyping: false });
  typingSent = false;
}
function setTyping(chatId, userId, on) {
  if (!state.typing.has(chatId)) state.typing.set(chatId, new Map());
  const map = state.typing.get(chatId);
  clearTimeout(map.get(userId));
  if (on) map.set(userId, setTimeout(() => setTyping(chatId, userId, false), 6000));
  else map.delete(userId);
  renderChatList();
  if (chatId === state.current) renderHeader();
}

// ---------- Pesan suara ----------
let rec = null;
let recChunks = [];
let recStart = 0;
let recTimer;
async function toggleRecord() {
  if (rec) return rec.stop();
  if (!navigator.mediaDevices?.getUserMedia) return toast('Perekaman butuh HTTPS atau localhost');
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    rec = new MediaRecorder(stream);
    rec._cancel = false;
    recChunks = [];
    rec.ondataavailable = (e) => e.data.size && recChunks.push(e.data);
    rec.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      clearInterval(recTimer);
      const cancelled = rec._cancel;
      const mime = rec.mimeType || 'audio/webm';
      rec = null;
      $('#recBar').classList.add('hidden');
      $('#normalBar').classList.remove('hidden');
      if (cancelled || !recChunks.length) return;
      const blob = new Blob(recChunks, { type: mime });
      const ext = mime.includes('mp4') ? 'm4a' : mime.includes('ogg') ? 'ogg' : 'webm';
      await uploadAndSend(new File([blob], `pesan-suara.${ext}`, { type: mime }), 'audio');
    };
    rec.start();
    recStart = Date.now();
    $('#recTime').textContent = '0:00';
    recTimer = setInterval(() => {
      const s = Math.floor((Date.now() - recStart) / 1000);
      $('#recTime').textContent = `${Math.floor(s / 60)}:${pad(s % 60)}`;
    }, 500);
    $('#normalBar').classList.add('hidden');
    $('#recBar').classList.remove('hidden');
  } catch {
    toast('Mikrofon tidak dapat diakses');
  }
}
$('#recSend').onclick = () => rec?.stop();
$('#recCancel').onclick = () => {
  if (rec) {
    rec._cancel = true;
    rec.stop();
  }
};

// ---------- Modal ----------
function openModal(title, html, cls = '') {
  $('#modalTitle').textContent = title;
  $('#modalBody').innerHTML = html;
  $('#modal').className = 'modal ' + cls;
}
function closeModal() {
  $('#modal').className = 'modal hidden';
  $('#modalBody').innerHTML = '';
}
$('#modalClose').onclick = closeModal;
$('#modal').onclick = (e) => {
  if (e.target.id === 'modal') closeModal();
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    hideMenu();
    $('#emojiPanel').classList.add('hidden');
  }
});
function viewImage(src) {
  openModal('Foto', `<img src="${esc(src)}" alt=""><div style="text-align:center;margin-top:10px"><a class="btn primary" href="${esc(src)}" download>Unduh</a></div>`, 'image-view');
}

function userRowHTML(u, extra = '') {
  return `<div class="row" data-uid="${u.id}">${avatarHTML(u, 40, true)}<div class="row-text"><div class="row-name">${esc(u.id === state.me.id ? u.name + ' (Anda)' : u.name)}</div><div class="row-sub">@${esc(u.username)}${u.about ? ' · ' + esc(u.about) : ''}</div></div>${extra}</div>`;
}
function userPicker(onPick, exclude = []) {
  const inp = $('#uSearch');
  const out = $('#uResults');
  let last = [];
  const run = debounce(async () => {
    const q = inp.value.trim();
    if (!q) return (out.innerHTML = '<div class="hint">Ketik username atau nama untuk mencari</div>');
    try {
      last = (await api('/users/search?q=' + encodeURIComponent(q))).filter((u) => !exclude.includes(u.id));
      out.innerHTML = last.length ? last.map((u) => userRowHTML(u)).join('') : '<div class="hint">Pengguna tidak ditemukan</div>';
    } catch (e) {
      toast(e.message);
    }
  }, 250);
  inp.oninput = run;
  run();
  out.onclick = (e) => {
    const row = e.target.closest('[data-uid]');
    const u = row && last.find((x) => x.id === row.dataset.uid);
    if (u) {
      onPick(u);
      inp.value = '';
      out.innerHTML = '';
    }
  };
}

async function openPrivate(userId) {
  try {
    const c = await api('/chats/private', { method: 'POST', body: { userId } });
    closeModal();
    await loadChats();
    openChat(c.id);
  } catch (e) {
    toast(e.message);
  }
}

function showNewChat() {
  openModal('Chat baru', `<input id="uSearch" class="inp" placeholder="Cari username atau nama..." autocomplete="off"><div id="uResults" class="list"></div>`);
  $('#uSearch').focus();
  userPicker((u) => openPrivate(u.id));
}

function showNewGroup() {
  const sel = new Map();
  openModal(
    'Grup baru',
    `<input id="gName" class="inp" placeholder="Nama grup" maxlength="50">
     <label class="lbl">Anggota</label><div id="gChips" class="chips"></div>
     <input id="uSearch" class="inp" placeholder="Cari username untuk ditambahkan" autocomplete="off"><div id="uResults" class="list"></div>
     <button class="btn primary full" id="gCreate">Buat grup</button>`
  );
  $('#gName').focus();
  const renderChips = () =>
    ($('#gChips').innerHTML = [...sel.values()].map((u) => `<span class="chip" data-uid="${u.id}">${esc(u.name)} ✕</span>`).join('') || '<span class="hint">Belum ada anggota</span>');
  renderChips();
  $('#gChips').onclick = (e) => {
    const c = e.target.closest('[data-uid]');
    if (c) {
      sel.delete(c.dataset.uid);
      renderChips();
    }
  };
  userPicker((u) => {
    sel.set(u.id, u);
    renderChips();
  });
  $('#gCreate').onclick = async () => {
    const name = $('#gName').value.trim();
    if (!name) return toast('Isi nama grup');
    if (!sel.size) return toast('Tambahkan minimal 1 anggota');
    try {
      const c = await api('/chats/group', { method: 'POST', body: { name, memberIds: [...sel.keys()] } });
      closeModal();
      await loadChats();
      openChat(c.id);
    } catch (e) {
      toast(e.message);
    }
  };
}

function showProfile() {
  const u = state.me;
  openModal(
    'Profil saya',
    `<div class="profile-top">
       <label class="avatar-edit" title="Ganti foto">${avatarHTML(u, 120)}<input type="file" accept="image/*" id="avatarInput" hidden><span>Ganti foto profil</span></label>
       <div class="muted">@${esc(u.username)}</div>
     </div>
     <label class="lbl">Nama</label><input id="pName" class="inp" value="${esc(u.name)}" maxlength="40">
     <label class="lbl">Info</label><input id="pAbout" class="inp" value="${esc(u.about || '')}" maxlength="140">
     <div class="hint">Teman bisa menemukan Anda dengan mencari username <b>@${esc(u.username)}</b>.</div>
     <button class="btn primary full" id="pSave">Simpan</button>`
  );
  $('#avatarInput').onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const fd = new FormData();
    fd.append('file', f);
    try {
      state.me = await api('/me/avatar', { method: 'POST', body: fd });
      renderMe();
      showProfile();
    } catch (err) {
      toast(err.message);
    }
  };
  $('#pSave').onclick = async () => {
    try {
      state.me = await api('/me', { method: 'PUT', body: { name: $('#pName').value, about: $('#pAbout').value } });
      renderMe();
      closeModal();
      toast('Profil disimpan');
    } catch (e) {
      toast(e.message);
    }
  };
}

function mediaGridHTML(c) {
  const imgs = (state.messages.get(c.id) || []).filter((m) => m.type === 'image' && !m.deleted).slice(-9).reverse();
  if (!imgs.length) return '';
  return `<label class="lbl">Media</label><div class="media-grid">${imgs.map((m) => `<img src="${esc(m.fileUrl)}" data-view="${esc(m.fileUrl)}" alt="">`).join('')}</div>`;
}

function showInfo() {
  const c = state.chats.get(state.current);
  if (!c) return;
  if (c.type === 'private') {
    const o = other(c);
    openModal(
      'Info kontak',
      `<div class="profile-top">${avatarHTML(o, 120)}<h2>${esc(o.name)}</h2><div class="muted">@${esc(o.username)}</div><div class="muted">${esc(presenceText(o))}</div></div>
       <label class="lbl">Info</label><div>${esc(o.about || '-')}</div>${mediaGridHTML(c)}`
    );
  } else {
    const isAdmin = c.admins.includes(state.me.id);
    const av = avatarHTML(chatAvatar(c), 120);
    openModal(
      'Info grup',
      `<div class="profile-top">
         ${isAdmin ? `<label class="avatar-edit">${av}<input type="file" accept="image/*" id="gAvatarInput" hidden><span>Ganti foto grup</span></label>` : av}
         ${isAdmin ? `<div class="rename"><input id="gRename" class="inp" value="${esc(c.name)}" maxlength="50"><button class="btn" id="gRenameBtn">Ubah</button></div>` : `<h2>${esc(c.name)}</h2>`}
         <div class="muted">Grup · ${c.members.length} anggota</div>
       </div>
       ${isAdmin ? `<label class="lbl">Tambah anggota</label><input id="uSearch" class="inp" placeholder="Cari username..." autocomplete="off"><div id="uResults" class="list"></div>` : ''}
       <label class="lbl">${c.members.length} anggota</label>
       <div class="list" id="memberList">${c.members
         .map((m) =>
           userRowHTML(
             m,
             (c.admins.includes(m.id) ? '<span class="tag">Admin</span> ' : '') +
               (isAdmin && m.id !== state.me.id ? `<button class="btn small danger" data-kick="${m.id}">Keluarkan</button>` : '')
           )
         )
         .join('')}</div>
       ${mediaGridHTML(c)}
       <button class="btn danger full" id="leaveBtn">Keluar dari grup</button>`
    );
    if (isAdmin) {
      userPicker(async (u) => {
        try {
          await api(`/chats/${c.id}/members`, { method: 'POST', body: { userIds: [u.id] } });
          await loadChats();
          showInfo();
        } catch (e) {
          toast(e.message);
        }
      }, c.members.map((m) => m.id));
      $('#gRenameBtn').onclick = async () => {
        try {
          await api(`/chats/${c.id}`, { method: 'PUT', body: { name: $('#gRename').value } });
          await loadChats();
          toast('Nama grup diubah');
        } catch (e) {
          toast(e.message);
        }
      };
      $('#gAvatarInput').onchange = async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const fd = new FormData();
        fd.append('file', f);
        try {
          await api(`/chats/${c.id}/avatar`, { method: 'POST', body: fd });
          await loadChats();
          showInfo();
        } catch (err) {
          toast(err.message);
        }
      };
    }
    $('#memberList').onclick = async (e) => {
      const kick = e.target.closest('[data-kick]');
      if (kick) {
        e.stopPropagation();
        const m = c.members.find((x) => x.id === kick.dataset.kick);
        if (!confirm(`Keluarkan ${m?.name} dari grup?`)) return;
        try {
          await api(`/chats/${c.id}/members/${kick.dataset.kick}`, { method: 'DELETE' });
          await loadChats();
          showInfo();
        } catch (err) {
          toast(err.message);
        }
        return;
      }
      const row = e.target.closest('[data-uid]');
      if (row && row.dataset.uid !== state.me.id) openPrivate(row.dataset.uid);
    };
    $('#leaveBtn').onclick = async () => {
      if (!confirm('Keluar dari grup ini?')) return;
      try {
        await api(`/chats/${c.id}/members/${state.me.id}`, { method: 'DELETE' });
        closeModal();
        state.messages.delete(c.id);
        await loadChats();
      } catch (e) {
        toast(e.message);
      }
    };
  }
}
$('#modalBody').addEventListener('click', (e) => {
  const img = e.target.closest('.media-grid [data-view]');
  if (img) viewImage(img.dataset.view);
});
$('#chInfo').onclick = showInfo;
$('#infoBtn').onclick = showInfo;

// ---------- Socket ----------
function connectSocket() {
  const s = io({ auth: { token: state.token } });
  state.socket = s;

  s.on('connect_error', (err) => {
    if (err.message === 'unauthorized') logout();
  });
  s.on('connect', () => {
    if (state.current) markRead(state.current);
  });
  s.io.on('reconnect', async () => {
    // Sinkronkan ulang setelah koneksi putus
    state.messages.clear();
    state.noMore.clear();
    await loadChats();
    if (state.current) openChat(state.current);
  });

  s.on('message:new', (m) => {
    const c = state.chats.get(m.chatId);
    if (!c) return loadChats();
    const list = state.messages.get(m.chatId);
    if (list && !list.some((x) => x.id === m.id)) list.push(m);
    c.lastMessage = m;
    if (m.senderId) setTyping(m.chatId, m.senderId, false);
    const fromOther = m.senderId && m.senderId !== state.me.id;
    if (fromOther) {
      if (m.chatId === state.current && !document.hidden) markRead(m.chatId);
      else {
        c.unread = (c.unread || 0) + 1;
        notify(c, m);
      }
    }
    renderChatList();
    updateTitle();
    if (m.chatId === state.current) renderMessages(m.senderId === state.me.id);
  });

  s.on('message:status', ({ chatId, userId, kind, messageIds }) => {
    const ids = new Set(messageIds);
    const apply = (m) => {
      if (!ids.has(m.id)) return;
      if (!m.deliveredTo.includes(userId)) m.deliveredTo.push(userId);
      if (kind === 'read' && !m.readBy.includes(userId)) m.readBy.push(userId);
    };
    (state.messages.get(chatId) || []).forEach(apply);
    const c = state.chats.get(chatId);
    if (c?.lastMessage) apply(c.lastMessage);
    if (userId === state.me.id && kind === 'read' && c) c.unread = 0;
    renderChatList();
    updateTitle();
    if (chatId === state.current) renderMessages(false);
  });

  s.on('message:deleted', ({ chatId, messageId }) => {
    const wipe = (m) => m.id === messageId && Object.assign(m, { deleted: true, text: '', fileUrl: null, fileName: null, replyTo: null });
    (state.messages.get(chatId) || []).forEach(wipe);
    const c = state.chats.get(chatId);
    if (c?.lastMessage) wipe(c.lastMessage);
    renderChatList();
    if (chatId === state.current) renderMessages(false);
  });

  s.on('typing', ({ chatId, userId, isTyping }) => setTyping(chatId, userId, isTyping));

  s.on('presence', ({ userId, online, lastSeen }) => {
    for (const c of state.chats.values())
      for (const m of c.members)
        if (m.id === userId) {
          m.online = online;
          if (lastSeen) m.lastSeen = lastSeen;
        }
    renderChatList();
    renderHeader();
  });

  s.on('user:update', (u) => {
    if (u.id === state.me.id) {
      state.me = { ...state.me, ...u };
      renderMe();
    }
    loadChats();
  });

  s.on('chat:update', () => loadChats());

  // Panggilan
  s.on('call:offer', onCallOffer);
  s.on('call:answer', async ({ sdp }) => {
    if (!call.pc) return;
    await call.pc.setRemoteDescription(sdp);
    flushIce();
    setCallStatus('Menyambungkan...');
  });
  s.on('call:ice', async ({ candidate }) => {
    if (call.pc && call.pc.remoteDescription) {
      try {
        await call.pc.addIceCandidate(candidate);
      } catch {}
    } else call.pendingIce.push(candidate);
  });
  s.on('call:reject', ({ reason }) => {
    endCall(false, reason === 'busy' ? 'Sedang dalam panggilan lain' : reason === 'offline' ? 'Pengguna sedang offline' : 'Panggilan ditolak');
  });
  s.on('call:end', () => endCall(false, 'Panggilan berakhir'));
}

function notify(c, m) {
  beep();
  if (document.hidden && 'Notification' in window && Notification.permission === 'granted') {
    const n = new Notification(c.name, {
      body: (c.type === 'group' ? m.senderName + ': ' : '') + previewText(m),
      tag: c.id,
    });
    n.onclick = () => {
      window.focus();
      openChat(c.id);
      n.close();
    };
  }
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && state.current) markRead(state.current);
});

// ---------- Panggilan suara / video (WebRTC) ----------
const ICE_SERVERS = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }] };
const call = { pc: null, local: null, peer: null, video: false, incoming: null, pendingIce: [], ring: null, timer: null, muted: false, camOff: false };

function setCallStatus(t) {
  $('#callStatus').textContent = t;
}
function showCallUI(peer, video, status) {
  const ov = $('#callOverlay');
  ov.classList.remove('hidden', 'connected');
  ov.classList.toggle('audio-only', !video);
  $('#callAvatar').innerHTML = avatarHTML(peer, 110);
  $('#callName').textContent = peer.name;
  setCallStatus(status);
}
function renderCallActions(mode) {
  const a = $('#callActions');
  if (mode === 'incoming') {
    a.innerHTML = `<button class="end" id="cReject" title="Tolak">${ic('callEnd')}</button><button class="accept" id="cAccept" title="Terima">${ic(call.incoming.video ? 'video' : 'phone')}</button>`;
    $('#cReject').onclick = rejectCall;
    $('#cAccept').onclick = acceptCall;
  } else {
    a.innerHTML =
      `<button id="cMute" title="Bisukan">${ic('mic')}</button>` +
      (call.video ? `<button id="cCam" title="Kamera">${ic('video')}</button>` : '') +
      `<button class="end" id="cEnd" title="Akhiri">${ic('callEnd')}</button>`;
    $('#cEnd').onclick = () => endCall(true, 'Panggilan berakhir');
    $('#cMute').onclick = (e) => {
      call.muted = !call.muted;
      call.local?.getAudioTracks().forEach((t) => (t.enabled = !call.muted));
      e.currentTarget.classList.toggle('off', call.muted);
    };
    if (call.video)
      $('#cCam').onclick = (e) => {
        call.camOff = !call.camOff;
        call.local?.getVideoTracks().forEach((t) => (t.enabled = !call.camOff));
        e.currentTarget.classList.toggle('off', call.camOff);
      };
  }
}
function startRing(freq) {
  stopRing();
  beep(freq, 0.4);
  call.ring = setInterval(() => beep(freq, 0.4), 1500);
}
function stopRing() {
  clearInterval(call.ring);
  call.ring = null;
}
function flushIce() {
  const list = call.pendingIce.splice(0);
  list.forEach((c) => call.pc.addIceCandidate(c).catch(() => {}));
}
function setupPeer() {
  const pc = new RTCPeerConnection(ICE_SERVERS);
  call.pc = pc;
  call.local.getTracks().forEach((t) => pc.addTrack(t, call.local));
  $('#localVideo').srcObject = call.local;
  pc.onicecandidate = (e) => e.candidate && state.socket.emit('call:ice', { to: call.peer.id, candidate: e.candidate });
  pc.ontrack = (e) => ($('#remoteVideo').srcObject = e.streams[0]);
  pc.onconnectionstatechange = () => {
    if (pc.connectionState === 'connected') {
      stopRing();
      $('#callOverlay').classList.add('connected');
      const t0 = Date.now();
      clearInterval(call.timer);
      call.timer = setInterval(() => {
        const s = Math.floor((Date.now() - t0) / 1000);
        setCallStatus(`${Math.floor(s / 60)}:${pad(s % 60)}`);
      }, 1000);
    } else if (pc.connectionState === 'failed') {
      endCall(true, 'Koneksi gagal (butuh server TURN untuk jaringan berbeda)');
    }
  };
}
async function getMedia(video) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('Panggilan butuh HTTPS atau localhost');
  return navigator.mediaDevices.getUserMedia({ audio: true, video: video ? { width: 640, height: 480 } : false });
}

async function startCall(video) {
  const c = state.chats.get(state.current);
  if (!c || c.type !== 'private' || call.pc) return;
  const peer = other(c);
  try {
    call.local = await getMedia(video);
  } catch (e) {
    return toast(e.message.includes('HTTPS') ? e.message : 'Tidak bisa mengakses mikrofon/kamera');
  }
  call.peer = peer;
  call.video = video;
  setupPeer();
  showCallUI(peer, video, 'Memanggil...');
  renderCallActions('active');
  startRing(440);
  const offer = await call.pc.createOffer();
  await call.pc.setLocalDescription(offer);
  state.socket.emit('call:offer', { to: peer.id, sdp: offer, video });
}
$('#voiceCallBtn').onclick = () => startCall(false);
$('#videoCallBtn').onclick = () => startCall(true);

function onCallOffer({ from, sdp, video }) {
  if (call.pc || call.incoming) return state.socket.emit('call:reject', { to: from.id, reason: 'busy' });
  call.incoming = { from, sdp, video };
  call.peer = from;
  call.video = video;
  showCallUI(from, video, video ? 'Panggilan video masuk...' : 'Panggilan suara masuk...');
  renderCallActions('incoming');
  startRing(660);
  if (document.hidden && 'Notification' in window && Notification.permission === 'granted')
    new Notification('Panggilan masuk', { body: from.name, tag: 'call' });
}
async function acceptCall() {
  const inc = call.incoming;
  if (!inc) return;
  stopRing();
  try {
    call.local = await getMedia(inc.video);
  } catch (e) {
    rejectCall();
    return toast('Tidak bisa mengakses mikrofon/kamera');
  }
  call.incoming = null;
  setupPeer();
  renderCallActions('active');
  setCallStatus('Menyambungkan...');
  await call.pc.setRemoteDescription(inc.sdp);
  flushIce();
  const answer = await call.pc.createAnswer();
  await call.pc.setLocalDescription(answer);
  state.socket.emit('call:answer', { to: inc.from.id, sdp: answer });
}
function rejectCall() {
  if (call.incoming) state.socket.emit('call:reject', { to: call.incoming.from.id });
  endCall(false);
}
function endCall(notifyPeer, msg) {
  if (!call.pc && !call.incoming && $('#callOverlay').classList.contains('hidden')) return;
  if (notifyPeer && call.peer) state.socket.emit('call:end', { to: call.peer.id });
  stopRing();
  clearInterval(call.timer);
  call.pc?.close();
  call.local?.getTracks().forEach((t) => t.stop());
  Object.assign(call, { pc: null, local: null, peer: null, incoming: null, pendingIce: [], muted: false, camOff: false });
  $('#remoteVideo').srcObject = null;
  $('#localVideo').srcObject = null;
  if (msg) {
    setCallStatus(msg);
    $('#callActions').innerHTML = '';
    setTimeout(() => !call.pc && !call.incoming && $('#callOverlay').classList.add('hidden'), 1500);
  } else $('#callOverlay').classList.add('hidden');
}
window.addEventListener('beforeunload', () => call.pc && endCall(true));

// ---------- Tombol sidebar & tema ----------
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}
$('#themeBtn').onclick = () => applyTheme(!document.body.classList.contains('dark'));
$('#meBtn').onclick = showProfile;
$('#newChatBtn').onclick = showNewChat;
$('#newGroupBtn').onclick = showNewGroup;
$('#logoutBtn').onclick = () => confirm('Keluar dari akun?') && logout();

// Pasang ikon
const setIc = (sel, name) => ($(sel).innerHTML = ic(name));
[
  ['#newChatBtn', 'chat'], ['#newGroupBtn', 'group'], ['#themeBtn', 'moon'], ['#logoutBtn', 'logout'],
  ['#backBtn', 'back'], ['#voiceCallBtn', 'phone'], ['#videoCallBtn', 'video'], ['#infoBtn', 'info'],
  ['#emojiBtn', 'emoji'], ['#attachBtn', 'attach'], ['#modalClose', 'close'], ['#recCancel', 'trash'], ['#recSend', 'send'],
].forEach(([s, n]) => setIc(s, n));

applyTheme(localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && matchMedia('(prefers-color-scheme: dark)').matches));
updateComposer();
start();
