// Генератор голографических окон для работы (work_*.glb) — тематические панели под вид работы.
// Формат как у прежних props: плоские слои в плоскости XZ (Y — толщина/порядок слоёв), цвета
// через materials (KHR_materials_emissive_strength + VRMC_materials_mtoon, BLEND), плюс узлы
// key.1..key.N — точки контакта для рук (эффект contacts). Запуск: node tools/gen_work_props.js <outDir>
"use strict";
const fs = require("fs");
const path = require("path");

function C(r, g, b, a, glow = 0.8) { return { base: [r, g, b, a], emis: [r * glow, g * glow, b * glow] }; }

function buildGlb(def) {
  const mats = [], matIdx = new Map();
  const getMat = (key, name) => {
    if (!name && matIdx.has(key)) return matIdx.get(key);
    const p = def.palette[key];
    if (!p) throw new Error("no palette color " + key);
    const i = mats.length;
    mats.push({
      name: name || ("m" + i), doubleSided: true,
      pbrMetallicRoughness: { baseColorFactor: p.base.map((v) => +v.toFixed(4)), metallicFactor: 0, roughnessFactor: 1 },
      emissiveFactor: p.emis.map((v) => +Math.min(1, v).toFixed(4)),
      extensions: { KHR_materials_emissive_strength: { emissiveStrength: 1 }, VRMC_materials_mtoon: { specVersion: "1.0", shadeColorFactor: p.base.slice(0, 3).map((v) => +v.toFixed(4)), shadingToonyFactor: 1, shadingShiftFactor: 0, giEqualizationFactor: 1, outlineWidthFactor: 0, rimLightingMixFactor: 0, transparentWithZWrite: false } },
      alphaMode: "BLEND",
    });
    if (!name) matIdx.set(key, i);
    return i;
  };
  const acc = [], bvs = [], chunks = []; let off = 0;
  const addView = (buf, target) => {
    const pad = (4 - (buf.length % 4)) % 4;
    const b = pad ? Buffer.concat([buf, Buffer.alloc(pad)]) : buf;
    bvs.push({ buffer: 0, byteOffset: off, byteLength: buf.length, target });
    chunks.push(b); off += b.length;
    return bvs.length - 1;
  };
  const addPos = (pts) => {
    const buf = Buffer.alloc(pts.length * 12);
    pts.forEach((p, i) => { buf.writeFloatLE(p[0], i * 12); buf.writeFloatLE(p[1], i * 12 + 4); buf.writeFloatLE(p[2], i * 12 + 8); });
    const f = (c) => pts.map((p) => +p[c].toFixed(6));
    acc.push({ bufferView: addView(buf, 34962), componentType: 5126, count: pts.length, type: "VEC3", min: [Math.min(...f(0)), Math.min(...f(1)), Math.min(...f(2))], max: [Math.max(...f(0)), Math.max(...f(1)), Math.max(...f(2))] });
    return acc.length - 1;
  };
  const addNrm = (pts) => {
    const buf = Buffer.alloc(pts.length * 12);
    pts.forEach((_, i) => { buf.writeFloatLE(0, i * 12); buf.writeFloatLE(1, i * 12 + 4); buf.writeFloatLE(0, i * 12 + 8); });
    acc.push({ bufferView: addView(buf, 34962), componentType: 5126, count: pts.length, type: "VEC3" });
    return acc.length - 1;
  };
  const addIdx = (list) => {
    const buf = Buffer.alloc(list.length * 4);
    list.forEach((v, i) => buf.writeUInt32LE(v, i * 4));
    acc.push({ bufferView: addView(buf, 34963), componentType: 5125, count: list.length, type: "SCALAR" });
    return acc.length - 1;
  };
  const nodes = [], meshes = [];
  for (const sh of def.shapes) {
    const pts = sh.pts.map(([x, z]) => [x, sh.y, z]);
    const pos = addPos(pts), nrm = addNrm(pts), idxList = [];
    for (let i = 1; i + 1 < pts.length; i++) idxList.push(0, i + 1, i);
    meshes.push({ primitives: [{ attributes: { POSITION: pos, NORMAL: nrm }, indices: addIdx(idxList), material: getMat(sh.color) }] });
    nodes.push({ name: "shape" + (meshes.length - 1), mesh: meshes.length - 1 });
  }
  let kn = 0;
  for (const k of def.keys) {
    const r = 0.008, y = -0.0077;
    const pts = [[-r, y, -r], [r, y, -r], [r, y, r], [-r, y, r]];
    const pos = addPos(pts), nrm = addNrm(pts);
    kn++;
    meshes.push({ primitives: [{ attributes: { POSITION: pos, NORMAL: nrm }, indices: addIdx([0, 2, 1, 0, 3, 2]), material: getMat("__key", "key." + kn) }] });
    nodes.push({ name: k.name, mesh: meshes.length - 1, translation: k.t });
  }
  const bin = Buffer.concat(chunks);
  const json = { asset: { version: "2.0", generator: "gen_work_props.js (Anim Studio 1.7.3)" }, extensionsUsed: ["KHR_materials_emissive_strength", "VRMC_materials_mtoon"], scene: 0, scenes: [{ nodes: nodes.map((_, i) => i) }], nodes, meshes, materials: mats, accessors: acc, bufferViews: bvs, buffers: [{ byteLength: bin.length }] };
  let jbuf = Buffer.from(JSON.stringify(json), "utf8");
  jbuf = Buffer.concat([jbuf, Buffer.alloc((4 - (jbuf.length % 4)) % 4, 0x20)]);
  let bbuf = bin; const bpad = (4 - (bbuf.length % 4)) % 4; if (bpad) bbuf = Buffer.concat([bbuf, Buffer.alloc(bpad)]);
  const total = 12 + 8 + jbuf.length + 8 + bbuf.length;
  const head = Buffer.alloc(12); head.writeUInt32LE(0x46546c67, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(total, 8);
  const jh = Buffer.alloc(8); jh.writeUInt32LE(jbuf.length, 0); jh.writeUInt32LE(0x4e4f534a, 4);
  const bh = Buffer.alloc(8); bh.writeUInt32LE(bbuf.length, 0); bh.writeUInt32LE(0x004e4942, 4);
  return Buffer.concat([head, jh, jbuf, bh, bbuf]);
}

function painter(palette) {
  const shapes = []; let layer = 0;
  const y = () => 0.0006 * (++layer);
  const poly = (pts, color) => shapes.push({ pts, y: y(), color });
  const rect = (x0, z0, x1, z1, color) => poly([[Math.min(x0, x1), Math.min(z0, z1)], [Math.max(x0, x1), Math.min(z0, z1)], [Math.max(x0, x1), Math.max(z0, z1)], [Math.min(x0, x1), Math.max(z0, z1)]], color);
  const rrect = (x0, z0, x1, z1, r, color) => {
    const a = Math.min(x0, x1), b = Math.max(x0, x1), c = Math.min(z0, z1), d = Math.max(z0, z1);
    r = Math.min(r, (b - a) / 2, (d - c) / 2);
    poly([[a + r, c], [b - r, c], [b, c + r], [b, d - r], [b - r, d], [a + r, d], [a, d - r], [a, c + r]], color);
  };
  const disc = (cx, cz, r, color, seg = 14) => { const pts = []; for (let i = 0; i < seg; i++) { const a = i / seg * Math.PI * 2; pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]); } poly(pts, color); };
  const tri = (ax, az, bx, bz, cx, cz, color) => poly([[ax, az], [bx, bz], [cx, cz]], color);
  const play = (cx, cz, s, color, dir = 1) => tri(cx - s * 0.42 * dir, cz - s * 0.55, cx - s * 0.42 * dir, cz + s * 0.55, cx + s * 0.62 * dir, cz, color);
  const diamond = (cx, cz, hx, hz, color) => poly([[cx, cz - hz], [cx + hx, cz], [cx, cz + hz], [cx - hx, cz]], color);
  const note = (cx, cz, s, color, stem = 1) => { diamond(cx, cz, s * 0.62, s * 0.46, color); rect(cx + s * 0.42, cz - s * 2.2, cx + s * 0.62, cz - s * 0.1, color); rect(cx + s * 0.42, cz - s * 2.3, cx + s * 1.55 * stem, cz - s * 2.05, color); };
  const panel = (W, H, outer, inner, soft) => { rrect(-W, -H, W, H, 0.018, outer); rrect(-W + 0.004, -H + 0.004, W - 0.004, H - 0.004, 0.015, inner); };
  return { shapes, y, poly, rect, rrect, disc, tri, play, diamond, note, panel };
}
function finish(p, W, H, outer, inner, soft, keys) { p.panel(W, H, outer, inner, soft); return { shapes: p.shapes, keys }; }

