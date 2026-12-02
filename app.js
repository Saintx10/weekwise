/* =====================================================================
   WEEKWISE 3 — learn it, glance it, test it. Offline, on your device.
   ===================================================================== */
(() => {
"use strict";
const VERSION = "3.3.0";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const H = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const BASE = () => { const b = document.baseURI; return b.slice(0, b.lastIndexOf("/") + 1); };
const NATIVE = () => !!(window.WWCap && window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) || !!window.WW_FORCE_NATIVE;
const DAY = 864e5;
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
const dayKey = (t = today()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const arr = x => Array.isArray(x) ? x : x ? [x] : [];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");

/* ---------- icons ---------- */
const sv = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  today: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  books: sv('<path d="M4 19V5a1 1 0 0 1 1-1h4v16H5a1 1 0 0 1-1-1z"/><path d="M9 4h4v16H9z"/><path d="m14.5 5.2 3.8-1 3.2 14.4-3.8 1z"/>'),
  glance: sv('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  me: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
  back: sv('<path d="M15 18l-6-6 6-6"/>'),
  next: sv('<path d="M9 6l6 6-6 6"/>'),
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  bulb: sv('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
  eye: sv('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  gear: sv('<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3.5"/>'),
  flask: sv('<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>'),
  lock: sv('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
  q: sv('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>'),
  quiz: sv('<path d="M9 11l2 2 4-4"/><rect x="3" y="4" width="18" height="16" rx="3"/>'),
  pdf: sv('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M12 11v6M9.5 14.5 12 17l2.5-2.5"/>'),
  cards: sv('<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h11a3 3 0 0 1 3 3v11"/>'),
  pen: sv('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
  redo: sv('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
  cal: sv('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  target: sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'),
  key: sv('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>'),
  spark: sv('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>')
};

/* ---------- storage (IndexedDB key/value, memory fallback) ---------- */
const DB = (() => {
  let dbp = null;
  const open = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open("weekwise", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction("kv", mode); const out = fn(t.objectStore("kv")); t.oncomplete = () => res(out && "result" in out ? out.result : undefined); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error("Storage blocked")); }); };
  const idb = { get: k => tx("readonly", s => s.get(k)), set: (k, v) => tx("readwrite", s => s.put(v, k)), del: k => tx("readwrite", s => s.delete(k)) };
  const mem = new Map(); let useMem = false;
  const wrap = n => async (...a) => { if (!useMem) { try { return await idb[n](...a); } catch (e) { useMem = true; } } if (n === "get") return mem.get(a[0]); if (n === "set") return void mem.set(a[0], a[1]); mem.delete(a[0]); };
  return { get: wrap("get"), set: wrap("set"), del: wrap("del") };
})();

/* ---------- state ---------- */
let S = null;
const fresh = () => ({ v: 3, name: "", dept: "", level: "", sem: "", dates: {}, datesAsked: false, prog: {}, mistakes: [], hidden: [], theme: "auto", fs: 16, lineBag: [], onboarded: false, last: null, plan: null, catChecked: 0, streak: { day: "", n: 0 }, drill: {}, drillDay: null, att: [], due: {}, ans: {}, diag: null, shared: 0, gistGot: {} });
let saveT = null;
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => DB.set("s3", S).catch(() => { }), 120); };

/* ---------- courses (packs) and catalog ---------- */
const PK = new Map();
const COLORS = { csc301: "#E0573D", csc303: "#2F74D8", csc309: "#7C4DDB", ict305: "#0E9473", cyb201: "#C98A12" };
const PALETTE = ["#E0573D", "#2F74D8", "#7C4DDB", "#0E9473", "#C98A12", "#D23F7A", "#1F8FA8", "#5B6B2E"];
const colorOf = id => COLORS[id] || PALETTE[[...String(id)].reduce((a, c) => a + c.charCodeAt(0), 0) % PALETTE.length];
const addPack = p => { if (!p || !p.id || !Array.isArray(p.weeks)) return; const o = PK.get(p.id); if (!o || (p.v || 1) >= (o.v || 1)) PK.set(p.id, p); };
let CAT = null;
const CAT_URL = () => window.WW_SOURCE || (BASE() + "catalog.json");
function mergeCat(...cats) {
  const out = { v: 0, groups: [] }; const key = g => [norm(g.dept), g.level, g.sem].join("|");
  for (const c of cats) { if (!c || !c.groups) continue; out.v = Math.max(out.v, c.v || 0);
    for (const g of c.groups) { let G = out.groups.find(x => key(x) === key(g)); if (!G) { G = { dept: g.dept, level: g.level, sem: g.sem, packs: [] }; out.groups.push(G); }
      for (const e of g.packs || []) { const i = G.packs.findIndex(x => x.id === e.id); if (i < 0) G.packs.push(e); else if ((e.v || 0) > (G.packs[i].v || 0)) G.packs[i] = e; } } }
  return out;
}
async function getCatalog(online) {
  const saved = await DB.get("catalog").catch(() => null);
  if (online && !window.WW_SINGLE) { try { const r = await fetch(CAT_URL(), { cache: "no-store" }); if (r.ok) { CAT = mergeCat(window.WW_CATALOG, saved, await r.json()); await DB.set("catalog", CAT); S.catChecked = Date.now(); save(); return CAT; } } catch (e) { } }
  if (!CAT) CAT = mergeCat(window.WW_CATALOG, saved);
  return CAT;
}
const depts = () => [...new Set(((CAT && CAT.groups) || []).map(g => g.dept))].sort();
const myGroup = () => ((CAT && CAT.groups) || []).find(g => norm(g.dept) === norm(S.dept) && String(g.level) === String(S.level) && String(g.sem) === String(S.sem));
async function fetchPack(e) {
  const have = PK.get(e.id); if (have && (have.v || 1) >= (e.v || 1)) return have;
  const base = CAT_URL().slice(0, CAT_URL().lastIndexOf("/") + 1);
  const r = await fetch(base + e.file, { cache: "no-store" }); if (!r.ok) throw new Error("download failed");
  const p = await r.json(); await DB.set("pack:" + p.id, p); addPack(p); return p;
}
async function syncCourses(online) {
  await getCatalog(online); const g = myGroup(); if (!g) return { added: 0, updated: 0 };
  let added = 0, updated = 0;
  for (const e of g.packs || []) { const had = PK.get(e.id); if (had && (had.v || 1) >= (e.v || 1)) continue; if (!online && !had) continue;
    try { await fetchPack(e); had ? updated++ : added++; } catch (err) { } }
  return { added, updated };
}
const courseIds = () => { const g = myGroup(); const ids = g ? (g.packs || []).map(e => e.id) : [...PK.keys()]; return ids.filter(id => PK.has(id) && !S.hidden.includes(id)); };
const examTime = id => S.dates[id] ? new Date(S.dates[id] + "T00:00:00").getTime() : null;
const daysLeft = id => { const t = examTime(id); return t == null ? null : Math.round((t - today()) / DAY); };
const courses = () => courseIds().map(id => PK.get(id)).sort((a, b) => { const x = examTime(a.id), y = examTime(b.id); if (x == null && y == null) return 0; if (x == null) return 1; if (y == null) return -1; return x - y; });

/* ---------- progress ---------- */
const WP = (cid, n) => { const c = S.prog[cid] || (S.prog[cid] = {}); return c[n] || (c[n] = { ti: 0, step: 0, learned: false, quiz: null, known: 0, glanced: false }); };
const weekState = (cid, n) => { const w = (S.prog[cid] || {})[n]; if (!w) return "new"; if (w.learned && w.quiz != null && w.quiz >= 70) return "mastered"; if (w.learned) return "learned"; if (w.ti > 0 || w.step > 0) return "started"; return "new"; };
const learnedCount = p => p.weeks.filter(w => (S.prog[p.id] || {})[w.n] && S.prog[p.id][w.n].learned).length;
const coursePct = p => { let s = 0; p.weeks.forEach(w => { const st = weekState(p.id, w.n); s += st === "mastered" ? 1 : st === "learned" ? .7 : st === "started" ? .25 : 0; }); return Math.round(100 * s / p.weeks.length); };
const quizAvg = p => { const q = p.weeks.map(w => (S.prog[p.id] || {})[w.n]).filter(x => x && x.quiz != null).map(x => x.quiz); return q.length ? Math.round(q.reduce((a, b) => a + b, 0) / q.length) : null; };
function touchStreak() { const k = dayKey(), y = dayKey(today() - DAY); if (S.streak.day === k) return; S.streak = { day: k, n: S.streak.day === y ? S.streak.n + 1 : 1 }; save(); }

/* ---------- the crash plan ---------- */
const minsOf = w => Math.max(8, Math.round(w.topics.length * 3.2 + 4));
const DR = cid => S.drill[cid] || (S.drill[cid] = {});
const drillLeft = p => (p.drill || []).filter((_, i) => DR(p.id)[i] !== 1).length;
const drillGot = p => (p.drill || []).filter((_, i) => DR(p.id)[i] === 1).length;
const drillToday = cid => (S.drillDay && S.drillDay.day === dayKey() && S.drillDay.n[cid]) || 0;
function buildPlan() {
  const tasks = [];
  for (const p of courses()) { const dl = daysLeft(p.id); if (!p.gist || (dl != null && dl < 0)) continue; const left = p.gist.length - gistDone(p); if (left) tasks.push({ k: `${p.id}:gist`, c: p.id, kind: "gist", t: `${p.code}: The Gist, ${left === p.gist.length ? "all 12 weeks" : left + " weeks left"} in plain words`, s: `Understand first · ~${left * 3} min · or press Listen` }); }
  if (!S.diag && courses().some(p => p.drill && p.drill.length)) tasks.push({ k: "diag", c: courses()[0].id, kind: "diag", t: "Start here: 5-question diagnostic", s: "One cold question per course · ~40 min · shows your weak spot" });
  for (const p of courses()) {
    const dl = daysLeft(p.id), left = drillLeft(p), due = dueList(p).length;
    if (!p.drill || !p.drill.length || (dl != null && dl < 0) || (!left && !due)) continue;
    const q = Math.min(8, Math.max(3, due + Math.ceil(left / Math.max(1, dl == null ? 4 : dl))));
    tasks.push({ k: `${p.id}:drill`, c: p.id, kind: "drill", q, t: `${p.code}: write and mark ${q} scenario answers`, s: `${due ? `${due} cold re-test${due > 1 ? "s" : ""} first · ` : ""}${left} left to master · most-asked first` });
    if (dl != null && dl <= 1) tasks.push({ k: `${p.id}:mock`, c: p.id, kind: "mock", t: `${p.code}: timed mock exam`, s: "4 cold questions · mark yourself · ~45 min" });
  }
  for (const p of courses()) {
    const dl = daysLeft(p.id), left = p.weeks.filter(w => !WP(p.id, w.n).learned);
    if (dl != null && dl < 0) continue;
    if (dl === 0) { tasks.push({ k: `${p.id}:glance`, c: p.id, kind: "glanceAll", t: `${p.code} exam today: one last glance`, s: "Skim every week's glance card" }); continue; }
    if (dl === 1) { tasks.push({ k: `${p.id}:glance`, c: p.id, kind: "glanceAll", t: `${p.code}: glance all 12 weeks`, s: "Exam tomorrow · about 20 min" }, { k: `${p.id}:mix`, c: p.id, kind: "mix", t: `${p.code}: mixed exam quiz`, s: "25 questions from every week" }); continue; }
    if (!left.length) { tasks.push({ k: `${p.id}:mix`, c: p.id, kind: "mix", t: `${p.code}: mixed exam quiz`, s: "All weeks learned · keep it sharp" }); continue; }
    const studyDays = dl == null ? 6 : Math.max(1, dl - 1);
    const quota = Math.min(left.length, Math.ceil(left.length / studyDays));
    left.slice(0, quota).forEach(w => tasks.push({ k: `${p.id}:w${w.n}`, c: p.id, n: w.n, kind: "learn", t: `${p.code} · Week ${w.n}: ${w.title}`, s: `Learn it, then take the quiz · ~${minsOf(w)} min` }));
  }
  return tasks;
}
function todayPlan() {
  const k = dayKey(), sig = JSON.stringify(["g1", courses().map(p => !!p.gist), "d2", !!S.diag, S.dates, courseIds(), S.dept, S.level, S.sem]);
  if (!S.plan || S.plan.day !== k || S.plan.sig !== sig) { S.plan = { day: k, sig, tasks: buildPlan() }; save(); }
  return S.plan.tasks;
}
const taskDone = t => t.kind === "gist" ? (PK.get(t.c) && PK.get(t.c).gist ? gistDone(PK.get(t.c)) === PK.get(t.c).gist.length : true) : t.kind === "diag" ? !!S.diag : t.kind === "mock" ? (S.att || []).some(a => a.c === t.c && a.mode === "mock" && a.d === dayKey()) : t.kind === "drill" ? (drillToday(t.c) >= (t.q || 3) || (!drillLeft(PK.get(t.c) || {}) && !dueList(PK.get(t.c) || {}).length)) : t.kind === "learn" ? WP(t.c, t.n).learned && WP(t.c, t.n).quiz != null : t.kind === "glanceAll" ? (S.doneToday || {})[t.k] === dayKey() : t.kind === "mix" ? (S.doneToday || {})[t.k] === dayKey() : false;
const markDone = k => { S.doneToday = S.doneToday || {}; S.doneToday[k] = dayKey(); save(); };

/* ---------- text formatting ---------- */
function F(s) {
  let h = H(s); const codes = [];
  h = h.replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return "\u0001" + (codes.length - 1) + "\u0002"; });
  h = h.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s.,;:)!?]|$)/g, "$1<em>$2</em>");
  return h.replace(/\u0001(\d+)\u0002/g, (m, i) => "<code>" + codes[+i] + "</code>");
}
const plain = s => String(s).replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s.,;:)!?]|$)/g, "$1$2");
const SUPN = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "ⁿ": "n", "ᵏ": "k" };
function spoken(s) {
  let t = String(s).replace(/`([^`]+)`/g, (m, c) => (/^[\w\s()\[\].,+\-*\/=<>!&%']+$/.test(c) && c.length <= 26 && !/;/.test(c)) ? " " + c.replace(/&(?=\w)/g, "address of ").replace(/\*(?=\w)/g, "star ").replace(/->/g, " arrow ").replace(/==/g, " equals ").replace(/!=/g, " not equal to ").replace(/\+\+/g, " plus plus").replace(/%/g, " mod ") + " " : " shown on screen ");
  t = plain(t).replace(/O\(([^()]+)\)/g, " O of $1 ").replace(/([A-Za-z0-9])²/g, "$1 squared").replace(/([A-Za-z0-9])³/g, "$1 cubed").replace(/([A-Za-z0-9])([⁰¹⁴-⁹ⁿᵏ]+)/g, (m, a, b) => a + " to the power " + [...b].map(c => SUPN[c]).join("")).replace(/log₂/g, "log 2 ");
  t = t.replace(/\s<\s/g, " is less than ").replace(/\s>\s/g, " is greater than ").replace(/≤/g, " less than or equal to ").replace(/≥/g, " greater than or equal to ").replace(/[×·]/g, " times ").replace(/÷/g, " divided by ").replace(/−/g, " minus ").replace(/[→]/g, " to ").replace(/[←⇄]/g, " ").replace(/Ω/g, "Omega").replace(/Θ/g, "Theta").replace(/₦/g, " naira ").replace(/\be\.g\./g, "for example").replace(/\bi\.e\./g, "that is").replace(/=/g, " equals ").replace(/[\[\]{}|]/g, " ").replace(/\s+/g, " ").trim();
  return t;
}
const ptsHtml = pts => `<ul class="pts">${pts.map(p => { const m = p.match(/^([A-Z][^:`]{1,44}):\s(.+)$/s); return `<li>${m ? `<b>${F(m[1])}:</b> ${F(m[2])}` : F(p)}</li>`; }).join("")}</ul>`;
const tableHtml = t => `<div class="tw${t.h.length >= 3 ? " stack" : ""}"><table class="tb"><thead><tr>${t.h.map(x => `<th>${F(x)}</th>`).join("")}</tr></thead><tbody>${t.r.map(r => `<tr>${r.map((x, i) => `<td data-l="${H(t.h[i] || "")}">${F(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const TIER = { m: "Must know", s: "Should know", g: "Good to know" };

/* ---------- read aloud ---------- */
let speaking = false;
function chunks(text) { const out = []; String(text).split(/\n+/).forEach(par => { let cur = ""; par.split(/(?<=[.!?;:])\s+/).forEach(s => { if ((cur + " " + s).length > 240) { if (cur) out.push(cur); cur = s; } else cur = cur ? cur + " " + s : s; }); if (cur.trim()) out.push(cur); }); return out; }
async function speak(text, btn) {
  if (speaking) { stopSpeak(); return; }
  const parts = chunks(text); if (!parts.length) return; speaking = true; if (btn) btn.innerHTML = I.stop + " Stop";
  try {
    if (NATIVE() && WWCap.TTS) { for (const p of parts) { if (!speaking) break; await WWCap.TTS.speak({ text: p, lang: "en-GB", rate: 0.95 }); } }
    else if ("speechSynthesis" in window) { await new Promise(res => { let i = 0; const next = () => { if (!speaking || i >= parts.length) return res(); const u = new SpeechSynthesisUtterance(parts[i++]); u.lang = "en-GB"; u.rate = 0.97; u.onend = next; u.onerror = next; speechSynthesis.speak(u); }; next(); }); }
    else toast("Read-aloud isn't available on this device.");
  } catch (e) { }
  speaking = false; if (btn && btn.isConnected) btn.innerHTML = I.play + " Listen";
}
function stopSpeak() { if (!speaking) return; speaking = false; try { if (NATIVE() && WWCap.TTS) WWCap.TTS.stop(); else if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) { } $$("[data-listen]").forEach(b => b.innerHTML = I.play + " Listen"); }
function topicSpeech(t) {
  const L = [plain(t.h) + "."];
  if (t.one) L.push("In one line. " + spoken(t.one));
  if (t.pic) L.push("Picture it. " + spoken(t.pic));
  arr(t.teach).forEach(p => L.push(spoken(p)));
  if (t.table) t.table.r.forEach(r => L.push(spoken(r[0] + ": " + r.slice(1).filter(Boolean).map((x, i) => (t.table.h.length > 2 && t.table.h[i + 1] ? t.table.h[i + 1] + ", " : "") + x).join(". ") + ".")));
  if (t.steps) t.steps.forEach((s, i) => L.push("Step " + (i + 1) + ". " + spoken(s)));
  if (t.ex) L.push("Example. " + arr(t.ex).map(spoken).join(" "));
  if (t.pts) { L.push("Remember."); t.pts.forEach(p => L.push(spoken(p))); }
  if (t.memo) L.push("Memory trick. " + spoken(t.memo));
  if (t.trap) L.push("Watch out. " + spoken(t.trap));
  return L.join("\n");
}

/* ---------- UI helpers ---------- */
let R = { v: "today" }; const stack = [];
function go(r, push = true) { stopSpeak(); if (typeof stopTick === "function") stopTick(); if (push) stack.push(R); R = r; render(); window.scrollTo(0, 0); }
function back() { stopSpeak(); if (typeof stopTick === "function") stopTick(); if (!stack.length) { if (R.v !== "today" && S.onboarded) { R = { v: "today" }; render(); return true; } return false; } R = stack.pop(); render(); return true; }
function toast(m, ms = 2600) { const t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, ms); }
function sheet(html, wire) { const s = $("#sheet"); s.innerHTML = `<div class="in">${html}</div>`; s.hidden = false; s.onclick = e => { if (e.target === s) closeSheet(); }; wire && wire(s); }
function closeSheet() { const s = $("#sheet"); s.hidden = true; s.innerHTML = ""; }
function confirmBox(msg, yes = "Yes") { return new Promise(res => sheet(`<h3>${H(msg)}</h3><div class="gap"></div><div class="row"><button class="btn ghost grow" id="cn">Cancel</button><button class="btn bad grow" id="cy">${H(yes)}</button></div>`, s => { $("#cn", s).onclick = () => { closeSheet(); res(false); }; $("#cy", s).onclick = () => { closeSheet(); res(true); }; })); }
const setC = id => document.documentElement.style.setProperty("--c", colorOf(id));
const setCsoft = id => document.documentElement.style.setProperty("--c-soft", `color-mix(in srgb, ${colorOf(id)} ${document.documentElement.classList.contains("dark") ? 22 : 12}%, var(--card))`);
const withC = id => { setC(id); setCsoft(id); };
const resetC = () => { document.documentElement.style.removeProperty("--c"); document.documentElement.style.removeProperty("--c-soft"); };
function applyTheme() {
  const dark = S.theme === "dark" || (S.theme === "auto" && matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark); document.documentElement.style.setProperty("--fs", (S.fs || 16) + "px");
  if (NATIVE() && WWCap.StatusBar) { try { WWCap.StatusBar.setStyle({ style: dark ? "DARK" : "LIGHT" }); WWCap.StatusBar.setBackgroundColor({ color: dark ? "#0E1120" : "#F5F3EE" }); } catch (e) { } }
}
const dock = () => `<nav class="dock"><div class="in">${[["today", "Today", I.today], ["gist", "Gist", I.bulb], ["drill", "Drill", I.target], ["courses", "Courses", I.books], ["me", "Me", I.me]].map(([v, l, ic]) => `<button data-dock="${v}" class="${R.v === v ? "on" : ""}">${ic}${l}</button>`).join("")}</div></nav>`;
const topbar = (eyebrow, title, right = "") => `<div class="top"><button class="iconbtn" id="bk" aria-label="Back">${I.back}</button><div class="t">${eyebrow ? `<div class="eyebrow">${H(eyebrow)}</div>` : ""}<h1>${H(title)}</h1></div>${right}</div>`;
function wireCommon(app) {
  $$("[data-dock]", app).forEach(b => b.onclick = () => { stack.length = 0; go({ v: b.dataset.dock }, false); });
  const bk = $("#bk", app); if (bk) bk.onclick = () => back();
}
function nextLine() {
  const L = window.WW_LINES || ["One week at a time."]; if (!S.lineBag || !S.lineBag.length) S.lineBag = shuffle(L.map((_, i) => i));
  const i = S.lineBag.pop(); save(); return L[i] || L[0];
}
const greet = () => { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; };
const fmtDate = s => s ? new Date(s + "T00:00:00").toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" }) : "";
const dlText = d => d == null ? "No date yet" : d < 0 ? "Exam done" : d === 0 ? "Exam today" : d === 1 ? "Exam tomorrow" : `${d} days left`;

/* =====================================================================
   RENDER
   ===================================================================== */
async function render() {
  const app = $("#app"); resetC();
  if (!S.onboarded) { renderOnboard(app); return; }
  const V = { today: renderToday, courses: renderCourses, glance: renderGlancePick, me: renderMe, course: renderCourse, week: renderWeek, quiz: renderQuiz, glanceAll: renderGlanceAll, done: renderDone, drill: renderDrillHome, drillList: renderDrillList, drillItem: renderDrillItem, decoder: renderDecoder, qreport: renderQReport, errors: renderErrors, progress: renderProgress, examMap: renderExamMap, gist: renderGistHome, gistCourse: renderGistCourse, gistCheck: renderGistCheck }[R.v] || renderToday;
  V(app); wireCommon(app);
}

/* ---------- onboarding ---------- */
const LEVELS = [["100", "100 level"], ["200", "200 level"], ["300", "300 level"], ["400", "400 level"], ["500", "500 level"]];
const SEMS = [["1", "First semester"], ["2", "Second semester"]];
function classFields(prefix) {
  return `<label class="f" for="${prefix}d">Department</label><select class="in-t" id="${prefix}d"><option value="">Choose…</option>${depts().map(d => `<option ${norm(d) === norm(S.dept) ? "selected" : ""}>${H(d)}</option>`).join("")}</select>
  <label class="f">Level</label><div class="seg" id="${prefix}l">${LEVELS.map(([v, l]) => `<button data-v="${v}" class="${S.level === v ? "on" : ""}">${v}</button>`).join("")}</div>
  <label class="f">Semester</label><div class="seg" id="${prefix}s">${SEMS.map(([v, l]) => `<button data-v="${v}" class="${S.sem === v ? "on" : ""}">${l}</button>`).join("")}</div>`;
}
function wireClass(app, prefix, cur) {
  $$(`#${prefix}l button`, app).forEach(b => b.onclick = () => { cur.level = b.dataset.v; $$(`#${prefix}l button`, app).forEach(x => x.classList.toggle("on", x === b)); });
  $$(`#${prefix}s button`, app).forEach(b => b.onclick = () => { cur.sem = b.dataset.v; $$(`#${prefix}s button`, app).forEach(x => x.classList.toggle("on", x === b)); });
  $(`#${prefix}d`, app).onchange = e => cur.dept = e.target.value;
}
function datesFields() {
  const cs = courses(); if (!cs.length) return `<p class="mute">No courses yet for this class.</p>`;
  return cs.map(p => `<div class="daterow"><span class="dot" style="background:${colorOf(p.id)}"></span><div class="grow"><b>${H(p.code)}</b><div class="tiny mute">${H(p.title)}</div></div><input type="date" data-date="${p.id}" value="${H(S.dates[p.id] || "")}" min="${dayKey()}"></div>`).join("");
}
const readDates = app => $$("[data-date]", app).forEach(i => { if (i.value) S.dates[i.dataset.date] = i.value; else delete S.dates[i.dataset.date]; });
function renderOnboard(app) {
  const st = R.ob || 0;
  if (st === 0) {
    app.innerHTML = `<div class="wrap nodock"><div class="ob"><div class="logo">W</div><div class="gap2"></div><h1>Learn it.<br>Glance it.<br>Pass it.</h1><p class="mute" style="font-size:1.05rem">Weekwise teaches every week of your courses from zero, gives you one-minute glance notes, and plans each day until your exams.</p>
    ${[[I.bulb, "Taught step by step", "One idea at a time, with everyday examples and quick checks."], [I.eye, "Glance notes", "Every week on one card you can read in a minute."], [I.cal, "A daily plan", "Tell it your exam dates. It tells you what to read today."]].map(([i, t, s]) => `<div class="feat"><div class="fi">${i}</div><div><b>${t}</b><div class="small mute">${s}</div></div></div>`).join("")}
    <div class="gap2"></div><label class="f" for="nm">What should we call you?</label><input class="in-t" id="nm" value="${H(S.name)}" placeholder="Your first name" autocomplete="given-name"><div class="gap"></div><button class="btn block" id="go">Continue</button></div></div>`;
    $("#go").onclick = () => { S.name = $("#nm").value.trim(); save(); R.ob = 1; render(); };
    $("#nm").onkeydown = e => { if (e.key === "Enter") $("#go").click(); };
    return;
  }
  if (st === 1) {
    const cur = { dept: S.dept, level: S.level, sem: S.sem };
    app.innerHTML = `<div class="wrap nodock"><div class="ob"><div class="eyebrow">Step 2 of 3</div><h1>Your class</h1><p class="mute">So we load the right courses for you.</p>${classFields("ob")}<div class="gap2"></div><button class="btn block" id="go">Continue</button><div class="gap"></div><button class="btn ghost block" id="bk2">Back</button></div></div>`;
    wireClass(app, "ob", cur);
    $("#bk2").onclick = () => { R.ob = 0; render(); };
    $("#go").onclick = async () => { if (!cur.dept || !cur.level || !cur.sem) return toast("Choose your department, level and semester."); Object.assign(S, cur); save(); const b = $("#go"); b.disabled = true; b.innerHTML = '<span class="spin"></span> Loading your courses…'; await syncCourses(true).catch(() => { }); R.ob = 2; render(); };
    if (!depts().length) getCatalog(true).then(() => { if (R.ob === 1 && depts().length) render(); });
    return;
  }
  app.innerHTML = `<div class="wrap nodock"><div class="ob"><div class="eyebrow">Step 3 of 3</div><h1>When are your exams?</h1><p class="mute">Add the dates you know. Weekwise spreads the weeks across the days you have left. You can change these any time.</p><div class="card flat">${datesFields()}</div><div class="gap2"></div><button class="btn block" id="go">Start studying</button><div class="gap"></div><button class="btn ghost block" id="skip">I don't know yet</button></div></div>`;
  const fin = () => { S.onboarded = true; S.datesAsked = true; S.plan = null; save(); R = { v: "today" }; render(); };
  $("#go").onclick = () => { readDates(app); fin(); };
  $("#skip").onclick = fin;
}

/* ---------- today ---------- */
function renderToday(app) {
  touchStreak();
  const cs = courses(), tasks = todayPlan();
  const next = cs.map(p => ({ p, d: daysLeft(p.id) })).filter(x => x.d != null && x.d >= 0).sort((a, b) => a.d - b.d)[0];
  const doneN = tasks.filter(taskDone).length;
  const mistakes = S.mistakes.filter(m => PK.has(m.c));
  const last = S.last && PK.has(S.last.c) ? S.last : null;
  const line = R._line || (R._line = nextLine());
  let hero;
  if (next) hero = `<div class="card hero"><div class="row sp"><div><div class="eyebrow mute">Next exam</div><div style="font-family:Fraunces,serif;font-weight:700;font-size:1.3rem;margin-top:2px">${H(next.p.code)}</div><div class="small mute">${H(fmtDate(S.dates[next.p.id]))}</div></div><div class="count"><div class="center"><div class="big">${next.d}</div><div class="lbl mute">${next.d === 1 ? "day" : "days"}</div></div></div></div>
    <div class="gap"></div><div class="row wrapr">${cs.filter(p => p !== next.p && daysLeft(p.id) != null && daysLeft(p.id) >= 0).slice(0, 4).map(p => `<span class="chip">${H(p.code)} · ${daysLeft(p.id)}d</span>`).join("")}<span class="chip">${S.streak.n} day streak</span></div></div>`;
  else hero = `<div class="card tint"><div class="row"><div class="grow"><b>Add your exam dates</b><div class="small mute">Then Weekwise plans exactly what to read each day.</div></div><button class="btn sm c" id="adddates">${I.cal} Add</button></div></div>`;
  app.innerHTML = `<div class="wrap"><div class="hello"><div class="eyebrow">${H(new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" }))}</div><h1>${greet()}${S.name ? ", " + H(S.name) : ""}.</h1><div class="line">${H(line)}</div></div><div class="gap2"></div>${hero}
  <div class="gap2"></div><div class="row sp"><h2 style="font-size:1.3rem">Today's plan</h2><span class="chip ${doneN === tasks.length && tasks.length ? "good" : ""}">${doneN}/${tasks.length} done</span></div><div class="gap"></div>
  <div class="list">${tasks.length ? tasks.map((t, i) => `<button class="task ${taskDone(t) ? "done" : ""}" data-task="${i}" style="--c:${colorOf(t.c)};--c-soft:color-mix(in srgb,${colorOf(t.c)} 14%,var(--card))"><span class="bar"></span><span class="grow"><span class="tt">${H(t.t)}</span><br><span class="ts">${H(t.s)}</span></span><span class="go">${taskDone(t) ? I.check : I.next}</span></button>`).join("") : `<div class="card flat empty">No courses loaded yet. Check your class in Me.</div>`}</div>
  ${last ? `<div class="gap2"></div><button class="task" id="cont" style="--c:${colorOf(last.c)}"><span class="bar"></span><span class="grow"><span class="ts">Continue where you stopped</span><br><span class="tt">${H(PK.get(last.c).code)} · Week ${last.n}: ${H((PK.get(last.c).weeks.find(w => w.n === last.n) || {}).title || "")}</span></span><span class="go">${I.next}</span></button>` : ""}
  ${mistakes.length ? `<div class="gap"></div><button class="task" id="mist" style="--c:var(--bad);--c-soft:var(--bad-soft)"><span class="bar"></span><span class="grow"><span class="tt">Fix your mistakes</span><br><span class="ts">${mistakes.length} question${mistakes.length > 1 ? "s" : ""} you got wrong · answer each right to clear it</span></span><span class="go">${I.redo}</span></button>` : ""}
  <div class="gap2"></div><h2 style="font-size:1.3rem">Your courses</h2><div class="gap"></div><div class="list">${cs.map(courseCard).join("")}</div></div>${dock()}`;
  $$("[data-task]", app).forEach(b => b.onclick = () => { const t = tasks[+b.dataset.task]; if (t.kind === "gist") go({ v: "gistCourse", c: t.c }); else if (t.kind === "diag") startDiag(); else if (t.kind === "mock") startMock([t.c], 4); else if (t.kind === "drill") go({ v: "drillList", c: t.c }); else if (t.kind === "learn") go({ v: "week", c: t.c, n: t.n, tab: "learn" }); else if (t.kind === "glanceAll") { markDone(t.k); go({ v: "glanceAll", c: t.c }); } else go({ v: "quiz", c: t.c, mode: "mix", task: t.k }); });
  wireCourseCards(app);
  const ad = $("#adddates"); if (ad) ad.onclick = editDates;
  const ct = $("#cont"); if (ct) ct.onclick = () => go({ v: "week", c: last.c, n: last.n, tab: "learn" });
  const mi = $("#mist"); if (mi) mi.onclick = () => go({ v: "quiz", mode: "mistakes" });
}
function courseCard(p) {
  const pct = coursePct(p), d = daysLeft(p.id);
  return `<button class="course" data-course="${p.id}" style="--c:${colorOf(p.id)}"><span class="badge">${H(p.code.replace(" ", "<br>")).replace("&lt;br&gt;", "<br>")}</span><span class="grow"><span class="ct">${H(p.title)}</span><br><span class="cs">${learnedCount(p)}/${p.weeks.length} weeks learned · ${H(dlText(d))}</span><span class="meter"><i style="width:${pct}%"></i></span></span></button>`;
}
const wireCourseCards = app => $$("[data-course]", app).forEach(b => b.onclick = () => go({ v: "course", c: b.dataset.course }));
function editDates() {
  sheet(`<h3>Exam dates</h3><p class="small mute">Leave a course blank if you don't know yet.</p><div class="card flat">${datesFields()}</div><div class="gap"></div><button class="btn block" id="sv">Save dates</button>`, s => { $("#sv", s).onclick = () => { readDates(s); S.plan = null; save(); closeSheet(); render(); toast("Plan updated."); }; });
}

/* ---------- courses ---------- */
function renderCourses(app) {
  const cs = courses();
  app.innerHTML = `<div class="wrap"><div class="top"><div class="t"><div class="eyebrow">${H([S.dept, S.level && S.level + " level"].filter(Boolean).join(" · "))}</div><h1 style="font-size:1.8rem">Courses</h1></div></div><div class="list">${cs.map(courseCard).join("") || `<div class="card flat empty">No courses for this class yet.</div>`}</div>
  <div class="gap2"></div><button class="btn ghost block" id="dates">${I.cal} Exam dates</button></div>${dock()}`;
  wireCourseCards(app); $("#dates").onclick = editDates;
}
function renderCourse(app) {
  const p = PK.get(R.c); if (!p) { R = { v: "courses" }; return render(); } withC(p.id);
  const d = daysLeft(p.id), qa = quizAvg(p);
  app.innerHTML = `<div class="wrap"><div class="chead"><div class="row sp"><button class="iconbtn" id="bk">${I.back}</button><button class="chip" id="date" style="border:0;cursor:pointer">${I.cal.replace("<svg", '<svg style="width:14px;height:14px"')} ${S.dates[p.id] ? H(fmtDate(S.dates[p.id])) + " · " + dlText(d) : "Set exam date"}</button></div><div class="gap"></div><div class="eyebrow" style="color:rgba(255,255,255,.75)">${H(p.code)}</div><h1>${H(p.title)}</h1><div class="gap"></div><div class="row wrapr"><span class="chip">${learnedCount(p)}/${p.weeks.length} weeks learned</span>${qa != null ? `<span class="chip">Quiz average ${qa}%</span>` : ""}</div></div>
  <div class="gap"></div>${p.gist ? `<button class="task" id="gst" style="--c:${colorOf(p.id)}"><span class="bar"></span><span class="grow"><span class="tt">${I.bulb.replace("<svg", '<svg style="width:18px;height:18px;vertical-align:-3px;color:var(--c)"')} The Gist: all 12 weeks in plain words</span><br><span class="ts">~3 min a week · ${gistDone(p)}/${p.gist.length} understood · or listen to it</span></span><span class="go">${I.next}</span></button><div class="gap"></div>` : ""}${p.drill && p.drill.length ? `<button class="task" id="drl" style="--c:${colorOf(p.id)}"><span class="bar"></span><span class="grow"><span class="tt">${I.target.replace("<svg", '<svg style="width:18px;height:18px;vertical-align:-3px;color:var(--c)"')} Exam drill: scenario questions</span><br><span class="ts">${p.drill.length} likely exam questions decoded, explained and answered · ${drillGot(p)} mastered</span></span><span class="go">${I.next}</span></button><div class="gap"></div>` : ""}<div class="tools">
   <button class="tool" id="gl">${I.eye}<b>Glance all weeks</b><span>Every week on one card. Best the night before.</span></button>
   <button class="tool" id="mx">${I.quiz}<b>Exam quiz</b><span>25 mixed questions from all weeks.</span></button>
   <button class="tool" id="pg">${I.pdf}<b>Glance notes PDF</b><span>Short notes to read anywhere.</span></button>
   <button class="tool" id="pf">${I.pdf}<b>Full exam notes PDF</b><span>Everything, cleanly organised.</span></button></div>
  ${p.exam && p.exam.lines ? `<div class="gap"></div><div class="card tint"><div class="eyebrow" style="color:var(--c)">About the exam</div><ul class="pts small">${p.exam.lines.map(l => `<li>${F(l)}</li>`).join("")}</ul></div>` : ""}
  <div class="gap2"></div><h2 style="font-size:1.25rem">Weeks</h2><div class="gap"></div><div class="list">${p.weeks.map(w => { const st = weekState(p.id, w.n), wp = (S.prog[p.id] || {})[w.n]; return `<button class="wk ${st}" data-wk="${w.n}"><span class="n">${st === "mastered" ? I.check.replace("<svg", '<svg style="width:18px;height:18px"') : w.n}</span><span class="grow"><span class="wt">${H(w.title)}</span><br><span class="ws">${st === "new" ? `${w.topics.length} parts · ~${minsOf(w)} min` : st === "started" ? `In progress · part ${Math.min(wp.ti + 1, w.topics.length)} of ${w.topics.length}` : `Learned${wp.quiz != null ? ` · quiz ${wp.quiz}%` : " · quiz not taken"}`}</span></span>${I.next.replace("<svg", '<svg style="width:18px;height:18px;color:var(--mute)"')}</button>`; }).join("")}</div>
  <div class="gap2"></div><button class="btn ghost block sm" id="hide">Remove this course from my list</button></div>${dock()}`;
  $("#date").onclick = editDates;
  $("#gl").onclick = () => go({ v: "glanceAll", c: p.id });
  const gst = $("#gst"); if (gst) gst.onclick = () => go({ v: "gistCourse", c: p.id });
  const drl = $("#drl"); if (drl) drl.onclick = () => go({ v: "drillList", c: p.id });
  $("#mx").onclick = () => go({ v: "quiz", c: p.id, mode: "mix" });
  $("#pg").onclick = () => exportNotes(p, "glance");
  $("#pf").onclick = () => exportNotes(p, "full");
  $$("[data-wk]", app).forEach(b => b.onclick = () => { const n = +b.dataset.wk; go({ v: "week", c: p.id, n, tab: WP(p.id, n).learned ? "glance" : "learn" }); });
  $("#hide").onclick = async () => { if (!await confirmBox(`Remove ${p.code}? Your progress is kept and you can bring it back in Me.`, "Remove")) return; S.hidden.push(p.id); S.plan = null; save(); stack.length = 0; go({ v: "courses" }, false); };
}


/* ---------- The Gist: every week in plain words ---------- */
const GS = cid => S.gistGot[cid] || (S.gistGot[cid] = {});
const gistDone = p => (p.gist || []).filter(g => GS(p.id)[g.n] === 1).length;
function gistSpeech(p, g) {
  const w = p.weeks.find(x => x.n === g.n) || {};
  const L = [`${p.code}, week ${g.n}. ${plain(w.title || "")}.`, "In one line. " + spoken(g.s), "The key ideas."];
  g.ideas.forEach(([t, m, l]) => L.push(`${spoken(t)}. ${spoken(m)} Think of it like this: ${spoken(l)}`));
  L.push("Memory trick. " + spoken(g.hook)); L.push("In the exam. " + spoken(g.say));
  (g.check || []).forEach(([q, a]) => L.push(`Quick check. ${spoken(q)} … ${spoken(a)}`));
  return L.join("\n");
}
function renderGistHome(app) {
  const cs = courses().filter(p => p.gist && p.gist.length), soon = courses().filter(p => !p.gist);
  app.innerHTML = `<div class="wrap"><div class="top"><div class="t"><div class="eyebrow">Every week in plain words</div><h1 style="font-size:1.8rem">The Gist</h1></div></div>
  <p class="small mute" style="margin-top:0">Each week in about 3 minutes: one sentence, the key ideas with everyday comparisons, a memory trick and what to write in the exam. A whole course takes about 35 minutes, or press <b>Listen</b> and let it play.</p>
  <div class="list">${cs.map(p => { const d = gistDone(p), n = p.gist.length; return `<button class="course" data-gc="${p.id}" style="--c:${colorOf(p.id)}"><span class="badge">${H(p.code).replace(" ", "<br>")}</span><span class="grow"><span class="ct">${H(p.title)}</span><br><span class="cs">${d}/${n} weeks understood · ~${Math.round(n * 3)} min · ${H(dlText(daysLeft(p.id)))}</span><span class="meter"><i style="width:${Math.round(100 * d / n)}%"></i></span></span></button>`; }).join("")}
  ${soon.map(p => `<div class="card flat small mute">${H(p.code)}: The Gist is being written and will appear here automatically.</div>`).join("")}</div></div>${dock()}`;
  $$("[data-gc]", app).forEach(b => b.onclick = () => go({ v: "gistCourse", c: b.dataset.gc }));
}
function gistCard(p, g) {
  const w = p.weeks.find(x => x.n === g.n) || {}, got = GS(p.id)[g.n] === 1, op = (R.rv || {})[g.n];
  return `<div class="card gist ${got ? "got" : ""}" id="gw${g.n}"><div class="row sp"><span class="eyebrow" style="color:var(--c)">Week ${g.n}</span><button class="btn soft sm" data-gl="${g.n}">${I.play} Listen</button></div>
  <h3 style="margin:.2em 0 .3em">${H(w.title || "")}</h3><p class="gs">${F(g.s)}</p>
  <div class="gi">${g.ideas.map(([t, m, l]) => `<div class="idea"><b>${F(t)}</b><div>${F(m)}</div><div class="like">≈ ${F(l)}</div></div>`).join("")}</div>
  <div class="hook"><b>Remember</b>${F(g.hook)}</div><div class="say"><b>In the exam</b>${F(g.say)}</div>
  ${(g.check || []).length ? `<div class="chk"><b class="small">Cover and check</b>${g.check.map(([q, a], k) => `<button class="cq" data-cq="${g.n}.${k}"><span>${F(q)}</span>${op && op[k] ? `<span class="ca">${F(a)}</span>` : `<span class="tiny mute">tap to reveal</span>`}</button>`).join("")}</div>` : ""}
  <div class="gap"></div><div class="row"><button class="btn ${got ? "good" : "c"} grow" data-gg="${g.n}">${got ? `${I.check} Understood` : "I get this week"}</button><button class="btn ghost sm" data-gw="${g.n}">Full lesson</button></div></div>`;
}
function renderGistCourse(app) {
  const p = PK.get(R.c); if (!p || !p.gist) { R = { v: "gist" }; return render(); } withC(p.id);
  const d = gistDone(p), n = p.gist.length;
  app.innerHTML = `<div class="wrap nodock">${topbar(p.code + " · The Gist", p.title)}
  <div class="row wrapr"><span class="chip c">${d}/${n} weeks understood</span><span class="chip">~${n * 3} min</span></div><div class="gap"></div>
  <div class="row"><button class="btn c grow" id="la" data-listen>${I.play} Listen to all 12 weeks</button><button class="btn ghost grow" id="qc">${I.quiz} Quick check</button></div>
  <div class="gap"></div><div class="wkchips">${p.gist.map(g => `<button data-jump="${g.n}" class="${GS(p.id)[g.n] === 1 ? "on" : ""}">${g.n}</button>`).join("")}</div>
  <div class="gap"></div><div class="list">${p.gist.map(g => gistCard(p, g)).join("")}</div>
  <div class="gap"></div><button class="btn block" id="dr">${I.target} Now practise: Exam drill</button></div>`;
  const y0 = R.y; if (y0) setTimeout(() => window.scrollTo(0, y0), 0); R.y = 0;
  const rer = () => { R.y = window.scrollY; render(); };
  $("#la", app).onclick = e => speak(p.gist.map(g => gistSpeech(p, g)).join("\n"), e.currentTarget);
  $("#qc", app).onclick = () => go({ v: "gistCheck", c: p.id, k: 0, miss: [] });
  $("#dr", app).onclick = () => go({ v: "drillList", c: p.id });
  $$("[data-jump]", app).forEach(b => b.onclick = () => { const e = $("#gw" + b.dataset.jump); if (e) window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 70); });
  $$("[data-gl]", app).forEach(b => b.onclick = () => { b.setAttribute("data-listen", ""); speak(gistSpeech(p, p.gist.find(g => g.n === +b.dataset.gl)), b); });
  $$("[data-cq]", app).forEach(b => b.onclick = () => { const [n2, k] = b.dataset.cq.split(".").map(Number); R.rv = R.rv || {}; R.rv[n2] = R.rv[n2] || {}; R.rv[n2][k] = !R.rv[n2][k]; rer(); });
  $$("[data-gg]", app).forEach(b => b.onclick = () => { const n2 = +b.dataset.gg; GS(p.id)[n2] = GS(p.id)[n2] === 1 ? 0 : 1; save(); if (gistDone(p) === n && GS(p.id)[n2] === 1) toast(`All ${n} ${p.code} weeks understood. Now drill them!`); rer(); });
  $$("[data-gw]", app).forEach(b => b.onclick = () => go({ v: "week", c: p.id, n: +b.dataset.gw, tab: "learn" }));
}
function renderGistCheck(app) {
  const p = PK.get(R.c); if (!p || !p.gist) { R = { v: "gist" }; return render(); } withC(p.id);
  const Qs = R.qs || (R.qs = shuffle(p.gist.flatMap(g => (g.check || []).map(([q, a]) => ({ n: g.n, q, a })))));
  const k = R.k || 0;
  if (k >= Qs.length) {
    const miss = [...new Set(R.miss || [])]; miss.forEach(n => GS(p.id)[n] = 0); save();
    app.innerHTML = `<div class="wrap nodock">${topbar(p.code + " · quick check", "Done")}<div class="card center"><div class="score">${Qs.length - (R.missN || 0)}/${Qs.length}</div><div class="small mute">answered from memory</div></div><div class="gap"></div>
    ${miss.length ? `<div class="card tint"><b>Re-read these weeks:</b> ${miss.sort((a, b) => a - b).map(n => `<button class="btn soft sm" data-rw="${n}" style="margin:3px">Week ${n}</button>`).join("")}</div>` : `<div class="card good"><b>Solid.</b> Move on to the exam drill.</div>`}
    <div class="gap"></div><button class="btn c block" id="bk2">Back to The Gist</button></div>`;
    $$("[data-rw]", app).forEach(b => b.onclick = () => { R = { v: "gistCourse", c: p.id }; render(); setTimeout(() => { const e = $("#gw" + b.dataset.rw); if (e) window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 70); }, 30); });
    $("#bk2", app).onclick = () => back(); return;
  }
  const c = Qs[k];
  app.innerHTML = `<div class="wrap nodock">${topbar(`${p.code} · quick check · ${k + 1} of ${Qs.length}`, "Say the answer out loud")}
  <div class="card" style="min-height:140px"><span class="eyebrow">Week ${c.n}</span><p style="font-weight:700;font-size:1.1rem">${F(c.q)}</p>${R.show ? `<div class="ans">${F(c.a)}</div>` : ""}</div><div class="gap"></div>
  ${R.show ? `<div class="row"><button class="btn ghost grow" id="no">Didn't know</button><button class="btn c grow" id="yes">${I.check} Knew it</button></div>` : `<button class="btn c block" id="rv">Show answer</button>`}</div>`;
  const nx = m => { if (m) { R.miss = (R.miss || []).concat([c.n]); R.missN = (R.missN || 0) + 1; } R.k = k + 1; R.show = false; render(); };
  const rv = $("#rv", app); if (rv) rv.onclick = () => { R.show = true; render(); };
  const y = $("#yes", app); if (y) y.onclick = () => nx(false);
  const no = $("#no", app); if (no) no.onclick = () => nx(true);
}

/* ---------- exam drill ---------- */
const METHOD = `<div class="card tint"><div class="eyebrow" style="color:var(--c,var(--ink))">How to answer any scenario question</div><ol class="pts small" style="padding-left:1.2em;margin:.5em 0 0"><li><b>Spot the trigger words</b> in the story (e.g. "simultaneous", "most urgent first", "can't deny sending").</li><li><b>Name the concept</b> in your first sentence.</li><li><b>Define it, then explain how it works</b> in 2–4 points.</li><li><b>Tie it back to the scenario</b> with an example. That's where the last marks are.</li></ol></div>`;
const drillTitle = it => plain(it.s || it.parts[0][0]).replace(/^\([a-z]+\)\s*/i, "");
const plusDays = n => dayKey(today() + n * DAY);
/* rubric: every model-answer point is one mark; points in brackets are extras */
const reqPts = it => { const L = []; it.parts.forEach((pt, a) => pt[1].forEach((x, b) => { if (!/^\(/.test(x.trim())) L.push([a, b]); })); return L; };
const skel = x => { const b = [...String(x).matchAll(/\*\*(.+?)\*\*/g)].map(m => m[1]); return b.length ? b.join(" · ") + " …" : plain(x).split(/\s+/).slice(0, 4).join(" ") + " …"; };
const attemptsOf = (c, i) => (S.att || []).filter(a => a.c === c && a.i === i);
const lastAtt = (c, i) => { const a = attemptsOf(c, i); return a[a.length - 1]; };
const isDue = (c, i) => { const d = (S.due[c] || {})[i]; return d && d <= dayKey(); };
const dueList = p => (p.drill || []).map((_, i) => i).filter(i => isDue(p.id, i));
const minsFor = it => Math.min(15, Math.max(4, it.parts.length * 4));
let TICK = null; const stopTick = () => { clearInterval(TICK); TICK = null; };
const fmtT = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
function tierOf(p, i) { const it = p.drill[i], H2 = p.examMap ? p.examMap.heat : []; let best = 0; (it.w || []).forEach(w => { const h = H2[w - 1]; if (h) best = Math.max(best, h.tier === "high" ? 3 : h.tier === "medium" ? 2 : 1); }); return best; }
function recordAttempt(p, i, pct, extra) {
  const k = dayKey(); S.att = S.att || []; S.att.push(Object.assign({ c: p.id, i, d: k, t: Date.now(), pct }, extra)); if (S.att.length > 1500) S.att = S.att.slice(-1500);
  S.due[p.id] = S.due[p.id] || {};
  if (pct >= 70) { DR(p.id)[i] = 1; const n = attemptsOf(p.id, i).filter(a => a.pct >= 70).length; if (n >= 2) delete S.due[p.id][i]; else S.due[p.id][i] = plusDays(2); }
  else { DR(p.id)[i] = 0; S.due[p.id][i] = plusDays(1); }
  if (!S.drillDay || S.drillDay.day !== k) S.drillDay = { day: k, n: {} }; S.drillDay.n[p.id] = (S.drillDay.n[p.id] || 0) + 1; save();
}
function renderDrillHome(app) {
  const cs = courses().filter(p => p.drill && p.drill.length);
  const due = cs.reduce((a, p) => a + dueList(p).length, 0), errN = errorItems().length;
  app.innerHTML = `<div class="wrap"><div class="top"><div class="t"><div class="eyebrow">Scenario questions</div><h1 style="font-size:1.8rem">Exam drill</h1></div></div>
  <p class="small mute" style="margin-top:0">Your exams are written scenario questions. Reading answers isn't enough. Write first, then mark yourself against the model answer.</p>
  <div class="tools">
   <button class="tool" id="dg">${I.flask}<b>${S.diag ? "Retake diagnostic" : "Start here: diagnostic"}</b><span>One cold question per course. Shows where you break down.</span></button>
   <button class="tool" id="mk">${I.quiz}<b>Mock exam</b><span>Timed, mixed questions. Write, then mark.</span></button>
   <button class="tool" id="er">${I.redo}<b>Error log${errN ? ` · ${errN}` : ""}</b><span>Every point you missed, and re-tests${due ? ` (${due} due today)` : ""}.</span></button>
   <button class="tool" id="pr">${I.spark}<b>Progress</b><span>Your cold scores day by day, and coverage.</span></button></div>
  ${S.diag ? diagSummary() : ""}
  <div class="gap2"></div><h2 style="font-size:1.25rem">Courses</h2><div class="gap"></div><div class="list">${cs.map(p => { const got = drillGot(p), n = p.drill.length, d = daysLeft(p.id), du = dueList(p).length; return `<button class="course" data-dc="${p.id}" style="--c:${colorOf(p.id)}"><span class="badge">${H(p.code).replace(" ", "<br>")}</span><span class="grow"><span class="ct">${H(p.title)}</span><br><span class="cs">${n} questions · ${got} mastered${du ? ` · ${du} to re-test` : ""} · ${H(dlText(d))}</span><span class="meter"><i style="width:${Math.round(100 * got / n)}%"></i></span></span></button>`; }).join("") || `<div class="card flat empty">No drills loaded yet.</div>`}</div>
  <div class="gap2"></div>${METHOD}</div>${dock()}`;
  $$("[data-dc]", app).forEach(b => b.onclick = () => go({ v: "drillList", c: b.dataset.dc }));
  $("#dg").onclick = startDiag; $("#mk").onclick = mockSetup; $("#er").onclick = () => go({ v: "errors" }); $("#pr").onclick = () => go({ v: "progress" });
}
function renderDrillList(app) {
  const p = PK.get(R.c); if (!p || !p.drill) { R = { v: "drill" }; return render(); } withC(p.id);
  const D = p.drill, st = DR(p.id), du = dueList(p);
  const order = D.map((_, i) => i).sort((a, b) => tierOf(p, b) - tierOf(p, a) || a - b);
  const nextI = du.length ? du[0] : order.find(i => st[i] !== 1);
  const tl = ["", "Less asked", "Often asked", "Most asked"], tc = ["", "", "warn", "bad"];
  app.innerHTML = `<div class="wrap">${topbar(p.code + " · exam drill", p.title)}
  <div class="row wrapr"><span class="chip c">${D.length} questions</span><span class="chip good">${drillGot(p)} mastered</span>${du.length ? `<span class="chip bad">${du.length} to re-test</span>` : ""}${drillToday(p.id) ? `<span class="chip">${drillToday(p.id)} done today</span>` : ""}</div><div class="gap"></div>
  <div class="tools"><button class="tool" id="start">${I.target}<b>${du.length ? "Re-test weak ones" : nextI == null ? "Practise again" : drillGot(p) ? "Continue" : "Start drilling"}</b><span>${du.length ? "Cold re-tests of questions you scored under 70% on." : "Most-asked topics first."}</span></button>
  <button class="tool" id="map">${I.eye}<b>Exam map</b><span>Which weeks the course and past papers ask about most.</span></button>
  <button class="tool" id="dec">${I.key}<b>Decoder sheet</b><span>Trigger words → topic → what to write.</span></button>
  <button class="tool" id="mk">${I.quiz}<b>Mock exam</b><span>${H(p.code)} only, timed.</span></button></div>
  <div class="gap2"></div><h2 style="font-size:1.25rem">Questions, most asked first</h2><div class="gap"></div><div class="list">${order.map(i => { const it = D[i], s = st[i], la = lastAtt(p.id, i), t = tierOf(p, i); return `<button class="wk ${s === 1 ? "mastered" : s === 0 ? "started" : "new"}" data-di="${i}"><span class="n">${s === 1 ? I.check.replace("<svg", '<svg style="width:18px;height:18px"') : i + 1}</span><span class="grow"><span class="wt" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${H(drillTitle(it))}</span><br><span class="ws">${t ? `<span class="chip ${tc[t]}" style="font-size:.66rem;padding:1px 7px">${tl[t]}</span> ` : ""}${H(it.src || "")}${la ? ` · last ${la.pct}%` : ""}${isDue(p.id, i) ? " · re-test due" : ""}</span></span>${I.next.replace("<svg", '<svg style="width:18px;height:18px;color:var(--mute)"')}</button>`; }).join("")}</div></div>${dock()}`;
  $("#start").onclick = () => go({ v: "drillItem", c: p.id, i: nextI == null ? order[0] : nextI, st: 0, cold: du.length > 0 });
  $("#dec").onclick = () => go({ v: "decoder", c: p.id }); $("#map").onclick = () => go({ v: "examMap", c: p.id });
  $("#mk").onclick = () => startMock([p.id], 4);
  $$("[data-di]", app).forEach(b => b.onclick = () => go({ v: "drillItem", c: p.id, i: +b.dataset.di, st: 0 }));
}
function drillSpeech(p, it, i) {
  const L = [`${p.code}. Question ${i + 1}.`];
  if (it.s) L.push(spoken(it.s));
  it.parts.forEach(pt => L.push(spoken(pt[0])));
  if (it.decode && it.decode.length) { L.push("Decode it."); it.decode.forEach(([a, b]) => L.push(`When you see ${spoken(a)}, think ${spoken(b)}.`)); }
  L.push("Get it. " + spoken(it.story));
  L.push("Model answer.");
  it.parts.forEach(pt => { L.push(spoken(pt[0])); pt[1].forEach(x => L.push(spoken(x))); if (typeof pt[2] === "string") L.push(spoken(pt[2])); });
  if (it.tip) L.push("Exam tip. " + spoken(it.tip));
  return L.join("\n");
}
const QKEY = (c, i) => c + ":" + i;
function shareText(p, it, i) {
  const ans = (S.ans || {})[QKEY(p.id, i)] || "[I wrote my answer on paper. Photo attached.]";
  const pts = reqPts(it).map(([a, b], k) => `${k + 1}. ${plain(it.parts[a][1][b])}`).join("\n");
  return `${p.code} exam drill: please mark my answer\n\nQUESTION\n${it.s ? plain(it.s) + "\n" : ""}${it.parts.map(pt => plain(pt[0])).join("\n")}\n\nMY ANSWER\n${ans}\n\nMARKING POINTS (1 mark each, out of ${reqPts(it).length})\n${pts}\n\nReply with my score and what I missed. Thanks!`;
}
async function shareForMarking(p, it, i) {
  const text = shareText(p, it, i); S.shared = (S.shared || 0) + 1; save();
  try { if (NATIVE() && WWCap.Share) { await WWCap.Share.share({ title: "Mark my answer", text }); return; } if (navigator.share) { await navigator.share({ title: "Mark my answer", text }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); toast("Copied. Paste it to a mate on WhatsApp to mark."); } catch (e) { sheet(`<h3>Send this to a mate</h3><textarea style="width:100%;height:50vh" readonly>${H(text)}</textarea>`); }
}
function renderDrillItem(app) {
  const p = PK.get(R.c); if (!p || !p.drill) { R = { v: "drill" }; return render(); } withC(p.id);
  const D = p.drill, i = Math.min(R.i || 0, D.length - 1), it = D[i], st = DR(p.id)[i];
  const Q = R.q, inQ = !!Q, mode = R.mode || "drill", test = inQ || R.cold;
  if (R.st == null) R.st = 0; const stg = R.st;
  const key = QKEY(p.id, i); S.ans = S.ans || {}; R.tick = R.tick || {};
  const qs = `<div class="panel"><div class="ph">${I.q} ${H(it.src || "Question")}${test ? " · cold" : ""}</div>${it.s ? `<p style="font-weight:600">${F(it.s)}</p>` : ""}${it.parts.map(pt => `<p>${F(pt[0])}</p>`).join("")}<p class="tiny mute" style="margin-top:.6em">About ${reqPts(it).length} marking points · aim for ${minsFor(it)} min</p></div>`;
  const writing = stg < 4 ? `<div class="panel" id="wp"><div class="ph">${I.pen} Write your answer first <span class="grow"></span><b id="tm" style="font-variant-numeric:tabular-nums;color:var(--ink)">${R.t0 ? fmtT(Math.round((Date.now() - R.t0) / 1000)) : fmtT(minsFor(it) * 60)}</b></div>
     ${R.t0 ? `<textarea id="ta" rows="7" placeholder="Type here, or write on paper and just use the timer. Start by naming the concept." style="width:100%;border:1px solid var(--line);border-radius:12px;padding:10px;font:inherit;background:var(--bg);color:var(--ink)">${H(S.ans[key] || "")}</textarea>` : `<p class="small mute">Answer before you look: name the concept, define it, explain how it works, tie it to the scenario. Use paper or type here.</p><button class="btn soft block" id="tw">${I.pen} Start ${minsFor(it)}-minute timer</button>`}</div>` : "";
  const dec = !test && stg >= 1 ? `<div class="panel pic"><div class="ph">${I.key} Decode it</div>${(it.decode || []).map(([a, b]) => `<p>“${F(a)}” → <b>${F(b)}</b></p>`).join("")}</div>` : "";
  const story = !test && stg >= 2 ? `<div class="panel lock" style="background:var(--warn-soft);border-color:transparent"><div class="ph" style="color:var(--warn)">${I.bulb} Get it</div><p>${F(it.story)}</p></div>` : "";
  const sk = !test && stg === 3 ? `<div class="panel" style="border-style:dashed"><div class="ph">${I.eye} Answer skeleton: fill in the rest out loud</div>${it.parts.map(pt => `<p style="font-weight:700;margin:.6em 0 .2em">${F(pt[0])}</p><ul class="pts small">${pt[1].map(x => `<li>${F(skel(x))}</li>`).join("")}</ul>`).join("")}</div>` : "";
  let ans = "";
  if (stg >= 4) {
    const marked = R.saved != null;
    ans = `${test ? `<div class="panel pic"><div class="ph">${I.key} Trigger words</div>${(it.decode || []).map(([a, b]) => `<p>“${F(a)}” → <b>${F(b)}</b></p>`).join("")}</div>` : ""}
    <div class="panel ex"><div class="ph">${I.check} Model answer: tick every point you wrote (or said in other words)</div>${it.parts.map((pt, a) => `<p style="font-weight:700;margin-top:.8em">${F(pt[0])}</p><div class="rub">${pt[1].map((x, b) => { const opt = /^\(/.test(x.trim()), on = R.tick[a + "." + b]; return `<button class="rp${on ? " on" : ""}${opt ? " opt" : ""}" data-rp="${a}.${b}" ${marked ? "disabled" : ""}><span class="bx">${on ? I.check : ""}</span><span>${F(x)}</span></button>`; }).join("")}</div>${typeof pt[2] === "string" ? `<p class="small"><i>${F(pt[2])}</i></p>` : ""}`).join("")}</div>
    ${S.ans[key] ? `<div class="panel"><div class="ph">${I.pen} What you wrote</div><p class="small" style="white-space:pre-wrap">${H(S.ans[key])}</p></div>` : ""}
    ${it.tip ? `<div class="panel" style="background:var(--c-soft);border-color:transparent"><div class="ph" style="color:var(--c)">${I.spark} Exam tip</div><p>${F(it.tip)}</p></div>` : ""}
    ${!marked ? `<div class="card flat"><b class="small">Did your first sentence name the right concept?</b><div class="gap"></div><div class="row"><button class="btn sm grow ${R.named === true ? "c" : "ghost"}" data-nm="1">Yes</button><button class="btn sm grow ${R.named === false ? "c" : "ghost"}" data-nm="0">No / didn't write</button></div></div>` : `<div class="card ${R.saved >= 70 ? "good" : "tint"} center"><div class="score">${R.saved}%</div><div class="small">${R.saved >= 70 ? "Pass level. It comes back once more in 2 days to lock it in." : "Saved to your error log. It comes back cold tomorrow."}</div></div>`}`;
  }
  const nreq = reqPts(it).length, nt = reqPts(it).filter(([a, b]) => R.tick[a + "." + b]).length;
  let btns;
  if (stg < 4) {
    btns = test ? `<button class="btn c block" id="show">${I.check} Done: show the model answer</button>`
      : stg === 0 ? `<div class="row"><button class="btn ghost grow" id="adv">${I.key} Help me decode it</button><button class="btn c grow" id="show">${I.check} Show answer</button></div>`
      : stg === 1 ? `<div class="row"><button class="btn ghost grow" id="adv">${I.bulb} Explain it simply</button><button class="btn c grow" id="show">${I.check} Show answer</button></div>`
      : stg === 2 ? `<div class="row"><button class="btn ghost grow" id="adv">${I.eye} Answer skeleton</button><button class="btn c grow" id="show">${I.check} Show answer</button></div>`
      : `<button class="btn c block" id="show">${I.check} Show the full model answer</button>`;
  } else if (R.saved == null) btns = `<button class="btn c block" id="sv">Save my score: ${nt}/${nreq} points (${nreq ? Math.round(100 * nt / nreq) : 0}%)</button>${!inQ ? `<button class="btn ghost block sm" id="skip" style="margin-top:8px">Skip marking</button>` : ""}`;
  else btns = `<div class="row"><button class="btn ghost grow" id="shr">${I.pen} Ask a mate to mark it</button><button class="btn c grow" id="nxt">${inQ ? (R.qi + 1 < Q.length ? "Next question" : "See results") : "Next question"} ${I.next}</button></div>`;
  app.innerHTML = `<div class="wrap nodock">${topbar(inQ ? `${mode === "diag" ? "Diagnostic" : "Mock exam"} · ${R.qi + 1} of ${Q.length} · ${p.code}` : `${p.code} · drill ${i + 1} of ${D.length}`, st === 1 && !inQ ? "Mastered ✓" : "Scenario question", `<button class="btn soft sm" data-listen id="ls">${I.play} Listen</button>`)}
  ${qs}${writing}${dec}${story}${sk}${ans}<div class="gap"></div>${btns}
  ${!inQ && R.saved == null && stg >= 4 ? "" : ""}
  ${!inQ ? `<div class="gap"></div><div class="row"><button class="btn ghost grow sm" id="pv" ${i === 0 ? "disabled" : ""}>${I.back} Previous</button><button class="btn ghost grow sm" id="nx" ${i === D.length - 1 ? "disabled" : ""}>Next ${I.next}</button></div>` : ""}</div>`;
  stopTick();
  if (R.t0 && stg < 4) TICK = setInterval(() => { const e = $("#tm"); if (!e || !e.isConnected) return stopTick(); const s = Math.round((Date.now() - R.t0) / 1000), lim = minsFor(it) * 60; e.textContent = fmtT(s); e.style.color = s > lim ? "var(--bad)" : "var(--ink)"; }, 1000);
  const ta = $("#ta", app); if (ta) ta.oninput = () => { S.ans[key] = ta.value; save(); };
  const tw = $("#tw", app); if (tw) tw.onclick = () => { R.t0 = Date.now(); R.wrote = true; render(); setTimeout(() => { const t = $("#ta"); if (t) t.focus(); }, 50); };
  const move = j => { stopTick(); stopSpeak(); R = { v: "drillItem", c: p.id, i: j, st: 0 }; render(); window.scrollTo(0, 0); };
  const adv = $("#adv", app); if (adv) adv.onclick = () => { R.st = stg + 1; R.helped = true; render(); };
  const sh = $("#show", app); if (sh) sh.onclick = () => { R.secs = R.t0 ? Math.round((Date.now() - R.t0) / 1000) : null; R.st = 4; stopTick(); render(); };
  $$("[data-rp]", app).forEach(b => b.onclick = () => { R.tick[b.dataset.rp] = !R.tick[b.dataset.rp]; const y = window.scrollY; render(); window.scrollTo(0, y); });
  $$("[data-nm]", app).forEach(b => b.onclick = () => { R.named = b.dataset.nm === "1"; const y = window.scrollY; render(); window.scrollTo(0, y); });
  const sv = $("#sv", app); if (sv) sv.onclick = () => {
    const pct = nreq ? Math.round(100 * nt / nreq) : 0; const missed = reqPts(it).filter(([a, b]) => !R.tick[a + "." + b]);
    recordAttempt(p, i, pct, { cold: !R.helped && (R.wrote || test), named: R.named == null ? null : R.named, wrote: !!R.wrote || !!S.ans[key], missed, mode, secs: R.secs });
    if (inQ) R.res = (R.res || []).concat([{ c: p.id, i, pct, named: R.named }]);
    R.saved = pct; const y = window.scrollY; render(); window.scrollTo(0, y);
  };
  const sk2 = $("#skip", app); if (sk2) sk2.onclick = () => { DR(p.id)[i] = DR(p.id)[i] === 1 ? 1 : 0; save(); move(Math.min(i + 1, D.length - 1)); };
  const shr = $("#shr", app); if (shr) shr.onclick = () => shareForMarking(p, it, i);
  const nxt = $("#nxt", app); if (nxt) nxt.onclick = () => {
    if (inQ) { const qi = R.qi + 1; if (qi >= Q.length) { const res = R.res || []; stopTick(); if (mode === "diag") { S.diag = { day: dayKey(), res }; save(); } go({ v: "qreport", mode, res }, false); return; } const [c, j] = Q[qi]; stopTick(); R = { v: "drillItem", c, i: j, st: 0, q: Q, qi, mode, res: R.res, t0: Date.now(), wrote: true }; render(); window.scrollTo(0, 0); return; }
    const du = dueList(p).filter(j => j !== i); const ord = D.map((_, j) => j).sort((a, b) => tierOf(p, b) - tierOf(p, a) || a - b);
    const n = du.length ? du[0] : ord.find(j => j !== i && DR(p.id)[j] !== 1); if (n == null) { toast(`All ${D.length} ${p.code} questions mastered!`); go({ v: "drillList", c: p.id }, false); } else { stopTick(); R = { v: "drillItem", c: p.id, i: n, st: 0, cold: du.length > 0 }; render(); window.scrollTo(0, 0); }
  };
  const pv = $("#pv", app); if (pv) pv.onclick = () => i > 0 && move(i - 1);
  const nx = $("#nx", app); if (nx) nx.onclick = () => i < D.length - 1 && move(i + 1);
  $("#ls", app).onclick = e => speak(drillSpeech(p, it, i), e.currentTarget);
}
/* ---------- diagnostic & mock ---------- */
function pickFor(p, n, avoid = []) {
  const D = p.drill, all = D.map((_, i) => i).filter(i => !avoid.includes(i));
  const du = all.filter(i => isDue(p.id, i)), fresh = shuffle(all.filter(i => !attemptsOf(p.id, i).length)).sort((a, b) => tierOf(p, b) - tierOf(p, a));
  const rest = shuffle(all.filter(i => !du.includes(i) && !fresh.includes(i))).sort((a, b) => (lastAtt(p.id, a) || { pct: 0 }).pct - (lastAtt(p.id, b) || { pct: 0 }).pct);
  return [...du, ...fresh, ...rest].slice(0, n);
}
function startQueue(Q, mode) { if (!Q.length) return toast("No questions available."); const [c, i] = Q[0]; go({ v: "drillItem", c, i, st: 0, q: Q, qi: 0, mode, res: [], t0: Date.now(), wrote: true }); }
function startDiag() {
  const cs = courses().filter(p => p.drill && p.drill.length);
  sheet(`<h3>Diagnostic: ${cs.length} questions</h3><p class="small">One unseen, most-asked question from each course. For each one:</p><ol class="pts small" style="padding-left:1.2em"><li>Answer it cold on paper or in the box. No hints. A timer runs.</li><li>Tick the model-answer points you actually wrote.</li><li>Say whether you named the right concept.</li></ol><p class="small">At the end you'll see, per course, whether your problem is <b>spotting the topic</b>, <b>remembering the points</b> or <b>writing them up</b>, and what to do about it.</p><button class="btn c block" id="go2">Start</button>`, s => { $("#go2", s).onclick = () => { closeSheet(); startQueue(cs.map(p => [p.id, pickFor(p, 1)[0]]), "diag"); }; });
}
function mockSetup() {
  const cs = courses().filter(p => p.drill && p.drill.length);
  sheet(`<h3>Mock exam</h3><p class="small mute">Timed and cold, like the real thing. Questions come from your weak spots and the most-asked topics.</p><div class="list">${cs.map(p => `<button class="btn ghost block" data-mc="${p.id}" style="justify-content:flex-start">${H(p.code)}: 4 questions</button>`).join("")}<button class="btn c block" data-mc="all">Mixed: 6 questions from all courses</button></div>`, s => $$("[data-mc]", s).forEach(b => b.onclick = () => { closeSheet(); b.dataset.mc === "all" ? startMock(cs.map(p => p.id), 6) : startMock([b.dataset.mc], 4); }));
}
function startMock(ids, n) {
  let Q = [];
  if (ids.length === 1) Q = pickFor(PK.get(ids[0]), n).map(i => [ids[0], i]);
  else { const per = {}; ids.forEach(c => per[c] = pickFor(PK.get(c), 3)); for (let r = 0; Q.length < n && r < 3; r++) shuffle(ids).forEach(c => { if (Q.length < n && per[c][r] != null) Q.push([c, per[c][r]]); }); }
  startQueue(Q, "mock");
}
function weakSpot(r) {
  if (r.named === false) return ["Spotting the topic", "Read the decoder sheet before every session, and do the 'Decode it' step on each drill."];
  if (r.pct < 50) return ["Remembering the points", "Use the answer skeleton step, then re-test cold the next day. The error log lists exactly what you missed."];
  if (r.pct < 70) return ["Writing it up", "Use the 4-step method: name, define, explain, tie to the scenario. One point per sentence."];
  return ["Strong", "Move on to mock exams for this course."];
}
function diagSummary() {
  const res = (S.diag && S.diag.res) || []; if (!res.length) return "";
  return `<div class="gap2"></div><div class="card flat"><div class="eyebrow">Your diagnostic (${H(fmtDate(S.diag.day))})</div>${res.map(r => { const p = PK.get(r.c); if (!p) return ""; const [w] = weakSpot(r); return `<div class="row sp" style="margin-top:8px"><b class="small">${H(p.code)}</b><span class="chip ${r.pct >= 70 ? "good" : r.pct >= 50 ? "warn" : "bad"}">${r.pct}% · ${H(w)}</span></div>`; }).join("")}</div>`;
}
function renderQReport(app) {
  const res = R.res || [], avg = res.length ? Math.round(res.reduce((a, r) => a + r.pct, 0) / res.length) : 0;
  app.innerHTML = `<div class="wrap nodock">${topbar(R.mode === "diag" ? "Diagnostic" : "Mock exam", "Your results")}
  <div class="card center"><div class="score">${avg}%</div><div class="small mute">average across ${res.length} question${res.length === 1 ? "" : "s"} · 70% is the pass line</div></div><div class="gap"></div>
  <div class="list">${res.map(r => { const p = PK.get(r.c), [w, tip] = weakSpot(r); return `<div class="card" style="--c:${colorOf(r.c)}"><div class="row sp"><b>${H(p.code)}</b><span class="chip ${r.pct >= 70 ? "good" : r.pct >= 50 ? "warn" : "bad"}">${r.pct}%</span></div><div class="small" style="margin-top:4px">${H(drillTitle(p.drill[r.i])).slice(0, 110)}…</div><div class="gap"></div><div class="small"><b>${R.mode === "diag" ? "Weak spot" : "Focus"}: ${H(w)}.</b> ${H(tip)}</div></div>`; }).join("")}</div>
  <div class="gap2"></div><button class="btn c block" id="er">${I.redo} Open my error log</button><div class="gap"></div><button class="btn ghost block" id="hm">Back to Drill</button></div>`;
  $("#er").onclick = () => go({ v: "errors" }, false); $("#hm").onclick = () => { stack.length = 0; go({ v: "drill" }, false); };
}
/* ---------- error log, progress, exam map ---------- */
function errorItems() {
  const out = []; for (const p of courses()) { if (!p.drill) continue; p.drill.forEach((it, i) => { const la = lastAtt(p.id, i); if (la && la.pct < 100 && la.missed && la.missed.length) out.push({ p, i, it, la }); }); }
  return out.sort((a, b) => a.la.pct - b.la.pct);
}
function renderErrors(app) {
  const E = errorItems(), due = courses().reduce((a, p) => a.concat(dueList(p).map(i => [p.id, i])), []);
  app.innerHTML = `<div class="wrap">${topbar("Exam drill", "Error log")}
  <p class="small mute" style="margin-top:0">Every point you missed on your latest attempt. Questions under 70% come back cold the next day, and passes come back once more after 2 days.</p>
  ${due.length ? `<button class="btn c block" id="rt">${I.redo} Re-test ${due.length} due question${due.length > 1 ? "s" : ""} cold</button><div class="gap"></div>` : ""}
  ${E.length ? `<div class="list">${E.map(({ p, i, it, la }) => `<div class="card" style="--c:${colorOf(p.id)}"><div class="row sp"><span class="chip c">${H(p.code)}</span><span class="chip ${la.pct >= 70 ? "good" : la.pct >= 50 ? "warn" : "bad"}">${la.pct}%${la.named === false ? " · topic missed" : ""}</span></div><p class="small" style="font-weight:700;margin:.5em 0">${H(drillTitle(it)).slice(0, 140)}</p><div class="small mute">You missed:</div><ul class="pts small">${la.missed.slice(0, 6).map(([a, b]) => it.parts[a] && it.parts[a][1][b] ? `<li>${F(it.parts[a][1][b])}</li>` : "").join("")}${la.missed.length > 6 ? `<li class="mute">+${la.missed.length - 6} more</li>` : ""}</ul><button class="btn soft sm" data-eq="${p.id}|${i}">Try it again cold</button></div>`).join("")}</div>` : `<div class="card flat empty">Nothing here yet. Write an answer and mark it, and anything you miss lands here.</div>`}</div>${dock()}`;
  const rt = $("#rt"); if (rt) rt.onclick = () => startQueue(due.slice(0, 10), "mock");
  $$("[data-eq]", app).forEach(b => b.onclick = () => { const [c, i] = b.dataset.eq.split("|"); go({ v: "drillItem", c, i: +i, st: 0, cold: true }); });
}
function renderProgress(app) {
  const cs = courses().filter(p => p.drill);
  const days = [...new Set((S.att || []).map(a => a.d))].sort().slice(-6);
  const row = p => { const A = (S.att || []).filter(a => a.c === p.id && a.cold);
    const per = days.map(d => { const firsts = {}; A.filter(a => a.d === d).forEach(a => { if (!(a.i in firsts)) firsts[a.i] = a.pct; }); const v = Object.values(firsts); return v.length ? { avg: Math.round(v.reduce((x, y) => x + y, 0) / v.length), n: v.length } : null; });
    const M = p.examMap, cov = M ? M.sources.filter(s => s[3] >= 0).length : 0, tot = M ? M.sources.length : 0;
    return `<div class="card" style="--c:${colorOf(p.id)}"><div class="row sp"><b>${H(p.code)}</b><span class="small mute">${drillGot(p)}/${p.drill.length} mastered</span></div>
    <div class="gap"></div><div class="small mute">Cold scores (first try each day, no hints)</div>
    ${days.length ? `<div class="bars">${per.map((x, k) => `<div class="bc"><div class="bv" style="height:${x ? Math.max(3, Math.round(x.avg * 0.72)) : 0}px;background:${x ? (x.avg >= 70 ? "var(--good)" : x.avg >= 50 ? "var(--warn)" : "var(--bad)") : "transparent"}"></div><div class="tiny">${x ? x.avg + "%" : "–"}</div><div class="tiny mute">${new Date(days[k] + "T00:00:00").toLocaleDateString(undefined, { weekday: "short" })}</div></div>`).join("")}</div>` : `<p class="small">No cold attempts yet.</p>`}
    <div class="small" style="margin-top:6px">Coverage: <b>${cov} of ${tot}</b> past, practice and TMA questions have a matching drill.</div></div>`; };
  app.innerHTML = `<div class="wrap">${topbar("Exam drill", "Progress")}
  <p class="small mute" style="margin-top:0">The real test is whether your <b>cold</b> scores (written before seeing hints) rise day by day. Marking yourself can be generous, so check against a mate. You've sent <b>${S.shared || 0}</b> answer${(S.shared || 0) === 1 ? "" : "s"} out for marking.</p>
  <div class="list">${cs.map(row).join("")}</div></div>${dock()}`;
}
function renderExamMap(app) {
  const p = PK.get(R.c); if (!p || !p.examMap) { R = { v: "drill" }; return render(); } withC(p.id);
  const M = p.examMap, hs = M.heat.slice().sort((a, b) => b.score - a.score), lab = { high: "Most asked", medium: "Often asked", low: "Least asked: do last" }, cl = { high: "bad", medium: "warn", low: "" };
  const open = R.open || {};
  app.innerHTML = `<div class="wrap nodock">${topbar(p.code + " · exam map", "What gets asked")}
  <p class="small mute" style="margin-top:0">Built from ${M.sources.length} real questions: your past/practice papers and notes (weight 3), the course's own Tutor-Marked Assessment questions (weight 2), and the course outline (weight 1). Spend your time from the top down.</p>
  <div class="list">${hs.map(h => { const w = p.weeks.find(x => x.n === h.n), src = M.sources.filter(s => s[1] === h.n); return `<div class="card"><button class="row sp" data-wo="${h.n}" style="all:unset;display:flex;width:100%;cursor:pointer;gap:8px;align-items:center"><span class="grow"><span class="eyebrow">Week ${h.n}</span><br><b>${H(w ? w.title : "")}</b><br><span class="small mute">${h.past ? `${h.past} past/practice · ` : ""}${h.tma} TMA${h.other ? ` · ${h.other} outline` : ""} · ${h.drills.length} drill${h.drills.length === 1 ? "" : "s"}</span></span><span class="chip ${cl[h.tier]}">${lab[h.tier]}</span></button>
    ${open[h.n] ? `<div class="gap"></div><ul class="pts small">${src.map(s => `<li><span class="mute">${H(s[0])}:</span> ${H(s[2])} ${s[3] >= 0 ? `<button class="btn soft sm" style="padding:2px 8px;margin-left:4px" data-dq="${s[3]}">Drill ${s[3] + 1}</button>` : `<span class="chip" style="font-size:.66rem">read the week</span>`}</li>`).join("") || "<li>No exam evidence for this week yet.</li>"}</ul><button class="btn ghost sm" data-ow="${h.n}">Open Week ${h.n} lesson</button>` : ""}</div>`; }).join("")}</div></div>`;
  $$("[data-wo]", app).forEach(b => b.onclick = () => { R.open = Object.assign({}, open, { [b.dataset.wo]: !open[b.dataset.wo] }); const y = window.scrollY; render(); window.scrollTo(0, y); });
  $$("[data-dq]", app).forEach(b => b.onclick = () => go({ v: "drillItem", c: p.id, i: +b.dataset.dq, st: 0 }));
  $$("[data-ow]", app).forEach(b => b.onclick = () => go({ v: "week", c: p.id, n: +b.dataset.ow, tab: "learn" }));
}
function renderDecoder(app) {
  const p = PK.get(R.c); if (!p || !p.decoder) { R = { v: "drill" }; return render(); } withC(p.id);
  app.innerHTML = `<div class="wrap nodock">${topbar(p.code + " · decoder", "Trigger words → topic", `<button class="btn soft sm" data-listen id="ls">${I.play} Listen</button>`)}
  <p class="small mute" style="margin-top:0">If the question contains these words, it's asking about this topic. Write the points on the right.</p>
  ${tableHtml({ h: ["If the question says…", "It's about", "Write this"], r: p.decoder.map(([a, b, c]) => [a, "**" + b + "**", c]) })}
  <div class="gap"></div>${METHOD}</div>`;
  $("#ls", app).onclick = e => speak(p.decoder.map(([a, b, c]) => `If you see ${spoken(a)}: it's ${spoken(b)}. ${spoken(c)}`).join("\n"), e.currentTarget);
}

/* ---------- glance ---------- */
function glanceCard(p, w, withOne) {
  const memos = w.topics.filter(t => t.memo).map(t => t.memo).slice(0, 3);
  return `<div class="gl"><div class="eyebrow" style="color:var(--c)">Week ${w.n}</div><h3>${H(w.title)}</h3><p class="big">${F(w.big)}</p>${(w.glance || []).map(([h, L]) => `<h4>${F(h)}</h4><ul>${L.map(l => `<li>${F(l)}</li>`).join("")}</ul>`).join("")}
  ${withOne ? `<h4>Each part in one line</h4><ul>${w.topics.filter(t => t.one).map(t => `<li><b>${F(t.h)}:</b> ${F(t.one)}</li>`).join("")}</ul>` : ""}${memos.length ? `<div class="memo"><b>Memory tricks:</b> ${memos.map(F).join(" · ")}</div>` : ""}</div>`;
}
function renderGlancePick(app) {
  app.innerHTML = `<div class="wrap"><div class="top"><div class="t"><div class="eyebrow">One minute per week</div><h1 style="font-size:1.8rem">Glance notes</h1></div></div><p class="mute">Short notes for every week. Pick a course and read straight through, or open any week.</p><div class="gap"></div><div class="list">${courses().map(p => `<button class="course" data-g="${p.id}" style="--c:${colorOf(p.id)}"><span class="badge">${I.eye}</span><span class="grow"><span class="ct">${H(p.code)} · ${H(p.title)}</span><br><span class="cs">12 glance cards · about ${Math.round(p.weeks.length * 1.5)} min</span></span></button>`).join("")}</div></div>${dock()}`;
  $$("[data-g]", app).forEach(b => b.onclick = () => go({ v: "glanceAll", c: b.dataset.g }));
}
function renderGlanceAll(app) {
  const p = PK.get(R.c); withC(p.id);
  app.innerHTML = `<div class="wrap">${topbar(p.code, "Glance: all weeks", `<button class="iconbtn" id="pdf" aria-label="PDF">${I.pdf}</button>`)}<div class="list">${p.weeks.map(w => glanceCard(p, w, false)).join("")}</div><div class="gap2"></div><button class="btn c block" id="mx">${I.quiz} Test yourself: exam quiz</button></div>${dock()}`;
  $("#pdf").onclick = () => exportNotes(p, "glance");
  $("#mx").onclick = () => go({ v: "quiz", c: p.id, mode: "mix" });
}

/* ---------- week ---------- */
function panelsOf(t) {
  const P = [];
  if (t.one) P.push({ k: "one", label: "The idea in one line", icon: I.spark, html: `<p>${F(t.one)}</p>` });
  if (t.pic) P.push({ k: "pic", label: "Picture it", icon: I.bulb, html: arr(t.pic).map(x => `<p>${F(x)}</p>`).join("") });
  let how = arr(t.teach).map(x => `<p>${F(x)}</p>`).join("");
  if (t.diagram) how += `<pre class="code">${H(t.diagram)}</pre>`;
  if (t.table) how += tableHtml(t.table);
  if (t.steps) how += `<ol class="stp">${t.steps.map(s => `<li>${F(s)}</li>`).join("")}</ol>`;
  if (t.code) how += `<pre class="code">${H(t.code)}</pre>`;
  if (how) P.push({ k: "how", label: "How it works", icon: I.books, html: how });
  if (t.ex) P.push({ k: "ex", label: "See it in action", icon: I.flask, html: arr(t.ex).map(x => `<p>${F(x)}</p>`).join("") });
  if (t.pts || t.memo || t.trap) P.push({ k: "lock", label: "Lock it in for the exam", icon: I.lock, html: (t.pts ? ptsHtml(t.pts) : "") + (t.memo ? `<div class="memo"><b>Memory trick</b>${F(t.memo)}</div>` : "") + (t.trap ? `<div class="trap"><b>Watch out</b>${F(t.trap)}</div>` : "") });
  if (t.ask) P.push({ k: "check", label: "Check yourself", icon: I.q, html: `<p><b>${F(t.ask[0])}</b></p><p class="small mute">Say or write your answer first, then reveal it.</p><div class="ans" id="ans" hidden>${F(t.ask[1])}</div>` });
  return P;
}
function renderWeek(app) {
  const p = PK.get(R.c), w = p && p.weeks.find(x => x.n === R.n); if (!w) { R = { v: "today" }; return render(); }
  withC(p.id); S.last = { c: p.id, n: w.n }; save();
  const tabs = [["learn", "Learn"], ["glance", "Glance"], ["quiz", "Quiz"], ["theory", "Exam Qs"], ["cards", "Cards"]];
  const head = `${topbar(`${p.code} · Week ${w.n}`, w.title)}<div class="tabs">${tabs.map(([k, l]) => `<button data-tab="${k}" class="${R.tab === k ? "on" : ""}">${l}</button>`).join("")}</div>`;
  let body = "";
  if (R.tab === "learn") body = learnHtml(p, w);
  else if (R.tab === "glance") { body = glanceCard(p, w, true) + `<div class="gap"></div><div class="row"><button class="btn ghost grow" id="tolearn">${I.books} Learn it</button><button class="btn c grow" id="toquiz">${I.quiz} Take the quiz</button></div>`; WP(p.id, w.n).glanced = true; save(); }
  else if (R.tab === "quiz") body = `<div class="card center"><div class="eyebrow">Week ${w.n} quiz</div><div class="gap"></div><div class="score">${w.mcq.length}</div><div class="mute">questions${WP(p.id, w.n).quiz != null ? ` · your best ${WP(p.id, w.n).quiz}%` : ""}</div><div class="gap2"></div><button class="btn c block" id="startq">${I.quiz} Start the quiz</button><p class="tiny mute">Answer, and the app explains why. Wrong answers go to "Fix your mistakes".</p></div>`;
  else if (R.tab === "theory") body = `<p class="small mute">Exam-style questions with model answers. Try answering in your head, then reveal.</p>` + w.theory.map((q, i) => `<div class="card" style="margin-top:12px"><div class="row sp"><span class="eyebrow">Question ${i + 1}</span><span class="chip c">${q[1]} marks</span></div><p style="font-weight:700;margin:.5em 0">${F(q[0])}</p><button class="btn soft sm" data-th="${i}">Show model answer</button><div class="ans" id="th${i}" hidden><ul class="pts">${q[2].map(x => `<li>${F(x)}</li>`).join("")}</ul>${q[3] ? `<p class="small"><b>Example:</b> ${F(q[3])}</p>` : ""}</div></div>`).join("");
  else if (R.tab === "cards") body = cardsHtml(p, w);
  app.innerHTML = `<div class="wrap">${head}<div id="wb">${body}</div></div>`;
  $$("[data-tab]", app).forEach(b => b.onclick = () => { stopSpeak(); R.tab = b.dataset.tab; render(); });
  if (R.tab === "learn") wireLearn(app, p, w);
  if (R.tab === "glance") { $("#tolearn").onclick = () => { R.tab = "learn"; render(); }; $("#toquiz").onclick = () => go({ v: "quiz", c: p.id, n: w.n, mode: "week" }); }
  if (R.tab === "quiz") $("#startq").onclick = () => go({ v: "quiz", c: p.id, n: w.n, mode: "week" });
  if (R.tab === "theory") $$("[data-th]", app).forEach(b => b.onclick = () => { const a = $("#th" + b.dataset.th); a.hidden = !a.hidden; b.textContent = a.hidden ? "Show model answer" : "Hide answer"; });
  if (R.tab === "cards") wireCards(app, p, w);
}
function learnHtml(p, w) {
  const wp = WP(p.id, w.n); const ti = Math.min(wp.ti, w.topics.length - 1); const t = w.topics[ti];
  const P = panelsOf(t); const step = R.all ? P.length - 1 : Math.min(wp.step, P.length - 1);
  const isLast = step >= P.length - 1, isCheck = P[step].k === "check", lastTopic = ti === w.topics.length - 1;
  const seg = `<div class="steps">${w.topics.map((_, i) => `<i class="${i < ti ? "done" : i === ti ? "on" : ""}"></i>`).join("")}</div>`;
  const nextLbl = !isLast ? (P[step + 1].k === "check" ? "Check yourself" : "Continue") : lastTopic ? "Finish the week" : "Next part";
  return `${seg}<div class="row sp small mute"><span>Part ${ti + 1} of ${w.topics.length}</span><span class="row" style="gap:8px"><button class="btn soft sm" data-listen>${I.play} Listen</button>${!R.all && P.length > 1 ? `<button class="btn soft sm" id="all">Show all</button>` : ""}</span></div><div class="gap"></div>
  <div class="lt"><h2>${H(t.h)}</h2>${t.tier ? `<span class="tier ${t.tier}">${TIER[t.tier]}</span>` : ""}</div>
  ${P.slice(0, step + 1).map((x, i) => `<div class="panel ${x.k}" id="pn${i}"><div class="ph">${x.icon}${x.label}</div>${x.html}</div>`).join("")}
  <div class="nextbar">${ti > 0 || step > 0 ? `<button class="iconbtn" id="prev" aria-label="Back a step">${I.back}</button>` : ""}${isCheck && isLast ? `<button class="btn soft grow" id="reveal">Reveal answer</button><button class="btn c grow" id="nx" hidden>${nextLbl}</button>` : `<button class="btn c grow" id="nx">${nextLbl} ${I.next}</button>`}</div>`;
}
function wireLearn(app, p, w) {
  const wp = WP(p.id, w.n); const ti = Math.min(wp.ti, w.topics.length - 1); const t = w.topics[ti]; const P = panelsOf(t);
  const step = R.all ? P.length - 1 : Math.min(wp.step, P.length - 1);
  const lb = $("[data-listen]", app); lb.onclick = () => speak(topicSpeech(t), lb);
  const all = $("#all", app); if (all) all.onclick = () => { R.all = true; wp.step = P.length - 1; save(); render(); };
  const rv = $("#reveal", app); if (rv) rv.onclick = () => { $("#ans").hidden = false; rv.outerHTML = `<button class="btn soft grow" id="notyet">Not yet</button>`; $("#nx").hidden = false; $("#nx").innerHTML = "I knew it"; $("#notyet").onclick = () => { advance(true); }; };
  const advance = (missed) => {
    stopSpeak();
    if (missed && t.ask) S.mistakes.push({ c: p.id, n: w.n, ask: ti });
    if (!R.all && step < P.length - 1) { wp.step = step + 1; save(); render(); setTimeout(() => { const el = $("#pn" + (step + 1)); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30); return; }
    R.all = false;
    if (missed === false || (!t.ask)) wp.known = Math.max(wp.known, ti + 1);
    if (ti < w.topics.length - 1) { wp.ti = ti + 1; wp.step = 0; save(); render(); window.scrollTo(0, 0); return; }
    wp.learned = true; wp.ti = w.topics.length - 1; wp.step = P.length - 1; save(); go({ v: "done", c: p.id, n: w.n }, false);
  };
  $("#nx", app).onclick = () => advance(rv || $("#notyet") ? false : undefined);
  const pv = $("#prev", app); if (pv) pv.onclick = () => { stopSpeak(); R.all = false; if (step > 0) wp.step = step - 1; else if (ti > 0) { wp.ti = ti - 1; wp.step = panelsOf(w.topics[ti - 1]).length - 1; } save(); render(); };
  if (step > 0 && !R.all) setTimeout(() => { const el = $("#pn" + step); if (el && el.getBoundingClientRect().top > innerHeight * .6) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 20);
}
function renderDone(app) {
  const p = PK.get(R.c), w = p.weeks.find(x => x.n === R.n); withC(p.id);
  const nxt = p.weeks.find(x => !WP(p.id, x.n).learned);
  app.innerHTML = `<div class="wrap nodock"><div class="ob center"><div class="logo" style="margin:0 auto;background:var(--c)">${I.check}</div><div class="gap2"></div><div class="eyebrow">${H(p.code)} · Week ${w.n}</div><h1>Week learned.</h1><p class="mute">${H(w.title)}: ${w.topics.length} parts done. Now lock it in with the quiz, then read the glance card once more.</p><div class="gap2"></div>
  <button class="btn c block" id="q">${I.quiz} Take the Week ${w.n} quiz (${w.mcq.length} Qs)</button><div class="gap"></div><button class="btn ghost block" id="g">${I.eye} Read the glance card</button><div class="gap"></div>${nxt ? `<button class="btn ghost block" id="n">Next: Week ${nxt.n} ${I.next}</button>` : ""}<div class="gap"></div><button class="btn ghost block" id="h">Back to today</button></div></div>`;
  $("#q").onclick = () => go({ v: "quiz", c: p.id, n: w.n, mode: "week" }, false);
  $("#g").onclick = () => go({ v: "week", c: p.id, n: w.n, tab: "glance" }, false);
  if (nxt) $("#n").onclick = () => go({ v: "week", c: p.id, n: nxt.n, tab: "learn" }, false);
  $("#h").onclick = () => { stack.length = 0; go({ v: "today" }, false); };
}

/* ---------- flash cards ---------- */
function cardList(w) { return [...w.terms.map(([f, b]) => ({ f, b })), ...w.topics.filter(t => t.ask).map(t => ({ f: t.ask[0], b: t.ask[1] }))]; }
function cardsHtml(p, w) {
  const L = cardList(w); const i = (R.ci || 0) % L.length; const c = L[i];
  return `<div class="small mute center">Card ${i + 1} of ${L.length} · tap to flip</div><div class="gap"></div><div class="flip" id="fl"><div class="in"><div class="f">${F(c.f)}</div><div class="b">${F(c.b)}</div></div></div><div class="gap"></div><div class="row"><button class="btn ghost grow" id="cp">${I.back} Previous</button><button class="btn c grow" id="cn">Next ${I.next}</button></div>`;
}
function wireCards(app, p, w) {
  const L = cardList(w);
  $("#fl", app).onclick = () => $("#fl").classList.toggle("on");
  $("#cn", app).onclick = () => { R.ci = ((R.ci || 0) + 1) % L.length; render(); };
  $("#cp", app).onclick = () => { R.ci = ((R.ci || 0) - 1 + L.length) % L.length; render(); };
}

/* ---------- quizzes ---------- */
const mkQ = (p, w, qi) => { const [q, o, a, why] = w.mcq[qi]; const idx = shuffle(o.map((_, i) => i)); return { c: p.id, n: w.n, qi, q, o: idx.map(i => o[i]), a: idx.indexOf(a), why }; };
function buildQuiz() {
  if (R.mode === "week") { const p = PK.get(R.c), w = p.weeks.find(x => x.n === R.n); return shuffle(w.mcq.map((_, i) => mkQ(p, w, i))); }
  if (R.mode === "mix") { const p = PK.get(R.c); const all = p.weeks.flatMap(w => w.mcq.map((_, i) => [w, i])); const learned = all.filter(([w]) => WP(p.id, w.n).learned); const pool = learned.length >= 15 ? learned : all; return shuffle(pool).slice(0, 25).map(([w, i]) => mkQ(p, w, i)); }
  const out = []; S.mistakes.forEach(m => { const p = PK.get(m.c); if (!p) return; const w = p.weeks.find(x => x.n === m.n); if (!w) return; if (m.qi != null && w.mcq[m.qi]) out.push({ ...mkQ(p, w, m.qi), mk: m }); else if (m.ask != null && w.topics[m.ask] && w.topics[m.ask].ask) out.push({ c: p.id, n: w.n, open: w.topics[m.ask].ask, mk: m }); });
  return out.slice(0, 30);
}
function renderQuiz(app) {
  if (!R.qs) { R.qs = buildQuiz(); R.i = 0; R.right = 0; R.picked = null; }
  const qs = R.qs; const p = R.c ? PK.get(R.c) : null; if (p) withC(p.id);
  const title = R.mode === "week" ? `Week ${R.n} quiz` : R.mode === "mix" ? "Exam quiz" : "Fix your mistakes";
  if (!qs.length) { app.innerHTML = `<div class="wrap">${topbar(p ? p.code : "Review", title)}<div class="card empty">Nothing here right now. Well done.</div></div>${dock()}`; return; }
  if (R.i >= qs.length) return quizEnd(app, p, title);
  const q = qs[R.i]; const qp = PK.get(q.c);
  const head = `${topbar(`${qp.code} · Week ${q.n}`, title)}<div class="steps">${qs.map((_, i) => `<i class="${i < R.i ? "done" : i === R.i ? "on" : ""}"></i>`).join("")}</div><div class="small mute">Question ${R.i + 1} of ${qs.length}</div><div class="gap"></div>`;
  if (q.open) {
    app.innerHTML = `<div class="wrap" style="--c:${colorOf(q.c)}">${head}<div class="card"><div class="q">${F(q.open[0])}</div><div class="ans" id="oa" hidden>${F(q.open[1])}</div></div><div class="nextbar"><button class="btn soft grow" id="rv">Reveal answer</button></div></div>`;
    $("#rv").onclick = () => { $("#oa").hidden = false; $(".nextbar").innerHTML = `<button class="btn ghost grow" id="no">I got it wrong</button><button class="btn good grow" id="yes">I got it right</button>`; $("#no").onclick = () => { R.i++; render(); }; $("#yes").onclick = () => { S.mistakes = S.mistakes.filter(m => m !== q.mk); R.right++; save(); R.i++; render(); }; };
    return;
  }
  const K = "ABCD";
  app.innerHTML = `<div class="wrap" style="--c:${colorOf(q.c)}">${head}<div class="q">${F(q.q)}</div><div class="opts">${q.o.map((o, i) => `<button class="opt" data-o="${i}"><span class="k">${K[i]}</span><span>${F(o)}</span></button>`).join("")}</div><div id="why"></div><div class="nextbar" id="nb" hidden><button class="btn c grow" id="nx">${R.i === qs.length - 1 ? "See my score" : "Next question"} ${I.next}</button></div></div>`;
  $$("[data-o]", app).forEach(b => b.onclick = () => {
    const pick = +b.dataset.o, ok = pick === q.a;
    $$("[data-o]", app).forEach((x, i) => { x.disabled = true; if (i === q.a) x.classList.add("right"); else if (i === pick) x.classList.add("wrong"); });
    $("#why").innerHTML = `<div class="why"><b>${ok ? "Correct." : "Not quite. The answer is " + K[q.a] + "."}</b> ${F(q.why || "")}</div>`;
    if (ok) { R.right++; if (q.mk) S.mistakes = S.mistakes.filter(m => m !== q.mk); }
    else if (!q.mk && !S.mistakes.some(m => m.c === q.c && m.n === q.n && m.qi === q.qi)) S.mistakes.push({ c: q.c, n: q.n, qi: q.qi });
    save(); $("#nb").hidden = false; $("#nb").scrollIntoView({ behavior: "smooth", block: "end" });
  });
  $("#nx", app).onclick = () => { R.i++; render(); window.scrollTo(0, 0); };
}
function quizEnd(app, p, title) {
  const pct = Math.round(100 * R.right / R.qs.length);
  if (R.mode === "week") { const wp = WP(R.c, R.n); wp.quiz = Math.max(wp.quiz == null ? 0 : wp.quiz, pct); }
  if (R.task) markDone(R.task); if (R.mode === "mix" && p) markDone(`${p.id}:mix`);
  save();
  const msg = pct >= 80 ? "Excellent. You know this." : pct >= 60 ? "Good. Read the glance card once more to close the gaps." : "Go back through the lesson for the parts you missed, then try again.";
  app.innerHTML = `<div class="wrap nodock"><div class="ob center"><div class="eyebrow">${H(title)}</div><div class="gap"></div><div class="score" style="color:${pct >= 60 ? "var(--good)" : "var(--bad)"}">${pct}%</div><div class="mute">${R.right} of ${R.qs.length} correct</div><div class="gap"></div><p>${msg}</p><div class="gap2"></div>
  <button class="btn c block" id="again">${I.redo} Try again</button><div class="gap"></div>${R.mode === "week" ? `<button class="btn ghost block" id="gl">${I.eye} Read the glance card</button><div class="gap"></div>` : ""}${S.mistakes.length && R.mode !== "mistakes" ? `<button class="btn ghost block" id="mi">Fix my mistakes (${S.mistakes.length})</button><div class="gap"></div>` : ""}<button class="btn ghost block" id="h">Back to today</button></div></div>`;
  $("#again").onclick = () => { R.qs = null; render(); };
  const gl = $("#gl"); if (gl) gl.onclick = () => go({ v: "week", c: R.c, n: R.n, tab: "glance" }, false);
  const mi = $("#mi"); if (mi) mi.onclick = () => go({ v: "quiz", mode: "mistakes" }, false);
  $("#h").onclick = () => { stack.length = 0; go({ v: "today" }, false); };
}

/* ---------- me / settings ---------- */
function renderMe(app) {
  const cur = { dept: S.dept, level: S.level, sem: S.sem };
  const hidden = S.hidden.filter(id => PK.has(id));
  app.innerHTML = `<div class="wrap"><div class="top"><div class="t"><div class="eyebrow">Weekwise ${VERSION}</div><h1 style="font-size:1.8rem">${H(S.name || "Me")}</h1></div></div>
  <div class="card"><b>Your name</b><input class="in-t" id="nm" value="${H(S.name)}" style="margin-top:8px"></div>
  <div class="card"><b>Exam dates</b><div class="small mute">Your daily plan is built from these.</div><div class="gap"></div>${datesFields()}<div class="gap"></div><button class="btn block" id="svd">Save dates</button></div>
  <div class="card"><b>Your class</b>${classFields("me")}<div class="gap"></div><button class="btn ghost block" id="svc">Save class</button></div>
  <div class="card"><b>Look</b><label class="f">Theme</label><div class="seg" id="th">${[["auto", "Auto"], ["light", "Light"], ["dark", "Dark"]].map(([v, l]) => `<button data-v="${v}" class="${S.theme === v ? "on" : ""}">${l}</button>`).join("")}</div><label class="f">Text size</label><div class="seg" id="fs">${[[15, "Small"], [16, "Normal"], [18, "Large"], [20, "Huge"]].map(([v, l]) => `<button data-v="${v}" class="${S.fs === v ? "on" : ""}">${l}</button>`).join("")}</div></div>
  <div class="card"><b>Courses</b><div class="small mute">${S.catChecked ? "Last checked " + new Date(S.catChecked).toLocaleString() : "Not checked online yet"}</div><div class="gap"></div><button class="btn ghost block" id="upd">${I.redo} Check for new or updated courses</button>${hidden.length ? `<div class="gap"></div>${hidden.map(id => `<button class="btn soft block sm" data-unhide="${id}" style="margin-top:6px">Bring back ${H(PK.get(id).code)}</button>`).join("")}` : ""}</div>
  <div class="card"><b>Progress</b><div class="small mute">${S.mistakes.length} saved mistakes · ${S.streak.n} day streak</div><div class="gap"></div><button class="btn ghost block sm" id="rst">Reset all progress</button></div>
  <p class="tiny mute center">Everything stays on this device. Works offline.</p></div>${dock()}`;
  $("#nm").onchange = e => { S.name = e.target.value.trim(); save(); };
  $("#svd").onclick = () => { readDates(app); S.plan = null; save(); toast("Dates saved. Plan updated."); };
  wireClass(app, "me", cur);
  $("#svc").onclick = async () => { if (!cur.dept || !cur.level || !cur.sem) return toast("Choose department, level and semester."); Object.assign(S, cur); S.plan = null; save(); const r = await syncCourses(true).catch(() => ({})); toast(r && r.added ? `${r.added} course(s) added.` : "Class saved."); render(); };
  $$("#th button", app).forEach(b => b.onclick = () => { S.theme = b.dataset.v; save(); applyTheme(); render(); });
  $$("#fs button", app).forEach(b => b.onclick = () => { S.fs = +b.dataset.v; save(); applyTheme(); render(); });
  $("#upd").onclick = async () => { const b = $("#upd"); b.disabled = true; b.innerHTML = '<span class="spin"></span> Checking…'; const r = await syncCourses(true).catch(() => null); if (!r) toast("Couldn't reach the course list. Are you online?"); else toast(r.added || r.updated ? `${r.added} new, ${r.updated} updated.` : "You have the latest courses."); S.plan = null; save(); render(); };
  $$("[data-unhide]", app).forEach(b => b.onclick = () => { S.hidden = S.hidden.filter(x => x !== b.dataset.unhide); S.plan = null; save(); render(); });
  $("#rst").onclick = async () => { if (!await confirmBox("Reset all progress, quiz scores and mistakes?", "Reset")) return; S.prog = {}; S.mistakes = []; S.plan = null; S.last = null; save(); render(); toast("Progress reset."); };
}

/* =====================================================================
   PDF (pdf-lib, standard fonts)
   ===================================================================== */
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("Couldn't load " + src)); document.head.appendChild(s); }); }
function winAnsi(s) { const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "ⁿ": "n", "⁺": "+", "⁻": "-", "ˣ": "x", "ᵏ": "k" }; return String(s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁺⁻ˣᵏ]+/g, m => "^" + [...m].map(c => SUP[c]).join("")).replace(/Θ/g, "Theta").replace(/[⇄↔]/g, "<->").replace(/−/g, "-").replace(/₂/g, "2").replace(/₀/g, "0").replace(/≠/g, "!=").replace(/÷/g, "/").replace(/₦/g, "N").replace(/≤/g, "<=").replace(/≥/g, ">=").replace(/≈/g, "~").replace(/→/g, "->").replace(/←/g, "<-").replace(/√/g, "sqrt").replace(/∑/g, "Sum").replace(/θ/g, "theta").replace(/Ω/g, "Omega").replace(/ω/g, "omega").replace(/Δ/g, "Delta").replace(/δ/g, "delta").replace(/α/g, "alpha").replace(/β/g, "beta").replace(/λ/g, "lambda").replace(/μ/g, "mu").replace(/π/g, "pi").replace(/σ/g, "sigma").replace(/ε/g, "epsilon").replace(/∀/g, "for all ").replace(/∃/g, "exists ").replace(/¬/g, "not ").replace(/∨/g, " or ").replace(/∧/g, " and ").replace(/⋈/g, "JOIN").replace(/∪/g, "U").replace(/∩/g, "n").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[–—]/g, "-").replace(/…/g, "...").replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF•]/g, ""); }
async function shareFile(bytes, name, mime) {
  if (NATIVE() && WWCap.Filesystem) {
    let b64 = ""; const CH = 0x8000; for (let i = 0; i < bytes.length; i += CH) b64 += String.fromCharCode.apply(null, bytes.subarray(i, i + CH)); b64 = btoa(b64);
    const r = await WWCap.Filesystem.writeFile({ path: name, data: b64, directory: "CACHE" });
    try { await WWCap.Share.share({ title: name, url: r.uri, dialogTitle: "Save or send" }); } catch (e) { if (!/cancel/i.test(e.message || "")) throw e; }
    return;
  }
  const url = URL.createObjectURL(new Blob([bytes], { type: mime })); const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); toast("Saved to your downloads.");
}
async function exportNotes(p, kind) {
  toast("Making your PDF…");
  try {
    if (!window.PDFLib) await loadScript(BASE() + "lib/pdf-lib.min.js");
    const { PDFDocument, StandardFonts, rgb } = PDFLib; const doc = await PDFDocument.create();
    const F0 = await doc.embedFont(StandardFonts.Helvetica), FB = await doc.embedFont(StandardFonts.HelveticaBold), FS = await doc.embedFont(StandardFonts.TimesRomanBold), FI = await doc.embedFont(StandardFonts.HelveticaOblique), FC = await doc.embedFont(StandardFonts.Courier);
    const hex = colorOf(p.id).slice(1); const ACC = rgb(parseInt(hex.slice(0, 2), 16) / 255, parseInt(hex.slice(2, 4), 16) / 255, parseInt(hex.slice(4, 6), 16) / 255);
    const W = 595, Hh = 842, M = 46; let pg, y; const INK = rgb(.08, .1, .16), GREY = rgb(.42, .43, .47);
    const label = kind === "glance" ? "glance notes" : "exam notes";
    const newPage = () => { pg = doc.addPage([W, Hh]); y = Hh - M; pg.drawText(winAnsi(`${p.code} · Weekwise ${label}`), { x: M, y: 24, size: 8, font: F0, color: GREY }); pg.drawText(String(doc.getPageCount()), { x: W - M - 8, y: 24, size: 8, font: F0, color: GREY }); };
    const text = (t, o = {}) => { const { size = 10, font = F0, indent = 0, color = INK, gap = 3, bullet = "" } = o; t = winAnsi(plain(t)); const x0 = M + indent + (bullet ? 11 : 0); const maxW = W - M - x0; let line = "", first = true;
      const flush = () => { if (y < M + size + 4) newPage(); if (first && bullet) pg.drawText(winAnsi(bullet), { x: M + indent, y: y - size, size, font: F0, color }); pg.drawText(line, { x: x0, y: y - size, size, font, color }); y -= size * 1.38; first = false; };
      for (const w of t.split(/\s+/)) { const tt = line ? line + " " + w : w; if (font.widthOfTextAtSize(tt, size) > maxW && line) { flush(); line = w; } else line = tt; } if (line) flush(); y -= gap; };
    const mono = code => { String(code).split("\n").forEach(l => { let s = winAnsi(l.replace(/\t/g, "    ")); const max = Math.floor((W - 2 * M - 8) / 4.6); while (s.length > max) { if (y < M + 12) newPage(); pg.drawText(s.slice(0, max), { x: M + 8, y: y - 7.6, size: 7.6, font: FC, color: INK }); y -= 10; s = "    " + s.slice(max); } if (y < M + 12) newPage(); pg.drawText(s, { x: M + 8, y: y - 7.6, size: 7.6, font: FC, color: INK }); y -= 10; }); y -= 4; };
    const need = h => { if (y < M + h) newPage(); };
    newPage(); text(p.code, { size: 26, font: FS, gap: 0, color: ACC }); text(p.title, { size: 14, font: FB }); text(`${kind === "glance" ? "Glance notes: every week in one minute" : "Full exam notes"} · made ${new Date().toLocaleDateString()}`, { size: 9, color: GREY, gap: 12 });
    if (p.exam && p.exam.lines) { text("ABOUT THE EXAM", { size: 10.5, font: FB, color: ACC }); p.exam.lines.forEach(l => text(l, { bullet: "•", indent: 4, size: 9.5 })); y -= 8; }
    for (const w of p.weeks) {
      if (kind === "full") newPage(); else need(130);
      text(`WEEK ${w.n}`, { size: 9, font: FB, color: ACC, gap: 0 }); text(w.title, { size: kind === "full" ? 18 : 14, font: FS, gap: 3 }); text(w.big, { font: FI, size: 9.5, color: GREY, gap: 6 });
      (w.glance || []).forEach(([h, L]) => { need(36); text(h.toUpperCase(), { size: 8.5, font: FB, color: ACC, gap: 1 }); L.forEach(l => text(l, { bullet: "•", indent: 4, size: 9.5, gap: 1.2 })); y -= 3; });
      const memos = w.topics.filter(t => t.memo).map(t => t.memo); if (memos.length && kind === "glance") text("Memory tricks: " + memos.slice(0, 3).join("  ·  "), { font: FI, size: 9, indent: 4, gap: 4 });
      if (kind === "glance") { y -= 8; continue; }
      y -= 6; text("THE WEEK IN DETAIL", { size: 10, font: FB, color: ACC, gap: 4 });
      w.topics.forEach(t => {
        need(70); text(t.h + (t.tier === "m" ? "   [MUST KNOW]" : ""), { font: FB, size: 11.5, gap: 2 });
        if (t.one) text(t.one, { font: FI, size: 10, indent: 4, gap: 3 });
        (t.pts || []).forEach(x => text(x, { bullet: "•", indent: 4, gap: 1.5, size: 9.6 }));
        if (t.table) { text(t.table.h.filter(Boolean).join("  |  "), { size: 8, font: FB, color: GREY, indent: 4, gap: 1 }); t.table.r.forEach(r => { need(24); text(r[0], { font: FB, size: 9.4, indent: 4, bullet: "–", gap: .5 }); r.slice(1).forEach((x, i) => x && text((t.table.h.length > 2 && t.table.h[i + 1] ? t.table.h[i + 1] + ": " : "") + x, { size: 9.2, indent: 18, gap: 1 })); }); y -= 2; }
        (t.steps || []).forEach((s, i) => text(s, { bullet: (i + 1) + ".", indent: 4, gap: 1.5, size: 9.6 }));
        if (t.code) mono(t.code);
        if (t.ex) { text("Example: " + arr(t.ex).join(" "), { size: 9.3, indent: 4, gap: 1.5 }); }
        if (t.memo) text("Memory trick: " + t.memo, { font: FI, size: 9.3, indent: 4 });
        if (t.trap) text("Watch out: " + t.trap, { font: FI, size: 9.3, indent: 4 });
        y -= 5;
      });
      need(50); text("KEY TERMS", { size: 10, font: FB, color: ACC, gap: 3 }); w.terms.forEach(([a, b]) => text(`${a}: ${b}`, { size: 9.3, indent: 4, bullet: "•", gap: 1.2 }));
      need(60); y -= 5; text("LIKELY EXAM QUESTIONS", { size: 10, font: FB, color: ACC, gap: 3 });
      w.theory.forEach((q, i) => { need(50); text(`${i + 1}. ${q[0]}  [${q[1]} marks]`, { font: FB, size: 9.5, indent: 4, gap: 1.5 }); q[2].forEach(x => text(x, { size: 9, indent: 14, bullet: "•", gap: 1 })); if (q[3]) text("e.g. " + q[3], { size: 9, indent: 14, font: FI, gap: 1 }); y -= 4; });
    }
    const bytes = await doc.save(); await shareFile(bytes, `${p.code.replace(/[^A-Za-z0-9]+/g, "-")}-${kind === "glance" ? "glance" : "exam"}-notes.pdf`, "application/pdf");
  } catch (e) { toast("Couldn't make the PDF: " + (e.message || e)); }
}

