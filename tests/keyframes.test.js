// Регрессия ключей костей редактора (ui/editor.js → window.AnimKeys).
// Запуск: node tests/keyframes.test.js   (или npm test)
// Браузер не нужен: блок «@animkeys-begin … @animkeys-end» вырезается из ui/editor.js
// и исполняется в vm с заглушкой window. Ожидаемые значения считаются независимой
// эталонной реализацией (те же формулы, что в бэкенде dist/index.js: qeuler / vrmaEdit).
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const EDITOR = path.join(__dirname, "..", "ui", "editor.js");
const src = fs.readFileSync(EDITOR, "utf8");
const BEGIN = "/* @animkeys-begin */", END = "/* @animkeys-end */";
const i0 = src.indexOf(BEGIN), i1 = src.indexOf(END);
if (i0 < 0 || i1 < 0 || i1 <= i0) {
  console.error("FAIL cannot find @animkeys markers in ui/editor.js");
  process.exit(1);
}
const block = src.slice(i0 + BEGIN.length, i1);
const sandbox = { window: {} };
vm.runInNewContext(block, sandbox, { filename: "ui/editor.js#animkeys" });
const AK = sandbox.window.AnimKeys;
if (!AK) { console.error("FAIL window.AnimKeys was not defined by the block"); process.exit(1); }

let passed = 0, failed = 0;
function check(name, cond, info) {
  if (cond) { passed++; console.log("PASS " + name + (info ? " — " + info : "")); }
  else { failed++; console.log("FAIL " + name + (info ? " — " + info : "")); }
}
const near = (a, b, eps) => Math.abs(a - b) <= eps;

// ── независимая эталонная математика (как в dist/index.js) ──
const RAD = Math.PI / 180;
function refMul(a, b) {
  const [ax, ay, az, aw] = a, [bx, by, bz, bw] = b;
  return [aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx, aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz];
}
function refAxis(axis, deg) { const h = deg * RAD / 2, v = [0, 0, 0, Math.cos(h)]; v[axis] = Math.sin(h); return v; }
function refEuler(e) { return refMul(refMul(refAxis(2, e[2]), refAxis(1, e[1])), refAxis(0, e[0])); }
function refNorm(q) { const l = Math.hypot(...q); return q.map((v) => v / l); }
function refSlerp(a, b, f) {
  let dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], bb = b;
  if (dot < 0) { bb = b.map((v) => -v); dot = -dot; }
  if (dot > 0.9995) return refNorm(a.map((v, c) => v + (bb[c] - v) * f));
  const th = Math.acos(Math.min(1, dot)), sn = Math.sin(th), w0 = Math.sin((1 - f) * th) / sn, w1 = Math.sin(f * th) / sn;
  return refNorm(a.map((v, c) => v * w0 + bb[c] * w1));
}
// Устойчивый угол между единичными кватернионами (без acos у нуля): 4*atan2(|a-b|, |a+b|).
function refAngle(a, b) {
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  const s = dot < 0 ? -1 : 1;
  let d2 = 0, s2 = 0;
  for (let i = 0; i < 4; i++) { const x = a[i] - s * b[i], y = a[i] + s * b[i]; d2 += x * x; s2 += y * y; }
  return 4 * Math.atan2(Math.sqrt(d2), Math.sqrt(s2)) / RAD;
}
function refApply(qBase, wp, d) { const inv = (q) => [-q[0], -q[1], -q[2], q[3]]; return refNorm(refMul(refMul(refMul(inv(wp), d), wp), qBase)); }