const KIND = {
  // ── ВИДЕО: розово-фиолетовые голограммы: шапка с «лого», поиск, меню слева и сетка роликов с ▶ ──
  video(p) {
    const W = 0.17, H = 0.12;
    p.rrect(-W, -H, W, H, 0.018, "glass"); p.rrect(-W + 0.004, -H + 0.004, W - 0.004, H - 0.004, 0.015, "soft");
    // шапка
    p.rect(-W + 0.006, -H + 0.006, W - 0.006, -H + 0.03, "magenta");
    p.rrect(-0.158, -0.112, -0.134, -0.094, 0.005, "red"); p.play(-0.148, -0.103, 0.011, "white");
    p.rect(-0.126, -0.107, -0.07, -0.1, "rose");
    p.rrect(-0.058, -0.113, 0.066, -0.094, 0.008, "field"); p.diamond(-0.048, -0.1035, 0.004, 0.004, "rose"); p.rect(-0.04, -0.1045, 0.04, -0.1025, "dim");
    // «Twitch-подобный» пузырь и колокольчик справа
    p.rrect(0.096, -0.112, 0.118, -0.094, 0.004, "purple"); p.rect(0.1, -0.108, 0.114, -0.104, "white"); p.rect(0.1, -0.102, 0.11, -0.099, "white");
    p.disc(0.136, -0.103, 0.006, "hotpink"); p.disc(0.152, -0.103, 0.006, "orange");
    // левое меню
    p.rect(-0.166, -0.086, -0.082, 0.112, "plum");
    const menu = [-0.067, -0.033, 0.001, 0.035, 0.069], mcol = ["hotpink", "red", "purple", "orange", "cyan"];
    menu.forEach((z, i) => {
      p.rrect(-0.158, z - 0.009, -0.14, z + 0.009, 0.004, i === 0 ? "hotpink" : "plumHi");
      p.disc(-0.149, z, 0.0045, mcol[i]);
      p.rect(-0.134, z - 0.004, i === 0 ? -0.096 : -0.102, z - 0.0005, i === 0 ? "white" : "rose");
      p.rect(-0.134, z + 0.002, -0.108, z + 0.0045, "dim");
    });
    // большое «текущее» видео
    p.rrect(-0.074, -0.084, 0.16, 0.012, 0.008, "thumbDark");
    p.rrect(-0.07, -0.08, 0.156, 0.008, 0.006, "thumbPink");
    p.rect(-0.07, -0.08, 0.156, -0.072, "magenta"); p.rect(-0.064, -0.0775, 0.02, -0.0745, "white");
    p.disc(0.043, -0.028, 0.03, "red"); p.play(0.043, -0.028, 0.024, "white");
    p.rrect(0.118, -0.03, 0.152, -0.02, 0.003, "magenta"); p.rect(0.122, -0.026, 0.146, -0.024, "white");
    p.rrect(0.108, -0.066, 0.146, -0.05, 0.004, "purple"); p.rect(0.112, -0.06, 0.14, -0.058, "white"); p.rect(0.112, -0.056, 0.128, -0.0545, "rosel");
    // два ролика снизу
    p.rrect(-0.074, 0.02, 0.03, 0.104, 0.007, "thumbDark"); p.rrect(-0.07, 0.024, 0.026, 0.1, 0.005, "thumbPurple");
    p.disc(-0.022, 0.06, 0.02, "purple"); p.play(-0.022, 0.06, 0.017, "white");
    p.rect(-0.07, 0.088, 0.026, 0.1, "magenta"); p.rect(-0.064, 0.092, -0.006, 0.095, "white");
    p.rrect(0.038, 0.02, 0.16, 0.104, 0.007, "thumbDark"); p.rrect(0.042, 0.024, 0.156, 0.1, 0.005, "thumbPink2");
    p.disc(0.094, 0.058, 0.02, "hotpink"); p.play(0.094, 0.058, 0.017, "white");
    p.disc(0.143, 0.066, 0.006, "orange"); p.rect(0.11, 0.09, 0.15, 0.094, "rose");
    // полоса прогресса
    p.rrect(0.074, 0.108, 0.156, 0.114, 0.003, "plum"); p.rrect(0.074, 0.108, 0.122, 0.114, 0.003, "hotpink"); p.disc(0.122, 0.111, 0.0045, "white");
  },

  // ── МУЗЫКА: плеер — обложка с нотами, эквалайзер, прогресс, кнопки, громкость ──
  music(p) {
    const W = 0.13, H = 0.11;
    p.rrect(-W, -H, W, H, 0.018, "glass"); p.rrect(-W + 0.004, -H + 0.004, W - 0.004, H - 0.004, 0.015, "soft");
    // обложка
    p.rrect(-0.118, -0.098, -0.034, -0.014, 0.008, "artDark");
    p.diamond(-0.076, -0.056, 0.03, 0.03, "violet"); p.diamond(-0.076, -0.056, 0.018, 0.018, "hotpink");
    p.note(-0.086, -0.044, 0.012, "white"); p.note(-0.062, -0.052, 0.009, "green", 0.9);
    // трек и бейдж
    p.rect(-0.026, -0.094, 0.064, -0.083, "white"); p.rect(-0.026, -0.076, 0.024, -0.07, "lav"); p.rect(-0.026, -0.063, 0.046, -0.059, "dim");
    p.rrect(0.076, -0.096, 0.118, -0.08, 0.006, "green"); p.play(0.097, -0.088, 0.01, "white");
    p.rrect(0.084, -0.072, 0.118, -0.062, 0.004, "violet"); p.rect(0.088, -0.069, 0.114, -0.067, "white");
    // эквалайзер
    const hs = [0.03, 0.052, 0.02, 0.066, 0.042, 0.058, 0.026, 0.048, 0.034, 0.06, 0.03], cols = ["green", "cyan", "hotpink", "lav"];
    hs.forEach((h, i) => { const x = -0.022 + i * 0.0126; p.rect(x, 0.016 - h, x + 0.007, 0.016, cols[i % 4]); });
    // прогресс
    p.rect(-0.116, 0.028, 0.116, 0.032, "deep"); p.rect(-0.116, 0.028, 0.026, 0.032, "green"); p.disc(0.026, 0.03, 0.0045, "white");
    // кнопки: лайк (слева), play, add (справа)
    p.diamond(-0.07, 0.052, 0.011, 0.011, "hotpink"); p.diamond(-0.07, 0.052, 0.006, 0.006, "white");
    p.disc(0, 0.052, 0.016, "green"); p.play(0, 0.052, 0.014, "white");
    p.disc(0.07, 0.052, 0.011, "cyan"); p.rect(0.064, 0.0505, 0.076, 0.0535, "white"); p.rect(0.0685, 0.046, 0.0715, 0.058, "white");
    // нижний ряд: назад / пауза / вперёд (ключи k3,k2,k1 на z=0.08)
    p.tri(-0.062, 0.08, -0.062, 0.068, -0.051, 0.074, "white"); p.tri(-0.055, 0.08, -0.055, 0.068, -0.044, 0.074, "white");
    p.rect(-0.008, 0.068, -0.003, 0.08, "white"); p.rect(0.003, 0.068, 0.008, 0.08, "white");
    p.tri(0.062, 0.08, 0.062, 0.068, 0.051, 0.074, "white"); p.tri(0.055, 0.08, 0.055, 0.068, 0.044, 0.074, "white");
    // громкость
    p.diamond(-0.108, 0.079, 0.005, 0.005, "lav"); p.tri(-0.1, 0.074, -0.1, 0.084, -0.091, 0.079, "lav");
    p.rect(-0.086, 0.077, 0.1, 0.081, "deep"); p.rect(-0.086, 0.077, 0.01, 0.081, "lav"); p.disc(0.01, 0.079, 0.004, "white");
    // нижняя кромка
    p.rrect(-0.116, 0.092, 0.116, 0.104, 0.005, "deep"); p.rect(-0.108, 0.096, -0.04, 0.099, "violet"); p.rect(0.06, 0.096, 0.108, 0.099, "dim");
  },

  // ── КОД: тёмный редактор с цветными строками кода и мини-картой ──
  code(p) {
    const W = 0.17, H = 0.12;
    p.rrect(-W, -H, W, H, 0.016, "glass"); p.rrect(-W + 0.004, -H + 0.004, W - 0.004, H - 0.004, 0.014, "soft");
    p.rect(-W + 0.006, -H + 0.006, W - 0.006, -H + 0.032, "tabbar");
    p.disc(-0.158, -0.107, 0.0036, "red"); p.disc(-0.146, -0.107, 0.0036, "yellow"); p.disc(-0.134, -0.107, 0.0036, "green");
    p.rrect(-0.112, -0.114, -0.066, -0.098, 0.003, "teal"); p.rect(-0.106, -0.108, -0.072, -0.104, "white");
    p.rect(-0.056, -0.111, -0.014, -0.104, "dim"); p.rect(0.0, -0.111, 0.036, -0.104, "dim");
    p.rrect(0.126, -0.112, 0.16, -0.098, 0.003, "green"); p.play(0.143, -0.105, 0.008, "white");
    // строки кода: отступ + токены
    const lines = [
      [0, [["kw", 0.02], ["p", 0.006], ["fn", 0.034], ["p", 0.006], ["kw", 0.018]]],
      [0, [["kw", 0.024], ["id", 0.03], ["p", 0.007], ["num", 0.018]]],
      [1, [["id", 0.026], ["p", 0.006], ["kw", 0.016], ["str", 0.044]]],
      [1, [["kw", 0.022], ["p", 0.007], ["fn", 0.03], ["p", 0.006], ["str", 0.03]]],
      [2, [["pr", 0.03], ["p", 0.006], ["fn", 0.034], ["p", 0.006], ["num", 0.016]]],
      [2, [["kw", 0.018], ["id", 0.024], ["p", 0.007], ["str", 0.038]]],
      [3, [["fn", 0.036], ["p", 0.006], ["id", 0.028]]],
      [1, [["p", 0.008], ["kw", 0.02], ["id", 0.022]]],
      [0, [["p", 0.008]]],
    ];
    const cmap = { kw: "pink", fn: "cyan", str: "str", num: "orange", id: "text", pr: "violet", p: "punct" };
    lines.forEach((ln, i) => {
      const zc = -0.083 + i * 0.0175;
      p.rect(-0.16, zc - 0.0015, -0.15, zc + 0.0015, "dim");
      let x = -0.142 + ln[0] * 0.013;
      for (const [k, w] of ln[1]) { p.rrect(x, zc - 0.0042, x + w, zc + 0.0042, 0.002, cmap[k]); x += w + 0.006; }
    });
    // подсветка активной строки и курсор
    p.rect(-0.146, -0.086, 0.1, -0.081, "hl");
    p.rect(-0.142, -0.0855, -0.1408, -0.074, "cyan");
    // мини-карта и скроллбар
    p.rrect(0.106, -0.092, 0.16, 0.034, 0.004, "minimap");
    for (let i = 0; i < 12; i++) { const z = -0.087 + i * 0.0098; const x0 = 0.11 + (i % 3) * 0.006; const w = 0.018 + ((i * 7) % 18) * 0.0012; p.rect(x0, z, x0 + w, z + 0.0036, ["teal", "cyan", "pink", "green"][i % 4]); }
    p.rect(0.11, -0.05, 0.154, -0.04, "hl");
    p.rect(0.162, -0.092, 0.165, 0.09, "deep"); p.rrect(0.162, -0.07, 0.165, -0.01, 0.001, "teal");
    // нижняя панель
    p.rect(-W + 0.006, 0.102, W - 0.006, 0.114, "status");
    p.rect(-0.158, 0.106, -0.12, 0.11, "green"); p.rect(-0.112, 0.106, -0.078, 0.11, "cyan"); p.rect(-0.07, 0.106, -0.03, 0.11, "pink");
    p.rect(0.12, 0.106, 0.158, 0.11, "text");
  },

  // ── БРАУЗЕР: вкладки, адресная строка, закладки слева, 5 результатов поиска ──
  browser(p) {
    const W = 0.17, H = 0.12;
    p.rrect(-W, -H, W, H, 0.018, "glass"); p.rrect(-W + 0.004, -H + 0.004, W - 0.004, H - 0.004, 0.015, "soft");
    p.rect(-W + 0.006, -H + 0.006, W - 0.006, -H + 0.027, "tabbar");
    p.rrect(-0.158, -0.114, -0.096, -0.099, 0.004, "orange"); p.rect(-0.152, -0.109, -0.116, -0.105, "white");
    p.rect(-0.088, -0.112, -0.038, -0.105, "dim"); p.rect(-0.03, -0.112, 0.012, -0.105, "dim");
    p.rrect(0.132, -0.112, 0.17 - 0.012, -0.099, 0.003, "cyan"); p.rect(0.124, -0.109, 0.152, -0.107, "white");
    // адресная строка
    p.tri(-0.152, -0.092, -0.152, -0.078, -0.142, -0.085, "dim"); p.tri(-0.124, -0.092, -0.124, -0.078, -0.134, -0.085, "dim");
    p.rrect(-0.114, -0.094, 0.1, -0.076, 0.007, "field");
    p.diamond(-0.102, -0.085, 0.0045, 0.0045, "orange"); p.rect(-0.092, -0.086, 0.08, -0.084, "text");
    p.diamond(0.114, -0.085, 0.006, 0.006, "yellow"); p.disc(0.138, -0.085, 0.002, "text"); p.disc(0.146, -0.085, 0.002, "text"); p.disc(0.154, -0.085, 0.002, "text");
    // закладки слева
    p.rect(-0.164, -0.07, -0.084, 0.112, "deep");
    const bm = [-0.056, -0.022, 0.012, 0.046, 0.08], bc = ["orange", "cyan", "red", "violet", "green"];
    bm.forEach((z, i) => { p.rrect(-0.156, z - 0.007, -0.142, z + 0.007, 0.003, "side"); p.disc(-0.149, z, 0.004, bc[i]); p.rect(-0.136, z - 0.003, -0.094 - (i % 2) * 0.01, z + 0.0005, i === 2 ? "white" : "text"); });
    // результаты поиска
    const rows = [-0.052, -0.026, 0.008, 0.042, 0.076], rc = ["orange", "cyan", "red", "violet", "green"];
    rows.forEach((zc, i) => {
      p.rrect(-0.076, zc - 0.0135, 0.16, zc + 0.0135, 0.005, i === 0 ? "cardHi" : "card");
      p.disc(-0.058, zc, 0.008, rc[i]); p.disc(-0.058, zc, 0.0032, "white");
      p.rect(-0.044, zc - 0.0075, 0.07 + (i % 2) * 0.02, zc - 0.0025, i === 0 ? "orange" : "text");
      p.rect(-0.044, zc + 0.001, 0.106, zc + 0.0038, "dim"); p.rect(-0.044, zc + 0.006, 0.06 + (i % 3) * 0.012, zc + 0.0085, "dim");
      p.rrect(0.118, zc - 0.008, 0.152, zc + 0.008, 0.003, rc[i]); p.play(0.135, zc, 0.009, "white");
    });
    p.rect(-0.076, -0.068, -0.02, -0.065, "orange"); p.rect(0.02, -0.068, 0.08, -0.065, "dim");
  },

  // ── ФАЙЛЫ: янтарные папки сеткой 4×2 и колонка действий справа ──
  files(p) {
    const W = 0.16, H = 0.11;
    p.rrect(-W, -H, W, H, 0.016, "glass"); p.rrect(-W + 0.004, -H + 0.004, W - 0.004, H - 0.004, 0.014, "soft");
    // путь и поиск
    p.rrect(-0.152, -0.102, -0.03, -0.088, 0.005, "field"); p.rrect(-0.146, -0.099, -0.136, -0.091, 0.003, "amber"); p.rect(-0.13, -0.0965, -0.09, -0.0935, "text"); p.rect(-0.084, -0.0965, -0.064, -0.0935, "dim"); p.rect(-0.058, -0.0965, -0.036, -0.0935, "dim");
    p.rrect(0.0, -0.102, 0.1, -0.088, 0.005, "field"); p.diamond(0.01, -0.095, 0.004, 0.004, "amber"); p.rect(0.018, -0.096, 0.07, -0.094, "dim");
    p.rrect(0.112, -0.1, 0.13, -0.09, 0.003, "amber"); p.rrect(0.136, -0.1, 0.154, -0.09, 0.003, "brown");
    // сетка папок 4×2 (центры под ключами) + подписи
    const xs = [-0.121, -0.066, -0.011, 0.044], zs = [-0.029, 0.041], cols = ["amber", "yellow", "orange", "amber"]; let n = 0;
    for (const z of zs) for (const x of xs) {
      const c = cols[n % 4], c2 = ["amberHi", "yellowHi", "orangeHi", "amberHi"][n % 4]; n++;
      p.rrect(x - 0.024, z - 0.03, x - 0.004, z - 0.02, 0.003, c);
      p.rrect(x - 0.025, z - 0.023, x + 0.024, z + 0.012, 0.005, c);
      p.rrect(x - 0.022, z - 0.016, x + 0.021, z + 0.009, 0.004, c2);
      p.rect(x - 0.016, z - 0.006, x + 0.012, z - 0.003, "white"); p.rect(x - 0.016, z - 0.0005, x + 0.004, z + 0.0015, "white");
      p.rect(x - 0.018, z + 0.017, x + 0.014 - (n % 3) * 0.005, z + 0.021, "text");
      p.rect(x - 0.022, z + 0.025, x + 0.0, z + 0.0275, "dim");
    }
    // колонка действий справа (key9 — кнопка загрузки)
    p.rrect(0.078, -0.07, 0.152, 0.09, 0.008, "deep");
    p.disc(0.117, -0.042, 0.02, "amber"); p.tri(0.109, -0.042, 0.125, -0.042, 0.117, -0.054, "white"); p.rect(0.114, -0.042, 0.12, -0.03, "white");
    p.rrect(0.094, -0.008, 0.14, 0.014, 0.005, "brown"); p.rrect(0.098, -0.004, 0.112, 0.006, 0.002, "amber"); p.rect(0.116, -0.001, 0.136, 0.003, "text");
    p.rrect(0.094, 0.032, 0.14, 0.054, 0.005, "brown"); p.diamond(0.105, 0.043, 0.006, 0.006, "orange"); p.rect(0.116, 0.041, 0.134, 0.045, "text");
    p.rrect(0.094, 0.064, 0.14, 0.084, 0.005, "brown"); p.rect(0.102, 0.072, 0.132, 0.074, "amber"); p.rect(0.102, 0.077, 0.122, 0.079, "amber");
    // нижняя строка состояния
    p.rect(-0.15, 0.092, 0.15, 0.102, "brown"); p.rect(-0.144, 0.0955, -0.1, 0.0985, "amber"); p.rect(0.06, 0.0955, 0.144, 0.0985, "dim");
  },

  // ── ПРИЛОЖЕНИЕ: окно с плитками приложений и боковым списком ──
  app(p) {
    const W = 0.16, H = 0.11;
    p.rrect(-W, -H, W, H, 0.016, "glass"); p.rrect(-W + 0.004, -H + 0.004, W - 0.004, H - 0.004, 0.014, "soft");
    p.rect(-W + 0.006, -H + 0.006, W - 0.006, -H + 0.028, "tabbar");
    p.disc(-0.149, -0.101, 0.0034, "red"); p.disc(-0.138, -0.101, 0.0034, "yellow"); p.disc(-0.127, -0.101, 0.0034, "green");
    p.rect(-0.116, -0.104, -0.04, -0.098, "white"); p.rrect(0.11, -0.11, 0.154, -0.094, 0.005, "violet"); p.rect(0.116, -0.104, 0.148, -0.101, "white");
    // левая панель списка
    p.rrect(-0.152, -0.086, -0.096, 0.1, 0.007, "deep");
    const lc = ["teal", "violet", "pink", "green", "orange"];
    for (let i = 0; i < 5; i++) { const z = -0.072 + i * 0.026; p.rrect(-0.146, z, -0.134, z + 0.012, 0.003, i === 0 ? "teal" : "side"); p.disc(-0.14, z + 0.006, 0.0028, lc[i]); p.rect(-0.128, z + 0.004, -0.1 - (i % 2) * 0.008, z + 0.008, i === 0 ? "white" : "text"); }
    // три быстрых плитки справа сверху (под ключами 0.077/0.107/0.137, z=-0.071)
    [["teal", 0.077], ["violet", 0.107], ["orange", 0.137]].forEach(([c, x], i) => {
      p.rrect(x - 0.013, -0.084, x + 0.013, -0.058, 0.004, c);
      if (i === 0) { p.play(x, -0.071, 0.011, "white"); }
      else if (i === 1) { p.rect(x - 0.007, -0.079, x - 0.003, -0.063, "white"); p.rect(x + 0.003, -0.079, x + 0.007, -0.063, "white"); }
      else { p.diamond(x, -0.071, 0.007, 0.007, "white"); }
    });
    // большие плитки 2×2 (под ключами -0.054/0.061, z=-0.003 и 0.067)
    const tiles = [["teal", -0.054, -0.003, "play"], ["violet", 0.061, -0.003, "code"], ["pink", -0.054, 0.067, "note"], ["green", 0.061, 0.067, "chat"]];
    for (const [c, x, z, g] of tiles) {
      p.rrect(x - 0.05, z - 0.031, x + 0.05, z + 0.031, 0.01, "card");
      p.disc(x, z - 0.004, 0.019, c);
      if (g === "play") p.play(x, z - 0.004, 0.017, "white");
      else if (g === "code") { p.tri(x - 0.012, z - 0.004, x - 0.004, z - 0.012, x - 0.004, z + 0.004, "white"); p.tri(x + 0.012, z - 0.004, x + 0.004, z - 0.012, x + 0.004, z + 0.004, "white"); p.rect(x - 0.0015, z - 0.012, x + 0.0015, z + 0.004, "white"); }
      else if (g === "note") p.note(x - 0.004, z + 0.002, 0.008, "white");
      else { p.rrect(x - 0.012, z - 0.012, x + 0.012, z + 0.004, 0.005, "white"); p.tri(x - 0.006, z + 0.002, x, z + 0.002, x - 0.008, z + 0.01, "white"); }
      p.rect(x - 0.02, z + 0.019, x + 0.012, z + 0.023, "text"); p.rect(x - 0.02, z + 0.026, x - 0.002, z + 0.028, "dim");
    }
    // нижний док
    p.rrect(-0.092, 0.094, 0.154, 0.104, 0.005, "deep"); ["teal", "violet", "pink", "green", "orange"].forEach((c, i) => p.rrect(-0.084 + i * 0.02, 0.0955, -0.072 + i * 0.02, 0.1025, 0.002, c));
  },
};

