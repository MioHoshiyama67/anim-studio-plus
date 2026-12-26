// Юнит-тесты бэкенда (dist/index.js → internals): зеркальные состояния для anim_play
// (свои и библиотечные анимации без перезапуска аватара), выглядывание (Remind_peek + время),
// работа (своя анимация на вид работы). Чистые функции: диск не изменяется.
"use strict";
const path = require("path");
const I = require(path.join(__dirname, "..", "dist", "index.js")).internals;

let passed = 0, failed = 0;
function check(name, cond, info) {
  if (cond) { passed++; console.log("PASS " + name + (info ? " — " + info : "")); }
  else { failed++; console.log("FAIL " + name + (info ? " — " + info : "")); }
}
const has = (rows, s) => rows.some((r) => String(r).includes(s));
const idx = (rows, s) => rows.findIndex((r) => String(r).includes(s));
const after = (rows, s, n) => { const i = idx(rows, s); return i < 0 ? "" : rows.slice(i + 1, i + 1 + n).join("\n"); };

const MIN_PACK = `# minimal test pack
[animpack]
kind = "vrm"
name = "Test"
uid = "local:test"

[[clips]]
name = "idle_breathe"
file = "clips/idle.fbx"
[[clips]]
name = "dance_work"
file = "builtin:test/dance_work.fbx"
[[clips]]
name = "dance_work_fast"
file = "builtin:test/dance_work_fast.fbx"
[[clips]]
name = "portal_appear"
file = "builtin:test/portal_appear.fbx"
[[clips]]
name = "portal_disappear"
file = "builtin:test/portal_disappear.fbx"
[[clips]]
name = "greet"
file = "builtin:test/greet.fbx"

[[clips]]
name = "remind_peek_in"
file = "builtin:test/remind_peek_in.fbx"
[[clips]]
name = "remind_peek_loop"
file = "builtin:test/remind_peek_loop.fbx"
[[clips]]
name = "remind_peek_out"
file = "builtin:test/remind_peek_out.fbx"

[states.idle]
clip = "idle_breathe"
loop = true

[states.greet]
clip = "greet"
loop = false
start = "portal_appear"

[states.dance_work]
clip = "dance_work"
loop = true

[states.dance_work_fast]
clip = "dance_work_fast"
loop = true

[states.drag]
clip = "idle_breathe"

[[props]]
name = "holo_keyboard"
file = "builtin:test/holo_keyboard.png"

[effects.typing]
kind = "contacts"
prop = "holo_keyboard"
pet_states = ["idle"]
rest = ["key.F", "key.J"]

[interactions.none]
[[interactions.none.transitions]]
on = "action_start"
to = "typing"

[interactions.typing]
clip = "typing"
`;

const DB = {
  anims: [
    { id: "flair", title: "Flair", kind: "fbx", file: "flair.fbx", clipFile: "flair.vrma", enabled: true, fade: 0.4 },
    { id: "off_anim", title: "Off", kind: "fbx", file: "off.fbx", clipFile: "off.vrma", enabled: false },
    { id: "glb_anim", title: "GLB", kind: "glb", file: "g.glb", enabled: true },
  ],
  lib: [
    { state: "as_lib_vu_dance", lib_state: "lib_vu_dance", title: "Танец", file: "clips/anim-library/vu_dance.glb", enabled: true, loop: false, fade: 0.35, duration: 1.6 },
    { state: "as_lib_ual_dance_loop", lib_state: "lib_ual_dance_loop", title: "Танец 2", file: "clips/anim-library/ual_dance_loop.glb", enabled: true, loop: true, fade: 0.35, duration: 1 },
    { state: "as_lib_off", lib_state: "lib_off", title: "Off lib", file: "clips/anim-library/off.glb", enabled: false, loop: false, fade: 0.35, duration: 1 },
  ],
  mouse: { on: true, near: "lib_vu_dance", shake: "lib_ual_dance_loop" },
  life: { on: true, morning: "lib_vu_dance", back: "as_flair", evening: "off_anim", night: "lib_off" },
  work: { on: true, kinds: { browser: true, files: true, app: true, music: true, video: true, code: true }, anims: { browser: "lib_vu_dance", default: "as_flair" } },
};