// ── модель состояния редактора (повторяет uE: sliders абсолютные, liveEdited, builtKeys) ──
function makeEditor(initialKeys) {
  return {
    bones: initialKeys ? JSON.parse(JSON.stringify(initialKeys)) : [],
    bone: "head", live: [0, 0, 0], liveEdited: false, curT: 0, builtKeys: [],
    sampleEuler(tt) { const e = AK.sampleEuler(this.bones, this.bone, tt); return e || [0, 0, 0]; },
    syncLive(force) { if (this.liveEdited && !force) return; const e = this.sampleEuler(this.curT); this.live = [e[0], e[1], e[2]]; this.liveEdited = false; },
    seek(t) { this.curT = t; this.liveEdited = false; this.syncLive(true); },
    drag(idx, val) { this.live[idx] = val; this.liveEdited = true; },
    // change ползунка: если на этом времени есть ключ — правим его; иначе правка остаётся живой
    release() {
      if (!this.liveEdited) return { editedKey: false };
      const hit = AK.findKey(this.bones, this.bone, this.curT, AK.TOL);
      if (!hit) return { editedKey: false };
      const r = this.live.map((v) => Math.round(v * 10) / 10 || 0);
      const res = AK.upsertKey(this.bones, this.bone, hit.key.t, r, AK.TOL);
      this.bones = res.bones; this.liveEdited = false; this.syncLive(true);
      return { editedKey: true, res };
    },
    // кнопка «Поставить ключ»
    addKey() {
      const tt = this.curT;
      const hit = AK.findKey(this.bones, this.bone, tt, AK.TOL);
      const kt = hit ? hit.key.t : tt;
      const src = this.liveEdited ? this.live : this.sampleEuler(tt);
      const r = src.map((v) => Math.round(v * 10) / 10 || 0);
      const res = AK.upsertKey(this.bones, this.bone, kt, r, AK.TOL);
      this.bones = res.bones; this.liveEdited = false; this.syncLive(true);
      return res;
    },
    // сборка клипа на бэкенде завершилась: в клип вшиты текущие ключи
    rebuild() { this.builtKeys = this.bones.map((q) => ({ t: q.t, b: q.b, r: q.r.slice() })); },
    // что вшито в проигрываемый клип в момент tt
    baked(tt) { return AK.sampleQuat(this.builtKeys, this.bone, tt) || [0, 0, 0, 1]; },
    // относительный доворот, который applyLive накладывает на клип в момент tt
    rel(tt) {
      const want = (this.liveEdited && tt === this.curT) ? AK.eulerQ(this.live) : (AK.sampleQuat(this.bones, this.bone, tt) || [0, 0, 0, 1]);
      return AK.previewDeltaQ(want, this.baked(tt));
    },
    // итоговая поза, которую видно на модели в момент tt (rel поверх вшитого клипа)
    shown(tt) { return AK.qMul(this.rel(tt), this.baked(tt)); }
  };
}
const D = (r) => AK.eulerQ(r);

// ── 1. Кватернионные помощники совпадают с бэкендом ──
{
  const triples = [[0, 0, 0], [30, 0, 0], [0, 45, 0], [0, 0, -60], [30, 20, 10], [-75, 40, 120], [90, -30, 15]];
  let maxDiff = 0, maxRound = 0;
  for (const t of triples) {
    const a = D(t), b = refEuler(t);
    maxDiff = Math.max(maxDiff, refAngle(a, b));
    const back = AK.qToEuler(a, 1e9);
    maxRound = Math.max(maxRound, refAngle(D(back), a));
  }
  check("eulerQ matches backend qeuler (Rz*Ry*Rx)", maxDiff < 1e-6, "max angle diff " + maxDiff.toExponential(2) + "°");
  check("qToEuler round-trips eulerQ", maxRound < 1e-4, "max angle diff " + maxRound.toExponential(2) + "°");
  const r = AK.qToEuler(D([30, 20, 10]));
  check("qToEuler(eulerQ([30,20,10])) ≈ [30,20,10]", near(r[0], 30, 0.11) && near(r[1], 20, 0.11) && near(r[2], 10, 0.11), JSON.stringify(r));
}