const KEYS = {
  app: [["key.1", [0.137, 0.031, -0.071]], ["key.2", [0.107, 0.031, -0.071]], ["key.3", [0.077, 0.031, -0.071]], ["key.4", [0.061, 0.031, -0.003]], ["key.5", [-0.054, 0.031, -0.003]], ["key.6", [0.061, 0.031, 0.067]], ["key.7", [-0.054, 0.031, 0.067]]],
  browser: [["key.1", [0.04, 0.025, -0.052]], ["key.2", [0.09, 0.025, -0.026]], ["key.3", [0.09, 0.025, 0.008]], ["key.4", [0.09, 0.025, 0.042]], ["key.5", [0.09, 0.025, 0.076]], ["key.6", [-0.117, 0.025, 0.015]]],
  code: [["key.1", [0.13, 0.04, -0.058]], ["key.2", [0.02, 0.04, -0.031]], ["key.3", [-0.05, 0.04, 0.008]], ["key.4", [0.06, 0.04, -0.057]], ["key.5", [0, 0.04, 0.076]]],
  files: [["key.1", [0.044, 0.031, -0.029]], ["key.2", [-0.011, 0.031, -0.029]], ["key.3", [-0.066, 0.031, -0.029]], ["key.4", [-0.121, 0.031, -0.029]], ["key.5", [0.044, 0.031, 0.041]], ["key.6", [-0.011, 0.031, 0.041]], ["key.7", [-0.066, 0.031, 0.041]], ["key.8", [-0.121, 0.031, 0.041]], ["key.9", [0.119, 0.031, -0.036]]],
  music: [["key.1", [0.05, 0.018, 0.08]], ["key.2", [0, 0.018, 0.08]], ["key.3", [-0.05, 0.018, 0.08]], ["key.4", [0.07, 0.018, 0.052]], ["key.5", [-0.07, 0.018, 0.052]]],
  video: [["key.1", [0.043, 0.025, -0.025]], ["key.2", [0.038, 0.025, 0.05]], ["key.3", [0.146, 0.025, 0.066]], ["key.4", [-0.12, 0.025, -0.067]], ["key.5", [-0.12, 0.025, 0.001]], ["key.6", [-0.12, 0.025, 0.069]]],
};