// ── 1. cleanWalk / peekPlan ──
{
  const d = I.cleanWalk();
  check("cleanWalk defaults: peek = remind_peek, peekSecs = 4", d.peek === "remind_peek" && d.peekSecs === 4, JSON.stringify({ peek: d.peek, peekSecs: d.peekSecs }));
  check("cleanWalk keeps explicit none (peek: '')", I.cleanWalk({ peek: "" }).peek === "");
  check("cleanWalk clamps peekSecs to 1..60", I.cleanWalk({ peekSecs: 999 }).peekSecs === 60 && I.cleanWalk({ peekSecs: -5 }).peekSecs === 1 && I.cleanWalk({ peekSecs: "7" }).peekSecs === 7);
  check("peekPlan: remind_peek → builtin", I.peekPlan({ walk: { peek: "remind_peek", peekSecs: 6 } }).kind === "builtin" && I.peekPlan({ walk: { peek: "remind_peek", peekSecs: 6 } }).secs === 6);
  check("peekPlan: '' → none", I.peekPlan({ walk: { peek: "" } }).kind === "none");
  const ppOff = I.peekPlan({ walk: { peek: "off_anim" }, anims: DB.anims });
  check("peekPlan: disabled own animation falls back to builtin Remind_peek with a note", ppOff.kind === "builtin" && /Remind_peek/.test(ppOff.note), ppOff.note);
  const ppOn = I.peekPlan({ walk: { peek: "flair", peekSecs: 9 }, anims: DB.anims });
  check("peekPlan: enabled own animation → anim", ppOn.kind === "anim" && ppOn.anim.id === "flair" && ppOn.secs === 9);
}

// ── 2. walkToml: встроенная Remind_peek из правого края со временем и своя анимация ──
{
  const b = I.walkToml({ walks: [], peek: { builtin: true, secs: 6 } }, MIN_PACK);
  const s = b.join("\n");
  check("walkToml builtin: [states.as_peek] start=remind_peek_in end=remind_peek_out variant=remind_peek_loop", has(b, "[states.as_peek]") && /start = "remind_peek_in"/.test(s) && /end = "remind_peek_out"/.test(s) && /clip = "remind_peek_loop"/.test(s) && /loop = true/.test(s));
  check("walkToml builtin: сцена у правого края экрана (screen edge=right size=0.8 out=0.25 zoom=2.6)", /\[states\.as_peek\.screen\]\nedge = "right"\nsize = 0\.8\nout = 0\.25\nzoom = 2\.6/.test(s), (s.match(/\[states\.as_peek\.screen\][^\[]*/) || [""])[0].replace(/\n/g, " | "));
  check("walkToml builtin: grab = false — её нельзя утащить с края (как remind_* из набора)", /\[states\.as_peek\]\nstart = "remind_peek_in"\nend = "remind_peek_out"\nfade = 0\.25\ngrab = false/.test(s));
  check("walkToml builtin: duration via state_secs >= 6 → greet (окно назад и появление в нём)", /when = \["state_secs >= 6"\]\nto = "greet"\nfade = 0\.0/.test(s), s.replace(/\n/g, " | ").slice(0, 260));
  check("walkToml builtin: idle_timeout и link_lost → greet (страховка)", /on = "idle_timeout"\nto = "greet"\nfade = 0\.0/.test(s) && /on = "link_lost"\nto = "greet"\nfade = 0\.0/.test(s));
  check("walkToml builtin: вход через исчезновение в портал as_peek_leave (portal_disappear → as_peek, fade 0)", /\[states\.as_peek_leave\]\nclip = "portal_disappear"\nloop = false\n\[\[states\.as_peek_leave\.transitions\]\]\non = "clip_finished"\nto = "as_peek"\nfade = 0\.0/.test(s));
  check("walkToml builtin: в as_peek нет dragged (grab=false), он остаётся у as_peek_leave", !/\[states\.as_peek\.transitions\]\]\non = "dragged"/.test(s) && /\[states\.as_peek_leave\.transitions\]\]\non = "dragged"\nto = "drag"/.test(s));
  check("walkToml builtin: no asw_peek clip needed", !has(b, "asw_peek"));
  const noGreetPack = MIN_PACK.replace(/\[states\.greet\][\s\S]*?(?=\n\[states\.)/, "");
  const ng = I.walkToml({ walks: [], peek: { builtin: true, secs: 6 } }, noGreetPack).join("\n");
  check("walkToml builtin: нет greet в наборе → возврат в idle по state_secs >= 6 (сцена всё равно снимается)", /when = \["state_secs >= 6"\]\nto = "idle"\nfade = 0\.0/.test(ng) && /edge = "right"/.test(ng));
  const noPortal = MIN_PACK.replace(/\[\[clips\]\]\nname = "portal_disappear"[\s\S]*?\n\n/, "");
  const np = I.walkToml({ walks: [], peek: { builtin: true, secs: 6 } }, noPortal).join("\n");
  check("walkToml builtin: нет клипа portal_disappear → без as_peek_leave, сразу as_peek у края", !np.includes("[states.as_peek_leave]") && /edge = "right"/.test(np) && /to = "greet"/.test(np));
  const c = I.walkToml({ walks: [], peek: { builtin: false, secs: 3 } }, MIN_PACK).join("\n");
  check("walkToml custom: clip asw_peek/peek.vrma, one-shot + state_secs >= 3 → idle (на месте, без сцены и порталов)", /clip = "asw_peek"/.test(c) && /file = "clips\/anim-studio-plus\/peek.vrma"/.test(c) && /when = \["state_secs >= 3"\]\nto = "idle"/.test(c) && /on = "clip_finished"\nto = "idle"/.test(c) && /speed = 0\.60/.test(c) && !c.includes(".screen]") && !c.includes("as_peek_leave") && !/to = "greet"/.test(c));
  const none = I.walkToml({ walks: [], peek: { builtin: true, secs: 5 } }, "[states.idle]\nclip = \"x\"\n").join("\n");
  check("walkToml builtin: no Remind_peek clips in pack → no as_peek state", !none.includes("[states.as_peek]"));
  check("walkToml: печатает состояние as_peek без merge-конфликтов", !/merge\s*=/.test(b.join("\n")));
}

