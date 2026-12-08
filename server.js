'use strict';
// BioArena — servidor sin dependencias (solo Node >= 18).
// Tiempo real con Server-Sent Events (SSE) + peticiones POST.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { TOPICS, buildQuestions } = require('./questions');

const PORT = process.env.PORT || 3000;
const PUB = path.join(__dirname, 'public');
const MAX_PLAYERS = 30;
const MAX_ROOMS = 300;
const REVEAL_MS = 11000;   // tiempo del ranking entre preguntas
const GRACE_MS = 700;      // margen por latencia al responder
const N_OPTIONS = [10, 15, 20, 30];
const T_OPTIONS = [15, 20, 30];

const rooms = new Map();
const rid = (n = 12) => crypto.randomBytes(n).toString('hex');

function newCode() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  for (;;) {
    let c = '';
    for (let i = 0; i < 4; i++) c += A[crypto.randomInt(A.length)];
    if (!rooms.has(c)) return c;
  }
}

const cleanName = (s) => String(s || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 14);
const cleanAvatar = (s) => { s = String(s || '').trim(); return s && [...s].length <= 4 ? s : '🧬'; };
const cleanColor = (s) => (/^#[0-9a-f]{6}$/i.test(s) ? s : '#3aa0ff');

function makePlayer(room, name, avatar, color) {
  const p = {
    pid: rid(), sid: 'p' + (++room.seq), name, avatar, color,
    score: 0, streak: 0, correct: 0, rank: 0, prevRank: 0,
    res: null, connected: false, lastSeen: Date.now(), joined: Date.now(), answers: [],
  };
  room.players.set(p.pid, p);
  return p;
}

function createRoom() {
  const room = {
    code: newCode(), players: new Map(), seq: 0, hostSid: null, phase: 'lobby',
    settings: { n: 15, time: 20 }, questions: [], qi: -1, qStart: 0, deadline: 0, nextAt: 0,
    timer: null, lastActive: Date.now(), hostGone: 0,
  };
  rooms.set(room.code, room);
  return room;
}

function ranking(room) {
  const arr = [...room.players.values()].sort((a, b) => b.score - a.score || b.correct - a.correct || a.joined - b.joined);
  arr.forEach((p, i) => { p.rank = i > 0 && arr[i - 1].score === p.score ? arr[i - 1].rank : i + 1; });
  return arr;
}

function view(room, me) {
  const inGame = room.phase !== 'lobby';
  const list = inGame ? ranking(room) : [...room.players.values()].sort((a, b) => a.joined - b.joined);
  const q = room.questions[room.qi];
  const reveal = room.phase === 'reveal' || room.phase === 'final';
  const v = {
    code: room.code, phase: room.phase, you: me.sid, isHost: me.sid === room.hostSid,
    settings: room.settings, now: Date.now(), max: MAX_PLAYERS,
    players: list.map((p) => {
      const a = p.answers[room.qi];
      return {
        sid: p.sid, name: p.name, avatar: p.avatar, color: p.color, score: p.score,
        connected: p.connected, host: p.sid === room.hostSid, streak: p.streak,
        rank: inGame ? p.rank : 0,
        delta: reveal && p.prevRank ? p.prevRank - p.rank : 0,
        answered: room.phase === 'question' ? a !== undefined : undefined,
        gained: room.phase === 'reveal' && a ? a.gained : undefined,
      };
    }),
  };
  if ((room.phase === 'question' || room.phase === 'reveal') && q) {
    const connected = list.filter((p) => p.connected);
    v.q = {
      i: room.qi, total: room.questions.length, type: q.type, text: q.text, options: q.options,
      topic: TOPICS[q.topic].name, icon: TOPICS[q.topic].icon,
      limit: room.settings.time, deadline: room.deadline,
      answered: connected.filter((p) => p.answers[room.qi] !== undefined).length, online: connected.length,
    };
    const mine = me.answers[room.qi];
    v.mine = mine ? { choice: mine.choice, gained: mine.gained, correct: mine.correct } : null;
    if (room.phase === 'reveal') {
      const counts = q.options.map(() => 0);
      list.forEach((p) => { const a = p.answers[room.qi]; if (a && a.choice >= 0) counts[a.choice]++; });
      v.reveal = { correct: q.correct, explanation: q.explanation, counts, nextAt: room.nextAt, last: room.qi === room.questions.length - 1 };
    }
  }
  if (room.phase === 'final') {
    v.review = room.questions.map((qq, i) => {
      const a = me.answers[i];
      return { text: qq.text, options: qq.options, correct: qq.correct, choice: a ? a.choice : -1, explanation: qq.explanation, topic: TOPICS[qq.topic].name };
    });
    v.myCorrect = me.correct;
  }
  return v;
}

function send(p, room) {
  if (!p.res) return;
  try { p.res.write('data: ' + JSON.stringify(view(room, p)) + '\n\n'); } catch (e) { /* conexión cerrada */ }
}
function broadcast(room) { room.players.forEach((p) => send(p, room)); }

// ---------- flujo de la partida ----------
function startGame(room) {
  room.questions = buildQuestions(room.settings.n);
  room.qi = -1;
  room.players.forEach((p) => { p.score = 0; p.streak = 0; p.correct = 0; p.answers = []; p.prevRank = 0; p.rank = 0; });
  nextQuestion(room);
}

function nextQuestion(room) {
  clearTimeout(room.timer);
  if (room.qi + 1 >= room.questions.length) {
    room.phase = 'final';
    ranking(room);
    return broadcast(room);
  }
  room.qi++;
  room.phase = 'question';
  room.qStart = Date.now();
  room.deadline = room.qStart + room.settings.time * 1000;
  ranking(room).forEach((p) => { p.prevRank = p.rank; });
  room.timer = setTimeout(() => reveal(room), room.settings.time * 1000 + GRACE_MS);
  broadcast(room);
}

function reveal(room) {
  if (room.phase !== 'question') return;
  clearTimeout(room.timer);
  const q = room.questions[room.qi];
  room.players.forEach((p) => {
    if (p.answers[room.qi] === undefined) { p.answers[room.qi] = { choice: -1, gained: 0, correct: false }; p.streak = 0; }
  });
  ranking(room);
  room.phase = 'reveal';
  room.nextAt = Date.now() + REVEAL_MS;
  room.timer = setTimeout(() => nextQuestion(room), REVEAL_MS);
  void q;
  broadcast(room);
}

function checkAllAnswered(room) {
  if (room.phase !== 'question') return;
  const online = [...room.players.values()].filter((p) => p.connected);
  if (online.length && online.every((p) => p.answers[room.qi] !== undefined)) {
    clearTimeout(room.timer);
    room.timer = setTimeout(() => reveal(room), 500);
  }
}

function answer(room, p, choice) {
  if (room.phase !== 'question' || p.answers[room.qi] !== undefined) return;
  const now = Date.now();
  if (now > room.deadline + GRACE_MS) return;
  const q = room.questions[room.qi];
  if (!Number.isInteger(choice) || choice < 0 || choice >= q.options.length) return;
  const ok = choice === q.correct;
  let gained = 0;
  if (ok) {
    p.streak++;
    const left = Math.max(0, room.deadline - now) / (room.settings.time * 1000);
    gained = 500 + Math.round(500 * left) + Math.min(p.streak - 1, 4) * 50;
    p.score += gained;
    p.correct++;
  } else p.streak = 0;
  p.answers[room.qi] = { choice, gained, correct: ok };
  broadcast(room);
  checkAllAnswered(room);
}

function removePlayer(room, p, why) {
  if (p.res) { try { p.res.write('event: gone\ndata: ' + JSON.stringify({ why: why || '' }) + '\n\n'); p.res.end(); } catch (e) { /* */ } p.res = null; }
  room.players.delete(p.pid);
  if (room.hostSid === p.sid) assignHost(room);
}

function assignHost(room) {
  const next = [...room.players.values()].filter((x) => x.connected).sort((a, b) => a.joined - b.joined)[0]
    || [...room.players.values()].sort((a, b) => a.joined - b.joined)[0];
  room.hostSid = next ? next.sid : null;
}

// ---------- HTTP ----------
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json' };

function json(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve) => {
    let b = '';
    req.on('data', (c) => { b += c; if (b.length > 5000) { req.destroy(); resolve({}); } });
    req.on('end', () => { try { resolve(JSON.parse(b || '{}')); } catch (e) { resolve({}); } });
  });
}