const PALETTES = {
  video: { __key: C(1, 0.55, 0.75, 0.3, 0.5), glass: C(0.45, 0.12, 0.34, 0.62, 1.0), soft: C(0.85, 0.3, 0.6, 0.26, 1.0), magenta: C(0.55, 0.14, 0.42, 0.85, 1.0), plum: C(0.3, 0.08, 0.26, 0.55, 0.9), plumHi: C(0.62, 0.25, 0.52, 0.55, 0.9), red: C(1.0, 0.22, 0.38, 0.95, 1.0), hotpink: C(1.0, 0.42, 0.72, 0.95, 1.0), purple: C(0.62, 0.4, 1.0, 0.92, 0.95), orange: C(1.0, 0.68, 0.35, 0.9, 0.9), cyan: C(0.45, 0.92, 1.0, 0.9, 0.9), white: C(1.0, 0.95, 0.98, 0.95, 0.7), rose: C(1.0, 0.72, 0.84, 0.85, 0.8), rosel: C(1.0, 0.78, 0.88, 0.55, 0.7), dim: C(0.9, 0.55, 0.72, 0.45, 0.7), field: C(0.22, 0.07, 0.2, 0.75, 0.6), thumbDark: C(0.24, 0.08, 0.24, 0.8, 0.8), thumbPink: C(0.82, 0.28, 0.52, 0.72, 0.95), thumbPink2: C(0.72, 0.26, 0.56, 0.72, 0.95), thumbPurple: C(0.52, 0.3, 0.82, 0.72, 0.95) },
  music: { __key: C(0.75, 0.6, 1.0, 0.3, 0.5), glass: C(0.22, 0.12, 0.42, 0.62, 1.0), soft: C(0.5, 0.34, 0.86, 0.24, 0.95), deep: C(0.14, 0.08, 0.3, 0.85, 0.8), artDark: C(0.16, 0.08, 0.32, 0.9, 0.8), violet: C(0.66, 0.42, 1.0, 0.9, 0.95), hotpink: C(1.0, 0.42, 0.72, 0.95, 1.0), green: C(0.3, 0.92, 0.56, 0.95, 1.0), cyan: C(0.4, 0.9, 0.98, 0.92, 0.95), orange: C(1.0, 0.66, 0.32, 0.9, 0.9), lav: C(0.78, 0.68, 1.0, 0.8, 0.8), white: C(1.0, 0.96, 1.0, 0.96, 0.75), dim: C(0.68, 0.58, 0.92, 0.42, 0.7) },
  code: { __key: C(0.45, 0.9, 1.0, 0.3, 0.5), glass: C(0.06, 0.1, 0.19, 0.66, 1.0), soft: C(0.14, 0.22, 0.38, 0.26, 0.95), tabbar: C(0.1, 0.16, 0.3, 0.9, 0.85), status: C(0.08, 0.34, 0.32, 0.9, 0.9), minimap: C(0.07, 0.12, 0.24, 0.85, 0.8), hl: C(0.2, 0.42, 0.5, 0.45, 0.8), deep: C(0.05, 0.08, 0.15, 0.85, 0.6), teal: C(0.25, 0.85, 0.78, 0.95, 1.0), pink: C(1.0, 0.45, 0.68, 0.95, 1.0), cyan: C(0.42, 0.86, 1.0, 0.95, 0.95), str: C(0.55, 0.95, 0.5, 0.95, 0.95), orange: C(1.0, 0.72, 0.38, 0.95, 0.9), violet: C(0.7, 0.55, 1.0, 0.95, 0.95), text: C(0.85, 0.9, 1.0, 0.85, 0.75), punct: C(0.62, 0.72, 0.88, 0.7, 0.7), dim: C(0.4, 0.52, 0.68, 0.5, 0.6), white: C(1, 1, 1, 0.95, 0.75), green: C(0.38, 0.9, 0.62, 0.95, 0.95), red: C(1.0, 0.38, 0.42, 0.95, 0.95), yellow: C(1.0, 0.84, 0.36, 0.95, 0.95) },
  browser: { __key: C(0.6, 0.85, 1.0, 0.3, 0.5), glass: C(0.1, 0.14, 0.26, 0.64, 1.0), soft: C(0.24, 0.34, 0.56, 0.24, 0.95), tabbar: C(0.14, 0.2, 0.36, 0.9, 0.85), field: C(0.06, 0.1, 0.2, 0.9, 0.7), deep: C(0.08, 0.12, 0.22, 0.85, 0.75), side: C(0.2, 0.3, 0.5, 0.6, 0.8), card: C(0.18, 0.26, 0.44, 0.55, 0.85), cardHi: C(0.34, 0.44, 0.68, 0.55, 0.95), orange: C(1.0, 0.62, 0.28, 0.95, 1.0), cyan: C(0.36, 0.86, 0.95, 0.95, 0.95), blue: C(0.38, 0.62, 1.0, 0.95, 0.95), violet: C(0.68, 0.5, 1.0, 0.95, 0.95), green: C(0.36, 0.88, 0.6, 0.95, 0.95), red: C(1.0, 0.42, 0.46, 0.95, 0.95), yellow: C(1.0, 0.82, 0.36, 0.95, 0.95), white: C(1, 1, 1, 0.95, 0.75), text: C(0.82, 0.88, 0.98, 0.85, 0.75), dim: C(0.56, 0.66, 0.84, 0.55, 0.65) },
  files: { __key: C(1.0, 0.82, 0.5, 0.3, 0.5), glass: C(0.22, 0.15, 0.07, 0.64, 1.0), soft: C(0.52, 0.36, 0.16, 0.24, 0.95), field: C(0.12, 0.08, 0.04, 0.9, 0.7), deep: C(0.14, 0.09, 0.05, 0.85, 0.75), side: C(0.36, 0.26, 0.14, 0.6, 0.8), brown: C(0.34, 0.23, 0.1, 0.85, 0.85), amber: C(1.0, 0.7, 0.26, 0.95, 1.0), amberHi: C(1.0, 0.8, 0.42, 0.92, 0.95), yellow: C(1.0, 0.86, 0.45, 0.95, 1.0), yellowHi: C(1.0, 0.92, 0.62, 0.92, 0.95), orange: C(1.0, 0.58, 0.24, 0.95, 1.0), orangeHi: C(1.0, 0.7, 0.42, 0.92, 0.95), white: C(1.0, 0.98, 0.92, 0.9, 0.7), text: C(1.0, 0.9, 0.72, 0.85, 0.75), dim: C(0.82, 0.68, 0.48, 0.5, 0.6) },
  app: { __key: C(0.55, 0.95, 0.9, 0.3, 0.5), glass: C(0.09, 0.14, 0.22, 0.64, 1.0), soft: C(0.24, 0.36, 0.5, 0.24, 0.95), tabbar: C(0.13, 0.2, 0.32, 0.9, 0.85), field: C(0.06, 0.1, 0.18, 0.9, 0.7), deep: C(0.07, 0.11, 0.2, 0.87, 0.75), side: C(0.2, 0.32, 0.46, 0.6, 0.8), card: C(0.18, 0.28, 0.44, 0.6, 0.85), teal: C(0.25, 0.86, 0.8, 0.95, 1.0), violet: C(0.66, 0.48, 1.0, 0.95, 1.0), pink: C(1.0, 0.46, 0.7, 0.95, 1.0), green: C(0.34, 0.9, 0.58, 0.95, 1.0), orange: C(1.0, 0.66, 0.32, 0.95, 1.0), white: C(1, 1, 1, 0.95, 0.75), text: C(0.84, 0.92, 1.0, 0.85, 0.75), dim: C(0.56, 0.68, 0.84, 0.55, 0.65), red: C(1.0, 0.4, 0.44, 0.95, 0.95), yellow: C(1.0, 0.84, 0.36, 0.95, 0.95) },
};