// ── 3. Зеркальные состояния для своих и библиотечных анимаций ──
{
  const ml = I.mirrorAnimOf(DB, "lib_vu_dance");
  check("mirrorAnimOf: lib_vu_dance → as_pl_vu_dance / as_plc_vu_dance.glb", ml && ml.mirror === "as_pl_vu_dance" && ml.clip === "as_plc_vu_dance" && ml.file === "as_plc_vu_dance.glb" && ml.src === "clips/anim-library/vu_dance.glb");
  const ml2 = I.mirrorAnimOf(DB, "as_lib_ual_dance_loop");
  check("mirrorAnimOf: as_lib_ual_dance_loop → as_pl_ual_dance_loop", ml2 && ml2.mirror === "as_pl_ual_dance_loop" && ml2.clip === "as_plc_ual_dance_loop");
  check("mirrorAnimOf: disabled library clip → null", I.mirrorAnimOf(DB, "lib_off") === null);
  const ma = I.mirrorAnimOf(DB, "as_flair");
  check("mirrorAnimOf: as_flair → as_pa_flair / as_pac_flair.vrma", ma && ma.mirror === "as_pa_flair" && ma.clip === "as_pac_flair" && ma.file === "as_pac_flair.vrma" && ma.src === "clips/flair.vrma");
  check("mirrorAnimOf: disabled / glb / unknown → null", I.mirrorAnimOf(DB, "as_off_anim") === null && I.mirrorAnimOf(DB, "as_glb_anim") === null && I.mirrorAnimOf(DB, "as_nope") === null && I.mirrorAnimOf(DB, "hello") === null);

  const list = [...I.playMirrorList(DB).keys()].sort();
  check("playMirrorList: mouse + life + work → 3 unique mirrors", JSON.stringify(list) === JSON.stringify(["as_pa_flair", "as_pl_ual_dance_loop", "as_pl_vu_dance"]), JSON.stringify(list));
  const offDb = { ...DB, mouse: { on: false, near: "lib_vu_dance", shake: "lib_ual_dance_loop" }, life: { on: false, morning: "lib_vu_dance" }, work: { on: false, anims: { browser: "lib_vu_dance" } } };
  check("playMirrorList: выключенные разделы не добавляют зеркал", I.playMirrorList(offDb).size === 0);
  const rows = I.playMirrorToml(DB, MIN_PACK);
  const s = rows.join("\n");
  check("playMirrorToml: клип и состояние as_pl_vu_dance (loop=false, один раз→idle)", /name = "as_plc_vu_dance"/.test(s) && /file = "clips\/anim-studio-plus\/as_plc_vu_dance.glb"/.test(s) && /\[states\.as_pl_vu_dance\]\nclip = "as_plc_vu_dance"\nloop = false/.test(s) && /on = "clip_finished"\nto = "idle"/.test(s) && /on = "dragged"\nto = "drag"/.test(s));
  check("playMirrorToml: своя as_pa_flair → as_pac_flair.vrma", /name = "as_pac_flair"/.test(s) && /file = "clips\/anim-studio-plus\/as_pac_flair.vrma"/.test(s) && /\[states\.as_pa_flair\]/.test(s));
  const fake = I.playMirrorToml({ ...DB, life: { on: true, morning: "as_nope" }, mouse: { on: false }, work: { on: false } }, MIN_PACK);
  check("playMirrorToml: неизвестная/выключенная анимация не даёт строк", fake.length === 0);
}