// ── 2. СЦЕНАРИЙ ПОЛЬЗОВАТЕЛЯ: два ключа + смена позы ползунками ──
{
  const ed = makeEditor();
  // t=0: X=30, ключ
  ed.seek(0); ed.drag(0, 30);
  check("t=0 live preview before key = D(30,0,0)", refAngle(ed.shown(0), D([30, 0, 0])) < 1e-9, "shown=" + refAngle(ed.shown(0), D([30, 0, 0])).toFixed(4) + "° от заданного");
  const k0 = ed.addKey();
  check("first key added at 0 with r=[30,0,0]", ed.bones.length === 1 && ed.bones[0].t === 0 && JSON.stringify(ed.bones[0].r) === "[30,0,0]" && !k0.replaced);
  check("sliders synced to key after adding (no pending offset)", !ed.liveEdited && JSON.stringify(ed.live) === "[30,0,0]", "live=" + JSON.stringify(ed.live));
  check("before backend rebuild preview already shows the new keyed pose", refAngle(ed.shown(0), D([30, 0, 0])) < 1e-9);
  ed.rebuild();
  check("after rebuild: rel is identity and baked pose = D(30,0,0)", refAngle(ed.rel(0), [0, 0, 0, 1]) < 1e-9 && refAngle(ed.baked(0), D([30, 0, 0])) < 1e-9);

  // t=1: ползунки показывают позу из ключа (X=30), меняем Y=20 и Z=15 — это АБСОЛЮТНАЯ поза, не добавка
  ed.seek(1);
  check("t=1 sliders follow sampled key [30,0,0]", JSON.stringify(ed.live) === "[30,0,0]", "live=" + JSON.stringify(ed.live));
  ed.drag(1, 20); ed.drag(2, 15);
  check("t=1 live pose is exactly D(30,20,15) (no double application with old key)", refAngle(ed.shown(1), D([30, 20, 15])) < 1e-9, "diff " + refAngle(ed.shown(1), D([30, 20, 15])).toExponential(2) + "°");
  check("t=1 naive additive pose would differ a lot", refAngle(AK.qMul(D([30, 20, 15]), D([30, 0, 0])), D([30, 20, 15])) > 5, "additive differs by " + refAngle(AK.qMul(D([30, 20, 15]), D([30, 0, 0])), D([30, 20, 15])).toFixed(1) + "°");
  ed.addKey(); ed.rebuild();
  check("two keys stored", ed.bones.length === 2);
  const kA = AK.keyList(ed.bones, "head")[0], kB = AK.keyList(ed.bones, "head")[1];
  check("key at t=0 is exactly what was set", kA.t === 0 && JSON.stringify(kA.r) === "[30,0,0]");
  check("key at t=1 is exactly what was set", kB.t === 1 && JSON.stringify(kB.r) === "[30,20,15]");
  check("sampled pose at t=0 equals set pose", refAngle(ed.shown(0), D([30, 0, 0])) < 1e-6 && refAngle(AK.sampleQuat(ed.bones, "head", 0), D([30, 0, 0])) < 1e-6);
  check("sampled pose at t=1 equals set pose", refAngle(ed.shown(1), D([30, 20, 15])) < 1e-6 && refAngle(AK.sampleQuat(ed.bones, "head", 1), D([30, 20, 15])) < 1e-6);
  // середина: slerp, а не линейные углы Эйлера
  const mid = AK.sampleQuat(ed.bones, "head", 0.5);
  const expMid = refSlerp(refEuler([30, 0, 0]), refEuler([30, 20, 15]), 0.5);
  const linMid = D([30, 10, 7.5]);
  check("midpoint t=0.5 is quaternion slerp of the two keys", refAngle(mid, expMid) < 1e-9, "diff " + refAngle(mid, expMid).toExponential(2) + "°");
  check("midpoint differs from old linear-Euler lerp", refAngle(mid, linMid) > 0.3, "linear-Euler midpoint is off by " + refAngle(mid, linMid).toFixed(2) + "°");
  check("preview and baked clip agree at midpoint", refAngle(ed.shown(0.5), expMid) < 1e-9);

  // меняем позу в момент УЖЕ существующего ключа t=1: ползунки показывают [30,20,15]
  ed.seek(1);
  check("at key time t=1 sliders show keyed Euler [30,20,15]", JSON.stringify(ed.live) === "[30,20,15]", "live=" + JSON.stringify(ed.live));
  ed.drag(0, 5); ed.drag(1, 25);
  check("slider edit at key time previews exactly D(5,25,15) over base", refAngle(ed.shown(1), D([5, 25, 15])) < 1e-9, "diff " + refAngle(ed.shown(1), D([5, 25, 15])).toExponential(2) + "°");
  const relEdit = ed.release();
  check("slider release at key time edits that key (not a new one)", relEdit.editedKey && ed.bones.length === 2 && AK.keyList(ed.bones, "head")[1].t === 1 && JSON.stringify(AK.keyList(ed.bones, "head")[1].r) === "[5,25,15]");
  check("other key t=0 untouched", JSON.stringify(AK.keyList(ed.bones, "head")[0].r) === "[30,0,0]");
  check("before rebuild preview shows edited keyed pose D(5,25,15)", refAngle(ed.shown(1), D([5, 25, 15])) < 1e-9);
  ed.rebuild();
  check("after rebuild pose at t=1 = D(5,25,15), at t=0 = D(30,0,0)", refAngle(ed.shown(1), D([5, 25, 15])) < 1e-6 && refAngle(ed.shown(0), D([30, 0, 0])) < 1e-6);
  check("midpoint after edit = slerp(D(30,0,0), D(5,25,15), 0.5)", refAngle(AK.sampleQuat(ed.bones, "head", 0.5), refSlerp(refEuler([30, 0, 0]), refEuler([5, 25, 15]), 0.5)) < 1e-9);
}

