// Юнит-тесты «Работы» (dist/index.js → internals): классификация вида работы по инструменту
// и его аргументам, переходы workToml (в том числе из ponder и библиотечных состояний),
// проверка наличия состояния в надетом наборе, разбор строк лога (workLine/workChunk) и
// выбор состояния-подсказки для анимации работы. Пишет только во временную копию и удаляет её.
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const I = require(path.join(__dirname, "..", "dist", "index.js")).internals;

let passed = 0, failed = 0;
function check(name, cond, info) {
  if (cond) { passed++; console.log("PASS " + name + (info ? " — " + info : "")); }
  else { failed++; console.log("FAIL " + name + (info ? " — " + info : "")); }
}

const WORK_KINDS = ["browser", "files", "app", "music", "video", "code"];

// Синтетический надетый набор: как у пользовательского набора с клавиатурой и typing-хабом.
const PACK = `[animpack]
kind = "vrm"
name = "Worn Test Pack"
uid = "local:worn-test"

[[clips]]
name = "idle_breathe"
file = "clips/idle.fbx"
[[clips]]
name = "dance_work"
file = "builtin:test/dance_work.fbx"
[[clips]]
name = "dance_work_fast"
file = "builtin:test/dance_work_fast.fbx"

[states.idle]
clip = "idle_breathe"
loop = true

[states.ponder]
clip = "think_loop"
loop = true

[states.drag]
clip = "idle_breathe"

[states.as_lib_ual_dance_loop]
clip = "as_lib_ual_dance_loop"
loop = true

[states.dance_work]
clip = "dance_work"
loop = true

[states.dance_work_fast]
clip = "dance_work_fast"
loop = true

[[props]]
name = "holo_keyboard"
file = "builtin:nayu-anims/holo_keyboard.glb"

[effects.typing]
kind = "contacts"
prop = "holo_keyboard"
pet_states = ["idle"]

[interactions.none]
[[interactions.none.transitions]]
on = "action_start"
to = "typing"

[interactions.typing]
clip = "typing"
`;

const WORK_ROWS = I.workToml(WORK_KINDS, PACK).rows.join("\n");
const PACK_WORK = PACK + "\n" + WORK_ROWS + "\n";
const PACK_SHRUG = PACK_WORK + "\n[states.shrug]\nclip = \"shrug\"\n";