// ── 4. Работа: стандартная анимация работы (dance_work) и своя анимация на вид работы ──
{
  const kinds = ["browser", "files", "app", "music", "video", "code"];
  const base = I.workToml(kinds, MIN_PACK).rows.join("\n");
  check("workToml без db: стандартная анимация работы dance_work для as_work и всех видов", /\[states\.as_work\]\nclip = "dance_work"/.test(base) && kinds.every((k) => new RegExp(`\\[states\\.as_work_${k}\\]\\nclip = "dance_work"`).test(base)), base.match(/\[states\.as_work_[a-z]+\]\nclip = "[^"]+"/g)?.join('; '));
  const noDw = MIN_PACK.replace(/\[\[clips\]\]\nname = "dance_work"[\s\S]*?\n\n/, "");
  const nd = I.workToml(kinds, noDw).rows.join("\n");
  check("workToml: в наборе нет клипа dance_work → запасная стойка idle_breathe", /\[states\.as_work_browser\]\nclip = "idle_breathe"/.test(nd) && /\[states\.as_work\]\nclip = "idle_breathe"/.test(nd));
  check("workToml: переходы по action_start и из dance_work / dance_work_fast (если есть в наборе)", /\[\[states\.idle\.transitions\]\]\non = "action_start"\nto = "as_work"/.test(base) && /\[\[states\.dance_work\.transitions\]\]\non = "action_start"\nto = "as_work"/.test(base) && /\[\[states\.dance_work_fast\.transitions\]\]\non = "action_start"\nto = "as_work"/.test(base));
  const dbWork = { ...DB };
  const rows = I.workToml(kinds, MIN_PACK, dbWork).rows;
  const s = rows.join("\n");
  check("workToml: default → as_pac_flair для as_work и видов без своей", /\[states\.as_work\]\nclip = "as_pac_flair"/.test(s) && /\[states\.as_work_files\]\nclip = "as_pac_flair"/.test(s) && /\[states\.as_work_code\]\nclip = "as_pac_flair"/.test(s));
  check("workToml: browser → as_plc_vu_dance (свой выбор важнее default)", /\[states\.as_work_browser\]\nclip = "as_plc_vu_dance"/.test(s));
  check("workToml: loop = true и переходы action_end/idle_timeout/dragged сохранены", /\[states\.as_work_browser\]\nclip = "as_plc_vu_dance"\nloop = true/.test(s) && /on = "action_end"\nto = "idle"/.test(s) && /on = "idle_timeout"\nto = "idle"/.test(s) && /on = "dragged"\nto = "drag"/.test(s));
  check("workToml: эффекты-окна as_work_* и hub-клавиатура на месте", /\[effects\.as_work_browser\]/.test(s) && /prop = "as_work_browser"/.test(s) && /pet_states = \["as_work_browser"\]/.test(s) && /\[effects\.as_work_keys\]/.test(s));
  check("workToml: у [effects.as_work_keys] with = окна работы (проверка ▶ в интеракции none показывает окно)", /\[effects\.as_work_keys\]\nwith = \["as_work_browser", "as_work_files", "as_work_app", "as_work_music", "as_work_video", "as_work_code"\]\nkind = "contacts"/.test(base), (base.match(/\[effects\.as_work_keys\][^\n]*\n[^\n]*/) || [''])[0].replace(/\n/g, ' | '));
  check("workToml: в with у as_work_keys только включённые виды работы", /\[effects\.as_work_keys\]\nwith = \["as_work_browser", "as_work_video"\]\n/.test(I.workToml(["browser", "video"], MIN_PACK).rows.join("\n")));
  const dbNo = { ...DB, work: { on: true, kinds: DB.work.kinds, anims: { browser: "lib_off" } } };
  check("workToml: выключенный/неизвестный выбор игнорируется → стандартная dance_work", /\[states\.as_work_browser\]\nclip = "dance_work"/.test(I.workToml(kinds, MIN_PACK, dbNo).rows.join("\n")));
  const cw = I.cleanWork({ anims: { browser: "lib_vu_dance", bad: "x", files: "" } });
  check("cleanWork: anims — только известные виды и непустые значения", JSON.stringify(cw.anims) === JSON.stringify({ browser: "lib_vu_dance" }), JSON.stringify(cw.anims));
  check("cleanWork: без anims → {}", JSON.stringify(I.cleanWork({ on: true }).anims) === "{}" && JSON.stringify(I.cleanWork({ anims: "oops" }).anims) === "{}");
}

// ── 5. withBaseFx: зеркала и работа попадают в FX-блок, hub не ломается ──
{
  const out = I.withBaseFx(MIN_PACK, [], "", {}, ["browser"], false, DB);
  check("withBaseFx: возвращает pack с FX-блоком", /Anim Studio/.test(out) && /end of Anim Studio/.test(out));
  check("withBaseFx: в блоке есть зеркала as_pl_vu_dance / as_pa_flair", /\[states\.as_pl_vu_dance\]/.test(out) && /\[states\.as_pa_flair\]/.test(out));
  check("withBaseFx: в блоке есть as_work_browser с выбранным клипом as_plc_vu_dance", /\[states\.as_work_browser\]\nclip = "as_plc_vu_dance"/.test(out));
  check("withBaseFx: hub-эффект as_work_keys выбран для [interactions.none]", /\[interactions\.none\]\nclip = "as_work_keys"/.test(out) && /\[effects\.as_work_keys\]/.test(out));
  const off = { ...DB, mouse: { on: false }, life: { on: false }, work: { on: false, anims: {} } };
  const out2 = I.withBaseFx(MIN_PACK, [], "", {}, [], false, off);
  check("withBaseFx: без зеркал и без работы возвращает пустую строку (набор не меняется)", out2 === "");
  const out3 = I.withBaseFx(MIN_PACK, [], "", {}, ["browser"], false, off);
  check("withBaseFx: только работа (без зеркал) — as_work_browser и as_work = dance_work", /\[states\.as_work_browser\]\nclip = "dance_work"/.test(out3) && /\[states\.as_work\]\nclip = "dance_work"/.test(out3));
  const out4 = I.withBaseFx(MIN_PACK, [], "", { walks: [], peek: { builtin: true, secs: 4 } }, ["browser"], false, off);
  check("withBaseFx: as_peek у правого края и возврат через greet в блоке", /\[states\.as_peek\.screen\]\nedge = "right"/.test(out4) && /when = \["state_secs >= 4"\]\nto = "greet"/.test(out4) && /\[states\.as_peek_leave\]\nclip = "portal_disappear"/.test(out4));
}

console.log(`\n${passed} passed, ${failed} failed`);
if (failed) process.exit(1);
console.log("ALL BACKEND TESTS PASSED");
