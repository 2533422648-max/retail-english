// Scoring, queue, and progress logic preserved from the published app.
var o = new Set([
    `a`,
    `an`,
    `the`,
    `please`,
    `just`,
    `really`,
    `very`,
    `so`,
    `in`,
    `on`,
    `at`,
    `of`,
    `to`,
    `for`,
    `with`,
    `and`,
  ]),
  s = [
    [`i'm`, `i am`],
    [`i'll`, `i will`],
    [`i'd`, `i would`],
    [`i've`, `i have`],
    [`let's`, `let us`],
    [`don't`, `do not`],
    [`doesn't`, `does not`],
    [`didn't`, `did not`],
    [`can't`, `cannot`],
    [`won't`, `will not`],
    [`it's`, `it is`],
    [`that's`, `that is`],
    [`what's`, `what is`],
    [`you're`, `you are`],
    [`we're`, `we are`],
    [`they're`, `they are`],
    [`there's`, `there is`],
    [`here's`, `here is`],
    [`how's`, `how is`],
    [`isn't`, `is not`],
    [`aren't`, `are not`],
    [`wasn't`, `was not`],
    [`weren't`, `were not`],
    [`haven't`, `have not`],
    [`hasn't`, `has not`],
    [`hadn't`, `had not`],
    [`wouldn't`, `would not`],
    [`couldn't`, `could not`],
    [`shouldn't`, `should not`],
    [`who's`, `who is`],
    [`where's`, `where is`],
    [`when's`, `when is`],
  ],
  c = [
    [`im`, `i am`],
    [`ill`, `i will`],
    [`id`, `i would`],
    [`ive`, `i have`],
    [`lets`, `let us`],
    [`dont`, `do not`],
    [`doesnt`, `does not`],
    [`didnt`, `did not`],
    [`cant`, `cannot`],
    [`wont`, `will not`],
    [`isnt`, `is not`],
    [`arent`, `are not`],
    [`wasnt`, `was not`],
    [`werent`, `were not`],
    [`youre`, `you are`],
    [`whats`, `what is`],
    [`thats`, `that is`],
    [`heres`, `here is`],
    [`its`, `it is`],
    [`theres`, `there is`],
    [`hows`, `how is`],
    [`gonna`, `going to`],
    [`wanna`, `want to`],
    [`gotta`, `got to`],
  ],
  l = {
    zero: 0,
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
    eleven: 11,
    twelve: 12,
    thirteen: 13,
    fourteen: 14,
    fifteen: 15,
    sixteen: 16,
    seventeen: 17,
    eighteen: 18,
    nineteen: 19,
  },
  u = {
    twenty: 20,
    thirty: 30,
    forty: 40,
    fifty: 50,
    sixty: 60,
    seventy: 70,
    eighty: 80,
    ninety: 90,
  };
