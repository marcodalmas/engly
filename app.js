/* Engly (English + Family) — app per imparare l'inglese in famiglia.
   Tutto gira nel browser; i progressi restano sul dispositivo (localStorage). */
(() => {
'use strict';

const KEY = 'familyEnglish.v1';
const MAXH = 5, HEART_MS = 30 * 60 * 1000;
const AVATARS = ['🦁','🐼','🦊','🐸','🐯','🐨','🦄','🐙','🦉','🐢','🐬','🐶','🐱','🐰','🐻','🐧','🦋','🐝','🦖','🐉','🚀','⚽','🎸','🎨','🌻','🌈','⭐','👑','🧙','🦸','👩','👨','👧','👦','👵','👴'];
// avatar del profilo: foto (se caricata) oppure emoji
const avatar = p => (p.photo && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p.photo)) ? `<img class="avimg" src="${p.photo}" alt="">` : esc(p.av);
const GOALS = [10, 20, 30, 50];
const OFFS = [0, 52, 78, 52, 0, -52, -78, -52];

/* ---------- indice dei contenuti ---------- */
const LESSONS = {}, ITEMS = {};
COURSES.forEach(c => {
  c.flat = [];
  c.units.forEach((u, ui) => u.lessons.forEach(l => {
    l.course = c; l.unit = ui; c.flat.push(l); LESSONS[l.id] = l;
  }));
});
const words = l => (l.w || []).map((x, i) => ({ k: 'w', en: x[0], it: x[1], em: x[2], key: l.id + '|w|' + i, l }));
const sents = l => (l.s || []).map((x, i) => ({ k: 's', en: x[0], it: x[1], key: l.id + '|s|' + i, l }));
const grams = l => (l.g || []).map((x, i) => ({ k: 'g', q: x[0], a: x[1], d: x[2], tip: x[3], key: l.id + '|g|' + i, l }));
COURSES.forEach(c => c.flat.forEach(l => [...words(l), ...sents(l), ...grams(l)].forEach(it => ITEMS[it.key] = it)));
const course = id => COURSES.find(c => c.id === id) || COURSES[0];

/* ---------- utilità ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const uid = () => Math.random().toString(36).slice(2, 9);
const z = n => String(n).padStart(2, '0');
const ds = d => d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate());
const today = () => ds(new Date());
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return ds(new Date(y, m - 1, d + n)); };
const weekStart = () => { const d = new Date(); const wd = (d.getDay() + 6) % 7; return ds(new Date(d.getFullYear(), d.getMonth(), d.getDate() - wd)); };

/* ---------- stato ---------- */
function newProfile(name, av, cid) {
  return { id: uid(), name, av, course: cid, courses: [cid], goal: cid === 'junior' ? 10 : 20,
    heartsOn: !['junior', 'school'].includes(cid), hearts: MAXH, hTs: 0,
    streak: 0, last: null, daily: {}, done: {}, srs: {}, xp: 0, lessons: 0 };
}
const SEED_META = { 'p-papa': ['Papà', '🦁', 'work'], 'p-mamma': ['Mamma', '🦊', 'a1'], 'p-figlia': ['Figlia', '🦄', 'school'], 'p-figlio': ['Figlio', '🚀', 'junior'] };
// impostazioni del profilo che si sincronizzano una per una: vince l'ultima modifica, su qualunque dispositivo
const PFIELDS = ['name', 'av', 'photo', 'goal', 'heartsOn', 'course'];
function seed() {
  return { v: 1, cur: null, settings: { accent: 'en-GB', sfx: true },
    // profili di esempio: si rinominano da Profilo → Modifica profilo
    profiles: [['Papà', '🦁', 'work', 'papa'], ['Mamma', '🦊', 'a1', 'mamma'], ['Figlia', '🦄', 'school', 'figlia'], ['Figlio', '🚀', 'junior', 'figlio']].map(([n, a, c, id]) => Object.assign(newProfile(n, a, c), { id: 'p-' + id })) };
}
function load() {
  try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && Array.isArray(j.profiles)) return j; } catch (e) {}
  return seed();
}
let S = load();
// migrazione: il vecchio percorso "Principiante" ora è diviso in A1 e A2
S.profiles.forEach(p => {
  const fix = id => ({ basic: 'a1', inter: 'b1', adv: 'c1' })[id] || id;
  p.course = fix(p.course); p.courses = [...new Set((p.courses || [p.course]).map(fix))];
  if (!COURSES.some(c => c.id === p.course)) p.course = COURSES[0].id;
  // metaAt = quando sono stati cambiati nome, avatar o foto (serve alla sincronizzazione)
  if (p.metaAt === undefined) { const d = SEED_META[p.id]; p.metaAt = d && d[0] === p.name && d[1] === p.av && !p.photo ? 0 : 1; }
  if (!p.at) { const d = SEED_META[p.id]; p.at = {}; PFIELDS.forEach(k => { p.at[k] = p.metaAt; }); p.at.course = d && d[2] === p.course ? 0 : 1; }
});
// fotografia delle impostazioni: a ogni salvataggio si vede cosa è cambiato su questo dispositivo
let PSNAP = {};
const snapProfiles = () => { PSNAP = {}; S.profiles.forEach(p => { PSNAP[p.id] = PFIELDS.map(k => p[k]); }); };
snapProfiles();
const save = () => { const p = P(); if (p) p.updated = Date.now();
  const now = Date.now(); S.profiles.forEach(q => { const o = PSNAP[q.id]; q.at = q.at || {}; PFIELDS.forEach((k, i) => { if (!o || o[i] !== q[k]) q.at[k] = now; }); }); snapProfiles(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (typeof syncSoon === 'function') syncSoon(); };
const P = () => S.profiles.find(p => p.id === S.cur);

function streakOf(p) { const t = today(); return (p.last === t || p.last === addDays(t, -1)) ? p.streak : 0; }
function hearts(p) {
  if (!p.heartsOn) return Infinity;
  if (p.hearts < MAXH) {
    const n = Math.floor((Date.now() - p.hTs) / HEART_MS);
    if (n > 0) { p.hearts = Math.min(MAXH, p.hearts + n); p.hTs += n * HEART_MS; }
  }
  return p.hearts;
}
function loseHeart(p) { if (!p.heartsOn) return; hearts(p); if (p.hearts === MAXH) p.hTs = Date.now(); p.hearts = Math.max(0, p.hearts - 1); }
const xpToday = p => p.daily[today()] || 0;
const xpWeek = p => { const w = weekStart(); return Object.entries(p.daily).reduce((s, [d, x]) => s + (d >= w ? x : 0), 0); };
const dueItems = p => Object.entries(p.srs).filter(([k, v]) => ITEMS[k] && v.due <= today()).map(([k]) => ITEMS[k]);
function markWrong(p, key) { if (key && ITEMS[key]) p.srs[key] = { b: 0, due: today() }; }
function markRight(p, key) {
  const s = p.srs[key]; if (!s) return;
  s.b++; if (s.b >= 4) delete p.srs[key]; else s.due = addDays(today(), [1, 1, 3, 7][s.b]);
}
const unlocked = (p, c, i) => i === 0 || (p.done[c.flat[i - 1].id] || 0) > 0;

/* ---------- audio ---------- */
let voices = [];
const loadVoices = () => { try { voices = speechSynthesis.getVoices() || []; } catch (e) {} };
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
// voci "buffe" di Apple (Bubbles, Whisper, Bad News…) ed Eloquence: non adatte a una lezione
const ODD_VOICE = /speech\.synthesis\.voice|eloquence|novelty/i;
const ODD_NAME = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|deranged|hysterical|pipe organ|princess)$/i;
function goodVoices(acc) {
  if (!voices.length) loadVoices();
  const L = v => (v.lang || '').replace('_', '-');
  const ok = v => !ODD_VOICE.test(v.voiceURI || '') && !ODD_NAME.test(v.name || '');
  const rank = v => (/enhanced|premium|natural|siri/i.test(v.name) ? 2 : 0) + (v.localService ? 1 : 0);
  let mine = voices.filter(v => L(v) === acc && ok(v));
  if (!mine.length) mine = voices.filter(v => L(v).startsWith('en') && ok(v));
  return mine.sort((a, b) => rank(b) - rank(a));
}
let kidsRate = false, sayWatch = null, audioHintShown = false;
function say(text, slow, who) {
  if (!('speechSynthesis' in window) || !text) { if (text) audioHint(true); return; }
  try {
    const ss = speechSynthesis;
    if (ss.speaking || ss.pending) ss.cancel();
    if (ss.paused) ss.resume();
    const u = new SpeechSynthesisUtterance(text.replace(/___/g, '…'));
    const acc = S.settings.accent, mine = goodVoices(acc);
    const v = who != null && mine.length > 1 ? mine[who % mine.length] : mine[0];
    if (v) u.voice = v;
    if (who != null) u.pitch = [1, 1.2, 0.85][who % 3];
    u.lang = v ? v.lang.replace('_', '-') : acc;
    u.volume = 1;
    u.rate = slow ? 0.55 : (kidsRate ? 0.85 : 0.95);
    clearTimeout(sayWatch);
    // se la voce non parte entro 3 secondi, si mostra un aiuto
    sayWatch = setTimeout(() => audioHint(false), 3000);
    u.onstart = () => clearTimeout(sayWatch);
    u.onerror = ev => { clearTimeout(sayWatch); if (ev && ev.error !== 'interrupted' && ev.error !== 'canceled') audioHint(false); };
    ss.speak(u);
  } catch (e) { audioHint(false); }
}
// iPhone e iPad: la voce va "sbloccata" con il primo tocco, poi funziona anche da sola
function unlockAudio() {
  try { if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch (e) {}
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {}
}
addEventListener('pointerdown', unlockAudio, { once: true, capture: true });
addEventListener('pageshow', () => { try { if (ac && ac.state !== 'running') ac.resume(); if ('speechSynthesis' in window && speechSynthesis.paused) speechSynthesis.resume(); } catch (e) {} });
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const AUDIO_TIP = IOS ? 'Togli la modalità silenziosa (interruttore laterale o Centro di Controllo) e alza il volume.' : 'Controlla il volume del dispositivo.';
function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); t.onclick = () => t.classList.remove('show'); }
  t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 6000);
}
function audioHint(none) {
  if (audioHintShown) return; audioHintShown = true;
  toast(none ? '🔇 Questo browser non può leggere ad alta voce. Prova con Safari o Chrome.' : '🔇 Non senti la voce? ' + AUDIO_TIP);
}
let ac;
function tone(seq) {
  if (!S.settings.sfx) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    let t = ac.currentTime + 0.01;
    seq.forEach(([f, d]) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d); t += d * 0.75;
    });
  } catch (e) {}
}
const SFX = { ok: [[660, .12], [990, .2]], bad: [[200, .18], [160, .25]], done: [[523, .14], [659, .14], [784, .14], [1047, .35]] };
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