// ── 3. РЕГРЕССИЯ «хаотичных ключей»: два разных ключа, доворот между ними ──
{
  const keys0 = [{ t: 0, b: "head", r: [90, 0, 0] }, { t: 1, b: "head", r: [0, 90, 0] }];
  const ed = makeEditor(keys0); ed.rebuild();
  const q1 = refEuler([90, 0, 0]), q2 = refEuler([0, 90, 0]);
  const expMid = refSlerp(q1, q2, 0.5);
  const analytic = [0.4082482904638631, 0.4082482904638631, 0, 0.816496580927726];
  check("keys [90,0,0] → [0,90,0]: midpoint = analytic slerp", refAngle(AK.sampleQuat(keys0, "head", 0.5), analytic) < 1e-9);
  ed.seek(0.5);
  const sl = ed.sampleEuler(0.5);
  check("sliders at t=0.5 show Euler of slerped pose", refAngle(D(sl), expMid) < 0.15, "Euler=" + JSON.stringify(sl) + ", diff " + refAngle(D(sl), expMid).toFixed(3) + "°");
  // пользователь доворачивает Z на 15° и ставит ключ в середину
  ed.drag(2, 15);
  const live = ed.live.slice();
  const shownBefore = ed.shown(0.5);
  ed.addKey();
  const keysMid = AK.sampleQuat(ed.bones, "head", 0.5);
  check("new key at t=0.5 freezes exactly the shown pose (slerp + live delta)", refAngle(keysMid, shownBefore) < 0.12, "jump after keying " + refAngle(keysMid, shownBefore).toFixed(3) + "° (only 0.1° rounding)");
  check("end keys untouched by the middle key", refAngle(AK.sampleQuat(ed.bones, "head", 0), q1) < 1e-9 && refAngle(AK.sampleQuat(ed.bones, "head", 1), q2) < 1e-9);
  ed.rebuild();
  check("after rebuild preview still shows the same pose at 0.5", refAngle(ed.shown(0.5), keysMid) < 1e-9);
  // что делал старый код: oldR = линейная интерполяция углов [45,45,0], ключ = D(live) * euler([45,45,0])
  const oldR = [45, 45, 0];
  const oldKey = refMul(refEuler([live[0], live[1], live[2]]), refEuler(oldR));
  const oldJump = refAngle(oldKey, shownBefore);
  check("old algorithm (linear-Euler sample + additive merge) jumped at keying", oldJump > 5, "old jump " + oldJump.toFixed(2) + "° vs new " + refAngle(keysMid, shownBefore).toFixed(3) + "°");
  // старый бэкенд (линейные углы между ключами) тоже «уводил» позу в середине
  check("old backend Euler interpolation would differ from slerp at t=0.5", refAngle(refEuler([45, 45, 0]), expMid) > 5, "diff " + refAngle(refEuler([45, 45, 0]), expMid).toFixed(2) + "°");
}