function d(e, t) {
  let n = e.length,
    r = t.length;
  if (!n) return r;
  if (!r) return n;
  let i = Array.from({ length: n + 1 }, () => new Uint16Array(r + 1));
  for (let e = 0; e <= n; e++) i[e][0] = e;
  for (let e = 0; e <= r; e++) i[0][e] = e;
  for (let a = 1; a <= n; a++)
    for (let n = 1; n <= r; n++) {
      let r = e[a - 1] === t[n - 1] ? 0 : 1,
        o = Math.min(i[a - 1][n] + 1, i[a][n - 1] + 1, i[a - 1][n - 1] + r);
      a > 1 &&
        n > 1 &&
        e[a - 1] === t[n - 2] &&
        e[a - 2] === t[n - 1] &&
        (o = Math.min(o, i[a - 2][n - 2] + 1)),
        (i[a][n] = o);
    }
  return i[n][r];
}
function f(e, t) {
  if (e.length !== t.length || e.length < 2) return !1;
  let n = [];
  for (let r = 0; r < e.length; r++) e[r] !== t[r] && n.push(r);
  if (n.length !== 2) return !1;
  let [r, i] = n;
  return i === r + 1 && e[r] === t[i] && e[i] === t[r];
}
function p(e, t) {
  if (e === t) return 1;
  if (!e || !t) return 0;
  let n = d(e, t),
    r = Math.min(e.length, t.length),
    i = Math.max(e.length, t.length);
  return n === 1 && i >= 4 && f(e, t)
    ? 0.92
    : n === 1 && r >= 5
      ? 0.9
      : n === 2 && r >= 6 && n / i <= 0.34
        ? 0.84
        : 0;
}
function m(e, t) {
  let n = e;
  for (let [e, r] of t) {
    let t = e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
    n = n.replace(RegExp(`\\b${t}\\b`, `g`), r);
  }
  return n;
}
function h(e) {
  let t = `twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety`,
    n = `one|two|three|four|five|six|seven|eight|nine`,
    r = e.replace(RegExp(`\\b(${t})\\s+(${n})\\b`, `g`), (e, t, n) =>
      String(u[t] + l[n]),
    );
  return (
    (r = r.replace(
      RegExp(
        `\\b(${t}|zero|${n}|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen)\\b`,
        `g`,
      ),
      (e) => String(u[e] ?? l[e]),
    )),
    r
  );
}
function g(e) {
  let t = String(e ?? ``);
  return (
    (t = t.replace(/[\u200B-\u200D\uFEFF]/g, ``)),
    (t = t.normalize(`NFKC`)),
    (t = t.replace(/[‘’ʼ′`]/g, `'`).replace(/[“”]/g, `"`)),
    (t = t.toLowerCase()),
    (t = t.replace(/[—–]/g, ` `)),
    (t = t.replace(/-/g, ` `)),
    (t = m(t, s)),
    (t = t.replace(/'/g, ``)),
    (t = m(t, c)),
    (t = t.replace(/\bcan not\b/g, `cannot`)),
    (t = t.replace(/[^a-z0-9\s]/g, ` `)),
    (t = t.replace(/(\d)([a-z])/g, `$1 $2`)),
    (t = t.replace(/([a-z])(\d)/g, `$1 $2`)),
    (t = t.replace(/\s+/g, ` `).trim()),
    (t = t.replace(/\bp m\b/g, `pm`)),
    (t = t.replace(/\ba m\b/g, `am`)),
    (t = h(t)),
    (t = t.replace(/\bthank you so much\b/g, `thanks so much`)),
    (t = t.replace(/\bthank you very much\b/g, `thanks so much`)),
    (t = t.replace(/\bthank you\b/g, `thanks`)),
    t.replace(/\s+/g, ` `).trim()
  );
}
function ee(e, t) {
  let n = new Set(),
    r = 0,
    i = 0,
    a = 0,
    s = 0;
  for (let c of t) {
    let t = -1,
      l = 0;
    for (let r = 0; r < e.length; r++) {
      if (n.has(r)) continue;
      let i = p(e[r], c);
      i > l && ((l = i), (t = r));
    }
    l >= 0.8
      ? (n.add(t), (r += l), l < 1 && (i += 1))
      : o.has(c)
        ? (s += 1)
        : (a += 1);
  }
  let c = 0,
    l = 0;
  for (let t = 0; t < e.length; t++)
    n.has(t) || (o.has(e[t]) ? (l += 1) : (c += 1));
  return {
    matched: r,
    typos: i,
    missingContent: a,
    missingSoft: s,
    extraContent: c,
    extraSoft: l,
  };
}
function _(e, t) {
  if (!e || !t) return 0;
  if (e === t) return 10;
  let n = e.split(` `).filter(Boolean),
    r = t.split(` `).filter(Boolean);
  if (!n.length || !r.length) return 0;
  let i = ee(n, r),
    a = i.matched / r.length,
    o = i.matched / n.length,
    s = a + o > 0 ? (2 * a * o) / (a + o) : 0,
    c = d(e, t),
    l = 1 - c / Math.max(e.length, t.length);
  if (i.missingContent === 0 && i.extraContent === 0 && i.typos === 0) {
    if (i.missingSoft === 0 && i.extraSoft === 0) return c <= 2 ? 9 : 7;
    if (i.missingSoft === 0 && i.extraSoft <= 2) return 8;
    if (i.missingSoft <= 2) return 7;
  }
  if (
    i.missingContent === 0 &&
    i.extraContent === 0 &&
    i.typos > 0 &&
    a >= 0.75
  )
    return i.missingSoft === 0 && i.extraSoft === 0 && i.typos === 1 && c <= 2
      ? 9
      : i.missingSoft === 0 && i.extraSoft === 0 && c <= 6
        ? 8
        : 7;
  let u = Math.round((0.75 * s + 0.25 * Math.max(0, l)) * 7);
  return (
    i.missingContent === 0 &&
      i.extraContent === 0 &&
      a >= 0.85 &&
      (u = Math.max(u, 7)),
    (i.missingContent >= 3 || a < 0.34) && (u = Math.min(u, 4)),
    (i.missingContent >= 5 || a < 0.2) && (u = Math.min(u, 2)),
    s < 0.15 && (u = Math.min(u, 1)),
    Math.max(0, Math.min(7, u))
  );
}
function v(e, t) {
  return ` ${e} `.includes(` ${t} `);
}
function y(e, t) {
  for (let n of t.forbid || []) {
    let t = g(n);
    if (t && v(e, t)) return !0;
  }
  return !1;
}
function b(e, t) {
  return t
    ? `forbid`
    : e >= 10
      ? `exact`
      : e >= 8
        ? `typo`
        : e >= 5
          ? `close`
          : `off`;
}
function x(e, t) {
  let n = g(e),
    r = t.answers[0];
  if (!n)
    return {
      score: 0,
      band: `empty`,
      model: r,
      matched: null,
      note: ``,
      forbid: !1,
    };
  let i = 0,
    a = r;
  for (let e of t.answers) {
    let t = _(n, g(e));
    t > i && ((i = t), (a = e));
  }
  let o = y(n, t) && i < 8,
    s = o ? Math.min(i, 2) : i;
  return {
    score: s,
    band: b(s, o),
    model: r,
    matched: s >= 8 ? a : r,
    note: o ? t.forbidNote || t.note || `` : t.note || ``,
    forbid: o,
  };
}

function S(e, t = Math.random) {
  let n = e.slice();
  for (let e = n.length - 1; e > 0; e--) {
    let r = Math.floor(t() * (e + 1)),
      i = n[e];
    (n[e] = n[r]), (n[r] = i);
  }
  return n;
}
function C(e) {
  return (t, n) =>
    (e[n.id]?.wrong || 0) - (e[t.id]?.wrong || 0) ||
    (e[t.id]?.lastSeen || 0) - (e[n.id]?.lastSeen || 0);
}
function w(e, t = {}, n = {}) {
  let r = n.size ?? 15,
    i = n.rng ?? Math.random,
    a = n.topic ?? `all`,
    o = n.mode ?? `daily`,
    s = a === `all` ? e.slice() : e.filter((e) => e.topic === a);
  (o === `missed` || o === `review`) &&
    (s = s.filter((e) => {
      let n = t[e.id];
      return n && (n.last === `miss` || n.shaky);
    }));
  let c = [],
    l = [],
    u = [],
    d = [];
  for (let e of s) {
    let n = t[e.id];
    n
      ? n.last === `miss`
        ? c.push(e)
        : n.shaky
          ? l.push(e)
          : d.push(e)
      : u.push(e);
  }
  c.sort(C(t)),
    l.sort((e, n) => (t[e.id]?.lastSeen || 0) - (t[n.id]?.lastSeen || 0)),
    d.sort((e, n) => (t[e.id]?.lastSeen || 0) - (t[n.id]?.lastSeen || 0));
  let f = [],
    p = (e, t = r) => {
      for (let n of e) {
        if (f.length >= t) return;
        f.push(n);
      }
    };
  return (
    o === `missed` || o === `review`
      ? p(S([...c, ...l], i), r)
      : o === `random`
        ? p(S(s, i), r)
        : (p(c, Math.min(r, c.length ? Math.ceil(r * 0.6) : 0)),
          p(l, r),
          p(S(u, i), r),
          p(d, r)),
    S(f, i).slice(0, r)
  );
}

var T = `yiju-yilian-v1`;
function E(e = new Date()) {
  return new Intl.DateTimeFormat(`en-CA`, {
    timeZone: `Asia/Shanghai`,
    year: `numeric`,
    month: `2-digit`,
    day: `2-digit`,
  }).format(e);
}
function D(e, t) {
  let [n, r, i] = e.split(`-`).map(Number),
    a = new Date(Date.UTC(n, r - 1, i + t));
  return `${a.getUTCFullYear()}-${String(a.getUTCMonth() + 1).padStart(2, `0`)}-${String(a.getUTCDate()).padStart(2, `0`)}`;
}
function te(e) {
  let [, t, n] = e.split(`-`);
  return `${Number(t)}月${Number(n)}日`;
}
function O() {
  return {
    v: 1,
    theme: `dark`,
    streak: 0,
    lastActiveDate: ``,
    todayDate: ``,
    todayCount: 0,
    items: {},
    installHintHidden: !1,
    activeSession: null,
    lastRecap: null,
  };
}
function ne(e, t) {
  let n = (e.todayDate === t && e.todayCount) || 0,
    r = e.streak || 0;
  return (
    e.lastActiveDate
      ? e.lastActiveDate !== t && e.lastActiveDate !== D(t, -1) && (r = 0)
      : (r = 0),
    { todayCount: n, streak: r }
  );
}
function re(e, t) {
  let n = ((e.todayDate === t && e.todayCount) || 0) + 1,
    r = e.streak || 0,
    i = e.lastActiveDate || ``;
  return (
    i !== t && ((r = i === D(t, -1) ? r + 1 : 1), (i = t)),
    { ...e, todayCount: n, todayDate: t, streak: r, lastActiveDate: i }
  );
}
function ie(e, t, n, r, i, a = Date.now(), o = !0) {
  let s = e.items[t] || {
      seen: 0,
      wrong: 0,
      right: 0,
      last: `ok`,
      shaky: !1,
      lastScore: 0,
      lastSeen: 0,
    },
    c = { ...s, seen: s.seen + 1, lastSeen: a, lastScore: r };
  n === `miss`
    ? ((c.wrong = s.wrong + 1), (c.last = `miss`), (c.shaky = !1))
    : n === `shaky`
      ? ((c.right = s.right + 1), (c.last = `ok`), (c.shaky = !0))
      : ((c.right = s.right + 1), (c.last = `ok`), (c.shaky = !1));
  let l = { ...e, items: { ...e.items, [t]: c } };
  return o ? re(l, i) : l;
}
function ae(e = globalThis.localStorage) {
  if (!e) return O();
  try {
    let t = e.getItem(T);
    if (!t) return O();
    let n = JSON.parse(t),
      r = { ...O(), ...n, items: n.items || {} };
    return (
      (r.activeSession?.ids && Array.isArray(r.activeSession.ids)) ||
        (r.activeSession = null),
      r.theme !== `light` && r.theme !== `dark` && (r.theme = `dark`),
      r
    );
  } catch {
    return O();
  }
}
function k(e, t = globalThis.localStorage) {
  t && t.setItem(T, JSON.stringify(e));
}

export {
  x as grade,
  g as normalize,
  b as bandOf,
  w as buildQueue,
  S as shuffle,
  E as shanghaiDate,
  D as shiftDate,
  te as formatMonthDay,
  O as emptyState,
  ne as liveStats,
  re as bumpToday,
  ie as recordItem,
  ae as loadState,
  k as saveState,
  T as STORAGE_KEY,
};
