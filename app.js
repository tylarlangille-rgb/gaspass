{
const { UNITS, Q, CARDS } = window.G2;
const U = Object.fromEntries(UNITS.map(u => [u.id, u]));
const QI = Object.fromEntries(Q.map(q => [q.id, q]));
const $ = s => document.querySelector(s);
const main = $('#main'), topEl = $('#top');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = n => Number(n).toLocaleString('en-CA');

/* ---------- accounts & saved progress ---------- */
const DEF = { name: '', theme: 'red', xp: 0, streak: 0, last: '', read: {}, best: {}, known: {}, miss: {}, elo: 1000, w: 0, l: 0, dr: 0, exams: [], bh: [] };
let S = Object.assign({}, DEF), ME = null, FB = null, signingUp = false, BOOTERR = '';
const CFG = window.G2_FIREBASE || null;
const LS = { get: (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
let saveT = null;
function save() {
  if (!ME) return;
  if (ME.mode === 'local') { const a = LS.get('bf-accounts', {}); if (a[ME.email]) { a[ME.email].data = S; LS.set('bf-accounts', a); } return; }
  if (!FB) return;
  clearTimeout(saveT);
  saveT = setTimeout(() => FB.db.collection('users').doc(ME.uid).set({ name: ME.name, data: JSON.parse(JSON.stringify(S)), updated: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true }).catch(() => toast('Couldn’t sync just now. It will retry on your next answer.')), 1200);
}
try { window.claude?.hot?.snapshot?.(() => S); } catch (e) {}
function useData(d) { S = Object.assign({}, DEF, d || {}); S.name = ME.name; applyTheme(); }
async function hashPw(email, pw) {
  const s = email + '|blueflame|' + pw;
  if (window.crypto && crypto.subtle) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
  let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return 'f' + h.toString(16);
}
const loadScript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
async function initCloud() {
  const b = 'https://www.gstatic.com/firebasejs/10.12.2/';
  for (const f of ['firebase-app-compat.js', 'firebase-auth-compat.js', 'firebase-firestore-compat.js']) await loadScript(b + f);
  firebase.initializeApp(CFG); FB = { auth: firebase.auth(), db: firebase.firestore() };
}
const authMsg = x => ({ 'auth/email-already-in-use': 'That email already has an account. Log in instead.', 'auth/invalid-credential': 'Wrong email or password.', 'auth/wrong-password': 'Wrong email or password.', 'auth/user-not-found': 'No account with that email yet.', 'auth/weak-password': 'Password needs at least 6 characters.', 'auth/invalid-email': 'Enter a valid email.', 'auth/too-many-requests': 'Too many tries. Wait a minute and try again.', 'auth/network-request-failed': 'No connection. Check your internet and try again.' }[x && x.code] || (x && x.message) || 'Something went wrong. Try again.');
const AUTH = {
  async signup(name, email, pw) {
    const legacy = LS.get('blueflame-g2-v1', null);
    if (FB) {
      const cr = await FB.auth.createUserWithEmailAndPassword(email, pw);
      await cr.user.updateProfile({ displayName: name });
      ME = { name, email, uid: cr.user.uid, mode: 'cloud' };
    } else {
      const a = LS.get('bf-accounts', {});
      if (a[email]) throw new Error('That email already has an account on this device. Log in instead.');
      a[email] = { name, h: await hashPw(email, pw), data: {}, created: Date.now() };
      LS.set('bf-accounts', a); LS.set('bf-session', email);
      ME = { name, email, mode: 'local' };
    }
    useData(legacy); save();
    if (legacy) try { localStorage.removeItem('blueflame-g2-v1'); } catch (e) {}
  },
  async login(email, pw) {
    if (FB) { await FB.auth.signInWithEmailAndPassword(email, pw); return; }
    const a = LS.get('bf-accounts', {}), acc = a[email];
    if (!acc || acc.h !== await hashPw(email, pw)) throw new Error('Wrong email or password.');
    LS.set('bf-session', email); ME = { name: acc.name, email, mode: 'local' }; useData(acc.data);
  },
  async logout() { if (FB) await FB.auth.signOut(); LS.set('bf-session', null); ME = null; S = Object.assign({}, DEF); applyTheme(); },
  async rename(n) {
    ME.name = n; S.name = n;
    if (FB) await FB.auth.currentUser.updateProfile({ displayName: n });
    else { const a = LS.get('bf-accounts', {}); if (a[ME.email]) { a[ME.email].name = n; LS.set('bf-accounts', a); } }
    save();
  }
};
const THEMES = [['red', 'GasPass red', '#E23B2E', '#A3241A', '#FFFFFF'], ['gas', 'Gas yellow', '#FFC61A', '#C99200', '#16181B'], ['flame', 'Flame blue', '#1F5EFF', '#1240B8', '#FFFFFF'], ['orange', 'Safety orange', '#FF7A1A', '#C2540A', '#16181B'], ['mint', 'Mint', '#21C58E', '#118A60', '#16181B'], ['violet', 'Violet', '#7A3FF2', '#5524B8', '#FFFFFF'], ['pink', 'Pink', '#FF4F9A', '#C21E68', '#FFFFFF'], ['steel', 'Steel', '#5B6472', '#3A414C', '#FFFFFF']];
function applyTheme() {
  const t = THEMES.find(x => x[0] === S.theme) || THEMES[0], r = document.documentElement.style;
  r.setProperty('--yel', t[2]); r.setProperty('--yeld', t[3]); r.setProperty('--onyel', t[4]);
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', t[2]);
}
const themeBar = () => `<div class="themes" role="radiogroup" aria-label="Theme colour">${THEMES.map(t => `<button class="sw ${(S.theme || 'red') === t[0] ? 'on' : ''}" style="--c:${t[2]}" data-act="theme" data-v="${t[0]}" role="radio" aria-checked="${(S.theme || 'red') === t[0]}" aria-label="${t[1]}" title="${t[1]}"></button>`).join('')}</div>`;
const dstr = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
function touch() {
  const t = dstr(new Date()); if (S.last === t) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  S.streak = S.last === dstr(y) ? S.streak + 1 : 1; S.last = t; save();
}
function lvl(xp) { let n = 1, need = 150, acc = 0; while (xp >= acc + need) { acc += need; n++; need += 50; } return { n, into: xp - acc, need }; }
function addXP(x) { const a = lvl(S.xp).n; S.xp += x; save(); const b = lvl(S.xp).n; if (b > a) toast('Level up! You reached level ' + b); }
function ready() {
  const les = UNITS.reduce((a, u) => a + (S.best[u.id] || 0), 0) / UNITS.length;
  const ex = S.exams.length ? Math.max(...S.exams.slice(-3).map(e => e.pct)) : 0;
  const fc = Object.keys(S.known).length / CARDS.length * 100;
  return Math.round(les * .45 + ex * .4 + fc * .15);
}
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }

/* ---------- timers ---------- */
let TM = [];
const every = (f, ms) => { const id = setInterval(f, ms); TM.push(() => clearInterval(id)); return id; };
const later = (f, ms) => { const id = setTimeout(f, ms); TM.push(() => clearTimeout(id)); return id; };
const stopAll = () => { TM.forEach(f => f()); TM = []; };

/* ---------- generated calculation questions ---------- */
const uniq = (c, w, alt) => { const out = [c]; for (const x of w.concat(alt)) { if (out.length === 4) break; if (!out.includes(x)) out.push(x); } return out; };
let gid = 0;
const GEN = {
  clock() {
    const dial = rnd([0.5, 1, 2]); const ok = [40, 45, 50, 60, 72, 75, 90, 100, 120].filter(i => (3600 * dial) % i === 0);
    const inp = rnd(ok), sec = 3600 * dial / inp, v = inp * 1000;
    return { u: 'u3', d: 2, q: `Only the furnace is running. The meter's ${dial} ft³ test dial takes ${sec} seconds for one turn. What is the input? (Natural gas, 1,000 Btu/ft³)`,
      a: uniq(fmt(v) + ' Btu/h', [fmt(v * 2) + ' Btu/h', fmt(v / 2) + ' Btu/h', fmt(Math.round(3600 / sec * 1000)) + ' Btu/h'], [fmt(v * 1.5) + ' Btu/h', fmt(v * 3) + ' Btu/h']),
      e: `3600 × ${dial} ÷ ${sec} = ${inp} ft³/h. Then ${inp} × 1,000 = ${fmt(v)} Btu/h.` };
  },
  psi() {
    const p = rnd([0.25, 0.5, 1, 2]); const f = x => (Math.round(x * 10) / 10) + ' in. w.c.';
    return { u: 'u3', d: 2, q: `Convert ${p} psi to inches of water column.`, a: uniq(f(p * 27.7), [f(p * 2.31), f(p * 14.7), f(p * 12)], [f(p * 4)]), e: `1 psi ≈ 27.7 in. w.c., so ${p} × 27.7 ≈ ${f(p * 27.7)}.` };
  },
  kpa() {
    const w = rnd([7, 3.5, 11, 14]); const f = x => x.toFixed(2) + ' kPa';
    return { u: 'u3', d: 2, q: `A manometer reads ${w} in. w.c. About how many kilopascals is that?`, a: uniq(f(w / 4.02), [f(w * 4), f(w / 27.7), f(w / 2)], [f(w / 10)]), e: `1 kPa ≈ 4.02 in. w.c., so ${w} ÷ 4.02 ≈ ${f(w / 4.02)}.` };
  },
  kw() {
    const k = rnd([5, 10, 15, 20, 30]);
    return { u: 'u3', d: 2, q: `A ${k} kW appliance is rated at about how many Btu/h?`, a: uniq(fmt(k * 3412) + ' Btu/h', [fmt(k * 1000) + ' Btu/h', fmt(k * 3600) + ' Btu/h', fmt(k * 100000) + ' Btu/h'], [fmt(k * 2500) + ' Btu/h']), e: `1 kW ≈ 3,412 Btu/h, so ${k} × 3,412 = ${fmt(k * 3412)} Btu/h.` };
  },
  sqrt() {
    const b = rnd([60, 80, 100]) * 1000, up = Math.random() < .5, np = up ? 7 : 1.75, nv = Math.round(b * Math.sqrt(np / 3.5) / 100) * 100;
    return { u: 'u3', d: 3, q: `A burner fires ${fmt(b)} Btu/h at 3.5 in. w.c. manifold pressure. If the pressure is ${up ? 'raised to 7' : 'lowered to 1.75'} in. w.c. with the same orifice, the input becomes about:`,
      a: uniq(fmt(nv) + ' Btu/h', [fmt(up ? b * 2 : b / 2) + ' Btu/h', fmt(b) + ' Btu/h', fmt(up ? b * 4 : b / 4) + ' Btu/h'], []), e: `Flow follows the square root of pressure: √(${np} ÷ 3.5) = ${Math.sqrt(np / 3.5).toFixed(3)}, so ${fmt(b)} × that ≈ ${fmt(nv)} Btu/h.` };
  },
  sens() {
    const c = rnd([800, 1000, 1200, 1400]), t = rnd([40, 45, 50, 55]), v = Math.round(1.08 * c * t);
    return { u: 'u8', d: 2, q: `A furnace moves ${fmt(c)} CFM with a ${t} °F temperature rise. What is its output?`, a: uniq(fmt(v) + ' Btu/h', [fmt(500 * c * t) + ' Btu/h', fmt(c * t) + ' Btu/h', fmt(Math.round(1.08 * c)) + ' Btu/h'], [fmt(v * 2) + ' Btu/h']), e: `1.08 × ${fmt(c)} × ${t} = ${fmt(v)} Btu/h.` };
  },
  rise() {
    const c = rnd([1000, 1200, 1500]), t = rnd([40, 45, 50, 60]), out = Math.round(1.08 * c * t);
    return { u: 'u8', d: 3, q: `A furnace delivers ${fmt(out)} Btu/h of heat into ${fmt(c)} CFM. What is the temperature rise?`, a: uniq(t + ' °F', [Math.round(t * 1.08) + ' °F', Math.round(t / 2) + ' °F', (t + 20) + ' °F'], [(t + 10) + ' °F']), e: `ΔT = Btu/h ÷ (1.08 × CFM) = ${fmt(out)} ÷ ${fmt(Math.round(1.08 * c))} ≈ ${t} °F.` };
  },
  ohm() {
    if (Math.random() < .5) {
      const r = rnd([8, 12, 16, 24, 48]), i = 24 / r; const f = x => (Math.round(x * 100) / 100) + ' A';
      return { u: 'u7', d: 2, q: `A 24 V control circuit has a ${r} Ω load. How much current flows?`, a: uniq(f(i), [f(24 * r), f(r / 24), f(120 / r)], [f(i * 2)]), e: `I = E ÷ R = 24 ÷ ${r} = ${f(i)}.` };
    }
    const i = rnd([0.5, 0.75, 1.5, 2]);
    return { u: 'u7', d: 2, q: `A gas valve draws ${i} A on a 24 V circuit. What is its power?`, a: uniq(24 * i + ' VA', [24 / i + ' VA', 120 * i + ' VA', i + 24 + ' VA'], [48 * i + ' VA']), e: `P = E × I = 24 × ${i} = ${24 * i} VA.` };
  },
  water() {
    const g = rnd([2, 3, 4, 5, 6]), t = 20, v = 500 * g * t;
    return { u: 'u10', d: 2, q: `A boiler loop flows ${g} GPM with a ${t} °F temperature drop. How much heat is delivered?`, a: uniq(fmt(v) + ' Btu/h', [fmt(Math.round(1.08 * g * t)) + ' Btu/h', fmt(Math.round(8.33 * g * t)) + ' Btu/h', fmt(v * 2) + ' Btu/h'], []), e: `500 × ${g} × ${t} = ${fmt(v)} Btu/h.` };
  }
};
const GENU = { u3: ['clock', 'psi', 'kpa', 'kw', 'sqrt'], u7: ['ohm'], u8: ['sens', 'rise'], u10: ['water'] };
const genQ = (name) => Object.assign({ id: 'g' + (gid++) }, GEN[name]());
const genAny = (maxD) => { let q; do q = genQ(rnd(Object.keys(GEN))); while (q.d > maxD); return q; };
function prep(raw) {
  const o = shuffle(raw.a.map((t, k) => ({ t, k })));
  return { id: raw.id, u: raw.u, d: raw.d, q: raw.q, e: raw.e, opts: o.map(x => x.t), ans: o.findIndex(x => x.k === 0) };
}

/* ---------- drawings ---------- */
const T = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o}>${s}</text>`;
const M = 'text-anchor="middle"', B = 'style="font-weight:700"';
const fl = (cx, b, w, h) => `M${cx - w / 2} ${b}Q${cx - w / 2} ${b - h * .45} ${cx} ${b - h}Q${cx + w / 2} ${b - h * .45} ${cx + w / 2} ${b}Z`;
const flame = (cx, b, w, h) => `<path d="${fl(cx, b, w, h)}" style="fill:var(--blue);opacity:.5"/><path d="${fl(cx, b, w * .5, h * .45)}" style="fill:var(--blue)"/>`;
const mascot = (cls = '') => `<svg class="mascot ${cls}" viewBox="0 0 100 110" aria-hidden="true"><defs><linearGradient id="mg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1F5EFF"/><stop offset="1" stop-color="#7DB6FF"/></linearGradient></defs><path d="M50 4C62 26 86 40 86 68C86 92 70 106 50 106C30 106 14 92 14 68C14 52 24 42 31 30C34 44 40 48 45 50C40 30 44 18 50 4Z" fill="url(#mg)"/><path d="M50 52C58 64 68 70 68 84C68 96 60 102 50 102C40 102 32 96 32 84C32 74 40 66 50 52Z" fill="#CFE2FF" opacity=".75"/><circle cx="38" cy="70" r="7" fill="#fff"/><circle cx="62" cy="70" r="7" fill="#fff"/><circle cx="39.5" cy="71" r="3.4" fill="#16181B"/><circle cx="63.5" cy="71" r="3.4" fill="#16181B"/><path d="M42 84Q50 91 58 84" stroke="#16181B" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="34" y="18" width="32" height="10" rx="3" fill="#FFC61A" transform="rotate(-8 50 23)"/></svg>`;
const star = on => `<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" style="fill:${on ? 'var(--yel)' : 'var(--line)'};stroke:${on ? 'var(--yeld)' : 'none'}"/></svg>`;

const FIG = {
rules: () => `<svg class="dg" viewBox="0 0 400 226"><path class="thin" d="M200 50V66H105V80M200 66H295V80M105 128V160"/>
<rect x="110" y="10" width="180" height="40" rx="8" style="fill:var(--yel);stroke:#16181B"/>${T(200, 35, 'TSSA Act, 2000', M + ' style="fill:#16181B;font-weight:700"')}
<rect x="14" y="80" width="182" height="48" rx="8" class="mt"/>${T(105, 100, 'O. Reg. 212/01', M + ' ' + B)}${T(105, 119, 'Gaseous Fuels', M + ' class="lb"')}
<rect x="204" y="80" width="182" height="48" rx="8" class="mt"/>${T(295, 100, 'O. Reg. 215/01', M + ' ' + B)}${T(295, 119, 'Fuel Industry Certificates', M + ' class="lb"')}
<rect x="14" y="160" width="372" height="54" rx="8" style="fill:var(--blues);stroke:var(--blue);stroke-width:1.6"/>${T(200, 183, 'CSA B149.1 install code · CSA B149.2 propane', M + ' ' + B)}${T(200, 202, 'plus the manufacturer’s certified instructions', M + ' class="lb"')}</svg>`,
ladder: () => `<div class="ladder"><div><b>G3</b><span>Entry-level certificate with a limited scope of work</span></div><div class="me"><b>G2</b><span>Install and service appliances up to <b>400,000 Btu/h</b></span></div><div><b>G1</b><span>No input limit, including large commercial and industrial appliances</span></div></div>`,
hazard: () => `<div class="cats" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><div style="background:var(--reds);border-color:var(--red)"><b>Immediate hazard</b>Leak, spillage, cracked heat exchanger, CO.<br><br><b style="font-size:17px">Shut off · tag · notify</b></div><div class="c1"><b>Unacceptable condition</b>Breaks the code but isn't immediately dangerous.<br><br><b style="font-size:17px">Tag · written notice · correct</b></div></div>`,
gascompare: () => `<svg class="dg" viewBox="0 0 400 210"><rect x="10" y="10" width="380" height="180" rx="6" class="thin" style="fill:var(--card)"/><line x1="200" y1="10" x2="200" y2="190" class="thin" stroke-dasharray="4 4"/>
<ellipse cx="105" cy="42" rx="80" ry="24" style="fill:var(--blue);opacity:.22"/><path class="arr" d="M105 152V74"/>${T(105, 47, 'Natural gas', M + ' ' + B)}${T(105, 176, 'SG ≈ 0.6 · rises', M + ' class="lb"')}
<rect x="210" y="156" width="170" height="34" style="fill:#E86A12;opacity:.3"/><path class="arrr" d="M295 46V140"/>${T(295, 178, 'Propane', M + ' ' + B)}${T(295, 32, 'SG ≈ 1.52 · sinks', M + ' class="lb"')}</svg>`,
triangle: () => `<svg class="dg" viewBox="0 0 400 252"><path d="M200 20L50 225H350Z" style="fill:var(--yels);stroke:var(--ink);stroke-width:2.5;stroke-linejoin:round"/>${flame(200, 190, 60, 110)}
${T(200, 246, 'Fuel (gas)', M + ' ' + B)}${T(118, 110, 'Heat', 'text-anchor="end" ' + B)}${T(118, 127, 'ignition', 'text-anchor="end" class="lb"')}${T(282, 110, 'Oxygen', B)}${T(282, 127, 'from air', 'class="lb"')}</svg>`,
flames: () => { const c = [['Normal', 'good mix'], ['Yellow tips', 'low primary'], ['Lifting', 'high primary'], ['Floating', 'no 2nd air']];
  return `<svg class="dg" viewBox="0 0 400 200">${c.map((k, i) => { const x = 50 + i * 100; let f = '';
    if (i === 0) f = flame(x, 140, 30, 72);
    if (i === 1) f = `<path d="${fl(x, 140, 30, 80)}" style="fill:var(--blue);opacity:.5"/><path d="${fl(x, 104, 16, 44)}" style="fill:#FFB81C"/><path d="${fl(x, 140, 15, 32)}" style="fill:var(--blue)"/>`;
    if (i === 2) f = flame(x, 122, 28, 64);
    if (i === 3) f = `<path d="M${x - 30} 140C${x - 40} 100 ${x - 8} 96 ${x - 18} 62C${x + 2} 84 ${x + 22} 70 ${x + 14} 42C${x + 42} 80 ${x + 34} 110 ${x + 30} 140Z" style="fill:#FFB81C;opacity:.75"/>`;
    return f + `<rect x="${x - 26}" y="140" width="52" height="12" rx="2" class="mt"/>${T(x, 176, k[0], M + ' ' + B)}${T(x, 194, k[1], M + ' class="lb"')}`; }).join('')}</svg>`; },
mano: () => `<span class="tag">Interactive</span><svg class="dg" viewBox="0 0 300 260" id="manoS"></svg><div class="ctl"><label for="manoR">Gas pressure applied to the left leg</label><input type="range" id="manoR" min="0" max="14" step="0.5" value="7"><div class="read" id="manoO"></div></div>`,
meter: () => `<span class="tag">Interactive</span><svg class="dg" viewBox="0 0 320 190" id="mtS"></svg><div class="ctl"><div class="row"><label class="grow" style="display:grid;gap:4px">Test dial<select id="mtD"><option value="0.5">½ ft³</option><option value="1">1 ft³</option><option value="2">2 ft³</option></select></label><label class="grow" style="display:grid;gap:4px">Seconds per turn<input type="number" id="mtT" min="5" max="300" value="30" inputmode="numeric"></label></div><div class="read" id="mtO"></div></div>`,
trap: () => `<svg class="dg" viewBox="0 0 400 244"><path class="pipe" d="M10 34h152v12H10z"/><path class="pipe" d="M150 46h12v116h-12z"/><path class="pipe" d="M162 150h170v12H162z"/><path class="pipe" d="M150 162h12v60h-12z"/><rect x="144" y="222" width="24" height="9" rx="2" style="fill:var(--ink)"/>
<path d="M146 76l20 14v-14l-20 14z" style="fill:var(--red);stroke:var(--ink);stroke-width:1.2"/><rect x="232" y="145" width="9" height="22" style="fill:var(--ink)"/><rect x="243" y="145" width="9" height="22" style="fill:var(--ink)"/>
<rect x="332" y="110" width="60" height="96" rx="6" class="mt"/>${T(362, 162, 'Appliance', M + ' style="font-size:12px;font-weight:700"')}
${T(14, 26, 'Gas supply', B)}${T(176, 88, 'Manual shut-off', 'class="lb"')}${T(242, 138, 'Union', M + ' class="lb"')}${T(140, 160, 'Tee', 'text-anchor="end" class="lb"')}
<path class="thin" d="M126 162v60M120 162h12M120 222h12"/>${T(116, 190, '≥ 75 mm', 'text-anchor="end" ' + B)}${T(116, 206, '(3 in.)', 'text-anchor="end" class="lb"')}${T(178, 216, 'Sediment trap: debris drops here', 'class="lb"')}</svg>`,
testgauge: () => { const cx = 100, cy = 100, r = 74, a = v => (225 - v * 9) * Math.PI / 180;
  let tk = ''; for (let v = 0; v <= 30; v += 5) { const p1 = [cx + r * Math.cos(a(v)), cy - r * Math.sin(a(v))], p2 = [cx + (r - 12) * Math.cos(a(v)), cy - (r - 12) * Math.sin(a(v))], p3 = [cx + (r - 26) * Math.cos(a(v)), cy - (r - 26) * Math.sin(a(v)) + 5]; tk += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" class="ln"/>${T(p3[0].toFixed(1), p3[1].toFixed(1), v, M + ' style="font-size:12px"')}`; }
  return `<svg class="dg" viewBox="0 0 400 220"><circle cx="${cx}" cy="${cy}" r="${r + 6}" style="fill:var(--card);stroke:var(--ink);stroke-width:3"/>${tk}<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r + 14}" style="stroke:var(--red);stroke-width:4;stroke-linecap:round"/><circle cx="${cx}" cy="${cy}" r="6" style="fill:var(--ink)"/>${T(cx, cy + 36, 'psig', M + ' class="lb"')}
<path class="pipe" d="M94 180h12v20h200v12H94z"/><path d="M240 196l20 12v-12l-20 12z" style="fill:var(--red);stroke:var(--ink);stroke-width:1.2"/>
${T(210, 40, 'Test at 15 psig or more', B)}${T(210, 60, 'for the time in the code table', 'class="lb"')}${T(210, 84, 'No pressure drop = tight', 'class="lb"')}${T(250, 192, 'Appliance controls isolated', M + ' class="lb"')}</svg>`; },
regulator: () => `<svg class="dg" viewBox="0 0 400 262"><path class="pipe" d="M8 188h56v24H8zM336 188h56v24h-56z"/><rect x="60" y="170" width="280" height="60" rx="8" class="mt"/>
<path d="M180 170V198H220V230" class="ln" style="stroke-width:3"/><rect x="184" y="204" width="32" height="8" rx="2" style="fill:var(--ink)"/><line x1="200" y1="204" x2="200" y2="110" class="ln"/>
<path d="M110 170L130 120H270L290 170" class="mt"/><path d="M130 110L150 40H250L270 110Z" class="mt"/><line x1="120" y1="112" x2="280" y2="112" style="stroke:var(--blue);stroke-width:5;stroke-linecap:round"/>
<path d="M200 50l12 6-24 8 24 8-24 8 24 8-24 8 12 6" class="ln"/><rect x="190" y="22" width="20" height="26" rx="2" style="fill:var(--ink)"/><path class="pipe" d="M262 70h34v10h-34z"/>
${T(300, 66, 'Vent', B)}<path class="thin" d="M112 66H188"/>${T(10, 70, 'Spring', B)}${T(10, 86, 'loading', 'class="lb"')}<path class="thin" d="M98 112H120"/>${T(10, 110, 'Diaphragm', B)}${T(10, 126, 'sensing', 'class="lb"')}
<path class="thin" d="M200 214V246H236"/>${T(240, 244, 'Valve: restricting', B)}${T(12, 182, 'Inlet', B)}${T(340, 182, 'Outlet', B)}</svg>`,
propane: () => `<svg class="dg" viewBox="0 0 400 200"><rect x="10" y="90" width="150" height="72" rx="36" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/><path d="M14 132H156A34 34 0 0 1 124 160H46A34 34 0 0 1 14 132Z" style="fill:#E86A12;opacity:.3"/>
${T(85, 116, 'Propane tank', M + ' ' + B)}${T(85, 150, 'liquid ≤ 80%', M + ' class="lb"')}<path class="pipe" d="M80 74h214v7H80z"/><rect x="82" y="81" width="6" height="10" style="fill:var(--ink)"/>
<circle cx="85" cy="74" r="11" style="fill:var(--yel);stroke:#16181B;stroke-width:2"/><circle cx="285" cy="77" r="11" style="fill:var(--yel);stroke:#16181B;stroke-width:2"/>
${T(85, 50, '1st stage', M + ' ' + B)}${T(85, 34, '≈ 10 psig', M + ' class="lb"')}${T(270, 50, '2nd stage', M + ' ' + B)}${T(270, 34, '≈ 11 in. w.c.', M + ' class="lb"')}
<rect x="300" y="20" width="10" height="170" style="fill:var(--ink3)"/><path class="pipe" d="M310 74h48v7h-48zM351 81h7v40h-7z"/><rect x="326" y="121" width="64" height="58" rx="6" class="mt"/>${T(358, 154, 'Appliance', M + ' style="font-size:12px;font-weight:700"')}${T(240, 112, 'House wall →', M + ' class="lb"')}</svg>`,
bunsen: () => `<svg class="dg" viewBox="0 0 400 236"><path class="pipe" d="M20 50h14v176H20z"/><rect x="34" y="150" width="16" height="12" style="fill:var(--ink)"/>
<path d="M70 134L120 146H370V168H120L70 180Z" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/>${[250, 282, 314, 346].map(x => flame(x, 146, 22, 46)).join('')}
<path class="arr flow" d="M52 156H116"/><path class="arr" d="M58 110L80 140"/><path class="arr" d="M58 204L80 176"/><path class="arr" d="M226 64L246 96"/><path class="arr" d="M384 64L364 96"/>
${T(27, 40, 'Manifold', M + ' ' + B)}${T(44, 142, 'Orifice', 'class="lb"')}${T(62, 104, 'Primary air', B)}${T(300, 50, 'Secondary air', M + ' ' + B)}${T(220, 194, 'Mixing tube (venturi)', M + ' class="lb"')}${T(298, 194, '', '')}</svg>`,
thermocouple: () => `<svg class="dg" viewBox="0 0 400 220"><rect x="54" y="130" width="14" height="74" style="fill:var(--ink3)"/>${flame(66, 132, 34, 74)}<rect x="84" y="100" width="7" height="104" rx="3" style="fill:#B87333;stroke:var(--ink);stroke-width:1"/>
<path d="M88 204C88 214 160 214 230 190H262" class="ln" style="stroke:#B87333;stroke-width:3"/><rect x="262" y="160" width="124" height="54" rx="8" class="mt"/><rect x="276" y="172" width="34" height="30" rx="3" style="fill:var(--yel);stroke:#16181B"/>
${T(318, 184, 'Gas valve', B)}${T(318, 200, 'magnet', 'class="lb"')}${T(30, 46, 'Pilot flame', B)}${T(100, 112, 'Thermocouple tip in flame', B)}${T(262, 144, '≈ 25–30 mV DC holds it open', 'class="lb"')}${T(200, 24, 'Pilot out → magnet drops → gas off', M + ' ' + B)}</svg>`,
flamerect: () => `<span class="tag">Animated</span><svg class="dg" viewBox="0 0 400 232"><rect x="40" y="168" width="190" height="22" rx="3" class="mt"/>${[70, 104, 138, 172, 206].map(x => flame(x, 168, 26, 58)).join('')}
<path d="M300 70H134V140" class="ln" style="stroke-width:4"/><rect x="270" y="20" width="118" height="80" rx="8" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/>
${T(329, 44, 'Control', M + ' ' + B)}${T(329, 62, 'sends AC', M + ' class="lb"')}${T(329, 80, 'reads DC µA', M + ' style="fill:var(--blue);font-weight:700"')}
<path d="M134 140V172M230 180H330V100" style="stroke:var(--blue);stroke-width:3;fill:none" class="flow"/><path d="M134 140V172M230 180H330V100" style="stroke:var(--blue);stroke-width:1;fill:none;opacity:.3"/>
${T(196, 62, 'Flame rod', M + ' ' + B)}${T(134, 212, 'Burner is the ground: at least 4 × the rod area', M + ' class="lb"')}</svg>`,
tstat: () => { const w = [['R', '#E23B2E', '24 V hot'], ['W', '#9AA0A8', 'Heat → gas valve'], ['G', '#12924A', 'Fan → blower'], ['Y', '#E0A800', 'Cool → A/C'], ['C', '#1F5EFF', 'Common']];
  return `<svg class="dg" viewBox="0 0 400 230"><rect x="10" y="30" width="86" height="180" rx="12" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/><rect x="292" y="30" width="98" height="180" rx="8" class="mt"/>${T(53, 22, 'Thermostat', M + ' ' + B)}${T(341, 22, 'Control board', M + ' ' + B)}
${w.map((k, i) => { const y = 66 + i * 32; return `<line x1="60" y1="${y}" x2="318" y2="${y}" style="stroke:${k[1]};stroke-width:4"/><circle cx="60" cy="${y}" r="5" style="fill:var(--ink)"/><circle cx="318" cy="${y}" r="5" style="fill:var(--ink)"/>${T(30, y + 6, k[0], 'style="font-weight:800;font-size:17px"')}${T(330, y + 6, k[0], 'style="font-weight:800;font-size:17px"')}${T(189, y - 7, k[2], M + ' class="lb"')}`; }).join('')}
${T(341, 226, '24 V AC from transformer', M + ' class="lb" style="font-size:11.5px"')}</svg>`; },
furnace: () => `<span class="tag">Animated sequence</span><svg class="dg" viewBox="0 0 400 300" id="fnS">
<rect x="20" y="112" width="74" height="64" rx="8" id="ft" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/>${T(57, 140, 'Thermostat', M + ' style="font-size:12px;font-weight:700"')}${T(57, 158, 'R–W', M + ' class="lb"')}<path class="thin" d="M94 144H120"/>
<rect x="120" y="20" width="176" height="272" rx="8" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/><rect x="226" y="0" width="22" height="22" class="mt"/>
<g id="fi"><circle cx="237" cy="54" r="19" style="fill:var(--sunk);stroke:var(--ink);stroke-width:2"/><g class="blade"><circle cx="237" cy="54" r="16" style="fill:none"/><path d="M237 40V68M223 54H251M227 44L247 64M247 44L227 64" class="ln" style="stroke-width:2.5"/></g></g>${T(270, 50, '', '')}
<rect x="134" y="42" width="40" height="24" rx="4" id="fp" style="fill:var(--card);stroke:var(--ink);stroke-width:1.6"/>${T(154, 59, 'PS', M + ' style="font-size:12px;font-weight:800"')}
<rect x="136" y="84" width="146" height="78" rx="6" class="mt"/>${[150, 182, 214, 246].map(x => `<rect x="${x}" y="90" width="24" height="66" rx="10" style="fill:var(--card);stroke:var(--ink3)"/>`).join('')}
<g id="ff">${[150, 182, 214, 246].map(x => flame(x + 12, 184, 18, 22)).join('')}</g><rect x="136" y="184" width="146" height="10" rx="2" class="mt"/>
<rect x="284" y="166" width="8" height="20" rx="2" id="fg" style="fill:#E86A12"/><line x1="128" y1="174" x2="142" y2="174" class="ln" style="stroke-width:3"/><text x="124" y="214" id="fsT" style="fill:var(--blue);font-weight:800">µA</text>
<rect x="190" y="202" width="46" height="24" rx="4" id="fv" style="fill:var(--card);stroke:var(--ink);stroke-width:1.6"/>${T(213, 219, 'Gas', M + ' style="font-size:12px;font-weight:800"')}<path class="pipe" d="M236 210h68v8h-68z"/>
<g id="fb"><circle cx="208" cy="258" r="25" style="fill:var(--sunk);stroke:var(--ink);stroke-width:2"/><g class="blade"><circle cx="208" cy="258" r="22" style="fill:none"/><path d="M208 238V278M188 258H228M194 244L222 272M222 244L194 272" class="ln" style="stroke-width:2.5"/></g></g>
<g id="fw"><path class="arrr" d="M150 30V2"/><path class="arrr" d="M176 30V2"/></g>
${T(300, 58, 'Inducer', B)}${T(300, 194, 'Igniter', B)}${T(318, 262, 'Blower', B)}${T(330, 230, '', '')}</svg>
<ol class="seq" id="fnL"></ol><div class="row" style="margin-top:10px"><button class="btn gh" id="fnP" style="min-height:44px">Pause</button><button class="btn gh" id="fnN" style="min-height:44px">Next step</button></div>`,
cats: () => `<div class="cats"><div class="hd"></div><div class="hd">Non-condensing</div><div class="hd">Condensing</div><div class="hd">Negative vent</div><div class="c1"><b>Category I</b>Natural draft and mid-efficiency. Type B vent.</div><div><b>Category II</b>Rare. ULC-S636 vent.</div><div class="hd">Positive vent</div><div><b>Category III</b>Sealed, ULC-S636 (BH) vent.</div><div class="c4"><b>Category IV</b>High-efficiency. ULC-S636 plastic or stainless.</div></div>`,
draft: () => `<svg class="dg" viewBox="0 0 400 262"><rect x="110" y="192" width="180" height="60" rx="6" class="mt"/>${T(200, 228, 'Appliance', M + ' ' + B)}<rect x="186" y="164" width="28" height="28" class="mt"/>
<path d="M148 152L184 122H216L252 152" style="fill:none;stroke:var(--ink);stroke-width:4;stroke-linejoin:round"/><rect x="188" y="16" width="24" height="106" class="mt"/>
<path class="arrr" d="M200 182V30"/><path class="arr" d="M120 182L172 158"/><path class="arr" d="M280 182L228 158"/>
${T(222, 40, 'Vent', B)}${T(258, 126, 'Draft hood', B)}${T(262, 160, 'relief opening', 'class="lb"')}${T(176, 76, 'Flue gases', 'text-anchor="end" ' + B)}${T(20, 176, 'Dilution air', B)}${T(20, 192, 'room air', 'class="lb"')}</svg>`,
terminal: () => `<svg class="dg" viewBox="0 0 400 252"><rect x="0" y="0" width="400" height="222" style="fill:var(--card)"/>${[30, 60, 90, 120, 150, 180, 210].map(y => `<line x1="0" y1="${y}" x2="400" y2="${y}" style="stroke:var(--line)"/>`).join('')}
<rect x="0" y="222" width="400" height="30" style="fill:light-dark(#CBBFA8,#3A332A)"/><rect x="30" y="34" width="92" height="96" rx="3" style="fill:var(--blues);stroke:var(--ink);stroke-width:2"/><path d="M76 34V130M30 82H122" class="thin"/>${T(76, 148, 'Window', M + ' class="lb"')}
<rect x="300" y="30" width="72" height="34" rx="3" class="mt"/><path d="M308 40H364M308 48H364M308 56H364" class="thin"/>${T(336, 82, 'Air intake (fan)', M + ' class="lb"')}
<rect x="322" y="140" width="44" height="58" rx="4" class="mt"/>${T(344, 174, 'Meter', M + ' style="font-size:12px;font-weight:700"')}
<circle cx="200" cy="160" r="15" style="fill:var(--ink)"/><circle cx="200" cy="160" r="7" style="fill:var(--ink3)"/>${T(200, 136, 'Vent terminal', M + ' ' + B)}
<path d="M200 176V222M193 222H207" style="stroke:var(--red);stroke-width:2;fill:none"/>${T(208, 206, '≥ 12 in.', 'style="fill:var(--red);font-weight:700"')}
<path d="M122 160H184" style="stroke:var(--red);stroke-width:2"/>${T(152, 178, '≥ 12 in.*', M + ' style="fill:var(--red);font-weight:700"')}
<path d="M216 168H322" style="stroke:var(--red);stroke-width:2"/>${T(270, 190, '≥ 3 ft', M + ' style="fill:var(--red);font-weight:700"')}
<path d="M212 150L302 64" style="stroke:var(--red);stroke-width:2;stroke-dasharray:5 4"/>${T(262, 120, '≥ 6 ft', 'style="fill:var(--red);font-weight:700"')}</svg>`,
wh: () => `<svg class="dg" viewBox="0 0 400 300"><rect x="130" y="34" width="140" height="222" rx="14" style="fill:var(--card);stroke:var(--ink);stroke-width:2.5"/><rect x="190" y="34" width="20" height="200" style="fill:var(--sunk);stroke:var(--ink3)"/><path d="M193 60l14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12" class="thin"/>
<path d="M176 34L186 16H214L224 34" class="ln"/><rect x="194" y="2" width="12" height="14" class="mt"/>
<rect x="150" y="18" width="10" height="18" style="fill:var(--blue)"/><line x1="155" y1="36" x2="155" y2="222" style="stroke:var(--blue);stroke-width:3;stroke-dasharray:6 4"/><rect x="240" y="18" width="10" height="18" style="fill:var(--red)"/>
<line x1="172" y1="36" x2="172" y2="196" style="stroke:var(--ink3);stroke-width:5;stroke-linecap:round"/>
<rect x="270" y="60" width="18" height="14" rx="2" style="fill:var(--yel);stroke:#16181B"/><path d="M288 67H306V262" style="fill:none;stroke:var(--ink);stroke-width:5"/>
${[176, 200, 224].map(x => flame(x, 246, 16, 18)).join('')}<rect x="100" y="204" width="32" height="26" rx="3" style="fill:var(--yel);stroke:#16181B"/><line x1="134" y1="262" x2="266" y2="262" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:3 3"/><line x1="0" y1="290" x2="400" y2="290" class="thin"/>
${T(10, 14, 'Cold in →', B)}${T(10, 30, 'dip tube to bottom', 'class="lb"')}${T(260, 14, 'Hot out', B)}${T(314, 64, 'T&P valve', B)}${T(314, 80, '150 psi', 'class="lb"')}${T(314, 96, '99 °C', 'class="lb"')}${T(314, 112, 'pipe down', 'class="lb"')}
<path class="thin" d="M86 120H170"/>${T(10, 116, 'Anode rod', B)}${T(10, 132, 'sacrificial', 'class="lb"')}${T(10, 214, 'Gas control', B)}${T(10, 280, 'FVIR flame arrestor', B)}<path class="thin" d="M150 280L170 264"/>${T(214, 128, 'flue + baffle', 'class="lb" transform="rotate(-90 214 128)"')}</svg>`,
hydro: () => `<svg class="dg" viewBox="0 0 400 262"><rect x="20" y="110" width="90" height="120" rx="8" class="mt"/>${T(65, 174, 'Boiler', M + ' ' + B)}
<path d="M90 110V40H360V150" style="fill:none;stroke:var(--red);stroke-width:6"/><path d="M335 178V236H110" style="fill:none;stroke:var(--blue);stroke-width:6"/><path d="M110 236V214" style="stroke:var(--blue);stroke-width:6"/>
<circle cx="150" cy="40" r="12" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/><line x1="150" y1="52" x2="150" y2="80" class="ln"/><rect x="136" y="80" width="28" height="52" rx="14" style="fill:var(--sunk);stroke:var(--ink);stroke-width:2"/>
<path d="M150 66H232V90" style="fill:none;stroke:var(--ink3);stroke-width:3"/><rect x="196" y="58" width="20" height="16" rx="2" style="fill:var(--yel);stroke:#16181B"/>
<circle cx="262" cy="40" r="15" style="fill:var(--card);stroke:var(--ink);stroke-width:2.5"/><path d="M254 40H270M264 34L270 40L264 46" class="ln" style="stroke-width:2.5"/>
<rect x="300" y="150" width="76" height="28" rx="4" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/>${[308, 318, 328, 338, 348, 358, 368].map(x => `<line x1="${x}" y1="154" x2="${x}" y2="174" class="thin"/>`).join('')}
<rect x="40" y="92" width="14" height="18" style="fill:var(--yel);stroke:#16181B"/>${T(20, 84, 'Relief 30 psi', B)}${T(160, 152, 'Expansion tank', M + ' ' + B)}${T(240, 104, 'Fill ≈ 12 psi', B)}${T(240, 120, '+ backflow preventer', 'class="lb"')}
${T(262, 18, 'Circulator, pumping away', M + ' ' + B)}${T(338, 196, 'Emitter', M + ' class="lb"')}${T(220, 254, 'Return', M + ' class="lb"')}${T(300, 60, 'Supply', 'class="lb"')}</svg>`
};

const INIT = {
  manoS() {
    const s = $('#manoS'), r = $('#manoR'), o = $('#manoO'); if (!s) return;
    const draw = () => {
      const p = +r.value, k = 7, base = 140, L = base + p / 2 * k, Rr = base - p / 2 * k;
      const tube = 'M100 20V215Q100 245 150 245Q200 245 200 215V20';
      let sc = ''; for (let i = -7; i <= 7; i++) { const y = base + i * k; sc += `<line x1="214" y1="${y}" x2="${i % 2 ? 220 : 226}" y2="${y}" class="thin"/>`; if (i % 2 === 0) sc += T(232, y + 4, Math.abs(i), 'class="lb" style="font-size:11px"'); }
      s.innerHTML = `<path d="${tube}" style="fill:none;stroke:var(--ink);stroke-width:24"/><path d="${tube}" style="fill:none;stroke:var(--card);stroke-width:18"/>
      <path d="M100 ${L}V215Q100 245 150 245Q200 245 200 215V${Rr}" style="fill:none;stroke:var(--blue);stroke-width:18;opacity:.8"/>${sc}
      <line x1="60" y1="${L}" x2="250" y2="${L}" style="stroke:var(--red);stroke-dasharray:4 4"/><line x1="160" y1="${Rr}" x2="250" y2="${Rr}" style="stroke:var(--red);stroke-dasharray:4 4"/>
      <path d="M262 ${Rr}V${L}" style="stroke:var(--red);stroke-width:2.5"/>${T(268, (L + Rr) / 2 + 5, p + '"', 'style="fill:var(--red);font-weight:800;font-size:15px"')}
      ${T(100, 12, 'Gas in ↓', M + ' ' + B)}${T(200, 12, 'Open to air', M + ' class="lb"')}`;
      o.innerHTML = `<span><b>${p}</b> in. w.c.</span><span><b>${(p / 4.02).toFixed(2)}</b> kPa</span><span><b>${(p / 27.7).toFixed(3)}</b> psi</span><span>${p === 7 ? 'Typical natural gas supply' : p === 3.5 ? 'Typical natural gas manifold' : p >= 10 && p <= 11 ? 'Propane manifold range' : 'Each leg moves ' + p / 2 + ' in.'}</span>`;
    };
    r.oninput = draw; draw();
  },
  mtS() {
    const s = $('#mtS'), d = $('#mtD'), t = $('#mtT'), o = $('#mtO'); if (!s) return;
    const draw = () => {
      const dial = +d.value, sec = Math.max(5, Math.min(300, +t.value || 30)), cfh = 3600 * dial / sec;
      s.innerHTML = `<rect x="70" y="10" width="180" height="170" rx="14" class="mt"/><circle cx="160" cy="95" r="58" style="fill:var(--card);stroke:var(--ink);stroke-width:2.5"/>
      ${Array.from({ length: 10 }, (_, i) => { const a = i * 36 * Math.PI / 180; return `<line x1="${160 + 50 * Math.sin(a)}" y1="${95 - 50 * Math.cos(a)}" x2="${160 + 56 * Math.sin(a)}" y2="${95 - 56 * Math.cos(a)}" class="ln"/>`; }).join('')}
      <g class="spin" style="animation-duration:${sec}s"><circle cx="160" cy="95" r="58" style="fill:none"/><line x1="160" y1="95" x2="160" y2="44" style="stroke:var(--red);stroke-width:4;stroke-linecap:round"/></g><circle cx="160" cy="95" r="5" style="fill:var(--ink)"/>
      ${T(160, 128, dial + ' ft³ test dial', M + ' class="lb" style="font-size:12px"')}${T(160, 172, 'one turn = ' + sec + ' s', M + ' ' + B)}`;
      o.innerHTML = `<span><b>${(Math.round(cfh * 10) / 10)}</b> ft³/h</span><span>Natural gas <b>${fmt(Math.round(cfh * 1000))}</b> Btu/h</span><span>Propane <b>${fmt(Math.round(cfh * 2500))}</b> Btu/h</span><span>3600 × ${dial} ÷ ${sec}</span>`;
    };
    d.onchange = draw; t.oninput = draw; draw();
  },
  fnS() {
    const steps = [['Thermostat closes R–W: call for heat', ['ft']], ['Inducer motor starts', ['ft', 'fi']], ['Pressure switch closes, proving draft', ['ft', 'fi', 'fp']], ['Hot surface igniter heats up', ['ft', 'fi', 'fp', 'fg']], ['Gas valve opens, burners light', ['ft', 'fi', 'fp', 'fg', 'fv', 'ff']], ['Flame proven (µA signal), igniter off', ['ft', 'fi', 'fp', 'fv', 'ff', 'fsT']], ['Blower starts after its on-delay', ['ft', 'fi', 'fp', 'fv', 'ff', 'fsT', 'fb', 'fw']], ['Call ends: gas closes, inducer post-purges', ['fi', 'fb', 'fw']], ['Blower off-delay, then standby', ['fb', 'fw']]];
    const L = $('#fnL'); if (!L) return;
    L.innerHTML = steps.map(s => `<li>${s[0]}</li>`).join('');
    let i = 0, play = true;
    const ids = ['ft', 'fi', 'fp', 'fg', 'fv', 'ff', 'fsT', 'fb', 'fw'];
    const show = () => {
      const on = steps[i][1];
      ids.forEach(id => { const el = document.getElementById(id); if (!el) return; const a = on.includes(id);
        if (id === 'fi' || id === 'fb') el.querySelector('.blade').classList.toggle('spin', a);
        else if (id === 'ft' || id === 'fp' || id === 'fv') { el.style.fill = a ? 'var(--blues)' : 'var(--card)'; el.style.stroke = a ? 'var(--blue)' : 'var(--ink)'; }
        else el.style.opacity = a ? 1 : .12;
        if (id === 'fg') el.classList.toggle('glow', a); });
      [...L.children].forEach((li, k) => { li.className = k === i ? 'on' : k < i ? 'dn' : ''; });
    };
    show();
    every(() => { if (play) { i = (i + 1) % steps.length; show(); } }, 2200);
    $('#fnP').onclick = e => { play = !play; e.target.textContent = play ? 'Pause' : 'Play'; };
    $('#fnN').onclick = () => { i = (i + 1) % steps.length; show(); };
  }
};

/* ---------- small pieces ---------- */
function gauge(v) {
  const cx = 150, cy = 150, r = 112, P = x => [cx + r * Math.cos(Math.PI * (1 - x / 100)), cy - r * Math.sin(Math.PI * (1 - x / 100))];
  const arc = (a, b, c) => { const p = P(a), q = P(b); return `<path d="M${p[0]} ${p[1]}A${r} ${r} 0 0 1 ${q[0]} ${q[1]}" style="fill:none;stroke:${c};stroke-width:20"/>`; };
  let tk = ''; for (let x = 0; x <= 100; x += 10) { const a = Math.PI * (1 - x / 100); tk += `<line x1="${cx + (r - 14) * Math.cos(a)}" y1="${cy - (r - 14) * Math.sin(a)}" x2="${cx + (r - 24) * Math.cos(a)}" y2="${cy - (r - 24) * Math.sin(a)}" style="stroke:#16181B;stroke-width:${x % 50 ? 1.5 : 3}"/>`; }
  const pl = P(75);
  return `<svg class="gauge" viewBox="0 0 300 212" role="img" aria-label="Exam readiness ${v} percent"><circle cx="${cx}" cy="${cy}" r="${r + 18}" style="fill:#fff;stroke:#16181B;stroke-width:3"/><rect x="0" y="${cy + 2}" width="300" height="62" style="fill:var(--yel)"/>
  ${arc(0, 50, '#E23B2E')}${arc(50, 75, '#F29A1F')}${arc(75, 100, '#12924A')}${tk}
  <circle cx="${pl[0]}" cy="${pl[1]}" r="5" style="fill:#16181B"/><text x="${pl[0] - 12}" y="${pl[1] + 26}" text-anchor="end" style="font-size:13px;font-weight:700;fill:#16181B;font-family:var(--body)">75 pass</text>
  <g id="needle" style="transform-origin:${cx}px ${cy}px;transform:rotate(0deg);transition:transform 1.3s cubic-bezier(.2,1.25,.4,1)"><path d="M${cx} ${cy - 5}L${cx - r + 26} ${cy}L${cx} ${cy + 5}Z" style="fill:#E23B2E"/></g><circle cx="${cx}" cy="${cy}" r="12" style="fill:#16181B"/>
  <text x="${cx}" y="${cy + 54}" text-anchor="middle" style="font-size:42px;font-weight:800;fill:var(--onyel)">${v}%<tspan dx="8" style="font-size:16px;font-weight:700;font-family:var(--body)">exam readiness</tspan></text></svg>`;
}
const ICON = {
  learn: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z"/><path d="M20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="#FFC61A" stroke-width="1.6"><rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 4h12a2 2 0 0 1 2 2v11"/></svg>',
  battle: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  exam: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M8.5 13l2.5 2.5 4.5-5"/></svg>',
  fix: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>'
};
const tier = e => e < 1000 ? ['Apprentice', '#7A808A'] : e < 1150 ? ['Journeyperson', '#0C8F8F'] : e < 1300 ? ['Gas Tech', '#1F5EFF'] : e < 1450 ? ['Senior Tech', '#7A3FF2'] : ['Master Fitter', '#E23B2E'];
const starsFor = p => p >= 90 ? 3 : p >= 75 ? 2 : p >= 50 ? 1 : 0;
const optsHTML = (q, cls = () => '') => `<div class="opts">${q.opts.map((o, k) => `<button class="opt ${cls(k)}" data-act="pick" data-v="${k}"><span class="lt">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
const nextUnit = () => UNITS.find(u => (S.best[u.id] || 0) < 75) || null;

/* ---------- router ---------- */
let R = { tab: 'home', v: 'home' };
let Z = null, FC = null, BT = null, EX = null;
let DIR = 'f', animT = 0;
function anim(d) { main.classList.remove('a-f', 'a-b', 'a-t'); void main.offsetWidth; main.classList.add('a-' + d); clearTimeout(animT); animT = setTimeout(() => main.classList.remove('a-' + d), 520); }
function go(o) { stopAll(); WIPE = false; R = Object.assign({ tab: R.tab }, o); render(); main.scrollTop = 0; anim(DIR); DIR = 'f'; }
function header(title, back, brand) {
  const l = lvl(S.xp);
  topEl.innerHTML = (back ? `<button class="back" data-act="${back}" aria-label="Back">‹</button>` : '') + `<h1>${brand ? '<img class="logo" src="logo.jpg" alt="">' : ''}${esc(title)}</h1><button class="lvchip" data-act="me" aria-label="Your account"><span>Lv <b>${l.n}</b></span><span class="av sm">${esc((ME ? ME.name : '?')[0].toUpperCase())}</span></button>`;
}
function render() {
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === R.tab));
  document.body.classList.toggle('focus', ['bfind', 'bvs', 'bplay', 'erun', 'auth', 'boot'].includes(R.v));
  document.body.classList.toggle('auth', ['auth', 'boot'].includes(R.v));
  if (R.v !== 'auth') document.querySelectorAll('.cracks,#gate').forEach(e => e.remove());
  (V[R.v] || V.home)();
  for (const k in INIT) if (document.getElementById(k)) INIT[k]();
}