/* =====================================================================
   BOOT
   ===================================================================== */
async function boot() {
  (window.WW_PACKS || []).forEach(addPack);
  S = await DB.get("s3").catch(() => null);
  if (!S) { S = fresh(); const old = await DB.get("state").catch(() => null); if (old && old.onboarded) { Object.assign(S, { name: old.name || "", dept: old.dept || "", level: old.level || "", sem: old.sem || "", theme: old.theme || "auto", fs: old.fs || 16 }); if (S.dept && S.level && S.sem) R = { v: "today" }; } }
  S = Object.assign(fresh(), S);
  for (const id of ["csc301", "csc303", "csc309", "ict305", "cyb201"]) { const p = await DB.get("pack:" + id).catch(() => null); if (p) addPack(p); }
  await getCatalog(false);
  const g = myGroup(); if (g) for (const e of g.packs) { if (!PK.has(e.id) || (PK.get(e.id).v || 1) < (e.v || 1)) { const p = await DB.get("pack:" + e.id).catch(() => null); if (p) addPack(p); } }
  if (!S.onboarded && S.dept && S.level && S.sem && S.name) { R = { v: "today" }; R.ob = 2; }
  applyTheme(); if (matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener && matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { applyTheme(); });
  render();
  if (S.dept && S.level && S.sem) syncCourses(true).then(r => { if (r && (r.added || r.updated)) { S.plan = null; save(); toast(`${r.added ? r.added + " new" : ""}${r.added && r.updated ? ", " : ""}${r.updated ? r.updated + " updated" : ""} course${(r.added + r.updated) > 1 ? "s" : ""}.`); if (S.onboarded && ["today", "courses", "glance"].includes(R.v)) render(); } }).catch(() => { });
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  if (NATIVE() && WWCap.App) WWCap.App.addListener("backButton", () => { if ($("#sheet") && !$("#sheet").hidden) return closeSheet(); if (!back()) WWCap.App.exitApp(); });
  window.addEventListener("popstate", () => back());
  if ("serviceWorker" in navigator && !NATIVE() && location.protocol.startsWith("http") && !window.WW_SINGLE) navigator.serviceWorker.register("sw.js").catch(() => { });
}
window.WWApp = { get S() { return S; }, go, PK, render, save };
boot();
})();