function serveStatic(req, res, pathname) {
  let file = pathname === '/' ? '/index.html' : pathname;
  file = path.normalize(file).replace(/^(\.\.[/\\])+/, '');
  const full = path.join(PUB, file);
  if (!full.startsWith(PUB)) { res.writeHead(403); return res.end(); }
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('No encontrado'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(full)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const pn = url.pathname;

  if (pn === '/healthz') { res.writeHead(200); return res.end('ok'); }

  if (pn === '/api/events' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
    res.write('retry: 2000\n\n');
    const room = rooms.get(String(url.searchParams.get('code') || '').toUpperCase());
    const p = room && room.players.get(String(url.searchParams.get('pid') || ''));
    if (!p) { res.write('event: gone\ndata: {}\n\n'); return res.end(); }
    if (p.res && p.res !== res) { try { p.res.end(); } catch (e) { /* */ } }
    p.res = res; p.connected = true; p.lastSeen = Date.now(); room.lastActive = Date.now();
    broadcast(room);
    req.on('close', () => {
      if (p.res === res) {
        p.res = null; p.connected = false; p.lastSeen = Date.now(); room.lastActive = Date.now();
        broadcast(room);
        checkAllAnswered(room);
      }
    });
    return;
  }

  if (req.method === 'POST' && pn.startsWith('/api/')) {
    const b = await readBody(req);

    if (pn === '/api/create') {
      if (rooms.size >= MAX_ROOMS) return json(res, 503, { error: 'Servidor lleno, inténtalo en unos minutos' });
      const name = cleanName(b.name);
      if (!name) return json(res, 400, { error: 'Escribe tu nombre' });
      const room = createRoom();
      const p = makePlayer(room, name, cleanAvatar(b.avatar), cleanColor(b.color));
      room.hostSid = p.sid;
      return json(res, 200, { code: room.code, pid: p.pid });
    }

    if (pn === '/api/join') {
      const room = rooms.get(String(b.code || '').toUpperCase().trim());
      const name = cleanName(b.name);
      if (!name) return json(res, 400, { error: 'Escribe tu nombre' });
      if (!room) return json(res, 404, { error: 'No existe ninguna partida con ese código' });
      if (room.phase !== 'lobby') return json(res, 409, { error: 'Esa partida ya ha empezado' });
      if (room.players.size >= MAX_PLAYERS) return json(res, 409, { error: 'La sala está llena (máximo ' + MAX_PLAYERS + ')' });
      if ([...room.players.values()].some((x) => x.name.toLowerCase() === name.toLowerCase())) return json(res, 409, { error: 'Ya hay alguien con ese nombre, ¡elige otro!' });
      const p = makePlayer(room, name, cleanAvatar(b.avatar), cleanColor(b.color));
      room.lastActive = Date.now();
      return json(res, 200, { code: room.code, pid: p.pid });
    }

    if (pn === '/api/action') {
      const room = rooms.get(String(b.code || '').toUpperCase());
      const p = room && room.players.get(String(b.pid || ''));
      if (!p) return json(res, 404, { error: 'gone' });
      const host = p.sid === room.hostSid;
      room.lastActive = Date.now();
      switch (b.type) {
        case 'start':
          if (host && room.phase === 'lobby') {
            if (N_OPTIONS.includes(b.n)) room.settings.n = b.n;
            if (T_OPTIONS.includes(b.time)) room.settings.time = b.time;
            startGame(room);
          }
          break;
        case 'settings':
          if (host && room.phase === 'lobby') {
            if (N_OPTIONS.includes(b.n)) room.settings.n = b.n;
            if (T_OPTIONS.includes(b.time)) room.settings.time = b.time;
            broadcast(room);
          }
          break;
        case 'answer': answer(room, p, b.choice); break;
        case 'next': if (host && room.phase === 'reveal') nextQuestion(room); break;
        case 'again':
          if (host && room.phase === 'final') {
            clearTimeout(room.timer);
            [...room.players.values()].filter((x) => !x.connected).forEach((x) => room.players.delete(x.pid));
            room.players.forEach((x) => { x.score = 0; x.streak = 0; x.correct = 0; x.answers = []; x.rank = 0; x.prevRank = 0; });
            room.phase = 'lobby'; room.qi = -1;
            broadcast(room);
          }
          break;
        case 'kick': {
          if (host && room.phase === 'lobby') {
            const t = [...room.players.values()].find((x) => x.sid === b.sid);
            if (t && t.sid !== p.sid) { removePlayer(room, t, 'kicked'); broadcast(room); }
          }
          break;
        }
        case 'leave':
          if (room.phase === 'lobby' || room.phase === 'final') removePlayer(room, p, 'left');
          else { if (p.res) { try { p.res.end(); } catch (e) { /* */ } } p.res = null; p.connected = false; p.lastSeen = Date.now(); if (host) assignHost(room); checkAllAnswered(room); }
          if (room.players.size) broadcast(room);
          break;
        default: break;
      }
      return json(res, 200, { ok: true });
    }
    return json(res, 404, { error: 'Ruta desconocida' });
  }

  if (req.method === 'GET' || req.method === 'HEAD') return serveStatic(req, res, pn);
  res.writeHead(405); res.end();
});

// ---------- mantenimiento ----------
setInterval(() => {
  rooms.forEach((room) => {
    room.players.forEach((p) => { if (p.res) { try { p.res.write(': ping\n\n'); } catch (e) { /* */ } } });
  });
}, 15000);

setInterval(() => {
  const now = Date.now();
  rooms.forEach((room, code) => {
    let changed = false;
    if (room.phase === 'lobby') {
      room.players.forEach((p) => { if (!p.connected && now - p.lastSeen > 30000) { room.players.delete(p.pid); if (room.hostSid === p.sid) assignHost(room); changed = true; } });
    }
    const host = [...room.players.values()].find((p) => p.sid === room.hostSid);
    if (!host || (!host.connected && now - host.lastSeen > 12000)) {
      const before = room.hostSid; assignHost(room); if (room.hostSid !== before) changed = true;
    }
    const anyOnline = [...room.players.values()].some((p) => p.connected);
    if (!anyOnline && now - room.lastActive > (room.phase === 'lobby' ? 5 : 15) * 60000) { clearTimeout(room.timer); rooms.delete(code); return; }
    if (changed) broadcast(room);
  });
}, 4000);

server.listen(PORT, () => console.log('BioArena escuchando en el puerto ' + PORT));