/* ---------- confronto risposte ---------- */
const CONTR = [[/\bi'm\b/g, 'i am'], [/\bcan't\b/g, 'cannot'], [/\bwon't\b/g, 'will not'], [/n't\b/g, ' not'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'], [/\bi'd\b/g, 'i would'], [/\b(it|that|what|there|he|she|where)'s\b/g, '$1 is'], [/\blet's\b/g, 'let us'], [/\bcan not\b/g, 'cannot']];
function norm(s) {
  s = String(s).toLowerCase().replace(/[’‘`´]/g, "'");
  CONTR.forEach(([r, v]) => s = s.replace(r, v));
  return s.replace(/[.,!?;:"«»()…]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
}
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function overlap(heard, target) {
  const h = norm(heard).split(' '), t = norm(target).split(' ');
  let hit = 0; const pool = h.slice();
  t.forEach(w => { const i = pool.indexOf(w); if (i >= 0) { hit++; pool.splice(i, 1); } });
  return hit / t.length;
}

/* ---------- generazione esercizi ---------- */
const toks = s => s.replace(/[.,!?]/g, '').split(' ').filter(Boolean);
function optsFrom(right, pool, field, n) {
  const others = shuffle(pool.filter(x => norm(x[field]) !== norm(right[field])));
  const out = [right]; const seen = new Set([norm(right[field])]);
  for (const o of others) { if (out.length >= n) break; if (!seen.has(norm(o[field]))) { seen.add(norm(o[field])); out.push(o); } }
  return shuffle(out);
}
function wordEx(w, kind, ctx) {
  const lp = words(w.l), pool = lp.length >= 4 ? lp : ctx.pool;
  if (kind === 'listen') {
    if (ctx.kids && w.em) {
      const o = optsFrom(w, pool.filter(x => x.em), 'em', 4);
      return { type: 'choose', kind: 'Ascolta e tocca l\'immagine', prompt: 'Cosa senti?', audio: w.en, auto: true, em: true, options: o.map(x => ({ label: x.em })), answer: o.indexOf(w), show: w.en + ' = ' + w.it, key: w.key };
    }
    const o = optsFrom(w, pool, 'en', 4);
    return { type: 'choose', kind: 'Ascolto', prompt: 'Cosa senti?', audio: w.en, auto: true, options: o.map(x => ({ label: x.en })), answer: o.indexOf(w), show: w.en, key: w.key };
  }
  if (kind === 'en2it') {
    const o = optsFrom(w, pool, 'it', 4);
    return { type: 'choose', kind: 'Significato', prompt: 'Cosa vuol dire «' + w.en + '»?', audio: w.en, auto: ctx.kids, options: o.map(x => ({ label: x.it })), answer: o.indexOf(w), show: w.it, key: w.key };
  }
  const o = optsFrom(w, pool, 'en', ctx.kids ? 3 : 4);
  return { type: 'choose', kind: 'Nuova parola', prompt: ctx.kids && w.em ? 'Come si dice?' : 'Come si dice «' + w.it + '»?', big: w.em, sub: ctx.kids ? w.it : '', options: o.map(x => ({ label: x.en, speak: x.en })), answer: o.indexOf(w), show: w.en, key: w.key };
}
function sentEx(s, kind, ctx) {
  if (!s) return null;
  if (kind === 'en2it') {
    const o = optsFrom(s, ctx.spool, 'it', 3);
    return { type: 'choose', kind: 'Ascolta e scegli', prompt: 'Cosa vuol dire?', audio: s.en, auto: true, text: s.en, options: o.map(x => ({ label: x.it })), answer: o.indexOf(s), show: s.it, key: s.key };
  }
  if (kind === 'build' || kind === 'listenbuild') {
    const mine = new Set(toks(s.en).map(t => t.toLowerCase()));
    const extra = shuffle([...new Set(ctx.spool.flatMap(x => toks(x.en)).concat(ctx.pool.map(x => x.en).filter(x => !x.includes(' '))))].filter(t => !mine.has(t.toLowerCase()))).slice(0, ctx.kids ? 1 : 3);
    const listen = kind === 'listenbuild';
    return { type: 'bank', kind: listen ? 'Scrivi ciò che senti' : 'Traduci', prompt: listen ? 'Tocca le parole che senti' : s.it, audio: listen ? s.en : null, auto: listen || ctx.kids, tokens: shuffle(toks(s.en).concat(extra)), answer: s.en, show: s.en, key: s.key };
  }
  if (kind === 'type') return { type: 'type', kind: 'Scrivi in inglese', prompt: s.it, answer: s.en, show: s.en, key: s.key };
  if (kind === 'speak') return { type: 'speak', kind: 'Pronuncia', prompt: 'Leggi ad alta voce', en: s.en, it: s.it, audio: s.en, show: s.en, key: s.key };
  return null;
}
function gramEx(g) {
  const o = shuffle([g.a, ...g.d]);
  return { type: 'choose', gap: true, kind: 'Grammatica', q: g.q, options: o.map(x => ({ label: x })), answer: o.indexOf(g.a), show: g.q.replace('___', g.a), tip: g.tip, full: g.q.replace('___', g.a), key: g.key };
}
function matchEx(ws, ctx) {
  ws = ws.slice(0, 5);
  return { type: 'match', kind: 'Abbina le coppie', prompt: ctx.kids ? 'Tocca la parola e poi l\'immagine' : 'Abbina inglese e italiano', pairs: ws.map(w => ({ en: w.en, r: ctx.kids && w.em ? w.em : w.it })), big: ctx.kids, rorder: shuffle(ws.map((_, i) => i)) };
}
function ctxFor(c) { return { kids: !!c.kids, pool: c.flat.flatMap(words), spool: c.flat.flatMap(sents) }; }

function buildLesson(l) {
  if (l.st) return buildStory(l);
  const c = l.course, ctx = ctxFor(c), W = shuffle(words(l)), Sn = shuffle(sents(l)), G = shuffle(grams(l));
  const lvl = (P() && P().done[l.id]) || 0; // ogni ripetizione diventa un po' più difficile
  const adv = ['inter', 'work', 'adv'].includes(c.id) || lvl >= 2;
  let ex;
  if (ctx.kids) {
    ex = [wordEx(W[0], 'it2en', ctx), wordEx(W[1], 'listen', ctx), wordEx(W[2], 'it2en', ctx), wordEx(W[3], 'listen', ctx),
      matchEx(W, ctx), W[4] && wordEx(W[4], 'listen', ctx), sentEx(Sn[0], 'en2it', ctx), W[5] && wordEx(W[5], 'it2en', ctx),
      sentEx(Sn[1], 'build', ctx), sentEx(Sn[2] || Sn[0], 'speak', ctx)];
  } else {
    ex = [wordEx(W[0], 'it2en', ctx), wordEx(W[1], 'it2en', ctx), matchEx(W, ctx), G[0] && gramEx(G[0]),
      wordEx(W[2], lvl >= 1 ? 'listen' : 'en2it', ctx), sentEx(Sn[0], lvl >= 3 ? 'type' : 'build', ctx), wordEx(W[3] || W[0], 'listen', ctx), G[1] && gramEx(G[1]),
      sentEx(Sn[1], 'listenbuild', ctx), sentEx(Sn[2] || Sn[0], adv ? 'type' : 'build', ctx), G[2] && gramEx(G[2]),
      Sn[3] && sentEx(Sn[3], 'en2it', ctx), W[4] && wordEx(W[4], 'listen', ctx),
      sentEx(Sn[0], 'speak', ctx)];
  }
  return ex.filter(Boolean);
}
function exForItem(it) {
  const ctx = ctxFor(it.l.course);
  if (it.k === 'w') return wordEx(it, pick(['it2en', 'en2it', 'listen'], 1)[0], ctx);
  if (it.k === 's') return sentEx(it, ctx.kids ? 'build' : pick(['build', 'listenbuild', 'type'], 1)[0], ctx);
  return gramEx(it);
}

/* ---------- navigazione ---------- */
let V = { name: S.cur && P() ? 'home' : 'profiles', tab: 'path' };
let L = null; // sessione di lezione
const app = $('#app'), modal = $('#modal');
function go(v) { V = Object.assign({ tab: V.tab }, v); render(); scrollTo(0, 0); if (syncPending && V.name !== 'lesson' && V.name !== 'edit') syncSoon(); }

function render() {
  const p = P();
  if (V.name !== 'profiles' && V.name !== 'edit' && !p) V = { name: 'profiles' };
  kidsRate = !!(p && course(p.course).kids);
  const f = { profiles: vProfiles, edit: vEdit, home: vHome, intro: vIntro, lesson: vLesson, result: vResult }[V.name];
  app.innerHTML = f(p);
  if (V.name === 'lesson') afterLesson();
}

/* ---------- viste: profili ---------- */
function vProfiles() {
  return `<div class="wrap"><div class="hello"><img class="logo" src="icons/icon-192.png" alt=""><div class="brand">Engly</div><h1>Chi studia oggi?</h1><p>Scegli il tuo profilo</p></div>
  ${upd.state === 'ready' ? '<div class="card row" style="margin-top:0"><span class="grow"><b>✨ Nuova versione disponibile</b><br><small class="muted">Nuove lezioni e miglioramenti</small></span><button class="btn" style="width:auto" data-a="updapply">Aggiorna</button></div>' : ''}
  <div class="pgrid">${S.profiles.map(p => `<button class="pcard" data-a="pick" data-v="${p.id}"><span class="av">${avatar(p)}</span><b>${esc(p.name)}</b><small>${esc(course(p.course).name)}</small><span class="fl">🔥 ${streakOf(p)}</span></button>`).join('')}
  <button class="pcard add" data-a="newp"><span class="av">＋</span><b>Aggiungi</b><small>nuovo profilo</small></button></div></div>`;
}
function vEdit() {
  const d = V.draft;
  return `<div class="wrap intro"><button class="link" data-a="${V.back || 'profiles'}">‹ Indietro</button>
  <h1 style="font-size:30px;margin:8px 0">${V.pid ? 'Modifica profilo' : 'Nuovo profilo'}</h1>
  <div class="field"><label for="pname">Nome</label><input id="pname" maxlength="20" value="${esc(d.name)}" placeholder="Nome"></div>
  <div class="field"><label>Foto o avatar</label>
  <div class="photo-row"><span class="pv">${avatar(d)}</span><label class="btn ghost" style="width:auto;text-align:center">📷 ${d.photo ? 'Cambia foto' : 'Scegli una foto'}<input type="file" accept="image/*" id="avfile" hidden></label>${d.photo ? '<button class="link danger" data-a="nophoto">Rimuovi</button>' : ''}</div>
  <p class="muted" style="font-size:14px">Oppure scegli un avatar${d.photo ? ' (sostituisce la foto)' : ''}:</p>
  <div class="avs">${AVATARS.map(a => `<button class="${a === d.av && !d.photo ? 'on' : ''}" data-a="dav" data-v="${a}">${a}</button>`).join('')}</div></div>
  <div class="field"><label>Percorso principale</label><div class="courses">${COURSES.map(c => `<button class="cbtn ${c.id === d.course ? 'on' : ''}" style="--c:${c.color}" data-a="dcourse" data-v="${c.id}"><i></i><span><b>${c.name} · ${c.age}</b><small>${c.desc}</small></span></button>`).join('')}</div></div>
  <div class="field"><label>Obiettivo giornaliero</label><div class="seg">${GOALS.map(g => `<button class="${g === d.goal ? 'on' : ''}" data-a="dgoal" data-v="${g}">${g} XP</button>`).join('')}</div></div>
  <div class="field"><label>Cuori</label><div class="seg"><button class="${d.heartsOn ? 'on' : ''}" data-a="dhearts" data-v="1">Attivi (5 errori)</button><button class="${!d.heartsOn ? 'on' : ''}" data-a="dhearts" data-v="0">Disattivati</button></div></div>
  <button class="btn" style="margin-top:24px" data-a="savep">Salva</button>
  ${V.pid && S.profiles.length > 1 ? `<button class="link danger" style="display:block;margin:18px auto" data-a="delp">Elimina profilo</button>` : ''}</div>`;
}

/* ---------- viste: home ---------- */
function vHome(p) {
  const c = course(p.course), h = hearts(p), due = dueItems(p).length;
  const tabs = [['path', '🗺️', 'Percorso'], ['review', '🔁', 'Ripasso'], ['league', '🏆', 'Classifica'], ['me', '👤', 'Profilo']];
  const body = { path: tPath, review: tReview, league: tLeague, me: tMe }[V.tab](p, c);
  return `<header class="top"><div class="wrap">
    <button class="chip av" data-a="profiles" aria-label="Cambia profilo">${avatar(p)}</button>
    <button class="chip course" style="--c:${c.color}" data-a="pickcourse"><i></i>${c.name} ▾</button>
    <span class="chip fire">🔥 ${streakOf(p)}</span>
    ${p.heartsOn ? `<span class="chip heart">❤️ ${h}</span>` : ''}
    <span class="chip bolt">⚡ ${xpToday(p)}</span></div></header>
  <main class="home"><div class="wrap">${body}</div></main>
  <nav class="tabs">${tabs.map(([id, ic, lb]) => `<button class="${V.tab === id ? 'on' : ''}" data-a="tab" data-v="${id}"><span>${ic}</span>${lb}${id === 'review' && due ? `<em class="badge">${due}</em>` : ''}</button>`).join('')}</nav>`;
}
function goalCard(p) {
  const x = xpToday(p), pc = Math.min(100, Math.round(x / p.goal * 100));
  return `<div class="goal"><div class="ring" style="--p:${pc}"><b>${pc}%</b></div><div><h3>${x >= p.goal ? 'Obiettivo raggiunto! 🎉' : 'Obiettivo di oggi'}</h3><p>${x} di ${p.goal} XP · serie di ${streakOf(p)} ${streakOf(p) === 1 ? 'giorno' : 'giorni'}</p></div></div>`;
}
function tPath(p, c) {
  let k = 0, curSet = false;
  return goalCard(p) + c.units.map((u, ui) => `<section style="--c:${c.color}"><div class="unit"><div class="grow"><small>Unità ${ui + 1}</small><h2>${u.t}</h2></div><div class="ubtns"><button data-a="guide" data-v="${ui}">📖 Guida</button>${!c.kids && u.lessons.some(l => !p.done[l.id]) ? `<button data-a="skipask" data-v="${ui}">⏩ Salta</button>` : ''}</div></div>
    <div class="path">${u.lessons.map(l => {
      const i = k++, open = unlocked(p, c, i), n = p.done[l.id] || 0;
      const cur = open && !n && !curSet; if (cur) curSet = true;
      return `<div class="nodew" style="transform:translateX(${OFFS[i % OFFS.length]}px)">${cur ? '<span class="start">INIZIA</span>' : ''}
        <button class="node ${open ? '' : 'lock'} ${cur ? 'cur' : ''}" data-a="open" data-v="${l.id}" aria-label="${esc(l.t)}">${open ? l.ic : '🔒'}</button>
        ${n ? `<span class="crowns">👑 ${Math.min(n, 5)}</span>` : ''}<label>${l.t}</label></div>`;
    }).join('')}</div></section>`).join('');
}
function tReview(p) {
  const due = dueItems(p), done = Object.keys(p.done).filter(id => LESSONS[id]);
  const weak = Object.entries(p.srs).filter(([k]) => ITEMS[k]).sort((a, b) => a[1].b - b[1].b).slice(0, 12).map(([k]) => ITEMS[k]);
  return `<h2 class="sec">Ripasso</h2>
  <div class="card"><h3>🎯 Ripassa gli errori</h3><p>${due.length ? `${due.length} ${due.length === 1 ? 'elemento' : 'elementi'} da ripassare oggi. Ogni ripasso completato ti ridà un cuore.` : 'Nessun errore da ripassare oggi. Ottimo lavoro!'}</p><button class="btn" data-a="review" ${due.length ? '' : 'disabled'}>Ripassa</button></div>
  <div class="card"><h3>🎲 Allenamento libero</h3><p>${done.length ? 'Esercizi misti dalle lezioni che hai già fatto.' : 'Completa almeno una lezione per sbloccarlo.'}</p><button class="btn ghost" data-a="practice" ${done.length ? '' : 'disabled'}>Allenati</button></div>
  ${weak.length ? `<h3 style="margin-top:22px">Da rinforzare</h3><div class="list">${weak.map(it => itemRow(it)).join('')}</div>` : ''}`;
}
function itemRow(it) {
  const en = it.k === 'g' ? it.q.replace('___', it.a) : it.en, itx = it.k === 'g' ? it.tip : it.it;
  return `<div class="li">${it.em ? `<span class="em">${it.em}</span>` : ''}<div class="grow"><b>${esc(en)}</b><small>${esc(itx)}</small></div><button class="spk" data-a="say" data-v="${esc(en)}" aria-label="Ascolta">🔊</button></div>`;
}
function tLeague() {
  const rows = S.profiles.map(p => ({ p, x: xpWeek(p) })).sort((a, b) => b.x - a.x), max = Math.max(1, ...rows.map(r => r.x));
  const medal = ['🥇', '🥈', '🥉'];
  return `<h2 class="sec">Classifica di casa</h2><p class="muted" style="margin:0">XP di questa settimana, da lunedì.</p>
  <div class="lb">${rows.map((r, i) => `<div class="lbr"><span class="pos">${r.x ? (medal[i] || i + 1) : i + 1}</span><span class="av">${avatar(r.p)}</span><div><div class="nm">${esc(r.p.name)} · 🔥 ${streakOf(r.p)}</div><div class="bar"><i style="width:${Math.max(4, r.x / max * 100)}%"></i><span>${r.x} XP</span></div></div></div>`).join('')}</div>
  <div class="card"><h3>Sfida di famiglia</h3><p>Chi arriva primo domenica sera sceglie il film o la cena del weekend. La classifica si azzera ogni lunedì.</p></div>`;
}
function tMe(p) {
  const days = Object.keys(p.daily).length;
  return `<div class="hero" style="--c:${course(p.course).color}"><span class="ic">${avatar(p)}</span><div><small>Profilo</small><h1>${esc(p.name)}</h1></div></div>
  <div class="stats"><div class="stat"><b>${p.xp}</b><small>XP totali</small></div><div class="stat"><b>${p.lessons}</b><small>lezioni</small></div><div class="stat"><b>${days}</b><small>giorni di studio</small></div></div>
  <button class="btn ghost" data-a="editp">Modifica profilo, percorso e obiettivo</button>
  <button class="btn ghost" style="margin-top:12px" data-a="placeask">🎯 Test d'ingresso: trova il tuo livello</button>
  <h3 style="margin-top:26px">Impostazioni dell'app</h3>
  <div class="field"><label>Accento della voce</label><div class="seg"><button class="${S.settings.accent === 'en-GB' ? 'on' : ''}" data-a="accent" data-v="en-GB">🇬🇧 Britannico</button><button class="${S.settings.accent === 'en-US' ? 'on' : ''}" data-a="accent" data-v="en-US">🇺🇸 Americano</button></div>
  <button class="btn ghost" style="margin-top:10px" data-a="say" data-v="Hello! This is your English voice.">🔊 Prova la voce</button>
  <p class="muted" style="font-size:13px;margin:6px 0 0">Non senti niente? ${AUDIO_TIP}</p></div>
  <div class="field"><label>Aggiornamenti</label>
  <p class="muted" style="font-size:14px;margin-top:0">Versione ${APP_VERSION}. ${UPD_MSG[upd.state] || ''}</p>
  ${upd.state === 'ready' ? '<button class="btn" data-a="updapply">Aggiorna ora</button>' : `<button class="btn ghost" data-a="updcheck" ${upd.state === 'checking' ? 'disabled' : ''}>Cerca aggiornamenti</button>`}</div>
  <div class="field"><label>Effetti sonori</label><div class="seg"><button class="${S.settings.sfx ? 'on' : ''}" data-a="sfx" data-v="1">Attivi</button><button class="${!S.settings.sfx ? 'on' : ''}" data-a="sfx" data-v="0">Disattivati</button></div></div>
  <div class="field"><label>Sincronizzazione tra dispositivi</label>
  <p class="muted" style="font-size:14px;margin-top:0">Facoltativa. Con un progetto Supabase gratuito ritrovi i progressi di ogni profilo su tutti i dispositivi. Le istruzioni sono nel file SUPABASE.md.</p>
  <div style="display:grid;gap:8px"><input id="syurl" placeholder="https://xxxx.supabase.co" autocomplete="off" value="${esc((S.sync || {}).url || '')}">
  <input id="sykey" placeholder="Chiave publishable (sb_publishable_…)" autocomplete="off" value="${esc((S.sync || {}).key || '')}">
  <div class="row"><input id="sycode" class="grow" placeholder="Codice famiglia" autocomplete="off" value="${esc((S.sync || {}).code || '')}"><button class="btn ghost" style="width:auto" data-a="sygen">Genera</button></div>
  <button class="btn ghost" data-a="sysave">Salva e sincronizza</button></div>
  <p class="muted" style="font-size:14px">${syncCfg() ? ((S.sync.err ? '⚠️ Ultimo tentativo non riuscito: ' + esc(S.sync.err) + '. ' : '') + (S.sync.last ? '✅ Ultima sincronizzazione: ' + new Date(S.sync.last).toLocaleString('it-IT') : 'Non ancora sincronizzato.')) : 'Non configurata: i progressi restano su questo dispositivo.'}</p></div>
  <div class="field"><label>Backup dei progressi</label><div class="row"><button class="btn ghost grow" data-a="export">Esporta</button><label class="btn ghost grow" style="text-align:center">Importa<input type="file" accept="application/json,.json" id="imp" hidden></label></div>
  <p class="muted" style="font-size:14px">I progressi sono salvati su questo dispositivo. Con Esporta/Importa li sposti su un altro iPhone o Mac.</p></div>
  ${SR ? '' : '<p class="muted" style="font-size:14px">Il riconoscimento vocale non è disponibile su questo browser: negli esercizi di pronuncia ti autovaluti.</p>'}`;
}

/* ---------- viste: intro lezione ---------- */
function vIntro(p) {
  const l = LESSONS[V.id], c = l.course, n = p.done[l.id] || 0, w = words(l), s = sents(l);
  const cast = l.st ? [...new Set(l.st.filter(x => x.who).map(x => x.who))] : [];
  return `<div class="wrap intro"><button class="link" data-a="home">‹ Percorso</button>
  <div class="hero" style="--c:${c.color}"><span class="ic">${l.ic}</span><div><small>${c.name} · Unità ${l.unit + 1}</small><h1>${esc(l.t)}</h1>${n ? `<small>👑 completata ${n} ${n === 1 ? 'volta' : 'volte'}</small>` : ''}</div></div>
  <div class="tip"><b>${l.st ? '🎧 La storia' : '💡 Da sapere'}</b><br>${esc(l.tip)}</div>
  ${cast.length ? `<h3>Personaggi</h3><p class="muted" style="margin-top:4px">${cast.map(esc).join(' · ')}</p>` : ''}
  ${w.length ? `<h3>Parole della lezione</h3><div class="list">${w.map(itemRow).join('')}</div>` : ''}
  ${s.length ? `<h3 style="margin-top:16px">Frasi</h3><div class="list">${s.map(itemRow).join('')}</div>` : ''}
  <button class="btn" style="--c:${c.color};margin-top:22px" data-a="start">${l.st ? (n ? 'Riascolta la storia' : 'Inizia la storia') : (n ? 'Ripeti la lezione' : 'Inizia la lezione')}</button></div>`;
}

/* ---------- storie ---------- */
function buildStory(l) {
  const cast = [...new Set(l.st.filter(x => x.who).map(x => x.who))];
  return l.st.map(x => {
    if (x.q) { const o = shuffle([x.a, ...x.d]); return { type: 'choose', kind: 'Domanda sulla storia', prompt: x.q, options: o.map(t => ({ label: t })), answer: o.indexOf(x.a), show: x.a }; }
    return { type: 'line', kind: 'Storia', who: x.who, en: x.en, it: x.it, audio: x.en, auto: true, voice: cast.indexOf(x.who) };
  });
}
function chat(upto) {
  const lines = [];
  for (let k = 0; k <= upto && k < L.q.length; k++) if (L.q[k].type === 'line') lines.push([k, L.q[k]]);
  return `<div class="chat">${lines.map(([k, e]) => `<div class="bub ${e.voice % 2 ? 'r' : ''} ${k === L.i ? 'cur' : 'old'}"><b>${esc(e.who)}</b><button class="btxt" data-a="tr" data-v="${k}">${esc(e.en)}</button>${L.tr.has(k) ? `<small>${esc(e.it)}</small>` : ''}<button class="spk2" data-a="sayv" data-v="${esc(e.en)}" data-w="${e.voice}" aria-label="Ascolta">🔊</button></div>`).join('')}</div>`;
}

/* ---------- test d'ingresso e test di unità ---------- */
const LEVELS = () => COURSES.filter(c => c.level).sort((a, b) => a.level - b.level);
function testItems(lessons, nG, nS, nW) {
  const ls = lessons.filter(l => !l.st), c = ls[0].course, ctx = ctxFor(c);
  const g = pick(ls.flatMap(grams), nG).map(gramEx);
  const s = pick(ls.flatMap(sents), nS).map((x, i) => sentEx(x, c.kids ? 'en2it' : (i % 2 ? 'type' : 'build'), ctx));
  const w = pick(ls.flatMap(words), nW).map((x, i) => wordEx(x, i % 2 ? 'en2it' : 'it2en', ctx));
  return shuffle([...g, ...s, ...w].filter(Boolean));
}
function startPlacement() {
  const lv = LEVELS();
  startSession('placement', testItems(lv[0].flat, 3, 1, 1), null, { test: true, levels: lv, li: 0, segGood: 0, passed: [] });
}
function startSkip(c, ui) {
  const u = c.units[ui];
  startSession('skip', testItems(u.lessons, 4, 3, 3), null, { test: true, skip: { cid: c.id, ui, t: u.t } });
}

/* ---------- sessione di lezione ---------- */
function startSession(mode, list, lesson, extra) {
  L = { mode, lesson, q: list.map(e => Object.assign({}, e)), i: 0, total: list.length, good: 0, miss: 0, t0: Date.now(), requeued: new Set(), tr: new Set(), story: !!(lesson && lesson.st) };
  Object.assign(L, extra || {});
  resetEx();
  go({ name: 'lesson' });
}
function resetEx() { Object.assign(L, { sel: null, chosen: [], typed: '', fb: null, m: { l: null, gone: [], err: null }, rec: null, heard: '', played: false }); }
const EX = () => L.q[L.i];

function vLesson(p) {
  const e = EX(), pc = Math.min(100, Math.round(L.good / L.total * 100));
  const h = p.heartsOn && L.mode === 'lesson' && !L.story ? `<span class="chip heart">❤️ ${hearts(p)}</span>` : '';
  const badge = L.mode === 'placement' ? `<span class="chip">🎯 ${esc(L.levels[L.li].name)}</span>` : L.mode === 'skip' ? `<span class="chip heart">${'❤️'.repeat(Math.max(0, 3 - L.miss))}</span>` : '';
  let body = `<div class="kind">${e.kind}</div>`;
  const sayBox = (txt, show) => `<div class="say"><button class="play" data-a="say" data-v="${esc(txt)}" aria-label="Ascolta">🔊</button><button class="slow" data-a="slow" data-v="${esc(txt)}" aria-label="Lento">🐢</button>${show ? `<span class="txt">${esc(show)}</span>` : ''}</div>`;
  if (L.story) body += chat(e.type === 'line' ? L.i : L.i - 1);
  if (e.type === 'line') {
    body += `<p class="muted center" style="font-size:14px">Tocca una frase per la traduzione</p>`;
  } else if (e.type === 'choose') {
    if (e.gap) body += `<h2>Completa la frase</h2><div class="gapq">${esc(e.q).replace('___', `<u>${L.sel != null ? esc(e.options[L.sel].label) : '&nbsp;'}</u>`)}</div>`;
    else body += `<h2>${esc(e.prompt)}</h2>${e.big ? `<div class="bigem">${e.big}</div>` : ''}${e.sub ? `<p class="muted center" style="margin-top:-8px">${esc(e.sub)}</p>` : ''}${e.audio ? sayBox(e.audio, e.text) : ''}`;
    body += `<div class="opts ${e.em ? 'em' : ''}">${e.options.map((o, i) => {
      let cl = L.sel === i ? 'sel' : '';
      if (L.fb) cl = i === e.answer ? 'good' : (L.sel === i ? 'wrong' : '');
      return `<button class="opt ${cl}" data-a="opt" data-v="${i}" ${L.fb ? 'disabled' : ''}>${esc(o.label)}</button>`;
    }).join('')}</div>`;
  } else if (e.type === 'bank') {
    body += `<h2>${esc(e.prompt)}</h2>${e.audio ? sayBox(e.audio) : ''}
      <div class="answer">${L.chosen.map((ti, pos) => `<button class="tok" data-a="unbank" data-v="${pos}" ${L.fb ? 'disabled' : ''}>${esc(e.tokens[ti])}</button>`).join('')}</div>
      <div class="bank">${e.tokens.map((t, i) => `<button class="tok ${L.chosen.includes(i) ? 'used' : ''}" data-a="bank" data-v="${i}" ${L.chosen.includes(i) || L.fb ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>`;
  } else if (e.type === 'match') {
    const cell = (side, i, label) => {
      const gone = L.m.gone.includes(i), on = side === 'l' && L.m.l === i, err = L.m.err && L.m.err[side] === i;
      return `<button class="opt ${gone ? 'gone' : ''} ${on ? 'sel' : ''} ${err ? 'wrong' : ''} ${side === 'r' && e.big ? 'big' : ''}" data-a="m${side}" data-v="${i}" ${gone ? 'disabled' : ''}>${esc(label)}</button>`;
    };
    body += `<h2>${esc(e.prompt)}</h2><div class="match"><div class="col">${e.pairs.map((x, i) => cell('l', i, x.en)).join('')}</div><div class="col">${e.rorder.map(i => cell('r', i, e.pairs[i].r)).join('')}</div></div>`;
  } else if (e.type === 'type') {
    body += `<h2>${esc(e.prompt)}</h2><textarea id="typed" rows="3" autocapitalize="sentences" autocomplete="off" spellcheck="false" placeholder="Scrivi in inglese" ${L.fb ? 'disabled' : ''}>${esc(L.typed)}</textarea>`;
  } else if (e.type === 'speak') {
    body += `<h2>${esc(e.prompt)}</h2>${sayBox(e.en, e.en)}<p class="muted">${esc(e.it)}</p>`;
    if (SR && L.rec !== 'err') body += `<button class="mic ${L.rec === 'on' ? 'on' : ''}" data-a="mic" ${L.fb ? 'disabled' : ''} aria-label="Parla">🎤</button><p class="center muted">${L.rec === 'on' ? 'Ti ascolto… (tocca di nuovo per fermare)' : L.recMsg ? esc(L.recMsg) : L.heard ? 'Ho sentito: «' + esc(L.heard) + '»' : 'Tocca il microfono e leggi la frase'}</p>`;
    else body += `<div class="card center"><p style="margin:0">Ascolta, poi ripeti la frase ad alta voce.</p>${L.rec === 'err' && L.recMsg ? `<p class="muted" style="font-size:14px;margin:8px 0 0">${esc(L.recMsg)}</p>` : ''}</div>`;
  }
  let foot;
  if (e.type === 'line') {
    foot = `<footer class="lfoot"><div class="in"><button class="btn" data-a="lineok">Continua</button></div></footer>`;
  } else if (L.fb) {
    foot = `<footer class="lfoot ${L.fb.ok ? 'ok' : 'bad'}"><div class="in"><div class="fb"><h3>${L.fb.ok ? pick(['Ottimo!', 'Perfetto!', 'Bravo!', 'Esatto!', 'Great job!'], 1)[0] : 'Risposta corretta:'}</h3>${L.fb.ok && !L.fb.note ? '' : `<p>${esc(L.fb.note || e.show)}</p>`}${e.tip ? `<small>💡 ${esc(e.tip)}</small>` : ''}</div><button class="btn ${L.fb.ok ? 'ok' : 'bad'}" data-a="next">Continua</button></div></footer>`;
  } else if (e.type === 'speak' && (!SR || L.rec === 'err')) {
    foot = `<footer class="lfoot"><div class="in"><button class="btn" data-a="selfok">L'ho detto ✔︎</button></div></footer>`;
  } else if (e.type === 'speak' || e.type === 'match') {
    foot = `<footer class="lfoot"><div class="in"><button class="skip" data-a="skip">${e.type === 'speak' ? 'Non posso parlare ora' : 'Salta'}</button></div></footer>`;
  } else {
    const can = e.type === 'choose' ? L.sel != null : e.type === 'bank' ? L.chosen.length > 0 : L.typed.trim().length > 0;
    foot = `<footer class="lfoot"><div class="in">${e.audio && e.auto && !L.test ? '<button class="skip" data-a="skip">Non posso ascoltare ora</button>' : ''}<button class="btn" id="checkb" data-a="check" ${can ? '' : 'disabled'}>Controlla</button></div></footer>`;
  }
  return `<div class="lesson"><div class="lbar"><button class="x" data-a="quit" aria-label="Esci">✕</button><div class="prog"><i style="width:${pc}%"></i></div>${h}${badge}</div><section class="ex">${body}</section>${foot}</div>`;
}
function afterLesson() {
  const e = EX();
  if (e && e.audio && e.auto && !L.played) { L.played = true; say(e.audio, false, e.voice); }
  if (L.story) { const c = $('.bub.cur') || $('.opts'); if (c) c.scrollIntoView({ block: 'center' }); }
  const ta = $('#typed');
  if (ta && !L.fb) { ta.focus(); ta.oninput = () => { L.typed = ta.value; const b = $('#checkb'); if (b) b.disabled = !ta.value.trim(); }; ta.onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); if (ta.value.trim()) check(); } }; }
}
function check() {
  const e = EX(); let ok = false, note = '';
  if (e.type === 'choose') ok = L.sel === e.answer;
  else if (e.type === 'bank') ok = norm(L.chosen.map(i => e.tokens[i]).join(' ')) === norm(e.answer);
  else if (e.type === 'type') {
    const a = norm(L.typed), b = norm(e.answer);
    if (a === b) ok = true;
    else if (lev(a, b) <= Math.max(1, Math.floor(b.length / 12))) { ok = true; note = 'Quasi perfetto! Attenzione all\'ortografia: ' + e.answer; }
  }
  resolve(ok, note);
}
function resolve(ok, note) {
  const p = P(), e = EX();
  L.fb = { ok, note };
  if (ok) {
    L.good++; tone(SFX.ok);
    if (!L.test && (L.mode !== 'lesson' || (e.key && p.srs[e.key]))) markRight(p, e.key);
  } else {
    L.miss++; tone(SFX.bad);
    if (L.mode === 'lesson' && !L.story) loseHeart(p);
    if (!L.test) markWrong(p, e.key);
    if (!L.test && !L.story && !L.requeued.has(L.i)) { L.requeued.add(L.q.length); L.q.push(Object.assign({}, e)); }
  }
  if (e.full) say(e.full); else if (e.type === 'bank' || e.type === 'type') say(e.answer);
  save(); render();
}
function next() {
  const p = P();
  if (L.mode === 'lesson' && !L.story && p.heartsOn && hearts(p) <= 0) return finish(true);
  if (L.mode === 'skip' && L.miss > 2) return finishSkip(false);
  L.i++; L.heard = ''; if (L.rec !== 'err') { L.rec = null; L.recMsg = ''; }
  if (L.mode === 'placement' && L.i >= L.q.length) {
    const ok = L.good - L.segGood >= 4;
    if (ok) L.passed.push(L.levels[L.li].id);
    if (ok && L.li < L.levels.length - 1) {
      L.li++; L.segGood = L.good;
      const seg = testItems(L.levels[L.li].flat, 3, 1, 1);
      L.q.push(...seg); L.total += seg.length;
    } else return finishPlacement();
  }
  if (L.i >= L.q.length) return L.mode === 'skip' ? finishSkip(true) : finish(false);
  resetEx(); render(); scrollTo(0, 0);
}
function addXp(p, xp) {
  const t = today(); let up = false;
  p.daily[t] = (p.daily[t] || 0) + xp; p.xp += xp;
  if (p.last !== t) { up = true; p.streak = p.last === addDays(t, -1) ? p.streak + 1 : 1; p.last = t; }
  return up;
}
function finish(failed) {
  const p = P();
  let xp = 0, streakUp = false;
  if (!failed) {
    xp = L.mode === 'lesson' ? 10 + (L.miss === 0 ? 5 : 0) : 8 + (L.miss === 0 ? 2 : 0);
    streakUp = addXp(p, xp); p.lessons++;
    if (L.mode === 'lesson') p.done[L.lesson.id] = (p.done[L.lesson.id] || 0) + 1;
    else if (p.heartsOn) { hearts(p); if (p.hearts < MAXH) p.hearts++; }
    tone(SFX.done);
  }
  const answered = L.good + L.miss;
  V = { name: 'result', tab: V.tab, kind: L.story ? 'story' : L.mode, failed, xp, streakUp, acc: answered ? Math.round(L.good / answered * 100) : 100, secs: Math.round((Date.now() - L.t0) / 1000) };
  save(); render(); scrollTo(0, 0); syncNow();
}
function finishSkip(ok) {
  const p = P(), c = course(L.skip.cid);
  let streakUp = false;
  if (ok) {
    c.units[L.skip.ui].lessons.forEach(l => { if (!p.done[l.id]) p.done[l.id] = 1; });
    streakUp = addXp(p, 20); tone(SFX.done);
  } else tone(SFX.bad);
  V = { name: 'result', tab: 'path', kind: 'skip', ok, unit: L.skip.t, streakUp, xp: ok ? 20 : 0 };
  save(); render(); scrollTo(0, 0); syncNow();
}
function finishPlacement() {
  const p = P(), lv = L.levels, passed = L.passed;
  passed.forEach(id => course(id).flat.forEach(l => { if (!p.done[l.id]) p.done[l.id] = 1; }));
  const nx = lv.find(c => !passed.includes(c.id)) || lv[lv.length - 1];
  p.course = nx.id; if (!p.courses.includes(nx.id)) p.courses.push(nx.id);
  p.placed = true;
  const streakUp = addXp(p, 10); tone(SFX.done);
  V = { name: 'result', tab: 'path', kind: 'placement', level: nx, passed: passed.map(id => course(id).name), all: passed.length === lv.length, streakUp, xp: 10 };
  save(); render(); scrollTo(0, 0); syncNow();
}
function vResult(p) {
  const r = V;
  if (r.kind === 'placement') return `<div class="wrap res"><div class="big">🎯</div><h1>Parti dal livello ${esc(r.level.name)}</h1>
    <p class="muted">${r.all ? 'Hai superato tutti i livelli disponibili: complimenti!' : r.passed.length ? `Hai superato ${r.passed.map(esc).join(', ')}: quelle lezioni sono già sbloccate e puoi ripassarle quando vuoi.` : 'Si parte dalle basi: in poche settimane vedrai i progressi.'}</p>
    <div class="hero" style="--c:${r.level.color};text-align:left"><span class="ic">📘</span><div><small>Il tuo percorso</small><h1>${esc(r.level.name)} · ${esc(r.level.age)}</h1></div></div>
    <button class="btn" data-a="home">Inizia</button></div>`;
  if (r.kind === 'skip') return r.ok
    ? `<div class="wrap res"><div class="big">⏩</div><h1>Unità superata!</h1><p class="muted">«${esc(r.unit)}» è completata. Puoi passare all'unità successiva o ripetere le lezioni quando vuoi.</p><div class="stats"><div class="stat"><b class="bolt">+${r.xp}</b><small>XP</small></div><div class="stat"><b>🔥 ${p.streak}</b><small>serie</small></div><div class="stat"><b>✅</b><small>sbloccata</small></div></div><button class="btn" data-a="home">Continua</button></div>`
    : `<div class="wrap res"><div class="big">📚</div><h1>Non ancora</h1><p class="muted">Hai fatto più di 2 errori. Nessun problema: fai le lezioni dell'unità «${esc(r.unit)}» e riprova più avanti.</p><button class="btn" data-a="home">Torna al percorso</button></div>`;
  const m = Math.floor(r.secs / 60), s = r.secs % 60;
  if (r.failed) return `<div class="wrap res"><div class="big">💔</div><h1>Cuori finiti</h1><p class="muted">Niente paura: fai un ripasso per recuperare un cuore, oppure aspetta (se ne ricarica uno ogni 30 minuti).</p><div style="display:grid;gap:12px;margin-top:26px"><button class="btn" data-a="practice">Allenati e recupera</button><button class="btn ghost" data-a="home">Torna al percorso</button></div></div>`;
  const goalHit = xpToday(p) >= p.goal && xpToday(p) - r.xp < p.goal;
  const title = { lesson: 'Lezione completata!', story: 'Storia completata!' }[r.kind] || 'Ripasso completato!';
  return `<div class="wrap res"><div class="big">${r.acc === 100 ? '🏆' : '⭐'}</div><h1>${title}</h1>
  <p class="muted">${r.streakUp ? `🔥 Serie di ${p.streak} ${p.streak === 1 ? 'giorno' : 'giorni'}!` : r.acc === 100 ? 'Zero errori, complimenti!' : 'Continua così.'}${goalHit ? ' Obiettivo di oggi raggiunto! 🎉' : ''}</p>
  <div class="stats"><div class="stat"><b class="bolt">+${r.xp}</b><small>XP</small></div><div class="stat"><b style="color:var(--ok)">${r.acc}%</b><small>precisione</small></div><div class="stat"><b>${m}:${z(s)}</b><small>tempo</small></div></div>
  <button class="btn" data-a="home">Continua</button></div>`;
}

