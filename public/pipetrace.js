// Pipe drawing scene for the PipeTrace demo page, with a made-up parts set

// parts.ts
var RAD = Math.PI / 180;
var r1 = (v) => Math.round(v * 10) / 10;
var rot = (x, y, d) => {
  const c = Math.cos(d * RAD), s = Math.sin(d * RAD);
  return [x * c - y * s, x * s + y * c];
};
var bendR = (w) => w * 1.05;
var JOINT = 0.26;
var ARM = 0.42;
var LONG = { faucet: 1.35, wheel: 1.15, gauge: 0.95, meter: 1.45 };
var KINDS = ["faucet", "wheel", "gauge", "meter"];
var JOINTS = ["ring", "band", "cap"];
var box = (x0, y0, x1, y1) => `M${r1(x0)} ${r1(y0)}H${r1(x1)}V${r1(y1)}H${r1(x0)}Z`;
var ring = (x, y, r) => `M${r1(x - r)} ${r1(y)}a${r1(r)} ${r1(r)} 0 1 0 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-2 * r)} 0`;
function shape(type, { w, len: L, a = 90, s = 1, side = 1 }) {
  const h = w / 2, walls = `M${-h} 0V${-L}M${h} 0V${-L}`, pipe = box(-h, 0, h, -L), m = -L / 2;
  switch (type) {
    case "pipe":
      return { d: pipe, lines: [{ d: walls }], dots: [] };
    case "ring": {
      const e = h + w * 0.12, b = box(-e, 0, e, -L);
      return { d: b, lines: [{ d: b }], dots: [] };
    }
    case "band": {
      const e = h + w * 0.1, b = box(-e, 0, e, -L);
      return { d: b, lines: [{ d: b, hatch: true }], dots: [] };
    }
    case "cap": {
      const e = h + w * 0.12, q = Math.min(L, e * 0.9), d = `M${-e} 0V${r1(-L + q)}Q${-e} ${r1(-L)} 0 ${r1(-L)}Q${e} ${r1(-L)} ${e} ${r1(-L + q)}V0Z`;
      return { d, lines: [{ d }], dots: [] };
    }
    case "elbow": {
      const R = bendR(w), C = s * R, Ro = R + h, Ri = R - h, [ox, oy] = rot(-s * Ro, 0, s * a), [ix, iy] = rot(-s * Ri, 0, s * a);
      const d = `M${-s * h} 0A${Ro} ${Ro} 0 0 ${s > 0 ? 1 : 0} ${r1(C + ox)} ${r1(oy)}L${r1(C + ix)} ${r1(iy)}A${Ri} ${Ri} 0 0 ${s > 0 ? 0 : 1} ${s * h} 0Z`;
      return { d, lines: [{ d }], dots: [] };
    }
    case "tee": {
      const o = h + w * ARM, lo = m + h, hi = m - h, q = side;
      const d = `M${-h} 0V${-L}H${h}V0Z` + box(q * h, lo, q * o, hi);
      const x = `M${-q * h} 0V${-L}M${q * h} 0V${lo}H${q * o}M${q * h} ${-L}V${hi}H${q * o}M${-h} 0H${h}M${-h} ${-L}H${h}`;
      return { d, lines: [{ d: x }], dots: [] };
    }
    case "faucet": {
      const e = h + w * 0.14, y = -L * 0.62, t = w * 0.13, sx = e + w * 0.3;
      const spout = `M${r1(e)} ${r1(y - t)}H${r1(sx)}Q${r1(sx + w * 0.16)} ${r1(y - t)} ${r1(sx + w * 0.16)} ${r1(y + w * 0.18)}V${r1(y + w * 0.3)}H${r1(sx + w * 0.02)}V${r1(y + w * 0.18)}Q${r1(sx + w * 0.02)} ${r1(y + t)} ${r1(sx - w * 0.06)} ${r1(y + t)}H${r1(e)}`;
      const handle = `M${r1(-e)} ${r1(-L * 0.5)}H${r1(-e - w * 0.22)}M${r1(-e - w * 0.22)} ${r1(-L * 0.5 - w * 0.2)}V${r1(-L * 0.5 + w * 0.2)}`;
      return { d: box(-e, 0, e, -L) + spout + "Z", lines: [{ d: box(-e, 0, e, -L) }, { d: spout }, { d: handle }], dots: [{ x: r1(sx + w * 0.09), y: r1(y + w * 0.42), r: w * 0.05 }] };
    }
    case "wheel": {
      const e = h + w * 0.12, tie = `M${-e} 0H${e}L0 ${r1(m)}ZM${-e} ${r1(-L)}H${e}L0 ${r1(m)}Z`, c = -e - w * 0.3, r = w * 0.18;
      const spokes = `M${r1(c - r)} ${r1(m)}H${r1(c + r)}M${r1(c)} ${r1(m - r)}V${r1(m + r)}M0 ${r1(m)}H${r1(c + r)}`;
      return { d: tie + ring(c, m, r), lines: [{ d: tie }, { d: spokes }, { d: ring(c, m, r) }], dots: [] };
    }
    case "gauge": {
      const r = w * 0.22, c = h + w * 0.15 + r, needle = `M${r1(c)} ${r1(m)}L${r1(c + r * 0.55)} ${r1(m - r * 0.55)}M${r1(h)} ${r1(m)}H${r1(c - r)}`;
      return { d: pipe + ring(c, m, r), lines: [{ d: walls }, { d: ring(c, m, r) }, { d: needle }], dots: [{ x: r1(c), y: r1(m), r: w * 0.04 }] };
    }
    case "meter": {
      const e = h + w * 0.16, r = w * 0.2, b = box(-e, 0, e, -L);
      return { d: b, lines: [{ d: b }, { d: ring(0, m, r) }, { d: `M0 ${r1(m)}L${r1(r * 0.7)} ${r1(m - r * 0.35)}` }], dots: [] };
    }
    default:
      return { d: "", lines: [], dots: [] };
  }
}