function main() {
  const outDir = process.argv[2] || path.join(__dirname, "props-out");
  fs.mkdirSync(outDir, { recursive: true });
  const sizes = { app: [0.16, 0.11], browser: [0.17, 0.12], code: [0.17, 0.12], files: [0.16, 0.11], music: [0.13, 0.11], video: [0.17, 0.12] };
  const previews = [];
  for (const kind of Object.keys(KIND)) {
    const p = painter(PALETTES[kind]);
    KIND[kind](p);
    // Точки контакта — на 9.2 мм выше верхнего слоя окна (как у прежних props: подъём/наведение пальца).
    const topY = p.shapes.length ? p.shapes[p.shapes.length - 1].y : 0;
    const ky = +(topY + 0.0092).toFixed(4);
    const keys = KEYS[kind].map(([name, t]) => ({ name, t: [t[0], ky, t[2]] }));
    const def = { shapes: p.shapes, keys, palette: PALETTES[kind] };
    const glb = buildGlb(def);
    fs.writeFileSync(path.join(outDir, "work_" + kind + ".glb"), glb);
    console.log("work_" + kind + ".glb", glb.length, "bytes, shapes=" + p.shapes.length + ", keys=" + keys.length);
    // SVG-превью (вид сверху: X вправо, Z вниз), слои снизу вверх
    const [W, H] = sizes[kind]; const S = 900, sc = S / (2 * W + 0.04);
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${Math.round((2 * H + 0.04) * sc)}" viewBox="${-W - 0.02} ${-H - 0.02} ${2 * W + 0.04} ${2 * H + 0.04}"><rect x="${-W - 0.02}" y="${-H - 0.02}" width="${2 * W + 0.04}" height="${2 * H + 0.04}" fill="#0b0e15"/>`;
    for (const sh of p.shapes) {
      const col = PALETTES[kind][sh.color].base;
      svg += `<polygon points="${sh.pts.map(([x, z]) => x.toFixed(4) + "," + z.toFixed(4)).join(" ")}" fill="rgba(${Math.round(col[0] * 255)},${Math.round(col[1] * 255)},${Math.round(col[2] * 255)},${col[3].toFixed(2)})" stroke="rgba(255,255,255,0.06)" stroke-width="0.0006"/>`;
    }
    for (const k of keys) svg += `<circle cx="${k.t[0]}" cy="${k.t[2]}" r="0.004" fill="none" stroke="#fff" stroke-width="0.0012"/>`;
    svg += `</svg>`;
    previews.push(`<div style="display:inline-block;margin:8px;color:#cfd6e6;font:12px sans-serif"><div>work_${kind}.glb (${p.shapes.length} слоёв)</div>${svg}</div>`);
  }
  fs.writeFileSync(path.join(outDir, "preview.html"), `<!doctype html><meta charset="utf-8"><body style="background:#05070c;margin:0">${previews.join("")}</body>`, "utf8");
}
if (require.main === module) main();
module.exports = { buildGlb, painter, KIND, KEYS, PALETTES };