// ── 4. Кратчайшая дуга и замена ключей ──
{
  const keys = [{ t: 0, b: "spine", r: [10, 0, 0] }, { t: 2, b: "spine", r: [-10, 0, 0] }];
  check("slerp takes shortest arc (midpoint of ±10° = identity)", refAngle(AK.sampleQuat(keys, "spine", 1), [0, 0, 0, 1]) < 1e-9);
  check("clamp before first key / after last key", refAngle(AK.sampleQuat(keys, "spine", -5), D([10, 0, 0])) < 1e-9 && refAngle(AK.sampleQuat(keys, "spine", 9), D([-10, 0, 0])) < 1e-9);
  check("no keys → sampleQuat null, sampleEuler null", AK.sampleQuat(keys, "head", 1) === null && AK.sampleEuler(keys, "head", 1) === null);
  let res = AK.upsertKey(keys, "spine", 2.02, [3, 4, 5], AK.TOL);
  check("upsert within 0.031 s replaces the key (count stays 2)", res.replaced && res.bones.length === 2 && JSON.stringify(AK.keyList(res.bones, "spine")[1].r) === "[3,4,5]");
  res = AK.upsertKey(res.bones, "spine", 2.1, [1, 1, 1], AK.TOL);
  check("upsert outside tolerance adds a new key (count 3)", !res.replaced && res.bones.length === 3);
  res = AK.upsertKey(res.bones, "head", 0, [7, 0, 0], AK.TOL);
  check("upsert for another bone does not touch spine keys", res.bones.length === 4 && AK.keyList(res.bones, "spine").length === 3 && AK.keyList(res.bones, "head").length === 1 && !res.replaced);
  check("findKey picks nearest within tolerance, null otherwise", near(AK.findKey(res.bones, "spine", 2.03, AK.TOL).key.t, 2.02, 1e-9) && AK.findKey(res.bones, "spine", 5, AK.TOL) === null);
  // порядок вставки не влияет на выборку
  const shuffled = [res.bones[3], res.bones[1], res.bones[0], res.bones[2]];
  check("insertion order does not affect sampling", refAngle(AK.sampleQuat(shuffled, "spine", 1.3), AK.sampleQuat(res.bones, "spine", 1.3)) < 1e-12);
}

// ── 5. Формула предпросмотра applyLive: замена вшитого доворота, а не сложение ──
{
  const wp = D([15, -25, 40]), qBase = D([10, 20, 30]), dKey = D([20, 45, 10]), dLive = D([-10, 60, 25]), id = [0, 0, 0, 1];
  const clip = refApply(qBase, wp, dKey);
  const rel = AK.previewDeltaQ(dLive, dKey);
  const got = refApply(clip, wp, rel);
  const want = refApply(qBase, wp, dLive);
  check("preview rel = D_live * D_key^-1 turns baked D_key into D_live", refAngle(got, want) < 1e-9 && refAngle(AK.applyOffset(clip, wp, rel), want) < 1e-9, "diff " + refAngle(got, want).toExponential(2) + "°");
  check("rel is identity when sliders equal the key (no drift)", refAngle(AK.previewDeltaQ(dKey, dKey), id) < 1e-12);
  const additive = refApply(clip, wp, dLive);
  check("naive additive preview would double-apply the rotation", refAngle(additive, want) > 10, "additive off by " + refAngle(additive, want).toFixed(1) + "°");
  const composed = AK.composeLive([20, 45, 10], [-10, 60, 25]);
  const composedRef = refMul(dLive, dKey);
  check("composeLive is additive by definition (D_live * D_old, rounded to 0.1°)", refAngle(D(composed), composedRef) < 0.3, "diff " + refAngle(D(composed), composedRef).toFixed(3) + "°");
}

// ── 6. Сценарий «2 ключа + смена позы на третьем времени, затем правка ключа» ──
{
  const ed = makeEditor([{ t: 0, b: "leftUpperArm", r: [0, 0, 60] }, { t: 1.5, b: "leftUpperArm", r: [45, 0, -20] }]);
  ed.bone = "leftUpperArm"; ed.rebuild();
  ed.seek(0.75);
  ed.drag(0, 30); ed.drag(1, 15);
  check("pending live edit at non-key time is not yet a key", ed.bones.length === 2 && ed.liveEdited);
  const r1 = ed.release();
  check("releasing slider between keys keeps it as live preview (no silent key)", !r1.editedKey && ed.bones.length === 2 && ed.liveEdited);
  const shown = ed.shown(0.75);
  ed.addKey(); ed.rebuild();
  check("key added between two keys equals the shown pose", ed.bones.length === 3 && refAngle(AK.sampleQuat(ed.bones, ed.bone, 0.75), shown) < 0.12);
  check("both original keys still render exactly as set", refAngle(ed.shown(0), D([0, 0, 60])) < 1e-6 && refAngle(ed.shown(1.5), D([45, 0, -20])) < 1e-6);
  check("after adding, sliders reset to the keyed pose at current time", !ed.liveEdited && refAngle(D(ed.live), shown) < 0.12, "live=" + JSON.stringify(ed.live));
}