/* ---------- modali ---------- */
function openModal(html) { modal.innerHTML = `<div class="sheet" role="dialog">${html}</div>`; }
function closeModal() { modal.innerHTML = ''; }
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

/* ---------- azioni ---------- */
function act(a, v, el) {
  const p = P();
  switch (a) {
    case 'pick': S.cur = v; save(); go({ name: 'home', tab: 'path' }); break;
    case 'profiles': closeModal(); S.cur = null; save(); go({ name: 'profiles' }); break;
    case 'home': closeModal(); L = null; go({ name: 'home' }); break;
    case 'tab': go({ name: 'home', tab: v }); break;
    case 'newp': go({ name: 'edit', pid: null, back: 'profiles', draft: { name: '', av: AVATARS[Math.floor(Math.random() * AVATARS.length)], course: 'a1', goal: 20, heartsOn: true } }); break;
    case 'editp': go({ name: 'edit', pid: p.id, back: 'home', draft: { name: p.name, av: p.av, photo: p.photo || '', course: p.course, goal: p.goal, heartsOn: p.heartsOn } }); break;
    case 'nophoto': V.draft.name = $('#pname').value; V.draft.photo = ''; render(); break;
    case 'dav': case 'dcourse': case 'dgoal': case 'dhearts': {
      const d = V.draft; d.name = $('#pname').value;
      if (a === 'dav') { d.av = v; d.photo = ''; }
      if (a === 'dcourse') { d.course = v; if (!V.pid) { d.heartsOn = !['junior', 'school'].includes(v); d.goal = v === 'junior' ? 10 : d.goal; } }
      if (a === 'dgoal') d.goal = +v;
      if (a === 'dhearts') d.heartsOn = v === '1';
      render(); break;
    }
    case 'savep': {
      const d = V.draft; d.name = $('#pname').value.trim() || 'Studente';
      if (V.pid) {
        const q = S.profiles.find(x => x.id === V.pid);
        Object.assign(q, { name: d.name, av: d.av, photo: d.photo || '', goal: d.goal, heartsOn: d.heartsOn, course: d.course, metaAt: Date.now() });
        if (!q.courses.includes(d.course)) q.courses.push(d.course);
        save(); go({ name: 'home', tab: 'me' }); syncNow();
      } else {
        const q = newProfile(d.name, d.av, d.course); q.goal = d.goal; q.heartsOn = d.heartsOn; q.photo = d.photo || ''; q.metaAt = Date.now();
        S.profiles.push(q); S.cur = q.id; save(); go({ name: 'home', tab: 'path' });
        if (!course(q.course).kids) act('placeask');
      }
      break;
    }
    case 'delp':
      openModal(`<h2>Eliminare ${esc(p ? p.name : 'il profilo')}?</h2><p class="muted">Tutti i progressi di questo profilo verranno cancellati e non si potranno recuperare.</p><div style="display:grid;gap:10px;margin-top:16px"><button class="btn bad" data-a="delok">Elimina</button><button class="btn ghost" data-a="close">Annulla</button></div>`);
      break;
    case 'delok': S.deleted = [...(S.deleted || []), V.pid]; S.profiles = S.profiles.filter(x => x.id !== V.pid); S.cur = null; closeModal(); save(); go({ name: 'profiles' }); break;
    case 'close': closeModal(); break;
    case 'pickcourse':
      openModal(`<h2>Scegli il percorso</h2><button class="btn ghost" style="margin-bottom:14px" data-a="placeask">🎯 Non sai il tuo livello? Fai il test</button><div class="courses">${COURSES.map(c => {
        const n = c.flat.filter(l => p.done[l.id]).length;
        return `<button class="cbtn ${c.id === p.course ? 'on' : ''}" style="--c:${c.color}" data-a="setcourse" data-v="${c.id}"><i></i><span class="grow"><b>${c.name} · ${c.age}</b><small>${c.desc}</small></span><small>${n}/${c.flat.length}</small></button>`;
      }).join('')}</div>`);
      break;
    case 'setcourse': p.course = v; if (!p.courses.includes(v)) p.courses.push(v); save(); closeModal(); go({ name: 'home', tab: 'path' }); break;
    case 'guide': {
      const u = course(p.course).units[+v];
      openModal(`<h2>📖 ${u.t}</h2>${u.lessons.map(l => `<div class="tip"><b>${l.ic} ${l.t}</b><br>${esc(l.tip)}</div>`).join('')}<button class="btn ghost" data-a="close">Chiudi</button>`);
      break;
    }
    case 'open': {
      const c = course(p.course), i = c.flat.findIndex(l => l.id === v);
      if (!unlocked(p, c, i)) { openModal(`<h2>🔒 Lezione bloccata</h2><p class="muted">Completa prima la lezione «${esc(c.flat[i - 1].t)}».</p><button class="btn" data-a="close">Ok</button>`); break; }
      go({ name: 'intro', id: v }); break;
    }
    case 'start': {
      if (p.heartsOn && hearts(p) <= 0) { openModal(`<h2>💔 Cuori finiti</h2><p class="muted">Fai un allenamento per recuperare un cuore, o aspetta: se ne ricarica uno ogni 30 minuti.</p><div style="display:grid;gap:10px"><button class="btn" data-a="practice">Allenati</button><button class="btn ghost" data-a="close">Chiudi</button></div>`); break; }
      const l = LESSONS[V.id]; startSession('lesson', buildLesson(l), l); break;
    }
    case 'review': {
      const items = shuffle(dueItems(p)).slice(0, 10);
      if (items.length) { closeModal(); startSession('review', items.map(exForItem).filter(Boolean)); }
      break;
    }
    case 'practice': {
      closeModal();
      const ls = Object.keys(p.done).map(id => LESSONS[id]).filter(Boolean);
      if (!ls.length) { go({ name: 'home', tab: 'path' }); break; }
      const all = ls.flatMap(l => [...words(l), ...sents(l), ...grams(l)]);
      startSession('practice', pick(all, 10).map(exForItem).filter(Boolean)); break;
    }
    case 'quit': stopRec();
      openModal(`<h2>Vuoi uscire?</h2><p class="muted">Perderai i progressi di questa lezione.</p><div style="display:grid;gap:10px;margin-top:16px"><button class="btn" data-a="close">Continua a studiare</button><button class="btn ghost danger" data-a="home">Esci</button></div>`);
      break;
    case 'say': say(v); break;
    case 'sayv': say(v, false, +el.dataset.w); break;
    case 'tr': { const k = +v; L.tr.has(k) ? L.tr.delete(k) : L.tr.add(k); render(); break; }
    case 'lineok': L.good++; next(); break;
    case 'placeask':
      openModal(`<h2>🎯 Test d'ingresso</h2><p class="muted">Circa 5 minuti. Si parte da domande facili (A1) e si sale di livello finché rispondi bene a 4 domande su 5. Alla fine ti indico da dove partire e sblocco i livelli che conosci già.</p><div style="display:grid;gap:10px;margin-top:16px"><button class="btn" data-a="placement">Inizia il test</button><button class="btn ghost" data-a="close">Non ora</button></div>`);
      break;
    case 'placement': closeModal(); startPlacement(); break;
    case 'skipask': {
      const u = course(p.course).units[+v];
      openModal(`<h2>⏩ Salta l'unità</h2><p class="muted">Test di 10 domande su «${esc(u.t)}». Se fai al massimo 2 errori l'unità viene completata e passi alla successiva.</p><div style="display:grid;gap:10px;margin-top:16px"><button class="btn" data-a="skipgo" data-v="${v}">Inizia il test</button><button class="btn ghost" data-a="close">Annulla</button></div>`);
      break;
    }
    case 'skipgo': closeModal(); startSkip(course(p.course), +v); break;
    case 'slow': say(v, true); break;
    case 'opt': if (!L.fb) { L.sel = +v; const o = EX().options[+v]; if (o.speak) say(o.speak); render(); } break;
    case 'bank': if (!L.fb) { const e = EX(); L.chosen.push(+v); say(e.tokens[+v]); render(); } break;
    case 'unbank': if (!L.fb) { L.chosen.splice(+v, 1); render(); } break;
    case 'ml': { const e = EX(); L.m.l = +v; L.m.err = null; say(e.pairs[+v].en); render(); break; }
    case 'mr': {
      const e = EX(), i = +v;
      if (L.m.l == null) break;
      if (L.m.l === i) { L.m.gone.push(i); L.m.l = null; L.m.err = null; tone([[700, .08]]); if (L.m.gone.length === e.pairs.length) { resolve(true, ''); break; } }
      else { L.m.err = { l: L.m.l, r: i }; L.m.l = null; L.miss++; tone([[200, .15]]); }
      render(); break;
    }
    case 'check': check(); break;
    case 'next': stopRec(); next(); break;
    case 'skip': stopRec(); L.rec = null; L.fb = { ok: true, note: 'Esercizio saltato. ' + (EX().show || '') }; L.good++; render(); break;
    case 'selfok': resolve(true, ''); break;
    case 'mic': listen(); break;
    case 'accent': S.settings.accent = v; save(); render(); say('Hello! How are you today?'); break;
    case 'sfx': S.settings.sfx = v === '1'; save(); render(); tone(SFX.ok); break;
    case 'export': exportData(); break;
    case 'updcheck': checkUpdates(); break;
    case 'updapply': applyUpdate(); break;
    case 'sygen': { const a = 'abcdefghjkmnpqrstuvwxyz23456789'; let c = 'fam-'; const r = crypto.getRandomValues(new Uint32Array(16)); r.forEach(x => c += a[x % a.length]); $('#sycode').value = c; break; }
    case 'sysave': {
      S.sync = Object.assign(S.sync || {}, { url: $('#syurl').value.trim(), key: $('#sykey').value.trim(), code: $('#sycode').value.trim(), err: '' });
      save(); render(); syncNow(true); break;
    }
  }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b || b.disabled) return;
  act(b.dataset.a, b.dataset.v, b);
});
document.addEventListener('change', e => {
  if (e.target.id === 'imp') importData(e.target.files[0]);
  if (e.target.id === 'avfile' && e.target.files[0]) loadPhoto(e.target.files[0]);
});
// ritaglia la foto al centro, la rimpicciolisce a 200×200 e la salva nel profilo
function loadPhoto(file) {
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => {
    const n = 200, c = document.createElement('canvas'); c.width = c.height = n;
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    c.getContext('2d').drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, n, n);
    URL.revokeObjectURL(url);
    if (V.name === 'edit') { V.draft.name = $('#pname').value; V.draft.photo = c.toDataURL('image/jpeg', 0.82); render(); }
  };
  img.onerror = () => { URL.revokeObjectURL(url); openModal(`<h2>Foto non leggibile</h2><p class="muted">Prova con un'altra immagine (JPEG o PNG).</p><button class="btn" data-a="close">Ok</button>`); };
  img.src = url;
}