const mkDb = (over = {}) => ({
  work: {
    on: true,
    kinds: Object.fromEntries(WORK_KINDS.map((k) => [k, true])),
    anims: {},
    ...over
  }
});
const newW = () => ({ state: "", kind: "", pending: "", failed: false, active: false, carry: "" });
const line = (s) => "2026-12-26T07:00:00.000000Z  INFO " + s;
const TOOL = (tool, args) => line(`Astra::ai::tools: 3422: Executing tool: ${tool} with args: ${JSON.stringify(args)}`);
const ANIM = (ev, from, to, extra) => line(`process: 189: [avatar:stderr] [anim] ${ev} : ${from} -> ${to}${extra || ""}`);
const WARN = (tool) => line(`Astra::ai::tools: 3422: ${tool} failed: boom`).replace("  INFO ", "  WARN ");
const runLine = (w, l, db, pack) => I.workLine(w, l, db, pack === undefined ? PACK_WORK : pack);

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "asp-work-test-"));
try {
  // ── 1. Классификатор вида работы: shell-команды ────────────────────────────────────────────
  const shell = (command) => I.workKindOf("run_command", JSON.stringify({ command }));
  const shellCases = [
    ['Start-Process "https://www.youtube.com"', "video", "YouTube в Start-Process → video"],
    ['explorer.exe /select,"F:\\Astra\\anim-library\\Sameko_Saba.vrm"', "files", "explorer с .vrm → files"],
    ['python "F:\\Astra\\anim-library\\dl_qwen.py"', "code", "python script.py → code"],
    ["git init 'F:\\Astra\\anim-library'", "code", "git → code"],
    ["cd F:\\Astra\\anim-studio-plus; git status --short; Get-ChildItem F:\\Astra\\anim-studio-plus\\dist", "code", "cd+git+Get-ChildItem → code"],
    ["Get-ChildItem F:\\Astra\\anim-studio-plus\\dist", "files", "Get-ChildItem → files"],
    ['Invoke-WebRequest -Uri "https://lmstudio.ai/docs" -OutFile page.html', "browser", "Invoke-WebRequest URL (даже с .html) → browser"],
    ["Get-Content F:\\Astra\\logs\\daemon.log", "files", "Get-Content → files"],
    ["curl.exe -L https://huggingface.co/x/resolve/main/a.gguf", "browser", "curl URL → browser"],
    ["yt-dlp https://www.youtube.com/watch?v=1", "video", "yt-dlp → video"],
    ['Start-Process "https://music.yandex.ru/album/1"', "music", "music.yandex URL → music"],
    ['Start-Process "https://github.com/x/y"', "code", "github URL → code"],
    ['Start-Process "notepad.exe"', "app", "обычная программа → app"],
    ["Get-ChildItem C:\\a\\b.mkv", "video", "видеофайл → video"],
    ["Get-Content C:\\a\\song.mp3", "music", "аудиофайл → music"],
    ["Start-Process spotify", "music", "spotify → music"],
    ["Get-ChildItem F:\\Astra\\x\\notes.txt", "files", "текстовый файл → files"]
  ];
  for (const [cmd, want, title] of shellCases) {
    const got = shell(cmd);
    check(`workKindOf: ${title}`, got === want, got);
  }
  check("workKindOf: вложенный JSON arguments → code",
    I.workKindOf("run_command", JSON.stringify({ id: "run_command", arguments: { command: "cd F:\\Astra\\x && npm test" } })) === "code");
  check("workKindOf: обрезанные аргументы «(+N more characters, not logged)» → files",
    I.workKindOf("run_command", '{"command":"Get-ChildItem F:\\\\Astra\\\\anim-studio-plus\\\\dist\\u2026 (+120 more characters, not logged)') === "files");
  check("workKindOf: экранированный JSON внутри строки → video",
    I.workKindOf("run_command", JSON.stringify({ command: 'powershell -c "Start-Process \\"https://youtu.be/abc\\""' })) === "video");
  check("workKindOf: пустые аргументы shell → app", I.workKindOf("run_command", "") === "app");

  // ── 2. Классификатор: обычные инструменты, сайты, файлы, программы, пространства имён ───────
  const toolCases = [
    ["open_url", { url: "https://youtu.be/abc" }, "video", "open_url youtu.be → video"],
    ["open_url", { url: "https://github.com/x/y" }, "code", "open_url github → code"],
    ["open_url", { url: "https://music.yandex.ru/album/1" }, "music", "open_url music.yandex → music"],
    ["page_fetch", { url: "https://habr.com/ru/articles/1/" }, "code", "page_fetch habr → code"],
    ["page_fetch", { url: "https://example.com/page" }, "browser", "page_fetch обычный сайт → browser"],
    ["web_search", { query: "youtube video" }, "browser", "web_search → browser"],
    ["open_file", { path: "C:\\a\\b.mp4" }, "video", "open_file .mp4 → video"],
    ["open_file", { path: "C:\\a\\b.mp3" }, "music", "open_file .mp3 → music"],
    ["open_file", { path: "C:\\a\\b.py" }, "code", "open_file .py → code"],
    ["open_file", { path: "C:\\a\\b.pdf" }, "files", "open_file .pdf → files"],
    ["plugin__x__play_music", { q: "jazz" }, "music", "plugin__x__play_music → music"],
    ["core:read_file", { path: "C:\\a\\b.md" }, "files", "core:read_file .md → files"],
    ["mcp:server:open_url", { url: "https://youtu.be/1" }, "video", "mcp:server:open_url → video"],
    ["get_now_playing", {}, "music", "get_now_playing → music"],
    ["launch_app", { name: "Visual Studio Code" }, "code", "launch_app VS Code → code"],
    ["launch_app", { name: "explorer" }, "files", "launch_app explorer → files"],
    ["launch_application", { name: "VLC media player" }, "video", "launch_application VLC → video"],
    ["launch_app", { name: "Spotify" }, "music", "launch_app Spotify → music"],
    ["launch_app", { name: "Какое-то приложение" }, "app", "launch_app неизвестная программа → app"],
    ["mystery_tool", {}, "app", "неизвестный инструмент → app"]
  ];
  for (const [tool, args, want, title] of toolCases) {
    const got = I.workKindOf(tool, JSON.stringify(args));
    check(`workKindOf: ${title}`, got === want, got);
  }

  // ── 3. workHub / workToml: переходы из ponder, библиотечных и обычных состояний ─────────────
  check("workHub: хаб через action_start → typing", I.workHub(PACK) === "typing");
  check("workHub: запасной вариант clip прямо в [interactions.none]",
    I.workHub('[interactions.none]\nclip = "hub_direct"\n') === "hub_direct");
  check("workToml: переход action_start из ponder → as_work",
    /\[\[states\.ponder\.transitions\]\]\non = "action_start"\nto = "as_work"/.test(WORK_ROWS));
  check("workToml: переход action_start из библиотечного as_lib_* → as_work",
    /\[\[states\.as_lib_ual_dance_loop\.transitions\]\]\non = "action_start"\nto = "as_work"/.test(WORK_ROWS));
  check("workToml: переходы из idle / dance_work / dance_work_fast сохранены",
    /\[\[states\.idle\.transitions\]\]\non = "action_start"\nto = "as_work"/.test(WORK_ROWS) &&
    /\[\[states\.dance_work\.transitions\]\]\non = "action_start"\nto = "as_work"/.test(WORK_ROWS) &&
    /\[\[states\.dance_work_fast\.transitions\]\]\non = "action_start"\nto = "as_work"/.test(WORK_ROWS));
  check("workToml: состояний, которых нет в наборе, в переходах нет",
    !/\[\[states\.glance\.transitions\]\]/.test(WORK_ROWS) && !/\[\[states\.sit\.transitions\]\]/.test(WORK_ROWS));
  check("workToml: as_work и все виды — на dance_work",
    /\[states\.as_work\]\nclip = "dance_work"/.test(WORK_ROWS) &&
    WORK_KINDS.every((k) => new RegExp(`\\[states\\.as_work_${k}\\]\\nclip = "dance_work"`).test(WORK_ROWS)));

  // ── 4. workStateAvailable / workCueTarget: подсказка только для существующего состояния ─────
  check("workStateAvailable: до записи блока as_work_* в наборе нет",
    I.workStateAvailable("as_work_browser", PACK) === false && I.workStateAvailable("as_work", PACK) === false);
  check("workCueTarget: отсутствующее состояние → \"\" (встроенный набор не трогаем)",
    I.workCueTarget("as_work_browser", PACK) === "" && I.workCueTarget("stretch", PACK) === "");
  check("workStateAvailable: после workToml состояния as_work / as_work_<kind> есть",
    I.workStateAvailable("as_work", PACK_WORK) && WORK_KINDS.every((k) => I.workStateAvailable("as_work_" + k, PACK_WORK)));
  check("workCueTarget: существующее состояние возвращается как есть",
    I.workCueTarget("as_work_video", PACK_WORK) === "as_work_video" && I.workCueTarget("  as_work_files  ", PACK_WORK) === "as_work_files");
  check("workCueTarget: shrug только если он есть в наборе",
    I.workCueTarget("shrug", PACK_WORK) === "" && I.workCueTarget("shrug", PACK_SHRUG) === "shrug");
  check("workStateAvailable: пустой текст и CRLF",
    I.workStateAvailable("as_work", "") === false &&
    I.workStateAvailable("as_work", '[states.as_work]\r\nclip = "x"\r\n') === true);

  const tmpPack = path.join(tmp, "animpack.toml");
  fs.writeFileSync(tmpPack, PACK_WORK, "utf8");
  const tmpText = fs.readFileSync(tmpPack, "utf8");
  check("временная копия набора: as_work_code доступен, stretch нет",
    I.workCueTarget("as_work_code", tmpText) === "as_work_code" && I.workCueTarget("stretch", tmpText) === "");

  // ── 5. workLine: action_start из idle → инструмент → подсказка as_work_<kind> ──────────────
  {
    const w = newW(), db = mkDb();
    const out = [];
    out.push(...runLine(w, ANIM("action_start", "idle", "as_work", " [graph: action_start->as_work]"), db));
    check("workLine: action_start сам по себе не шлёт подсказку", out.length === 0 && w.active === true && w.state === "as_work");
    out.push(...runLine(w, TOOL("run_command", { command: 'Start-Process "https://www.youtube.com"' }), db));
    check("workLine: YouTube-команда → as_work_video", out.join(",") === "as_work_video" && w.kind === "video" && w.state === "as_work_video", out.join(","));
    out.push(...runLine(w, TOOL("open_url", { url: "https://example.com" }), db));
    check("workLine: смена инструмента в том же ходу → as_work_browser", out.join(",") === "as_work_video,as_work_browser" && w.kind === "browser", out.join(","));
    out.push(...runLine(w, TOOL("open_url", { url: "https://example.org" }), db));
    check("workLine: тот же вид повторно не шлётся", out.join(",") === "as_work_video,as_work_browser", out.join(","));
    out.push(...runLine(w, ANIM("action_end", "idle", "idle", " [graph: action_end->idle]"), db));
    check("workLine: action_end сбрасывает вид и ожидание", out.length === 2 && w.active === false && w.kind === "" && w.pending === "");
  }

  // ── 6. workLine: из ponder (движок остаётся в ponder, но подсказка обязана уйти) ───────────
  {
    const w = newW(), db = mkDb();
    const out = [];
    out.push(...runLine(w, ANIM("action_start", "ponder", "ponder", " [graph: action_start->as_work] [no edge]"), db));
    out.push(...runLine(w, TOOL("open_file", { path: "C:\\docs\\report.pdf" }), db));
    check("workLine: ponder → ponder, инструмент open_file .pdf → as_work_files",
      out.join(",") === "as_work_files" && w.state === "as_work_files" && w.kind === "files", out.join(","));
  }
  // порядок строк в логе может быть обратным (сначала инструмент, потом action_start)
  {
    const w = newW(), db = mkDb();
    const out = [];
    out.push(...runLine(w, TOOL("open_url", { url: "https://github.com/x/y" }), db));
    check("workLine: инструмент до action_start — подсказки ещё нет", out.length === 0 && w.pending === "code" && w.active === false);
    out.push(...runLine(w, ANIM("action_start", "ponder", "ponder", " [graph: action_start->as_work]"), db));
    check("workLine: action_start не теряет ожидание → as_work_code", out.join(",") === "as_work_code" && w.kind === "code", out.join(","));
  }

  // ── 7. workLine: выключенный вид, ошибка и shrug, состояние отсутствует в наборе ───────────
  {
    const w = newW(), db = mkDb({ kinds: { browser: true, files: true, app: true, music: true, video: false, code: true } });
    runLine(w, ANIM("action_start", "idle", "as_work"), db);
    const a = runLine(w, TOOL("run_command", { command: 'Start-Process "https://www.youtube.com"' }), db);
    check("workLine: выключенный вид video не запускает подсказку", a.length === 0 && w.pending === "" && w.kind === "");
    const b = runLine(w, TOOL("open_file", { path: "C:\\a\\b.pdf" }), db);
    check("workLine: включённый files после выключенного video → as_work_files", b.join(",") === "as_work_files", b.join(","));
  }
  {
    const w = newW(), db = mkDb();
    const out = [];
    runLine(w, ANIM("action_start", "idle", "as_work"), db, PACK_SHRUG);
    out.push(...runLine(w, TOOL("run_command", { command: 'python "F:\\x\\dl.py"' }), db, PACK_SHRUG));
    out.push(...runLine(w, WARN("run_command"), db, PACK_SHRUG));
    out.push(...runLine(w, ANIM("action_end", "as_work_code", "idle"), db, PACK_SHRUG));
    check("workLine: ошибка работы → shrug, если состояние есть в наборе", out.join(",") === "as_work_code,shrug", out.join(","));
    const w2 = newW();
    const out2 = [];
    runLine(w2, ANIM("action_start", "idle", "as_work"), db);
    out2.push(...runLine(w2, TOOL("run_command", { command: 'python "F:\\x\\dl.py"' }), db));
    out2.push(...runLine(w2, WARN("run_command"), db));
    out2.push(...runLine(w2, ANIM("action_end", "as_work_code", "idle"), db));
    check("workLine: ошибка работы без shrug в наборе → без подсказки (нет CUE_STATE_UNKNOWN)", out2.join(",") === "as_work_code", out2.join(","));
    const w3 = newW();
    runLine(w3, ANIM("action_start", "idle", "idle"), db);
    runLine(w3, WARN("run_command"), db);
    const o3 = runLine(w3, ANIM("action_end", "idle", "idle"), db);
    check("workLine: ошибка вне работы → shrug не шлётся", o3.length === 0, o3.join(","));
  }
  {
    const w = newW(), db = mkDb();
    const out = [];
    runLine(w, ANIM("action_start", "ponder", "ponder"), db);
    out.push(...runLine(w, TOOL("open_url", { url: "https://youtu.be/1" }), db, PACK));
    check("workLine: в надетом наборе нет as_work_* → подсказка не шлётся, вид не отмечен",
      out.length === 0 && w.kind === "" && w.pending === "video", out.join(","));
  }

  // ── 8. workChunk: склейка строк, произвольные границы чанков, CRLF, сброс carry ─────────────
  {
    const db = mkDb();
    const log = [
      ANIM("action_start", "ponder", "ponder", " [graph: action_start->as_work]"),
      TOOL("run_command", { command: 'Start-Process "https://www.youtube.com"' }),
      TOOL("open_file", { path: "C:\\a\\b.py" }),
      TOOL("open_url", { url: "https://example.com/page" }),
      ANIM("action_end", "idle", "idle")
    ].join("\r\n") + "\r\n";
    const expected = "as_work_video,as_work_code,as_work_browser";
    let allSame = true;
    for (const step of [1, 2, 3, 7, 13, 64, 4096]) {
      const w = newW();
      let got = [];
      for (let i = 0; i < log.length; i += step)
        got = got.concat(I.workChunk(w, log.slice(i, i + step), db, PACK_WORK));
      if (got.join(",") !== expected) { allSame = false; console.log("  step", step, "→", got.join(",")); }
    }
    check("workChunk: CRLF и любые границы чанков → as_work_video, as_work_code, as_work_browser", allSame, expected);
    // незавершённая строка переносится в carry; длинный «хвост» без перевода строки отбрасывается
    const w = newW();
    runLine(w, ANIM("action_start", "idle", "as_work"), db);
    const got = [
      ...I.workChunk(w, 'Executing tool: open_file with args: {"path":"C:\\\\a\\\\b', db, PACK_WORK),
      ...I.workChunk(w, '.mp4"}\n', db, PACK_WORK)
    ];
    check("workChunk: разрезанная строка инструмента склеивается через carry", got.join(",") === "as_work_video", got.join(","));
    w.carry = "x".repeat(9000);
    I.workChunk(w, "y".repeat(100), db, PACK_WORK);
    check("workChunk: слишком длинный незавершённый хвост сбрасывается", w.carry === "", String(w.carry.length));
    const w2 = newW();
    const outs = I.workChunk(w2, "no newline at all", db, PACK_WORK);
    check("workChunk: без перевода строки строка ждёт следующего чанка", outs.length === 0 && w2.carry === "no newline at all");
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
check("временная копия удалена (реальные файлы не изменялись)", !fs.existsSync(tmp));

console.log(`\n${passed} passed, ${failed} failed`);
if (failed) {
  console.log("WORK TESTS FAILED");
  process.exit(1);
}
console.log("ALL WORK TESTS PASSED");