// ── 7. Шаг ползунка вокруг мировой оси: один ползунок — одна ось, без перемешивания ──
{
  const q0 = D([20, 60, 30]);
  const rel = (a, b) => AK.qMul(b, AK.qInv(a)); // мировой доворот от a к b: b = rel * a
  for (const [axis, name, expectAxis] of [[0, 'X', [1, 0, 0]], [1, 'Y', [0, 1, 0]], [2, 'Z', [0, 0, 1]]]) {
    const q1 = AK.liveStep(q0, axis, 15);
    const r = rel(q0, q1);
    const exp = AK.qAxis(axis, 15);
    const pure = refAngle(r, exp) < 1e-9 && (() => { const v = [r[0], r[1], r[2]]; const l = Math.hypot(...v); return Math.abs(Math.abs(v[axis]) / l - 1) < 1e-9; })();
    check(`liveStep ${name}: поворот ровно на 15° вокруг мировой оси ${name}, другие оси не задеты (Y=60,Z=30 не мешают)`, pure, 'r=' + r.map((x) => +x.toFixed(4)).join(',') + ' угол=' + refAngle(r, exp).toExponential(2) + '°');
    const back = AK.liveStep(q1, axis, -15);
    check(`liveStep ${name}: обратный шаг возвращает исходную позу`, refAngle(back, q0) < 1e-12);
  }
  // соседние ползунки не меняются: шаг по X не равен шагу по Y/Z и не содержит их компонент
  const qx = AK.liveStep(q0, 0, 20), qy = AK.liveStep(q0, 1, 20);
  check("liveStep: шаги по разным осям дают разные повороты (нет подмены оси)", refAngle(qx, qy) > 10, 'разница ' + refAngle(qx, qy).toFixed(1) + '°');
  // гимбал Y=90: канонические углы могут переставиться, но поза и шаг по оси честные
  const qg = D([55, 90, 30]);
  const e = AK.qToEuler(qg);
  check("qToEuler(eulerQ([55,90,30])) — канонические углы, поза та же (в пределах 0.1°)", refAngle(D(e), qg) < 0.12, 'Euler=' + JSON.stringify(e) + ', diff=' + refAngle(D(e), qg).toFixed(3) + '°');
  const qgx = AK.liveStep(qg, 0, 10);
  check("гимбал Y=90: шаг X на 10° — чистая мировая ось X (поза не 'улетает')", refAngle(rel(qg, qgx), AK.qAxis(0, 10)) < 1e-9, 'diff=' + refAngle(rel(qg, qgx), AK.qAxis(0, 10)).toExponential(2) + '°');
  // ключ хранит канонические углы liveQ — сборка даёт ту же позу
  let keys = [];
  const q1 = AK.liveStep(AK.liveStep(D([20, 60, 30]), 0, 25), 1, -10);
  keys = AK.upsertKey(keys, "leftUpperLeg", 0.5, AK.qToEuler(q1), AK.TOL).bones;
  check("ключ из liveQ (канонические углы) воспроизводит ту же позу с точностью округления 0.1°", refAngle(AK.sampleQuat(keys, "leftUpperLeg", 0.5), q1) < 0.12, 'diff=' + refAngle(AK.sampleQuat(keys, "leftUpperLeg", 0.5), q1).toFixed(3) + '°');
  check("в ключе после шагов X+25 и Y−10 канонические углы отличаются от [20,60,30] — это та же поза", (() => { const r = keys[0].r; return refAngle(D(r), q1) < 0.12 && JSON.stringify(r) !== JSON.stringify([20, 60, 30]); })(), 'r=' + JSON.stringify(keys[0].r));
}

console.log(`\n${passed} passed, ${failed} failed`);
if (failed) process.exit(1);
console.log("ALL KEYFRAME TESTS PASSED");