let REC = null, recWatch = null, srFails = 0;
function stopRec() {
  clearTimeout(recWatch);
  if (REC) { const r = REC; REC = null; try { r.onresult = r.onerror = r.onend = null; r.abort(); } catch (e) {} }
  try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch (e) {}
}
function listen() {
  const e = EX();
  if (REC) { stopRec(); L.rec = null; render(); return; } // secondo tocco: smette di ascoltare
  try {
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (x) {}
    try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch (x) {}
    const r = new SR(); REC = r;
    r.lang = S.settings.accent; r.interimResults = true; r.maxAlternatives = 3; r.continuous = false;
    L.rec = 'on'; L.heard = ''; L.recMsg = ''; render();
    let done = false, alts = [];
    const finish = () => {
      if (done) return; done = true; stopRec(); L.rec = null;
      if (!alts.length || !alts[0].trim()) { fail('Non ho sentito niente. Tocca di nuovo il microfono e parla vicino al telefono.'); return; }
      srFails = 0; L.heard = alts[0];
      const best = Math.max(...alts.map(t => overlap(t, e.en)));
      resolve(best >= 0.7, best >= 0.7 ? '' : 'Ho sentito «' + alts[0] + '». Riprova la prossima volta: ' + e.en);
    };
    const fail = msg => {
      done = true; stopRec(); srFails++;
      // dopo due tentativi a vuoto si passa all'autovalutazione, per non restare bloccati
      if (srFails >= 2) { L.rec = 'err'; L.recMsg = 'Il riconoscimento vocale non risponde su questo dispositivo: ascolta, ripeti ad alta voce e conferma.'; }
      else { L.rec = null; L.recMsg = msg; }
      render();
    };
    r.onresult = ev => {
      const res = ev.results[ev.results.length - 1];
      alts = Array.from(res).map(a => a.transcript);
      L.heard = alts[0];
      if (res.isFinal) finish(); else { const h = document.querySelector('.mic + p'); if (h) h.textContent = 'Ti ascolto… «' + alts[0] + '»'; }
    };
    r.onerror = ev => {
      if (done) return;
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') { done = true; stopRec(); L.rec = 'err'; L.recMsg = 'Microfono non consentito: puoi abilitarlo nelle impostazioni del dispositivo.'; render(); }
      else if (ev.error === 'no-speech' || ev.error === 'aborted') fail('Non ho sentito niente. Tocca di nuovo il microfono e parla vicino al telefono.');
      else fail('Il microfono non ha funzionato (' + ev.error + '). Riprova.');
    };
    r.onend = () => { if (!done) finish(); };
    // se dopo 8 secondi non arriva niente, ci si ferma da soli
    recWatch = setTimeout(() => { if (!done) { if (alts.length) finish(); else fail('Non ho sentito niente. Tocca di nuovo il microfono e parla vicino al telefono.'); } }, 8000);
    r.start();
  } catch (err) { stopRec(); L.rec = 'err'; L.recMsg = 'Microfono non disponibile.'; render(); }
}