const V = {};
/* ---------- start-up, sign-in and account ---------- */
let AM = 'signup', WIPE = false;
const LOGO = (cls = '') => `<img class="banner ${cls}" src="banner.jpg" alt="GasPass">`;

/* ---------- opening slam: sound, cracks, "Welcome!" ---------- */
let INTRO = false, AC = null;
try { if ('speechSynthesis' in window) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices(); } } catch (e) {}
function audio() { if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (C) AC = new C(); } return AC; }
function slamSound() {
  const ac = audio(); if (!ac) return; const t = ac.currentTime + .01;
  const out = ac.createDynamicsCompressor(); out.threshold.value = -10; out.ratio.value = 6; out.connect(ac.destination);
  const env = (node, peak, attack, decay) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + decay); node.connect(g); g.connect(out); return g; };
  const noise = secs => { const b = ac.createBuffer(1, Math.floor(ac.sampleRate * secs), ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(); s.buffer = b; return s; };
  // deep body thump
  const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(34, t + .45); env(o, 1, .004, .75); o.start(t); o.stop(t + .8);
  // sub hit
  const o2 = ac.createOscillator(); o2.type = 'triangle'; o2.frequency.setValueAtTime(70, t); o2.frequency.exponentialRampToValueAtTime(28, t + .3); env(o2, .7, .002, .5); o2.start(t); o2.stop(t + .55);
  // impact smack
  const n = noise(.4), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(2600, t); lp.frequency.exponentialRampToValueAtTime(300, t + .25); n.connect(lp); env(lp, .9, .002, .3); n.start(t);
  // glass-like crackle as the cracks spread
  for (let i = 0; i < 9; i++) { const k = noise(.05), hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2500 + Math.random() * 3500; k.connect(hp); const g = ac.createGain(), tt = t + .02 + i * .028 + Math.random() * .02; g.gain.setValueAtTime(.0001, tt); g.gain.exponentialRampToValueAtTime(.35 - i * .03, tt + .002); g.gain.exponentialRampToValueAtTime(.0001, tt + .04); hp.connect(g); g.connect(out); k.start(tt); }
}
function sayWelcome() {
  if (!('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance('Welcome!'), vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
    const pref = [/Aria.*Natural/i, /Jenny.*Natural/i, /Natural/i, /Google US English/i, /Samantha/i, /Ava/i, /Zira/i, /en-US/i];
    for (const re of pref) { const v = vs.find(x => re.test(x.name) || re.test(x.lang)); if (v) { u.voice = v; break; } }
    u.pitch = 1.35; u.rate = 1.05; u.volume = 1; speechSynthesis.speak(u);
  } catch (e) {}
}
function crackSVG(cx, cy) {
  const W = innerWidth, H = innerHeight, R = Math.random; let d = '', d2 = '';
  const rays = 12, ends = [];
  for (let i = 0; i < rays; i++) {
    let a = i / rays * Math.PI * 2 + (R() - .5) * .35, x = cx, y = cy, len = 0; const L = 260 + R() * 320; const pts = [];
    d += `M${x.toFixed(1)} ${y.toFixed(1)}`;
    while (len < L) {
      const st = 16 + R() * 34; a += (R() - .5) * .55; x += Math.cos(a) * st; y += Math.sin(a) * st; len += st; d += `L${x.toFixed(1)} ${y.toFixed(1)}`; pts.push([x, y]);
      if (len > 90 && R() < .22) { let bx = x, by = y, ba = a + (R() < .5 ? -1 : 1) * (.5 + R() * .5); d2 += `M${bx.toFixed(1)} ${by.toFixed(1)}`; for (let k = 0; k < 2 + R() * 2; k++) { const s2 = 12 + R() * 22; ba += (R() - .5) * .5; bx += Math.cos(ba) * s2; by += Math.sin(ba) * s2; d2 += `L${bx.toFixed(1)} ${by.toFixed(1)}`; } }
    }
    ends.push(pts);
  }
  // a broken ring of fractures joining neighbouring rays
  for (let i = 0; i < rays; i++) { if (R() < .35) continue; const p = ends[i], q = ends[(i + 1) % rays], k = Math.min(p.length, q.length) - 1, j = Math.max(2, Math.floor(k * (.4 + R() * .3))); if (j >= k) continue; const m = [(p[j][0] + q[j][0]) / 2 + (R() - .5) * 14, (p[j][1] + q[j][1]) / 2 + (R() - .5) * 14]; d2 += `M${p[j][0].toFixed(1)} ${p[j][1].toFixed(1)}L${m[0].toFixed(1)} ${m[1].toFixed(1)}L${q[j][0].toFixed(1)} ${q[j][1].toFixed(1)}`; }
  return `<svg class="cracks" viewBox="0 0 ${W} ${H}" aria-hidden="true"><circle class="crring" cx="${cx}" cy="${cy}" r="40"/><path class="crs" pathLength="1" d="${d}"/><path class="crm" pathLength="1" d="${d}"/><path class="crb" pathLength="1" d="${d2}"/></svg>`;
}
function slamIn() {
  const box = main.querySelector('.auth'); if (!box) return;
  box.classList.remove('pre'); box.classList.add('slam');
  later(() => {
    slamSound();
    const r = box.querySelector('.aform').getBoundingClientRect();
    document.querySelectorAll('.cracks').forEach(c => c.remove());
    document.body.insertAdjacentHTML('beforeend', crackSVG(r.left + r.width / 2, r.top + r.height * .35));
    box.classList.add('shake'); const c = $('.cracks'); if (c) c.classList.add('shake');
    later(() => box.classList.remove('shake', 'slam'), 420);
    later(sayWelcome, 380);
    later(() => { const f = $('#an') || $('#ae'); if (f && matchMedia('(pointer:fine)').matches) f.focus({ preventScroll: true }); }, 700);
  }, 330);
}
function introStart() {
  const box = main.querySelector('.auth'); if (!box) return; box.classList.add('pre');
  const ac = audio();
  if (ac && ac.state === 'running') { slamIn(); return; }
  // browsers only allow sound after a tap, so ask for one first
  document.body.insertAdjacentHTML('beforeend', `<button class="gate" id="gate" aria-label="Tap to start"><img src="logo.jpg" alt=""><span>Tap to start</span></button>`);
  $('#gate').onclick = () => { const a = audio(); if (a) a.resume(); try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) {} const g = $('#gate'); g.classList.add('out'); setTimeout(() => g.remove(), 260); slamIn(); };
}
V.boot = () => {
  topEl.innerHTML = '';
  main.innerHTML = `<div class="auth"><div class="ahero">${LOGO(BOOTERR ? '' : 'pulse')}${BOOTERR ? `<p style="margin-top:20px">${esc(BOOTERR)}</p><button class="btn" data-act="retry-boot">Try again</button>` : ''}</div></div>`;
};
V.auth = () => {
  topEl.innerHTML = '';
  const su = AM === 'signup';
  main.innerHTML = `<div class="auth"><div class="ahero">${LOGO()}</div>
  <form class="plate aform" id="af" novalidate>
  <div class="seg" role="tablist"><button type="button" role="tab" aria-selected="${su}" class="${su ? 'on' : ''}" data-act="amode" data-v="signup">Sign up</button><button type="button" role="tab" aria-selected="${!su}" class="${su ? '' : 'on'}" data-act="amode" data-v="login">Log in</button></div>
  ${su ? `<label for="an">Display name</label><input id="an" class="namein" maxlength="20" autocomplete="nickname">` : ''}
  <label for="ae">Email</label><input id="ae" class="namein" type="email" autocomplete="email" inputmode="email">
  <label for="ap">Password</label><input id="ap" class="namein" type="password" autocomplete="${su ? 'new-password' : 'current-password'}" placeholder="${su ? '6+ characters' : ''}">
  <div class="aerr" role="alert"></div>
  <button class="btn wide" type="submit">${su ? 'Create account' : 'Log in'}</button>
  ${!su && FB ? '<button type="button" class="lnk" data-act="forgot" style="display:block;margin:6px auto 0">Forgot password?</button>' : ''}
  </form></div>`;
  const f = $('#af');
  f.onsubmit = async e => {
    e.preventDefault();
    const n = ($('#an') ? $('#an').value : '').trim(), em = $('#ae').value.trim().toLowerCase(), pw = $('#ap').value, er = f.querySelector('.aerr'), bt = f.querySelector('[type=submit]');
    const fail = m => { er.textContent = m; bt.disabled = false; bt.textContent = su ? 'Create account' : 'Log in'; };
    if (su && !n) return fail('Pick a display name.');
    if (!/^\S+@\S+\.\S+$/.test(em)) return fail('Enter a valid email.');
    if (pw.length < 6) return fail('Password needs at least 6 characters.');
    er.textContent = ''; bt.disabled = true; bt.textContent = su ? 'Creating account…' : 'Logging in…';
    try {
      if (su) { signingUp = true; await AUTH.signup(n.slice(0, 20), em, pw); signingUp = false; toast('Welcome, ' + n + '!'); go({ v: 'home', tab: 'home' }); }
      else { await AUTH.login(em, pw); if (!FB) go({ v: 'home', tab: 'home' }); }
    } catch (x) { signingUp = false; fail(authMsg(x)); }
  };
  if (!INTRO) { INTRO = true; introStart(); } else (su ? $('#an') : $('#ae')).focus({ preventScroll: true });
};
V.me = () => {
  header('Account', 'tab-home');
  const l = lvl(S.xp), t = tier(S.elo);
  main.innerHTML = `<div class="phead"><div class="av big">${esc(ME.name[0].toUpperCase())}</div><div><h2 style="margin:0">${esc(ME.name)}</h2><div class="mut">${esc(ME.email)}</div><span class="pill" style="margin-top:6px">${ME.mode === 'cloud' ? 'Synced' : 'Saved on this device'}</span></div></div>
  <div class="stats"><div class="stat"><b>${l.n}</b><span>Level · ${fmt(S.xp)} XP</span></div><div class="stat"><b>${S.elo}</b><span>${t[0]}</span></div><div class="stat"><b>${S.exams.length}</b><span>Mock exams</span></div><div class="stat"><b>${S.streak}</b><span>Day streak</span></div></div>
  <h3>Display name</h3><div class="row"><input id="rn" class="namein grow" maxlength="20" value="${esc(ME.name)}" aria-label="Display name"><button class="btn dk" data-act="rename">Save</button></div>
  <h3>Theme</h3>${themeBar()}
  <div class="nav" style="margin-top:26px"><button class="btn gh" data-act="logout">Log out</button><button class="btn gh" style="color:var(--red)" data-act="wipe">${WIPE ? 'Tap again to confirm' : 'Reset progress'}</button></div>
  <p class="mut sm" style="margin-top:22px">Based on CSA B149.1 and B149.2 and TSSA practice. Confirm figures against the code edition used on your exam.</p>`;
};
async function boot() {
  applyTheme(); BOOTERR = ''; go({ v: 'boot', tab: 'home' });
  if (CFG) {
    try { if (!FB) await initCloud(); } catch (e) { BOOTERR = 'Can’t reach the account server. Check your connection.'; go({ v: 'boot', tab: 'home' }); return; }
    FB.auth.onAuthStateChanged(async u => {
      if (signingUp) return;
      if (!u) { if (R.v !== 'auth') go({ v: 'auth', tab: 'home' }); return; }
      ME = { name: u.displayName || u.email.split('@')[0], email: u.email, uid: u.uid, mode: 'cloud' };
      try { const d = await FB.db.collection('users').doc(u.uid).get(); useData(d.exists ? d.data().data : {}); }
      catch (e) { useData({}); toast('Couldn’t load your progress. Check your connection.'); }
      go({ v: 'home', tab: 'home' });
    });
    return;
  }
  const em = LS.get('bf-session', null), a = LS.get('bf-accounts', {});
  if (em && a[em]) { ME = { name: a[em].name, email: em, mode: 'local' }; useData(a[em].data); go({ v: 'home', tab: 'home' }); }
  else go({ v: 'auth', tab: 'home' });
}
/* home */
V.home = () => {
  header('GasPass', '', true);
  const rd = ready(), nu = nextUnit(), done = UNITS.filter(u => (S.best[u.id] || 0) >= 75).length;
  const best = S.exams.length ? Math.max(...S.exams.map(e => e.pct)) + '%' : '—';
  const missN = Object.keys(S.miss).length;
  const weak = UNITS.slice().sort((a, b) => (S.best[a.id] || 0) - (S.best[b.id] || 0)).slice(0, 3);
  main.innerHTML = `<section class="band"><div class="tpick">${themeBar()}</div><div><h2>${S.name ? 'Hi, ' + esc(S.name) : 'Welcome'}</h2>
  <p>75% to pass. Get the needle into the green.</p>
  ${nu ? `<button class="btn" data-act="unit" data-v="${nu.id}">Continue Unit ${nu.n} →</button>` : `<button class="btn" data-act="tab" data-v="exam">Take a full mock →</button>`}</div>${gauge(rd)}</section>
  <div class="stats"><div class="stat"><b>${S.streak}</b><span>Day streak</span></div><div class="stat"><b>${done}/${UNITS.length}</b><span>Units passed</span></div><div class="stat"><b>${Object.keys(S.known).length}</b><span>Cards known</span></div><div class="stat"><b>${best}</b><span>Best mock</span></div></div>
  <h3>Study</h3><div class="modes">
  <button class="mode m-l" data-act="tab" data-v="learn">${ICON.learn}<b>Lessons</b><span>${UNITS.length} units</span></button>
  <button class="mode m-c" data-act="tab" data-v="cards">${ICON.cards}<b>Flashcards</b><span>${CARDS.length} cards</span></button>
  <button class="mode m-b" data-act="tab" data-v="battle">${ICON.battle}<b>Battle</b><span>Easy · Medium · Hard</span></button>
  <button class="mode m-e" data-act="tab" data-v="exam">${ICON.exam}<b>Mock exam</b><span>Timed · 75% to pass</span></button>
  ${missN ? `<button class="mode m-wide" style="background:#16181B;--msh:#000" data-act="fix">${ICON.fix}<b>Review mistakes</b><span>${missN} to retry</span></button>` : ''}</div>
  <h3>Weakest units</h3>${weak.map(unitRow).join('')}`;
  requestAnimationFrame(() => requestAnimationFrame(() => { const n = $('#needle'); if (n) n.style.transform = `rotate(${rd * 1.8}deg)`; }));
};
function unitRow(u) {
  const b = S.best[u.id], rp = UNITS.length && u.pages.filter((_, i) => S.read[u.id + ':' + i]).length;
  return `<button class="unit" data-act="unit" data-v="${u.id}" style="--uc:${u.c}"><span class="un">${u.n}</span><span><b>${esc(u.t)}</b><small>${esc(u.s)}</small><span class="bar"><i style="width:${Math.round(rp / u.pages.length * 100)}%"></i></span></span><span class="ustat">${b != null ? `<span class="st">${'★'.repeat(starsFor(b))}${'☆'.repeat(3 - starsFor(b))}</span><br>${b}%` : 'New'}</span></button>`;
}
/* learn */
V.learn = () => {
  header('Lessons');
  main.innerHTML = `<p class="mut sm" style="font-weight:600">Score 75% on a unit quiz to pass it.</p>${UNITS.map(unitRow).join('')}`;
};
V.unit = () => {
  const u = U[R.u]; header('Unit ' + u.n, 'tab-learn');
  const b = S.best[u.id];
  main.innerHTML = `<div class="lhead"><span class="un" style="--uc:${u.c};width:56px;height:56px;border-radius:14px;display:grid;place-items:center;font:800 28px var(--disp);color:#fff;background:${u.c}">${u.n}</span><div><h2 style="margin:0">${esc(u.t)}</h2><div class="mut">${esc(u.s)}</div></div></div>
  <div class="plate sc" style="--uc:${u.c}"><div class="row"><div class="grow"><b style="font:700 20px var(--disp)">${b != null ? 'Best score ' + b + '%' : 'Not started'}</b><div class="stars" style="justify-content:flex-start;margin:4px 0 0">${[0, 1, 2].map(i => star(b != null && i < starsFor(b))).join('')}</div></div></div>
  <div class="nav"><button class="btn bl" data-act="les" data-v="0">Start lesson</button><button class="btn" data-act="uquiz" data-v="${u.id}">Unit quiz</button></div></div>
  <h3>Pages</h3>${u.pages.map((p, i) => `<button class="unit" data-act="les" data-v="${i}" style="--uc:${u.c};grid-template-columns:36px minmax(0,1fr) auto"><span class="un" style="width:36px;height:36px;font-size:18px;${S.read[u.id + ':' + i] ? '' : 'background:var(--sunk);color:var(--ink2)'}">${S.read[u.id + ':' + i] ? '✓' : i + 1}</span><span><b>${esc(p.h)}</b><small>${p.fig ? 'Diagram' : 'Reading'}</small></span><span class="ustat">›</span></button>`).join('')}
  <button class="unit" data-act="ucards" data-v="${u.id}" style="--uc:#16181B;grid-template-columns:36px minmax(0,1fr) auto"><span class="un" style="width:36px;height:36px;font-size:16px">FC</span><span><b>Unit flashcards</b><small>${CARDS.filter(c => c.u === u.id).length} cards</small></span><span class="ustat">›</span></button>
  <h3>Videos</h3><p class="mut sm">Opens on YouTube. Check US content against B149.1.</p>
  <div class="vids">${u.vids.map(v => `<a class="vid" href="https://www.youtube.com/results?search_query=${encodeURIComponent(v)}" target="_blank" rel="noopener"><i><svg width="14" height="14" viewBox="0 0 10 10"><path d="M2 1l7 4-7 4z" fill="#fff"/></svg></i><span>${esc(v)}<small>YouTube search</small></span></a>`).join('')}</div>`;
};
V.lesson = () => {
  const u = U[R.u], i = R.p, p = u.pages[i]; header(u.t, 'unit-back');
  S.read[u.id + ':' + i] = 1; save(); touch();
  const last = i === u.pages.length - 1;
  main.innerHTML = `<div class="steps" style="--uc:${u.c}">${u.pages.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>
  <div class="mut sm" style="font-weight:600">Unit ${u.n} · Page ${i + 1} of ${u.pages.length}</div><h2>${esc(p.h)}</h2>
  <div class="page">${p.p}</div>${p.fig ? `<div class="fig">${FIG[p.fig]()}</div>` : ''}
  <h3 style="margin-top:18px">Key points</h3><ul class="keys">${p.k.map(k => `<li>${esc(k)}</li>`).join('')}</ul>
  <div class="nav">${i > 0 ? `<button class="btn gh" data-act="les" data-v="${i - 1}">← Back</button>` : ''}${last ? `<button class="btn" data-act="uquiz" data-v="${u.id}">Unit quiz →</button>` : `<button class="btn bl" data-act="les" data-v="${i + 1}">Next page →</button>`}</div>`;
};
/* quiz */
function startQuiz(list, title, mode, u) { Z = { list: list.map(prep), i: 0, pick: null, score: 0, wrong: [], title, mode, u }; go({ v: 'quiz', tab: R.tab }); }
V.quiz = () => {
  const q = Z.list[Z.i]; header(Z.title, 'quitquiz');
  const answered = Z.pick != null, ok = answered && Z.pick === q.ans;
  main.innerHTML = `<div class="steps">${Z.list.map((_, k) => `<i class="${k < Z.i || (k === Z.i && answered) ? 'on' : ''}"></i>`).join('')}</div>
  <div class="qtop"><span>Question <b>${Z.i + 1}</b> of ${Z.list.length}</span><span><span class="pill">Unit ${U[q.u].n}</span> <span class="pill d${q.d}">${['', 'Easy', 'Medium', 'Hard'][q.d]}</span></span></div>
  <div class="qtext">${esc(q.q)}</div>${optsHTML(q, k => answered ? (k === q.ans ? 'ok' : k === Z.pick ? 'no' : '') : '')}
  ${answered ? `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? 'Correct' : 'Incorrect'}</b>${ok ? '' : 'Answer: ' + esc(q.opts[q.ans]) + '. '}${esc(q.e)}</div>
  <div class="nav"><button class="btn ${Z.i === Z.list.length - 1 ? '' : 'bl'}" data-act="qnext">${Z.i === Z.list.length - 1 ? 'See results' : 'Next →'}</button></div>` : ''}`;
  if (answered) main.querySelector('.opts').classList.add('locked');
};
function quizPick(k) {
  if (Z.pick != null) return; const q = Z.list[Z.i]; Z.pick = k; touch();
  if (k === q.ans) { Z.score++; if (S.miss[q.id]) delete S.miss[q.id]; }
  else { Z.wrong.push(q); if (QI[q.id]) S.miss[q.id] = (S.miss[q.id] || 0) + 1; }
  save(); V.quiz(); const fb = main.querySelector('.fb'); if (fb) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
V.qres = () => {
  const n = Z.list.length, pct = Math.round(Z.score / n * 100), pass = pct >= 75, st = starsFor(pct);
  header('Results', Z.mode === 'unit' ? 'unit-back' : 'tab-home');
  main.innerHTML = `<div class="result">${mascot(pass ? 'bob' : '')}<div class="big">${pct}%</div><div class="stars">${[0, 1, 2].map(i => star(i < st)).join('')}</div>
  <h2 style="margin:4px 0">${pass ? 'Passed' : pct >= 50 ? 'Almost there' : 'Keep studying'}</h2><p class="mut">${Z.score} of ${n} correct · +${Z.xp} XP</p></div>
  <div class="nav"><button class="btn gh" data-act="retry">Retry</button>${Z.mode === 'unit' ? (pass && UNITS[UNITS.indexOf(U[Z.u]) + 1] ? `<button class="btn" data-act="unit" data-v="${UNITS[UNITS.indexOf(U[Z.u]) + 1].id}">Next unit →</button>` : `<button class="btn bl" data-act="les" data-v="0">Review lesson</button>`) : `<button class="btn" data-act="tab" data-v="home">Done</button>`}</div>
  ${Z.wrong.length ? `<h3>Missed questions</h3>${Z.wrong.map(q => `<div class="rv"><div class="qtext">${esc(q.q)}</div><div class="a ok">✓ ${esc(q.opts[q.ans])}</div><div class="mut sm">${esc(q.e)}</div></div>`).join('')}` : ''}`;
};
function finishQuiz() {
  const pct = Math.round(Z.score / Z.list.length * 100);
  Z.xp = Z.score * 10 + (pct >= 75 ? 50 : 0); addXP(Z.xp);
  if (Z.mode === 'unit') { const old = S.best[Z.u]; S.best[Z.u] = Math.max(old || 0, pct); save(); if ((old || 0) < 75 && pct >= 75) toast('Unit ' + U[Z.u].n + ' passed!'); }
  go({ v: 'qres', tab: R.tab, u: Z.u });
}
function unitQuiz(uid) {
  const bank = shuffle(Q.filter(q => q.u === uid)), g = GENU[uid] || [];
  const list = bank.slice(0, g.length ? 8 : 10); g.length && list.push(genQ(rnd(g)), genQ(rnd(g)));
  startQuiz(shuffle(list), 'Unit ' + U[uid].n + ' quiz', 'unit', uid);
}
/* flashcards */
V.cards = () => {
  header('Flashcards');
  if (!FC) newDeck('all');
  const c = FC.list[FC.i], nx = FC.list[FC.i + 1], filters = [['all', 'All'], ['learn', 'Still learning']].concat(UNITS.map(u => [u.id, 'U' + u.n + ' ' + u.t.split(' ')[0].replace(',', '')]));
  const chips = `<div class="chips">${filters.map(f => `<button class="chip ${FC.f === f[0] ? 'on' : ''}" data-act="deck" data-v="${f[0]}">${esc(f[1])}</button>`).join('')}</div>`;
  if (!c) { main.innerHTML = chips + `<div class="empty">${mascot('bob')}<h2>${FC.list.length ? 'Deck complete' : 'All caught up'}</h2><p>${FC.list.length ? `<b>${FC.got}</b> known · <b>${FC.again}</b> to review` : 'You know every card here.'}</p><div class="nav"><button class="btn" data-act="deck" data-v="${FC.f}">Shuffle again</button><button class="btn gh" data-act="deck" data-v="learn">Still learning</button></div></div>`; return; }
  const u = U[c.u];
  main.innerHTML = chips + `<div class="fcnum"><span>${FC.i + 1} / ${FC.list.length}</span><span>${Object.keys(S.known).length} known</span></div>
  <div class="deck" id="deck">${nx ? `<div class="fc under"><div class="fu"><span>Unit ${U[nx.u].n}</span></div><div class="ft">${esc(nx.f)}</div></div>` : ''}
  <div class="fc ${FC.side ? 'flipped' : ''}" id="fc" tabindex="0" aria-label="Flashcard. Tap to flip."><div class="fu"><span>Unit ${u.n} · ${esc(u.t)}</span><span>${FC.side ? 'Answer' : 'Question'}</span></div><div class="ft">${esc(FC.side ? c.b : c.f)}</div><div class="fh">${FC.side ? 'Swipe right: got it · Left: again' : 'Tap to flip'}</div><span class="stamp s-ok">GOT IT</span><span class="stamp s-no">AGAIN</span></div></div>
  <div class="fcbtns"><button class="btn gh" data-act="fcno" style="color:var(--red)">← Again</button><button class="btn dk" data-act="flip">Flip</button><button class="btn gh" data-act="fcyes" style="color:var(--grn)">Got it →</button></div>`;
  bindSwipe();
};
function newDeck(f) {
  let l = CARDS.slice();
  if (f === 'learn') l = l.filter(c => !S.known[c.id]); else if (f !== 'all') l = l.filter(c => c.u === f);
  FC = { f, list: shuffle(l), i: 0, side: 0, got: 0, again: 0 };
}
function fcMark(yes) {
  const c = FC.list[FC.i]; if (!c) return; touch();
  if (yes) { S.known[c.id] = 1; FC.got++; addXP(2); } else { delete S.known[c.id]; FC.again++; }
  save(); FC.i++; FC.side = 0; V.cards();
}
function bindSwipe() {
  const el = $('#fc'); if (!el) return; let x0 = null, dx = 0, moved = false;
  el.onpointerdown = e => { x0 = e.clientX; dx = 0; moved = false; el.setPointerCapture(e.pointerId); el.style.transition = 'none'; };
  el.onpointermove = e => { if (x0 == null) return; dx = e.clientX - x0; if (Math.abs(dx) > 6) moved = true; el.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; el.querySelector('.s-ok').style.opacity = Math.max(0, dx / 100); el.querySelector('.s-no').style.opacity = Math.max(0, -dx / 100); };
  el.onpointerup = () => { if (x0 == null) return; x0 = null; el.style.transition = 'transform .25s ease';
    if (Math.abs(dx) > 90) { el.style.transform = `translateX(${dx > 0 ? 600 : -600}px) rotate(${dx / 8}deg)`; setTimeout(() => fcMark(dx > 0), 200); }
    else { el.style.transform = ''; el.querySelectorAll('.stamp').forEach(s => s.style.opacity = 0); if (!moved) { FC.side = 1 - FC.side; V.cards(); } } };
  el.onpointercancel = () => { x0 = null; el.style.transform = ''; };
}
/* battle */
const DIFF = {
  e: { n: 'Easy', c: '#12924A', t: 20, acc: .55, sp: [.45, .95], elo: 900, bots: ['Jordan', 'Ava', 'Sam', 'Noah'], role: 'G3 student', d: '20 s per question · Recall' },
  m: { n: 'Medium', c: '#E0A800', t: 16, acc: .7, sp: [.35, .85], elo: 1150, bots: ['Priya', 'Marco', 'Leah', 'Dev'], role: 'G2 technician', d: '16 s per question · Mixed' },
  h: { n: 'Hard', c: '#E23B2E', t: 13, acc: .85, sp: [.22, .7], elo: 1400, bots: ['Big Frank', 'Rosa', 'Tomás', 'Grace'], role: 'G1 veteran', d: '13 s per question · Code and calculations' }
};
const TAUNT = { lock: ['Locked in.', 'Got it.', 'Easy one.', 'Hmm… this one.', 'Done.'], miss: ['Oops.', 'Ugh, misread it.', 'Wait, what?'], beat: ['Too slow!', 'Check B149.1 again.', 'Point to me.'] };
V.battle = () => {
  header('Battle'); const t = tier(S.elo);
  main.innerHTML = `<div class="rank"><div class="av" style="--avc:${t[1]}">${esc((S.name || 'You')[0].toUpperCase())}</div><div><b>${t[0]}</b><small>${S.w} W · ${S.l} L · ${S.dr} D</small></div><div class="elo"><b>${S.elo}</b><small>Rating</small></div></div>
  <h3>Difficulty</h3>
  <div class="diffs">${Object.entries(DIFF).map(([k, d]) => `<button class="diff" data-act="bgo" data-v="${k}"><span class="dic" style="background:${d.c}">${d.n[0]}</span><span><b>${d.n}</b><small>${d.d}</small></span><em>~${d.elo}</em></button>`).join('')}</div>
  ${S.bh.length ? `<h3>Recent</h3>${S.bh.slice(-5).reverse().map(m => `<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line);font-weight:600"><span class="pill ${m.r === 'W' ? 'd1' : m.r === 'L' ? 'd3' : ''}">${m.r === 'W' ? 'Win' : m.r === 'L' ? 'Loss' : 'Draw'}</span><span class="grow">${esc(m.o)} · ${DIFF[m.d].n}</span><span>${m.me}–${m.op}</span><span class="${m.de >= 0 ? '' : 'mut'}" style="width:44px;text-align:right">${m.de >= 0 ? '+' : ''}${m.de}</span></div>`).join('')}` : ''}`;
};
function battleStart(dk) {
  const d = DIFF[dk]; let pool;
  if (dk === 'e') pool = shuffle(Q.filter(q => q.d === 1)).slice(0, 10);
  else if (dk === 'm') { pool = shuffle(Q.filter(q => q.d === 2)).slice(0, 6).concat(shuffle(Q.filter(q => q.d === 1)).slice(0, 2)); pool.push(genAny(2), genAny(2)); }
  else { pool = shuffle(Q.filter(q => q.d === 3)).slice(0, 5).concat(shuffle(Q.filter(q => q.d === 2)).slice(0, 2)); pool.push(genAny(3), genAny(3), genAny(3)); }
  const name = rnd(d.bots);
  BT = { dk, d, bot: { name, elo: d.elo + Math.round((Math.random() - .5) * 120), c: rnd(['#7A3FF2', '#E86A12', '#B5179E', '#5B6472']) }, qs: shuffle(pool).map(prep), i: 0, me: 0, op: 0, fifty: 1, plus: 1, mc: 0, oc: 0, wrong: [] };
  go({ v: 'bfind', tab: 'battle' });
}
V.bfind = () => {
  header('Battle');
  main.innerHTML = `<div class="find"><div class="radar"><i></i><i></i><i></i>${mascot()}</div><h2>Finding an opponent…</h2><p class="mut">${BT.d.n} · 10 questions</p></div>`;
  later(() => go({ v: 'bvs', tab: 'battle' }), 1600);
};
V.bvs = () => {
  header('Battle'); let n = 3;
  const me = esc((S.name || 'You')), t = tier(S.elo);
  const draw = () => { main.innerHTML = `<div class="vsrow"><div class="side"><div class="av" style="--avc:${t[1]}">${me[0].toUpperCase()}</div><b>${me}</b><span class="pill">${S.elo} · ${t[0]}</span></div><div class="vs" style="font-size:34px">VS</div><div class="side"><div class="av" style="--avc:${BT.bot.c}">${esc(BT.bot.name[0])}</div><b>${esc(BT.bot.name)}</b><span class="pill">${BT.bot.elo} · ${BT.d.role}</span></div></div><div class="count">${n || 'GO'}</div>`; };
  draw(); const tick = () => { n--; draw(); if (n < 0) go({ v: 'bplay', tab: 'battle' }); else later(tick, 750); }; later(tick, 750);
};
function roundStart() {
  const d = BT.d; BT.q = BT.qs[BT.i]; BT.t0 = Date.now(); BT.dur = d.t * 1000; BT.my = null; BT.myT = null; BT.op = BT.op; BT.opPick = null; BT.done = false; BT.bub = '';
  BT.opAt = BT.t0 + BT.dur * (d.sp[0] + Math.random() * (d.sp[1] - d.sp[0]));
  BT.gone = [];
}
V.bplay = () => {
  if (BT.q !== BT.qs[BT.i]) roundStart();
  header('Round ' + (BT.i + 1) + ' of 10', 'bquit');
  drawBattle();
  every(battleTick, 100);
};
function drawBattle() {
  const q = BT.q, me = esc(S.name || 'You'), t = tier(S.elo), rev = BT.done;
  const cls = k => rev ? (k === q.ans ? 'ok' : k === BT.my ? 'no' : '') : (k === BT.my ? 'pick' : BT.gone.includes(k) ? 'gone' : '');
  main.innerHTML = `<div class="hud"><div class="hp"><div class="av" style="--avc:${t[1]};width:40px;height:40px;font-size:16px">${me[0].toUpperCase()}</div><div><b>${me}</b><span class="sc">${BT.me}</span></div></div><div class="vs">VS</div><div class="hp r"><div class="av" style="--avc:${BT.bot.c};width:40px;height:40px;font-size:16px">${esc(BT.bot.name[0])}</div><div><b>${esc(BT.bot.name)}</b><span class="sc">${BT.op}</span></div>${BT.bub ? `<span class="bub">${esc(BT.bub)}</span>` : ''}</div></div>
  <div class="tbar" id="tb"><i style="width:100%"></i></div><div class="bstat"><span id="bs1">${rev ? '' : BT.my != null ? 'Locked in' : ''}</span><span id="bs2">${BT.opPick != null ? esc(BT.bot.name) + ' locked in' : esc(BT.bot.name) + ' is thinking…'}</span></div>
  <div class="qtop" style="margin-top:8px"><span><span class="pill d${q.d}">${['', 'Easy', 'Medium', 'Hard'][q.d]}</span></span><span>${esc(U[q.u].t)}</span></div><div class="qtext">${esc(q.q)}</div>${optsHTML(q, cls)}
  ${rev ? `<div class="fb ${BT.my === q.ans ? 'ok' : 'no'}"><b>${BT.my === q.ans ? 'You +' + BT.gain : BT.my == null ? 'Time’s up' : 'Incorrect'}${BT.opPick === q.ans ? ' · ' + esc(BT.bot.name) + ' +' + BT.ogain : ' · ' + esc(BT.bot.name) + ' missed'}</b>${esc(q.e)}</div><div class="nav"><button class="btn ${BT.i === 9 ? '' : 'bl'}" data-act="bnext">${BT.i === 9 ? 'Final score' : 'Next →'}</button></div>`
    : `<div class="pups"><button class="btn gh" data-act="b50" ${BT.fifty && BT.my == null ? '' : 'disabled'}>50/50</button><button class="btn gh" data-act="bplus" ${BT.plus && BT.my == null ? '' : 'disabled'}>+5 seconds</button></div>`}`;
  if (rev || BT.my != null) main.querySelector('.opts').classList.add('locked');
}
function battleTick() {
  if (!BT || BT.done) return; const now = Date.now(), left = Math.max(0, BT.t0 + BT.dur - now);
  const tb = $('#tb'); if (tb) { tb.firstElementChild.style.width = (left / BT.dur * 100) + '%'; tb.classList.toggle('low', left < 4000); }
  if (BT.opPick == null && now >= BT.opAt) {
    const right = Math.random() < BT.d.acc; const wrongs = [0, 1, 2, 3].filter(k => k !== BT.q.ans);
    BT.opPick = right ? BT.q.ans : rnd(wrongs); BT.opT = now; BT.bub = rnd(TAUNT.lock);
    drawBattle(); later(() => { BT.bub = ''; if (!BT.done && R.v === 'bplay') { const b = main.querySelector('.bub'); if (b) b.remove(); } }, 1400);
  }
  if ((BT.my != null && BT.opPick != null) || left <= 0) reveal();
}
function reveal() {
  const q = BT.q; BT.done = true; const pts = t => 100 + Math.round(50 * Math.max(0, BT.t0 + BT.dur - t) / BT.dur);
  BT.gain = BT.my === q.ans ? pts(BT.myT) : 0; BT.ogain = BT.opPick === q.ans ? pts(BT.opT) : 0;
  BT.me += BT.gain; BT.op += BT.ogain; if (BT.gain) BT.mc++; if (BT.ogain) BT.oc++;
  if (BT.my !== q.ans) { BT.wrong.push(q); if (QI[q.id]) S.miss[q.id] = (S.miss[q.id] || 0) + 1; } else if (S.miss[q.id]) delete S.miss[q.id];
  BT.bub = BT.ogain && !BT.gain ? rnd(TAUNT.beat) : !BT.ogain ? rnd(TAUNT.miss) : '';
  save(); touch(); drawBattle();
}
function battleEnd() {
  const r = BT.me > BT.op ? 'W' : BT.me < BT.op ? 'L' : 'D', sc = r === 'W' ? 1 : r === 'L' ? 0 : .5;
  const exp = 1 / (1 + Math.pow(10, (BT.bot.elo - S.elo) / 400)), de = Math.round(32 * (sc - exp));
  S.elo = Math.max(600, S.elo + de); r === 'W' ? S.w++ : r === 'L' ? S.l++ : S.dr++;
  BT.xp = BT.mc * 10 + (r === 'W' ? 60 : r === 'D' ? 35 : 20); BT.r = r; BT.de = de;
  S.bh.push({ r, o: BT.bot.name, d: BT.dk, me: BT.me, op: BT.op, de }); S.bh = S.bh.slice(-20); save(); addXP(BT.xp);
  go({ v: 'bres', tab: 'battle' });
}
V.bres = () => {
  header('Match result', 'tab-battle'); const r = BT.r;
  main.innerHTML = `<div class="result">${mascot(r === 'W' ? 'bob' : '')}<h2 style="margin:6px 0 0;color:${r === 'W' ? 'var(--grn)' : r === 'L' ? 'var(--red)' : 'var(--ink)'}">${r === 'W' ? 'Victory' : r === 'L' ? 'Defeat' : 'Draw'}</h2>
  <div class="big">${BT.me}<span class="mut" style="font-size:.5em"> – ${BT.op}</span></div><p class="mut">You ${BT.mc}/10 · ${esc(BT.bot.name)} ${BT.oc}/10 · ${BT.d.n}</p>
  <div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="stat"><b style="color:${BT.de >= 0 ? 'var(--grn)' : 'var(--red)'}">${BT.de >= 0 ? '+' : ''}${BT.de}</b><span>Rating ${S.elo}</span></div><div class="stat"><b>+${BT.xp}</b><span>XP</span></div><div class="stat"><b>${tier(S.elo)[0]}</b><span>Rank</span></div></div></div>
  <div class="nav"><button class="btn gh" data-act="tab" data-v="battle">Change difficulty</button><button class="btn" data-act="bgo" data-v="${BT.dk}">Rematch</button></div>
  ${BT.wrong.length ? `<h3>Questions you missed</h3>${BT.wrong.map(q => `<div class="rv"><div class="qtext">${esc(q.q)}</div><div class="a ok">✓ ${esc(q.opts[q.ans])}</div><div class="mut sm">${esc(q.e)}</div></div>`).join('')}` : ''}`;
};
/* exam */
const EXT = [[100, 210, 'Full exam'], [50, 105, 'Half exam'], [20, 40, 'Quick check']];
V.exam = () => {
  header('Mock exam');
  main.innerHTML = `${EXT.map((e, i) => `<button class="unit" data-act="exgo" data-v="${i}" style="--uc:#0C8F8F"><span class="un" style="font-size:18px">${e[0]}</span><span><b>${e[2]}</b><small>${e[0]} questions · ${Math.floor(e[1] / 60) ? Math.floor(e[1] / 60) + ' h ' : ''}${e[1] % 60 ? e[1] % 60 + ' min' : ''}</small></span><span class="ustat">›</span></button>`).join('')}
  <h3>The real exam</h3><div class="plate"><dl class="rule" style="margin:0"><dt>Format</dt><dd>Multiple choice, through TSSA</dd><dt>Pass mark</dt><dd>75%</dd><dt>Time</dt><dd>Up to about 3½ hours</dd><dt>Content</dt><dd>All G2 units</dd><dt>Retakes</dt><dd>After a waiting period</dd></dl></div>
  ${S.exams.length ? `<h3>Your attempts</h3>${S.exams.slice(-8).reverse().map(e => `<div class="brow" style="padding:6px 0"><span>${esc(e.date)} · ${e.n} Q</span><span class="bar"><i style="width:${e.pct}%;background:${e.pct >= 75 ? 'var(--grn)' : 'var(--red)'}"></i></span><em>${e.pct}%</em></div>`).join('')}` : ''}
  <h3>Tips</h3><ul class="keys"><li>Answer every question. Blanks count as wrong.</li><li>Flag slow questions and come back to them.</li><li>For calculations, write the formula first.</li><li>Watch for “not”, “except” and “minimum”.</li></ul>`;
};
function examStart(i) {
  const [n, min] = EXT[i]; const g = Math.round(n * .08), bankN = n - g, tot = Q.length; let picked = [];
  const byU = UNITS.map(u => shuffle(Q.filter(q => q.u === u.id)));
  byU.forEach(l => { picked = picked.concat(l.splice(0, Math.round(bankN * (l.length) / tot))); });
  const rest = shuffle(byU.flat()); while (picked.length < bankN && rest.length) picked.push(rest.pop());
  picked = shuffle(picked).slice(0, bankN); for (let k = 0; k < g; k++) picked.push(genAny(3));
  EX = { n, min, qs: shuffle(picked).map(prep), ans: Array(n).fill(null), fl: Array(n).fill(false), i: 0, end: Date.now() + min * 60000, start: Date.now(), grid: false, dlg: false };
  go({ v: 'erun', tab: 'exam' });
}
const clk = ms => { const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
V.erun = () => {
  header('Mock exam', 'exquit'); drawExam();
  every(() => { const c = $('#clk'); const left = EX.end - Date.now(); if (c) { c.textContent = clk(left); c.classList.toggle('low', left < 300000); } if (left <= 0) { stopAll(); examGrade(true); } }, 1000);
};
function drawExam() {
  const q = EX.qs[EX.i], an = EX.ans.filter(a => a != null).length;
  main.innerHTML = `<div class="exhead"><span class="clock" id="clk">${clk(EX.end - Date.now())}</span><span class="grow" style="font-weight:700">Q ${EX.i + 1} / ${EX.n} <span class="mut sm">· ${an} answered</span></span><button class="flag ${EX.fl[EX.i] ? 'on' : ''}" data-act="exflag">${EX.fl[EX.i] ? 'Flagged' : 'Flag'}</button><button class="flag" data-act="exgrid">${EX.grid ? 'Hide grid' : 'All Qs'}</button></div>
  ${EX.grid ? `<div class="navgrid">${EX.qs.map((_, k) => `<button class="${EX.ans[k] != null ? 'ans' : ''} ${k === EX.i ? 'cur' : ''} ${EX.fl[k] ? 'fl' : ''}" data-act="exjump" data-v="${k}">${k + 1}</button>`).join('')}</div>` : ''}
  <div class="qtext">${esc(q.q)}</div>${optsHTML(q, k => EX.ans[EX.i] === k ? 'pick' : '')}
  <div class="nav"><button class="btn gh" data-act="exprev" ${EX.i ? '' : 'disabled'}>← Prev</button>${EX.i < EX.n - 1 ? `<button class="btn bl" data-act="exnext">Next →</button>` : `<button class="btn" data-act="exsub">Review &amp; submit</button>`}</div>
  ${EX.i < EX.n - 1 ? `<button class="lnk" data-act="exsub" style="display:block;margin:10px auto 0">Submit exam</button>` : ''}
  ${EX.dlg ? `<div class="dlg"><div class="plate sc"><h2 style="font-size:30px">Submit your exam?</h2><p>${EX.n - an ? `<b style="color:var(--red)">${EX.n - an} unanswered</b> question${EX.n - an > 1 ? 's' : ''} will be marked wrong. ` : 'Every question is answered. '}${EX.fl.filter(Boolean).length ? EX.fl.filter(Boolean).length + ' flagged for review.' : ''}</p><div class="nav"><button class="btn gh" data-act="exback">Keep working</button><button class="btn" data-act="exfinal">Submit</button></div></div></div>` : ''}`;
}
function examGrade(timeUp) {
  let c = 0; const by = {};
  EX.qs.forEach((q, k) => { const ok = EX.ans[k] === q.ans; if (ok) c++; (by[q.u] = by[q.u] || [0, 0])[1]++; if (ok) by[q.u][0]++; else if (QI[q.id]) S.miss[q.id] = (S.miss[q.id] || 0) + 1; });
  const pct = Math.round(c / EX.n * 100); EX.c = c; EX.pct = pct; EX.by = by; EX.timeUp = timeUp; EX.f = 'no';
  const d = new Date(); S.exams.push({ date: d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' }), n: EX.n, pct, pass: pct >= 75, mins: Math.round((Date.now() - EX.start) / 60000) });
  save(); touch(); addXP(c * 2 + (pct >= 75 ? 100 : 0));
  go({ v: 'eres', tab: 'exam' });
}
V.eres = () => {
  header('Exam result', 'tab-exam'); const pass = EX.pct >= 75;
  const rows = UNITS.filter(u => EX.by[u.id]).map(u => { const [a, b] = EX.by[u.id], p = Math.round(a / b * 100); return { u, a, b, p }; });
  const weak = rows.slice().sort((x, y) => x.p - y.p)[0];
  main.innerHTML = `<div class="passbox ${pass ? 'pass' : 'fail'}"><div style="font:700 20px var(--disp)">${pass ? 'Pass' : 'Not yet'}${EX.timeUp ? ' · Time expired' : ''}</div><div class="big">${EX.pct}%</div><div style="font-weight:600">${EX.c} of ${EX.n} correct · ${Math.ceil(EX.n * .75)} needed to pass</div></div>
  <h3 style="margin-top:4px">Score by unit</h3><div class="brk">${rows.map(r => `<div class="brow"><span>${r.u.n}. ${esc(r.u.t)}</span><span class="bar"><i style="width:${r.p}%;background:${r.p >= 75 ? 'var(--grn)' : r.p >= 50 ? '#F29A1F' : 'var(--red)'}"></i></span><em>${r.a}/${r.b}</em></div>`).join('')}</div>
  <div class="nav"><button class="btn gh" data-act="exrev">Review answers</button>${weak && weak.p < 100 ? `<button class="btn bl" data-act="unit" data-v="${weak.u.id}">Study Unit ${weak.u.n}</button>` : ''}</div><div class="nav" style="margin-top:8px"><button class="btn" data-act="tab" data-v="exam">New mock exam</button></div>`;
};
V.erev = () => {
  header('Review', 'exres');
  const f = EX.f, list = EX.qs.map((q, k) => ({ q, k, a: EX.ans[k] })).filter(x => f === 'all' || (f === 'no' ? x.a !== x.q.ans : EX.fl[x.k]));
  main.innerHTML = `<div class="chips">${[['no', 'Wrong or blank'], ['fl', 'Flagged'], ['all', 'All']].map(c => `<button class="chip ${f === c[0] ? 'on' : ''}" data-act="exf" data-v="${c[0]}">${c[1]}</button>`).join('')}</div>
  ${list.length ? list.map(x => `<div class="rv"><div class="mut sm" style="font-weight:700">Q${x.k + 1} · ${esc(U[x.q.u].t)}</div><div class="qtext">${esc(x.q.q)}</div>${x.a !== x.q.ans ? `<div class="a no">✗ ${x.a == null ? 'No answer' : esc(x.q.opts[x.a])}</div>` : ''}<div class="a ok">✓ ${esc(x.q.opts[x.q.ans])}</div><div class="mut sm">${esc(x.q.e)}</div></div>`).join('') : `<div class="empty">Nothing in this filter.</div>`}`;
};

/* ---------- actions ---------- */
const A = {
  tab: v => { if (v === 'cards') FC = null; go({ v, tab: v }); },
  'tab-learn': () => go({ v: 'learn', tab: 'learn' }), 'tab-home': () => go({ v: 'home', tab: 'home' }), 'tab-battle': () => go({ v: 'battle', tab: 'battle' }), 'tab-exam': () => go({ v: 'exam', tab: 'exam' }),
  unit: v => go({ v: 'unit', u: v, tab: 'learn' }),
  'unit-back': () => go({ v: 'unit', u: R.u || (Z && Z.u), tab: 'learn' }),
  les: v => go({ v: 'lesson', u: R.u || (Z && Z.u), p: +v, tab: 'learn' }),
  uquiz: v => { R.u = v; unitQuiz(v); },
  ucards: v => { FC = null; newDeck(v); go({ v: 'cards', tab: 'cards' }); },
  pick: v => { if (R.v === 'quiz') quizPick(+v); else if (R.v === 'bplay') { if (BT.my != null || BT.done) return; BT.my = +v; BT.myT = Date.now(); if (BT.opPick == null) BT.opAt = Math.min(BT.opAt, Date.now() + 300 + Math.random() * 900); drawBattle(); } else if (R.v === 'erun') { EX.ans[EX.i] = +v; drawExam(); } },
  qnext: () => { if (Z.i < Z.list.length - 1) { Z.i++; Z.pick = null; V.quiz(); main.scrollTop = 0; anim('f'); } else finishQuiz(); },
  quitquiz: () => Z.mode === 'unit' ? go({ v: 'unit', u: Z.u, tab: 'learn' }) : go({ v: 'home', tab: 'home' }),
  retry: () => Z.mode === 'unit' ? unitQuiz(Z.u) : A.fix(),
  fix: () => { const ids = Object.keys(S.miss).filter(id => QI[id]); if (!ids.length) return toast('No missed questions right now.'); startQuiz(shuffle(ids).slice(0, 10).map(id => QI[id]), 'Fix my mistakes', 'miss'); },
  me: () => go({ v: 'me', tab: R.tab }),
  theme: v => { S.theme = v; applyTheme(); save(); document.querySelectorAll('.sw').forEach(s => { const on = s.dataset.v === v; s.classList.toggle('on', on); s.setAttribute('aria-checked', on); }); },
  amode: v => { AM = v; V.auth(); anim('t'); },
  forgot: async () => { const em = $('#ae').value.trim(), er = $('.aerr'); if (!em) { er.textContent = 'Type your email above first.'; return; } try { await FB.auth.sendPasswordResetEmail(em); er.textContent = 'Reset link sent. Check your inbox.'; } catch (x) { er.textContent = authMsg(x); } },
  rename: async () => { const v = ($('#rn').value || '').trim().slice(0, 20); if (!v) return toast('Display name can’t be empty.'); try { await AUTH.rename(v); toast('Name updated'); V.me(); } catch (x) { toast(authMsg(x)); } },
  logout: async () => { await AUTH.logout(); AM = 'login'; FC = null; DIR = 'b'; go({ v: 'auth', tab: 'home' }); },
  wipe: () => { if (!WIPE) { WIPE = true; V.me(); return; } const th = S.theme; S = Object.assign({}, DEF, { name: ME.name, theme: th }); save(); WIPE = false; toast('Progress reset'); go({ v: 'home', tab: 'home' }); },
  'retry-boot': () => boot(),
  deck: v => { newDeck(v); V.cards(); anim('t'); },
  flip: () => { FC.side = 1 - FC.side; V.cards(); },
  fcyes: () => fcMark(true), fcno: () => fcMark(false),
  bgo: v => battleStart(v),
  bquit: () => { BT = null; go({ v: 'battle', tab: 'battle' }); },
  b50: () => { if (!BT.fifty) return; BT.fifty = 0; BT.gone = shuffle([0, 1, 2, 3].filter(k => k !== BT.q.ans)).slice(0, 2); drawBattle(); },
  bplus: () => { if (!BT.plus) return; BT.plus = 0; BT.dur += 5000; BT.opAt += 2500; drawBattle(); },
  bnext: () => { if (BT.i >= 9) { stopAll(); battleEnd(); } else { BT.i++; stopAll(); V.bplay(); main.scrollTop = 0; anim('f'); } },
  exgo: v => examStart(+v),
  exquit: () => { EX.dlg = true; drawExam(); },
  exflag: () => { EX.fl[EX.i] = !EX.fl[EX.i]; drawExam(); },
  exgrid: () => { EX.grid = !EX.grid; drawExam(); },
  exjump: v => { EX.i = +v; drawExam(); },
  exprev: () => { if (EX.i) { EX.i--; drawExam(); anim('b'); } },
  exnext: () => { if (EX.i < EX.n - 1) { EX.i++; drawExam(); main.scrollTop = 0; anim('f'); } },
  exsub: () => { EX.dlg = true; drawExam(); },
  exback: () => { EX.dlg = false; drawExam(); },
  exfinal: () => { stopAll(); examGrade(false); },
  exrev: () => go({ v: 'erev', tab: 'exam' }),
  exres: () => go({ v: 'eres', tab: 'exam' }),
  exf: v => { EX.f = v; V.erev(); }
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-tab]'); if (t) { DIR = 't'; A.tab(t.dataset.tab); return; }
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  if (b.classList.contains('back')) DIR = 'b'; else if (b.dataset.act === 'tab') DIR = 't';
  const f = A[b.dataset.act]; if (f) f(b.dataset.v, b);
});
document.addEventListener('keydown', e => {
  if (e.target.matches('input,select,textarea')) { if (e.key === 'Enter' && e.target.id === 'rn') A.rename(); return; }
  if (e.target.closest('button') && (e.key === 'Enter' || e.key === ' ')) return;
  if (R.v === 'cards' && FC && FC.list[FC.i]) { if (e.key === 'ArrowRight') fcMark(true); else if (e.key === 'ArrowLeft') fcMark(false); else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); A.flip(); } }
  if (['quiz', 'bplay', 'erun'].includes(R.v) && /^[1-4a-dA-D]$/.test(e.key)) { const k = /\d/.test(e.key) ? +e.key - 1 : 'abcd'.indexOf(e.key.toLowerCase()); A.pick(k); }
  if (R.v === 'erun' && !EX.dlg) { if (e.key === 'ArrowRight') A.exnext(); if (e.key === 'ArrowLeft') A.exprev(); }
});
boot();
}