// scene.ts
var WAYS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
var SPEED = 420;
var QUICK = 900;
var WAVE = 620;
var COOL = [[0, 1], [45, 0.7], [95, 0.35], [150, 0]];
var FILL = [[0, 0.35], [45, 0.7], [95, 1]];
var EBB = [[0, 0.7], [45, 0.35], [95, 0]];
var THROUGH = 0.8;
var FULL = 0.45;
var some = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
var chance = (p) => Math.random() < p;
var about = (d) => (Math.random() - 0.5) * 2 * d;
var straight = () => chance(0.25) ? 1 : some(2, 4);
var pause = (ms) => new Promise((ok) => {
  setTimeout(ok, ms);
});
var dark = matchMedia("(prefers-color-scheme: dark)");
function startScene(el) {
  let now = null, soon = 0;
  const begin = (again) => {
    now?.stop();
    now = el.isConnected && el.clientWidth ? draw(el, again) : null;
  };
  const watch = new ResizeObserver(() => {
    clearTimeout(soon);
    if (!el.isConnected) watch.disconnect();
    if (now && el.isConnected) soon = setTimeout(begin, 200, true);
    else begin();
  });
  watch.observe(el);
  dark.onchange = () => begin(true);
  return { flow: () => Promise.race([now?.flow(), pause(1e3)]), ebb: () => now?.ebb(), again: () => begin(), redraw: () => begin(true) };
}
function planner(cols, rows) {
  const used = /* @__PURE__ */ new Set(), key = (c, r) => `${c},${r}`, inside = (c, r) => c >= 0 && r >= 0 && c < cols && r < rows, free = (c, r) => inside(c, r) && !used.has(key(c, r));
  function walk(c, r, way, most) {
    const nodes = [[c, r]], mine = /* @__PURE__ */ new Set([key(c, r)]);
    const open = (w, k = 1) => {
      const x = c + WAYS[w][0] * k, y = r + WAYS[w][1] * k;
      return inside(x, y) && !used.has(key(x, y)) && !mine.has(key(x, y));
    };
    const room = (w) => {
      let k = 1;
      while (k < 5 && open(w, k)) k++;
      return k + Math.random() * 2;
    };
    for (let left = straight(); nodes.length < most; left--) {
      const turns = left > 0 && open(way) ? [] : [(way + 1) % 4, (way + 3) % 4].filter((w) => open(w)).sort((a, b) => room(b) - room(a));
      if (turns.length && nodes.length > 1) {
        way = turns[0];
        left = straight();
      } else if (!open(way)) {
        if (nodes.length > 3 && !inside(c + WAYS[way][0], r + WAYS[way][1])) nodes.push([c + WAYS[way][0], r + WAYS[way][1]]);
        break;
      }
      c += WAYS[way][0];
      r += WAYS[way][1];
      nodes.push([c, r]);
      mine.add(key(c, r));
    }
    return nodes;
  }
  const wayOf = (a, b) => WAYS.findIndex(([x, y]) => x === Math.sign(b[0] - a[0]) && y === Math.sign(b[1] - a[1]));
  const take = (nodes) => nodes.forEach((n) => used.add(key(...n))), only = (nodes) => {
    used.clear();
    take(nodes);
  };
  const longest = (n, one) => {
    let best = [];
    while (n--) {
      const nodes = one();
      if (nodes.length > best.length) best = nodes;
    }
    return best;
  };
  function next() {
    const nodes = longest(40, () => {
      const way = some(0, 3), across = some(0, (way % 2 ? rows : cols) - 1), edge = way === 1 || way === 2 ? -1 : way % 2 ? cols : rows;
      return walk(...way % 2 ? [edge, across] : [across, edge], way, some(8, 15));
    });
    return nodes.length < 5 ? null : branch(nodes);
  }
  function sprout(c, r) {
    const nodes = !free(c, r) ? [] : longest(12, () => walk(c, r, some(0, 3), some(4, 9)));
    return nodes.length < 2 ? null : branch(nodes);
  }
  function branch(nodes) {
    take(nodes);
    const tees = [];
    for (let i = 2; i < nodes.length - 2 && tees.length < 2; i++) {
      const w = wayOf(nodes[i - 1], nodes[i]);
      if (w !== wayOf(nodes[i], nodes[i + 1]) || !chance(0.6)) continue;
      const side = chance(0.5) ? 1 : -1, first = [side, -side].map((q) => ({ i, side: q, nodes: walk(...nodes[i], (w + q + 4) % 4, some(3, 7)), way: (w + q + 4) % 4 })).find((b) => b.nodes.length > 2 && wayOf(b.nodes[0], b.nodes[1]) === b.way);
      if (first) {
        take(first.nodes);
        tees.push(first);
        i += 2;
      }
    }
    return { nodes, tees };
  }
  function trace(points) {
    const nodes = [], to = (c, r) => {
      const k = nodes.findIndex((n) => n[0] === c && n[1] === r);
      if (k < 0) nodes.push([c, r]);
      else nodes.length = k + 1;
    };
    let way = -1;
    for (const p of simple(points, 0.6)) {
      const [c, r] = [Math.max(-1, Math.min(cols, Math.round(p[0]))), Math.max(-1, Math.min(rows, Math.round(p[1])))];
      if (!nodes.length) {
        to(c, r);
        continue;
      }
      let [x, y] = nodes.at(-1);
      const dx = Math.sign(c - x), dy = Math.sign(r - y), first = way === (dx > 0 ? 1 : 3) ? 0 : way === (dy > 0 ? 2 : 0) ? 1 : Math.abs(c - x) >= Math.abs(r - y) ? 0 : 1;
      for (const side of [first, 1 - first]) while (side ? y !== r : x !== c) {
        if (side) y += dy;
        else x += dx;
        way = side ? dy > 0 ? 2 : 0 : dx > 0 ? 1 : 3;
        to(x, y);
      }
    }
    const a = nodes.findIndex((n) => inside(...n)), out = nodes.findIndex((n, i) => i > a && !inside(...n));
    const kept = a < 0 ? [] : nodes.slice(Math.max(0, a - 1), out < 0 ? void 0 : out + 1);
    return kept.length < 2 ? null : kept;
  }
  return { next, sprout, trace, only, wayOf, inside, free, share: () => used.size / (cols * rows) };
}
function simple(points, most) {
  const [a, b] = [points[0], points.at(-1)], long = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let far = 0, at = 0;
  points.forEach((p, i) => {
    const d = long ? Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / long : Math.hypot(p[0] - a[0], p[1] - a[1]);
    if (d > far) {
      far = d;
      at = i;
    }
  });
  return far > most ? [...simple(points.slice(0, at + 1), most).slice(0, -1), ...simple(points.slice(at), most)] : [a, b];
}
function build(line, { at, w, cell, plan }) {
  const { nodes, tees, from, to, seed, picks } = line, R = bendR(w), joint = JOINT * w, arm = w / 2 + ARM * w, long = { ...Object.fromEntries(KINDS.map((k) => [k, LONG[k] * w])), tee: 2.2 * w };
  const parts = [], fits = {};
  let len = 0;
  const luck = (n) => {
    const x = Math.sin(seed + n * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };
  const put = (type, x, y, way, L, o, row) => {
    const s = shape(type, { w, len: L, ...o }), lines = s.lines.map((l) => ({ hatch: !!l.hatch, path: new Path2D(l.d) }));
    for (const { x: cx, y: cy, r } of s.dots) {
      const c = new Path2D();
      c.arc(cx, cy, r, 0, 7);
      lines.push({ path: c });
    }
    parts.push({ type, x, y, way, row, s: o?.s, R, from: len, to: len += L, face: new Path2D(s.d), lines, half: type === "tee" ? arm : cell * 0.48 });
  };
  const fill = (L, n, bare) => {
    if (L < 1) return [];
    if (bare && L < w * 1.6) return [["pipe", L]];
    if (L < joint * 1.4) return [["ring", L]];
    if (L < joint * 2.6) return [["ring", joint], ["pipe", L - joint]];
    const fit = KINDS.filter((p2) => long[p2] + 2 * joint + w * 0.5 < L), rest = L - joint, p = picks[n] ?? (luck(n) < 0.62 && fit[Math.floor(luck(n + 0.5) * fit.length)] || "");
    fits[n] = fit;
    if (p && fit.includes(p)) {
      const free = L - long[p] - 2 * joint, a2 = free * (0.3 + luck(n + 0.3) * 0.4);
      return [["pipe", a2], ["ring", joint], [p, long[p]], ["ring", joint], ["pipe", free - a2]];
    }
    if (L < w * 1.6) return [["ring", joint], ["pipe", rest]];
    const a = rest * (0.35 + luck(n + 0.3) * 0.3);
    return [["pipe", a], [luck(n + 0.7) < 0.25 ? "band" : "ring", joint], ["pipe", rest - a]];
  };
  const corners = nodes.map((_, i) => i).filter((i) => !i || i === nodes.length - 1 || plan.wayOf(nodes[i - 1], nodes[i]) !== plan.wayOf(nodes[i], nodes[i + 1]));
  for (let i = 0; i < corners.length - 1; i++) {
    const [p, q] = [corners[i], corners[i + 1]], way = plan.wayOf(nodes[p], nodes[q]), [dx, dy] = WAYS[way], A = at(nodes[p]), B = at(nodes[q]), last = i === corners.length - 2;
    const whole = (q - p) * cell, end = last ? whole - (to ? arm : 0) : whole - R, flange = last && !to && plan.inside(...nodes[q]) ? joint * 1.6 : 0;
    let s = i ? R : from ? arm : 0, n = (nodes[p][0] * 31 + nodes[p][1]) * 8, bare = false;
    const add = (items) => {
      for (const [type, L, o] of items) {
        put(type, A[0] + dx * s, A[1] + dy * s, way, L, o, n);
        s += L;
      }
      n++;
    };
    if (!i && !from && plan.inside(...nodes[0])) {
      s = 2;
      add([["ring", joint]]);
      bare = true;
    }
    for (const t of tees.filter((t2) => t2.i > p && t2.i < q).sort((a, b) => a.i - b.i)) {
      add(fill((t.i - p) * cell - long.tee / 2 - s, n, bare));
      bare = false;
      t.far = len + long.tee / 2;
      add([["tee", long.tee, { side: t.side }]]);
    }
    add(fill(end - flange - s, n, bare));
    if (flange) add([["cap", flange]]);
    if (!last) put("elbow", B[0] - dx * R, B[1] - dy * R, way, R * Math.PI / 2, { a: 90, s: (plan.wayOf(nodes[q], nodes[q + 1]) - way + 4) % 4 === 1 ? 1 : -1 });
  }
  return Object.assign(line, { parts, len, arm, fits });
}
function draw(el, again) {
  const W = el.clientWidth, H = el.clientHeight, cell = Math.max(66, Math.min(100, Math.min(W, H) / 9.5)), cols = Math.max(3, Math.floor(W / cell)), rows = Math.max(3, Math.floor(H / cell)), w = cell * 0.4;
  const x0 = (W - (cols - 1) * cell) / 2, y0 = (H - (rows - 1) * cell) / 2, at = ([c2, r]) => [x0 + c2 * cell, y0 + r * cell], grid = ([x, y]) => [(x - x0) / cell, (y - y0) / cell], plan = planner(cols, rows);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, all = /* @__PURE__ */ new Set(), moving = /* @__PURE__ */ new Set();
  let alive = true, frame = 0, before = 0, full = 0, fast = false;
  el.innerHTML = "<b></b><svg></svg><canvas></canvas>";
  const [near, hand, canvas] = el.children, c = canvas.getContext("2d"), sharp = Math.min(2, devicePixelRatio || 1);
  Object.assign(canvas, { width: Math.round(W * sharp), height: Math.round(H * sharp) });
  const colour = (name) => {
    el.style.color = `var(--${name})`;
    return getComputedStyle(el).color.match(/[\d.]+/g).slice(0, 3).map(Number);
  };
  const [ink, blue, paper] = ["ink", "accent", "paper"].map(colour), rgb = (a) => `rgb(${a.map(Math.round).join()})`, bluer = (a, share) => rgb(a.map((v, k) => v + (blue[k] - v) * share));
  const hatched = {};
  function hatch(tint) {
    if (hatched[tint]) return hatched[tint];
    const p = document.createElement("canvas"), x = p.getContext("2d");
    p.width = p.height = 8;
    x.strokeStyle = tint;
    x.lineWidth = 1.4;
    x.beginPath();
    for (const k of [-8, 0, 8]) {
      x.moveTo(k - 1, 9);
      x.lineTo(k + 9, -1);
    }
    x.stroke();
    const made = c.createPattern(p, "repeat");
    made.setTransform(new DOMMatrix().scale(0.5));
    return hatched[tint] = made;
  }
  const into = (p) => {
    const [dx, dy] = WAYS[p.way];
    c.setTransform(-dy * sharp, dx * sharp, -dx * sharp, -dy * sharp, p.x * sharp, p.y * sharp);
  };
  function stretch({ parts }, a, b, share) {
    a = Math.max(0, a);
    if (b <= a) return;
    const tint = share == null ? "" : bluer(ink, share);
    parts.forEach((p, i) => {
      if (p.to <= a || p.from >= b) return;
      const [dx, dy] = WAYS[p.way], along = (p.x * dx + p.y * dy) * sharp, snap = (d) => p.type === "elbow" ? d : (Math.round(along + d * sharp) - along) / sharp;
      const s = snap(Math.max(p.from, a) - p.from - (a > 0 ? tint ? 1.5 : 6 : 0)), e = snap(Math.min(p.to, b) - p.from);
      c.save();
      into(p);
      c.beginPath();
      if (p.type === "elbow") {
        const o = p.s > 0 ? Math.PI : 0;
        c.moveTo(p.s * p.R, 0);
        c.arc(p.s * p.R, 0, p.R + p.half, o + p.s * s / p.R, o + p.s * e / p.R, p.s < 0);
        c.closePath();
      } else c.rect(-p.half, -e, 2 * p.half, e - s);
      c.clip();
      c.clearRect(-2 * cell, -5 * cell, 4 * cell, 6 * cell);
      if (tint) {
        const near2 = parts.slice(Math.max(0, i - 1), i + 2);
        c.lineWidth = 1.4;
        c.lineJoin = "round";
        c.strokeStyle = tint;
        for (const n of [...near2.filter((n2) => !JOINTS.includes(n2.type)), ...near2.filter((n2) => JOINTS.includes(n2.type))]) {
          into(n);
          c.fillStyle = bluer(paper, share * 0.16);
          c.fill(n.face);
          for (const l of n.lines) {
            if (l.hatch) {
              c.fillStyle = hatch(tint);
              c.fill(l.path);
            }
            c.stroke(l.path);
          }
        }
      }
      c.restore();
    });
  }
  function spot({ parts }, s) {
    const p = parts.find((p2) => s <= p2.to) || parts.at(-1), [dx, dy] = WAYS[p.way], d = s - p.from, t = d / p.R, bent = p.type === "elbow", up = bent ? p.R * Math.sin(t) : d, side = bent ? p.s * p.R * (1 - Math.cos(t)) : 0;
    const [a, b] = bent ? [Math.cos(t), p.s * Math.sin(t)] : [1, 0];
    return { x: p.x + dx * up - dy * side, y: p.y + dy * up + dx * side, way: [dx * a - dy * b, dy * a + dx * b] };
  }
  function where({ parts }, [x, y]) {
    for (const p of parts) {
      const [dx, dy] = WAYS[p.way], X = x - p.x, Y = y - p.y, up = X * dx + Y * dy, side = Y * dx - X * dy, near2 = cell / 2;
      if (p.type === "elbow") {
        const q = p.R - p.s * side, t = Math.atan2(up, q);
        if (Math.abs(Math.hypot(up, q) - p.R) < near2 && t >= 0 && t <= Math.PI / 2) return { p, s: p.from + t * p.R };
      } else if (Math.abs(side) < near2 && up >= (p === parts[0] ? -near2 : 0) && up <= p.to - p.from + (p === parts.at(-1) ? near2 : 0)) return { p, s: Math.max(p.from, Math.min(p.to, p.from + up)) };
    }
    return null;
  }
  function move(now) {
    const dt = Math.max(0, Math.min(0.05, (now - before) / 1e3));
    before = now;
    for (const m of moving) {
      const { line, cool = COOL } = m, was = m.at;
      m.at += dt * m.speed;
      const end = m.until ?? line.len;
      for (const [far, share] of cool) for (const q of m.wave ? [1, -1] : [1]) {
        const [a, b] = [Math.max(0, was - far), m.at - far];
        if (b > 0) stretch(line, ...q > 0 ? [m.start + a, Math.min(end, m.start + b)] : [m.start - b, m.start - a], share);
      }
      if (!m.wave && m.at > 0 && m.start + m.at < end) {
        if (!m.pen) el.append(m.pen = document.createElement("i"));
        const { x, y } = spot(line, m.start + m.at);
        m.pen.style.transform = `translate(${x}px, ${y}px)`;
      } else m.pen?.remove();
      if (m.at - cool.at(-1)[0] >= (m.wave ? Math.max(m.start, line.len - m.start) : end - m.start)) {
        moving.delete(m);
        m.done();
      }
    }
    frame = moving.size ? requestAnimationFrame(move) : 0;
    if (!frame) paint();
  }
  const go = (m) => new Promise((done) => {
    moving.add({ start: 0, ...m, speed: still || fast ? 1e9 : m.speed, done });
    if (!frame && alive) {
      before = performance.now();
      frame = requestAnimationFrame(move);
    }
  });
  const size = { at, w, cell, plan }, make = (nodes, more) => build({ nodes, tees: [], joins: [], seed: Math.random() * 1e3, picks: {}, ...more }, size);
  const has = (line, n) => line.nodes.findIndex((m) => `${m}` === `${n}`), tree = (line) => [line, ...line.tees.filter((t) => t.kid && !t.end).flatMap((t) => tree(t.kid))];
  function planned({ nodes, tees }) {
    const line = make(nodes, { tees });
    for (const t of tees) t.kid = make(t.nodes, { from: true, joins: [{ line, tee: t }] });
    return line;
  }
  function grow(line, speed, at2 = 0) {
    all.add(line);
    return Promise.all([go({ line, speed, at: at2 }), ...line.tees.filter((t) => t.kid && !t.end).map((t) => grow(t.kid, speed, at2 - t.far - line.arm))]);
  }
  function renew(skip) {
    for (const line of all) build(line, size);
    plan.only([...all].flatMap((l) => l.nodes));
    paint(skip);
  }
  function paint(skip) {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
    for (const line of all) if (line === skip?.line) {
      stretch(line, 0, skip.start(), full);
      stretch(line, skip.until(), line.len, full);
    } else stretch(line, 0, line.len, full);
  }
  function part(line, tee) {
    line.joins = line.joins.filter((j) => j.tee !== tee);
    if (tee.end) {
      line.to = false;
      line.nodes = line.nodes.slice(0, -1);
    } else {
      line.from = false;
      line.nodes = line.nodes.slice(1);
      line.tees.forEach((t) => {
        t.i--;
      });
    }
    line.tees = line.tees.filter((t) => {
      const stays = t.i > 0 && t.i < line.nodes.length - 1;
      if (!stays) part(t.kid, t);
      return stays;
    });
    if (line.nodes.length < 2) drop(line);
  }
  function drop(line, kept = []) {
    all.delete(line);
    for (const j of line.joins) if (!kept.includes(j)) j.line.tees = j.line.tees.filter((t) => t !== j.tee);
  }
  function cut(nodes) {
    for (const line of [...all]) {
      const end = line.nodes.length - 1, pieces = [];
      let piece = null;
      line.nodes.forEach((n, i) => {
        if (nodes.some((m) => `${m}` === `${n}`) && !(line.from && !i) && !(line.to && i === end)) piece = null;
        else if (piece) piece.push(i);
        else pieces.push(piece = [i]);
      });
      if (!all.has(line) || pieces.length === 1 && pieces[0].length > end) continue;
      const kept = [], tees = new Set(line.tees);
      for (const p of pieces) {
        if (p.length < 2) continue;
        const [a, b] = [p[0], p.at(-1)], next = { ...line, nodes: p.map((i) => line.nodes[i]), from: line.from && !a, to: line.to && b === end, tees: line.tees.filter((t) => t.i > a && t.i < b) };
        next.joins = line.joins.filter((j) => j.tee.end ? next.to : next.from);
        for (const j of next.joins) {
          j.tee.kid = next;
          kept.push(j);
        }
        for (const t of next.tees) {
          tees.delete(t);
          t.i -= a;
          t.kid.joins.find((j) => j.tee === t).line = next;
        }
        all.add(next);
      }
      drop(line, kept);
      for (const t of tees) part(t.kid, t);
    }
    renew();
  }
  function spread(line, s, late = 0, seen = /* @__PURE__ */ new Set()) {
    seen.add(line);
    const run = [{ line, start: s, late }];
    for (const t of line.tees) if (t.kid && all.has(t.kid) && !seen.has(t.kid)) run.push(...spread(t.kid, t.end ? t.kid.len : 0, late + Math.abs(t.far - s) + line.arm, seen));
    for (const { line: l, tee } of line.joins) if (all.has(l) && !seen.has(l)) run.push(...spread(l, tee.far, late + (tee.end ? line.len - s : s) + line.arm, seen));
    return run;
  }
  const wave = (line, s) => spread(line, s).map(({ line: line2, start, late }) => go({ line: line2, start, at: -late, speed: WAVE, wave: true }))[0];
  const pick = (point) => {
    for (const line of all) {
      const hit = where(line, point);
      if (hit) return { line, ...hit };
    }
    return null;
  };
  const joint = (n, to) => {
    for (const line of all) {
      const i = has(line, n), way = i > 0 && i < line.nodes.length - 1 && plan.wayOf(line.nodes[i - 1], line.nodes[i]);
      if (way !== false && way === plan.wayOf(line.nodes[i], line.nodes[i + 1]) && !line.tees.some((t) => t.i === i) && (plan.wayOf(n, to) - way) % 2) return { line, tee: { i, side: (plan.wayOf(n, to) - way + 4) % 4 === 1 ? 1 : -1 } };
    }
    return null;
  };
  const tip = (n) => {
    for (const line of all) {
      const i = has(line, n), last = i === line.nodes.length - 1;
      if (plan.inside(...n) && (last ? !line.to : !i && !line.from)) return { line, last };
    }
    return null;
  };
  async function press(point) {
    let hit = pick(point);
    if (!hit) {
      const [x, y] = grid(point), nodes = Array.from({ length: cols * rows }, (_, i) => [i % cols, Math.floor(i / cols)]), away = (n) => Math.hypot(n[0] - x, n[1] - y);
      const [first, ...more] = nodes.filter((n) => plan.free(...n) && away(n) < 1.2).sort((a, b) => away(a) - away(b));
      let run = null;
      for (const n of first ? [first, ...more] : []) if (run = plan.sprout(...n)) break;
      if (!run && first) {
        cut([WAYS.map(([x2, y2]) => [first[0] + x2, first[1] + y2]).find((n) => plan.inside(...n))]);
        run = plan.sprout(...first);
      }
      if (run) return grow(planned(run), QUICK);
      hit = pick(at(nodes.reduce((a, b) => away(b) < away(a) ? b : a)));
      if (!hit) return null;
    }
    const { line, p, s } = hit, fit = p.row != null && p.type !== "tee" ? line.fits[p.row] : null;
    if (fit?.length) {
      const now = line.parts.find((q) => q.row === p.row && KINDS.includes(q.type))?.type, next = fit.length > 1 ? fit : [...fit, ""];
      line.picks = { ...line.picks, [p.row]: next[(next.indexOf(now) + 1) % next.length] };
      renew();
    }
    return wave(line, s);
  }
  async function drawn(points2, stroke2) {
    const nodes = plan.trace(points2.map(grid)) || [];
    const touch = (n, to) => joint(n, to) || tip(n), taken = (n) => plan.inside(...n) && !plan.free(...n), ends = () => [nodes[0], nodes[1]], tail = () => [nodes.at(-1), nodes.at(-2)];
    if (nodes.length > 1 && !touch(...ends()) && touch(...tail())) nodes.reverse();
    if (nodes.length < 2) return stroke2.remove();
    cut(nodes.slice(touch(...ends()) ? 1 : 0, joint(...tail()) ? -1 : void 0));
    if (taken(nodes[0]) && !touch(...ends())) cut([nodes[0]]);
    if (taken(nodes.at(-1)) && !joint(...tail())) cut([nodes.at(-1)]);
    const start = joint(...ends()), on = !start && tip(nodes[0]), end = joint(...tail()), fixed = (p) => p.type === "elbow" || p.type === "tee";
    let line, skip;
    if (on) {
      line = on.line;
      const { len } = line, known = on.last ? line.parts.findLast(fixed)?.to : line.parts.find(fixed)?.from;
      if (on.last) {
        line.nodes = [...line.nodes, ...nodes.slice(1)];
        line.to = !!end;
      } else {
        line.nodes = [...nodes.slice(1).reverse(), ...line.nodes];
        line.from = !!end;
        for (const t of end?.line === line ? [...line.tees, end.tee] : line.tees) t.i += nodes.length - 1;
      }
      skip = on.last ? { line, start: () => known ?? 0, until: () => line.len } : { line, start: () => 0, until: () => known == null ? line.len : line.len - len + known };
    } else {
      line = make(nodes, { from: !!start, to: !!end });
      skip = { line, start: () => 0, until: () => line.len };
    }
    if (end) end.tee.end = !on || on.last;
    for (const j of [start, end]) if (j) {
      line.joins.push(j);
      j.line.tees.push(Object.assign(j.tee, { kid: line }));
    }
    all.add(line);
    renew(skip);
    stroke2.classList.remove("on");
    await go({ line, speed: QUICK, at: 0, start: skip.start(), until: skip.until() });
    rub(stroke2);
  }
  let turn = Promise.resolve(), rush;
  const rushed = new Promise((ok) => {
    rush = ok;
  });
  function after(job) {
    fast = true;
    rush();
    for (const m of moving) m.speed = 1e9;
    turn = turn.then(() => {
      fast = false;
      return alive && job();
    }).catch(console.error);
  }
  const curve = (p) => p.length < 3 ? `M${p[0]}L${p.at(-1)}` : `M${p[0]}` + p.slice(1, -1).map((a, i) => `Q${a} ${(a[0] + p[i + 2][0]) / 2} ${(a[1] + p[i + 2][1]) / 2}`).join("");
  const pencil = (d, cls = "", late = 0) => {
    hand.insertAdjacentHTML("beforeend", `<path class="${cls}" pathLength="1" style="animation-delay:${late}ms" d="${d}"/>`);
    return hand.lastChild;
  };
  const rub = (path) => {
    path.classList.add("done");
    setTimeout(() => path.remove(), 600);
  };
  function sketch(line, late) {
    const points2 = [], steps = Math.ceil(line.len / (cell * 0.45));
    for (let i = 0; i <= steps; i++) {
      const { x, y } = spot(line, line.len * i / steps);
      points2.push([x + about(w * 0.13), y + about(w * 0.13)]);
    }
    const marks = line.parts.filter((p) => p.type === "ring").map((p) => {
      const { x, y, way: [a, b] } = spot(line, (p.from + p.to) / 2), k = w * (0.42 + about(0.08)), t = about(0.18);
      return pencil(`M${x - (a * t - b) * k} ${y - (b * t + a) * k}L${x + (a * t - b) * k} ${y + (b * t + a) * k}`, "self", late + 420 + p.from / line.len * 300);
    });
    return [pencil(curve(points2), "self", late), ...marks, ...line.tees.flatMap((t) => sketch(t.kid, late + 240))];
  }
  async function opening() {
    const lines = [];
    for (let run; plan.share() < FULL && (run = plan.next()); ) lines.push(planned(run));
    if (again || still) {
      lines.flatMap(tree).forEach((l) => all.add(l));
      renew();
      return;
    }
    const strokes = lines.map((l, i) => sketch(l, i * 130));
    await Promise.race([pause(900 + lines.length * 130), rushed]);
    await Promise.all(lines.map(async (l, i) => {
      await Promise.race([pause(i * 160), rushed]);
      if (alive) await grow(l, SPEED);
      strokes[i].forEach(rub);
    }));
  }
  turn = opening();
  let wet = false;
  function flood(cool) {
    const seen = /* @__PURE__ */ new Set(), ends = [...all].map((line) => [...line.parts.map((p) => p.from), line.len].map((s) => ({ line, s, x: Math.max(0, spot(line, s).x) })).reduce((a, b) => b.x < a.x ? b : a));
    const run = ends.sort((a, b) => a.x - b.x).flatMap(({ line, s, x }) => seen.has(line) ? [] : spread(line, s, x, seen)), speed = Math.max(...run.map(({ line, start, late }) => late + Math.max(start, line.len - start))) / THROUGH;
    return Promise.all(run.map(({ line, start, late }) => go({ line, start, at: -late, speed, wave: true, cool })));
  }
  function flow() {
    if (still) return null;
    wet = true;
    after(() => {
      if (wet) {
        full = 1;
        return flood(FILL);
      }
    });
    return turn;
  }
  function ebb() {
    wet = false;
    if (full) {
      full = 0;
      turn = Promise.all([turn, flood(EBB)]);
    }
  }
  let stroke = null, points = [];
  const finish = () => {
    const [p, s] = [points, stroke];
    points = [];
    stroke = null;
    if (s) after(() => drawn(p, s));
    else if (p.length) after(() => press(p[0]));
  };
  const edge = ([a, b], [x, y]) => {
    const t = Math.min(1, x < 0 ? a / (a - x) : x > W ? (W - a) / (x - a) : 1, y < 0 ? b / (b - y) : y > H ? (H - b) / (y - b) : 1), [u, v] = [a + (x - a) * t, b + (y - b) * t];
    return [u < 1 ? -cell : u > W - 1 ? W + cell : u, v < 1 ? -cell : v > H - 1 ? H + cell : v];
  };
  canvas.onmousedown = (e) => e.preventDefault();
  canvas.onpointerdown = (e) => {
    if (e.button) return;
    finish();
    canvas.setPointerCapture(e.pointerId);
    points = [[e.offsetX, e.offsetY]];
    const ring2 = document.createElement("u");
    ring2.style.setProperty("--at", `${e.offsetX}px ${e.offsetY}px`);
    ring2.onanimationend = () => ring2.remove();
    near.after(ring2);
  };
  canvas.onpointermove = (e) => {
    const { offsetX: x, offsetY: y } = e;
    near.style.cssText = `transform:translate(${x - 110}px,${y - 110}px);background-position:${110 - x}px ${110 - y}px;opacity:1`;
    if (!points.length) {
      canvas.style.cursor = pick([x, y]) ? "pointer" : "";
      return;
    }
    if (!e.buttons) {
      finish();
      return;
    }
    if (Math.hypot(x - points.at(-1)[0], y - points.at(-1)[1]) < 4) return;
    const out = x < 0 || y < 0 || x > W || y > H;
    points.push(out ? edge(points.at(-1), [x, y]) : [x, y]);
    if (!stroke && Math.hypot(x - points[0][0], y - points[0][1]) > 12) stroke = pencil("", "on");
    stroke?.setAttribute("d", curve(points));
    if (out) finish();
  };
  canvas.onpointerup = finish;
  canvas.onpointercancel = () => {
    points = [];
    stroke?.remove();
    stroke = null;
  };
  canvas.onpointerleave = () => {
    near.style.opacity = "0";
    finish();
  };
  return { flow, ebb, stop: () => {
    alive = false;
    cancelAnimationFrame(frame);
    el.replaceChildren();
  } };
}
export {
  planner,
  startScene
};