function exportData() {
  const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'engly-backup-' + today() + '.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function importData(file) {
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const j = JSON.parse(r.result);
      if (!j || !Array.isArray(j.profiles)) throw new Error('formato');
      S = j; S.cur = null; save(); go({ name: 'profiles' });
      openModal(`<h2>✅ Backup importato</h2><p class="muted">${j.profiles.length} profili caricati.</p><button class="btn" data-a="close">Ok</button>`);
    } catch (e) { openModal(`<h2>File non valido</h2><p class="muted">Scegli un file di backup esportato da Engly.</p><button class="btn" data-a="close">Ok</button>`); }
  };
  r.readAsText(file);
}

/* ---------- sincronizzazione con Supabase (facoltativa) ---------- */
const SYNC_TABLE = 'family_english';
function syncCfg() { const c = S.sync || {}; return c.url && c.key && c.code ? c : null; }
function mergeProfile(a, b) {
  // a e b sono lo stesso profilo su due dispositivi: si tiene il meglio di entrambi
  const newer = (b.updated || 0) > (a.updated || 0) ? b : a, older = newer === a ? b : a;
  const m = JSON.parse(JSON.stringify(newer));
  for (const k in older.done || {}) m.done[k] = Math.max(m.done[k] || 0, older.done[k]);
  for (const d in older.daily || {}) m.daily[d] = Math.max(m.daily[d] || 0, older.daily[d]);
  m.xp = Math.max(a.xp || 0, b.xp || 0); m.lessons = Math.max(a.lessons || 0, b.lessons || 0);
  if ((older.last || '') > (m.last || '')) { m.last = older.last; m.streak = older.streak; }
  m.courses = [...new Set([...(a.courses || []), ...(b.courses || [])])];
  // nome, avatar e foto: vince l'ultima modifica fatta da "Modifica profilo", non l'ultimo utilizzo
  const ts = (p, k) => p.at && p.at[k] != null ? p.at[k] : (k === 'course' ? 0 : (p.metaAt || 0));
  m.at = {};
  PFIELDS.forEach(k => { const ta = ts(a, k), tb = ts(b, k); if (ta !== tb) m[k] = (tb > ta ? b : a)[k]; m.at[k] = Math.max(ta, tb); });
  m.metaAt = Math.max(a.metaAt || 0, b.metaAt || 0);
  if (!m.courses.includes(m.course)) m.courses.push(m.course);
  return m;
}
function mergeState(remote) {
  if (!remote || !Array.isArray(remote.profiles)) return;
  // stesso nome su dispositivi diversi = stesso profilo (es. "Marco" creato su iPhone e su Mac)
  const key = p => String(p.name || '').trim().toLowerCase();
  const rByName = {}; remote.profiles.forEach(r => { rByName[key(r)] = r.id; });
  S.profiles.forEach(p => {
    const rid = rByName[key(p)];
    if (rid && rid !== p.id && !remote.profiles.some(r => r.id === p.id)) { if (S.cur === p.id) S.cur = rid; p.id = rid; }
  });
  const del = new Set([...(S.deleted || []), ...(remote.deleted || [])]);
  const by = {};
  [...remote.profiles, ...S.profiles].forEach(p => { if (del.has(p.id)) return; by[p.id] = by[p.id] ? mergeProfile(by[p.id], p) : p; });
  const order = [...new Set([...S.profiles.map(p => p.id), ...remote.profiles.map(p => p.id)])];
  S.profiles = order.filter(id => by[id]).map(id => by[id]);
  S.deleted = [...del];
  if (S.cur && !by[S.cur]) S.cur = null;
}
var syncing = false;
async function syncErr(r) {
  let j = {}; try { j = await r.json(); } catch (e) {}
  const m = String(j.message || '');
  if (j.code === '42501' || /permission denied/i.test(m)) return 'la tabella esiste ma manca il permesso di accesso (esegui il codice SQL aggiornato di SUPABASE.md)';
  if (j.code === 'PGRST205' || j.code === '42P01' || /could not find the table|does not exist/i.test(m)) return 'tabella family_english non trovata (esegui il codice SQL di SUPABASE.md)';
  if (r.status === 401 || /api key/i.test(m)) return 'chiave non valida (ricopiala da Supabase)';
  return 'errore ' + r.status + (m ? ': ' + m : '');
}
var syncTimer = null, syncPending = false, lastSync = 0;
// ogni modifica salvata viene inviata dopo qualche secondo (le modifiche ravvicinate partono insieme)
function syncSoon() { if (!syncCfg()) return; clearTimeout(syncTimer); syncTimer = setTimeout(() => syncNow(), 3000); }
async function syncNow(manual) {
  const c = syncCfg(); if (!c) return;
  if (syncing) { syncPending = true; return; }
  // durante una lezione o la modifica del profilo si aspetta: la sincronizzazione parte appena si esce
  if (!manual && (V.name === 'lesson' || V.name === 'edit')) { syncPending = true; return; }
  syncing = true; syncPending = false; lastSync = Date.now();
  const before = JSON.stringify(S.profiles) + (S.sync.err || '');
  const base = c.url.replace(/\/+$/, '') + '/rest/v1/' + SYNC_TABLE;
  const h = { apikey: c.key, 'Content-Type': 'application/json' }; if (/^eyJ/.test(c.key)) h.Authorization = 'Bearer ' + c.key;
  try {
    const r = await fetch(base + '?id=eq.' + encodeURIComponent(c.code) + '&select=data', { headers: h });
    if (!r.ok) throw new Error(await syncErr(r));
    const rows = await r.json();
    if (rows[0]) { mergeState(rows[0].data); snapProfiles(); }
    const body = JSON.stringify({ id: c.code, data: { v: 1, profiles: S.profiles, deleted: S.deleted || [] }, updated_at: new Date().toISOString() });
    const w = await fetch(base + '?on_conflict=id', { method: 'POST', headers: Object.assign({ Prefer: 'resolution=merge-duplicates,return=minimal' }, h), body });
    if (!w.ok) throw new Error(await syncErr(w));
    S.sync.last = Date.now(); S.sync.err = '';
  } catch (e) { S.sync.err = navigator.onLine === false ? 'sei offline' : String(e.message || e); }
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  syncing = false;
  // si ridisegna solo se è cambiato qualcosa, e mai mentre si sta scrivendo in un campo
  const changed = JSON.stringify(S.profiles) + (S.sync.err || '') !== before;
  const typing = document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
  if ((manual || changed) && !typing && V.name !== 'lesson' && V.name !== 'edit') render();
  if (syncPending) syncSoon();
}
addEventListener('online', () => syncNow());
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') syncNow(); });
// sul Mac la finestra resta aperta: si sincronizza anche quando torna in primo piano
addEventListener('focus', () => { if (Date.now() - lastSync > 10000) syncNow(); });
// mentre l'app è aperta controlla le novità degli altri dispositivi ogni 30 secondi
setInterval(() => { if (document.visibilityState === 'visible' && navigator.onLine !== false && Date.now() - lastSync > 30000) syncNow(); }, 5000);
setTimeout(() => syncNow(), 800);

/* ---------- aggiornamenti dell'app ---------- */
const APP_VERSION = '1.2.7';
const UPD_MSG = { checking: 'Controllo in corso…', none: 'Hai già l\'ultima versione.', ready: 'È disponibile una nuova versione.', error: 'Controllo non riuscito, riprova più tardi.', offline: 'Sei offline: riprova quando sei connesso.', unsupported: 'Gli aggiornamenti si gestiscono dall\'app installata da GitHub Pages.' };
let swReg = null;
const upd = { state: 'idle' };
const refreshUpd = () => { if (V.name === 'profiles' || (V.name === 'home' && V.tab === 'me')) render(); };
async function initSW() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') { upd.state = 'unsupported'; return; }
  try {
    swReg = await navigator.serviceWorker.register('sw.js');
    const watch = w => w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) { upd.state = 'ready'; refreshUpd(); } });
    if (swReg.waiting && navigator.serviceWorker.controller) { upd.state = 'ready'; refreshUpd(); }
    watch(swReg.installing);
    swReg.addEventListener('updatefound', () => watch(swReg.installing));
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded && upd.applying) { reloaded = true; location.reload(); } });
    swReg.update().catch(() => {});
  } catch (e) { upd.state = 'unsupported'; refreshUpd(); }
}
async function checkUpdates() {
  if (!swReg) { upd.state = 'unsupported'; refreshUpd(); return; }
  if (upd.state === 'ready') return;
  upd.state = 'checking'; refreshUpd();
  try {
    await swReg.update();
    for (let i = 0; i < 40 && swReg.installing; i++) await new Promise(r => setTimeout(r, 250));
    upd.state = swReg.waiting ? 'ready' : 'none';
  } catch (e) { upd.state = navigator.onLine === false ? 'offline' : 'error'; }
  refreshUpd();
}
function applyUpdate() {
  if (swReg && swReg.waiting) { upd.applying = true; swReg.waiting.postMessage('skip'); }
  else location.reload();
}
initSW();

if (location.hash === '#test') window.__fe = { ex: () => L && L.q[L.i], build: id => buildLesson(LESSONS[id]), ids: () => Object.keys(LESSONS), course: id => LESSONS[id].course.id, open: (cid, id) => { P().course = cid; go({ name: 'intro', id }); }, home: () => { closeModal(); L = null; go({ name: 'home' }); } };
render();
})();
