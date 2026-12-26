// Стикеры аватара для Telegram: выбор поз и подписей, съёмка с прозрачным фоном.
// Подключается раньше app.js и использует его глобальные call / esc / toast / lang.
const STK_I18N = {
  ru: {
    title: "Стикеры из аватара",
    hint: "Аватар встаёт в позу, плагин снимает его с прозрачным фоном — получается набор стикеров 512×512 для Telegram. Аватар должен быть на экране.",
    open: "Открыть окно стикеров", poses: "Позы для съёмки", own: "Свои анимации", lib: "Клипы «Библиотеки Animation»", builtin: "Встроенные позы",
    crop: "Кадр", crops: { full: "во весь рост", waist: "по пояс", face: "лицо" },
    hold: "Снимать через, сек", holdHint: "через сколько после начала позы делать снимок: короткие позы (привет) — 0.6–1, долгие — больше",
    text: "Подпись", emoji: "Эмодзи", other: "Своя поза (имя состояния)", add: "Добавить", remove: "Убрать позу",
    go: "Сделать стикеры", going: (a, b) => `Снимаю ${a} из ${b}… не трогайте аватара`,
    done: (n) => `Готово: ${n} стикеров.`, folder: "Открыть папку", close: "Закрыть", none: "Выберите хотя бы одну позу.",
    builtIn: "У персонажа встроенный набор анимаций: доступны только встроенные позы. Свои и библиотечные позы требуют собственного набора персонажа (вкладка «Персонажи»).",
    builtInShort: "Сейчас у персонажа встроенный набор анимаций — свои и библиотечные позы для стикеров недоступны: движок умеет запускать командами только состояния её собственного набора.",
    tgTitle: "Как добавить в Telegram", tg: "1) Напишите боту @Stickers команду /newpack и дайте имя набору. 2) Отправьте первый PNG <b>файлом</b> (не как фото). 3) Отправьте эмодзи из файла emoji.txt в той же папке. 4) Повторите для остальных, в конце /publish.",
    stateErr: "Не получилось: ", saved: "Сохраняются в:", paused: "Пока идёт съёмка, «Контроллер Animation» и Companion Life не включают свои движения.",
    restoredOk: "Набор персонажа восстановлен байт-в-байт.", restoredBad: "Набор персонажа восстановлен с ошибкой:",
    restoreHint: "Свои и библиотечные позы на время съёмки временно добавляются в собственный набор персонажа (с бэкапом), затем набор возвращается байт-в-байт и аватар перезапускается в обычное состояние.",
    posesCount: (n) => `Выбрано поз: ${n}`, idleJob: "Съёмка ещё идёт…", lastDone: (n) => `Последняя съёмка: ${n} стикеров.`,
    noPoses: "Список поз пуст — откройте окно стикеров.",
  },
  en: {
    title: "Stickers of your avatar",
    hint: "The avatar strikes a pose and the plugin shoots it with a transparent background — a 512×512 sticker set for Telegram. The avatar must be on screen.",
    open: "Open the stickers window", poses: "Poses to shoot", own: "Your animations", lib: "Animation Library clips", builtin: "Built-in poses",
    crop: "Framing", crops: { full: "full figure", waist: "to the waist", face: "face" },
    hold: "Shoot after, s", holdHint: "how long after the pose starts to shoot: short poses (hello) 0.6–1, long ones more",
    text: "Caption", emoji: "Emoji", other: "Own pose (state name)", add: "Add", remove: "Remove pose",
    go: "Make stickers", going: (a, b) => `Shooting ${a} of ${b}… don't touch the avatar`,
    done: (n) => `Done: ${n} stickers.`, folder: "Open the folder", close: "Close", none: "Choose at least one pose.",
    builtIn: "The character uses a built-in animation pack: only built-in poses are available. Own and library poses need the character's own pack (“Characters” tab).",
    builtInShort: "The character currently uses a built-in animation pack — own and library sticker poses are unavailable: the engine only cues states of her own pack.",
    tgTitle: "Adding them to Telegram", tg: "1) Send /newpack to the @Stickers bot and name the set. 2) Send the first PNG <b>as a file</b> (not as a photo). 3) Send the emoji from emoji.txt in the same folder. 4) Repeat for the rest, then /publish.",
    stateErr: "It didn't work: ", saved: "Saved to:", paused: "While shooting, Animation Controller and Companion Life play none of their own moves.",
    restoredOk: "The character's pack is restored byte-for-byte.", restoredBad: "The character's pack failed to restore:",
    restoreHint: "Own and library poses are temporarily added to the character's own pack (with a backup) for the shoot, then the pack is restored byte-for-byte and the avatar restarts to its normal state.",
    posesCount: (n) => `Poses selected: ${n}`, idleJob: "Shooting is still running…", lastDone: (n) => `Last shoot: ${n} stickers.`,
    noPoses: "The pose list is empty — open the stickers window.",
  },
};
const SK = (k) => (STK_I18N[lang] || STK_I18N.ru)[k];
let stk = { open: false, states: null, rows: [], crop: "waist", hold: 0.9, job: null, imgs: {}, timer: null, more: "", other: "" };

function stkAllPoses() {
  const S = stk.states || { ideas: [], own: [], lib: [], builtIn: true, canPose: false };
  return {
    ideas: S.ideas || [],
    own: S.own || [],
    lib: S.lib || [],
    canPose: S.canPose !== false && !S.builtIn,
  };
}
function stkRowHtml(r, i) {
  return `<div class="stk-row">
    <div class="top">
      <input type="checkbox" ${r.on ? "checked" : ""} aria-label="${esc(r.title || r.state)}" onchange="stk.rows[${i}].on=this.checked;drawStickers()">
      <b title="${esc(r.state)}">${esc(r.title || r.state)}</b>
      <span class="pill">${esc((r.kind === "own" ? SK("own") : r.kind === "lib" ? SK("lib") : SK("builtin")).slice(0, 14))}</span>
      <button class="btn sm danger" title="${esc(SK("remove"))}" onclick="stk.rows.splice(${i},1);drawStickers()">✕</button>
    </div>
    <div class="muted small" style="font-family:ui-monospace,Consolas,monospace">${esc(r.state)}</div>
    <div class="fields">
      <input class="text" maxlength="24" value="${esc(r.text)}" placeholder="${esc(SK("text"))}" aria-label="${esc(SK("text"))}" onchange="stk.rows[${i}].text=this.value">
      <input class="text" style="width:62px!important" maxlength="8" value="${esc(r.emoji)}" placeholder="${esc(SK("emoji"))}" aria-label="${esc(SK("emoji"))}" onchange="stk.rows[${i}].emoji=this.value">
    </div>
  </div>`;
}
function stkJobBlock(J, compact) {
  const parts = [];
  if (J.state === "error") parts.push(`<div class="kp-err" style="margin-top:10px">${esc(SK("stateErr"))}${esc(J.error || "")}</div>`);
  if (J.state === "done") {
    parts.push(`<div class="kp-ok" style="margin-top:10px">${esc(SK("done")((J.files || []).length))} <button class="btn sm" style="margin-left:8px" onclick="call('openStickers')">${esc(SK("folder"))}</button></div>`);
    if (J.restored) {
      parts.push(J.restored.same
        ? `<div class="kp-ok" style="margin-top:6px">${esc(SK("restoredOk"))} <code class="inline">sha256:${esc(String(J.restored.sha256 || "").slice(0, 16))}…</code></div>`
        : `<div class="kp-err" style="margin-top:6px">${esc(SK("restoredBad"))} ${esc(J.restored.error || "")}</div>`);
    }
  }
  if (J.state === "running") parts.push(`<div class="kp-notice" style="margin-top:10px">${esc(SK("going")(Math.min((J.done || 0) + 1, J.total || 1), J.total || 1))}</div>`);
  if (!compact && (J.files || []).length) {
    parts.push(`<div class="stk-thumbs">${J.files.map((f) => `<figure><img alt="${esc(f.text || f.name)}" src="${stk.imgs[f.name] ? "data:image/png;base64," + stk.imgs[f.name] : ""}"><figcaption>${esc(f.emoji)} ${esc(f.text || f.name)}</figcaption></figure>`).join("")}</div>`);
  }
  return parts.join("");
}

function stickerCard() {
  const J = stk.job || {};
  const S = stkAllPoses();
  const running = J.state === "running";
  return `<section class="sec">
    <div class="sec-head"><h2>${esc(SK("title"))}</h2>${J.state === "done" ? `<span class="pill lib">${esc(SK("lastDone")((J.files || []).length))}</span>` : ""}${running ? `<span class="pill warn">${esc(SK("idleJob"))}</span>` : ""}</div>
    <div class="sec-hint">${esc(SK("hint"))}</div>
    ${stk.states && !S.canPose ? `<div class="kp-notice">${esc(SK("builtInShort"))}</div>` : ""}
    <div class="sec-hint">${esc(SK("restoreHint"))}</div>
    <button class="btn primary" onclick="openStickers()">${esc(SK("open"))}</button>
    ${running || J.state === "error" || J.state === "done" ? `<div style="margin-top:10px">${stkJobBlock(J, true)}</div>` : ""}
  </section>`;
}

async function openStickers() {
  stk.open = true;
  try {
    stk.states = await call("stickerStates");
    if (!stk.rows.length) stk.rows = (stk.states.ideas || []).slice(0, 6).map((x) => ({ ...x, kind: "builtin", text: x.text || "", emoji: x.emoji || "🙂", on: true }));
  } catch (e) { toast(String(e.message || e)); stk.open = false; return; }
  try { stk.job = await call("stickerJob"); } catch {}
  if (stk.job && stk.job.state === "running") startStkPolling();
  if (typeof renderView === "function") renderView();
  drawStickers();
}

function refreshStickers() {
  if (typeof call !== "function") return;
  call("stickerJob").then((j) => { stk.job = j; if (j && j.state === "running") startStkPolling(); renderView(); }).catch(() => {});
}

function closeStickers() {
  stk.open = false;
  drawStickers();
}
function addStickerRow() {
  const kindSel = document.getElementById("stkKind");
  const pick = document.getElementById("stkPick");
  const other = document.getElementById("stkOther");
  const kind = kindSel ? kindSel.value : "builtin";
  let state = pick ? pick.value : "";
  if (kind === "other") state = (other ? other.value : "").trim();
  if (!state) return;
  const S = stkAllPoses();
  let known = null;
  if (kind === "builtin") known = S.ideas.find((x) => x.state === state);
  else if (kind === "own") known = S.own.find((x) => x.state === state);
  else if (kind === "lib") known = S.lib.find((x) => x.state === state);
  if (stk.rows.some((r) => r.state === state)) { toast(SK("posesCount")(stk.rows.length)); return; }
  const row = known
    ? { state, title: known.title || state, kind, text: known.text || "", emoji: known.emoji || "🙂", on: true }
    : { state, title: state, kind: "other", text: "", emoji: "🙂", on: true };
  stk.rows.push(row);
  if (other) other.value = "";
  drawStickers();
}
function updateMoreList() {
  const kindSel = document.getElementById("stkKind");
  const pick = document.getElementById("stkPick");
  if (!kindSel || !pick) return;
  const kind = kindSel.value;
  const S = stkAllPoses();
  const list = kind === "builtin" ? S.ideas : kind === "own" ? S.own : kind === "lib" ? S.lib : [];
  pick.style.display = kind === "other" ? "none" : "";
  pick.innerHTML = list.filter((x) => !stk.rows.some((r) => r.state === x.state)).map((x) => `<option value="${esc(x.state)}">${esc(x.title || x.state)} — ${esc(x.state)}</option>`).join("") || `<option value="">—</option>`;
}

function drawStickers() {
  let box = document.getElementById("stkWin");
  if (!box) box = document.getElementById("stkWin");
  if (!box) return;
  if (!stk.open) { box.innerHTML = ""; renderView(); return; }
  const S = stkAllPoses(), J = stk.job || {}, run = J.state === "running";
  const canPose = S.canPose;
  const rowIdx = stk.rows.map((r, i) => [r, i]).filter(([r]) => r.kind !== "own" && r.kind !== "lib" || canPose);
  const kindOpts = [["builtin", SK("builtin")], ...(canPose ? [["own", SK("own")], ["lib", SK("lib")]] : []), ["other", SK("other")]];
  box.innerHTML = `<div class="kp-modal-bg" onmousedown="event.target===this&&closeStickers()">
    <div class="kp-modal wide" role="dialog" aria-modal="true" aria-label="${esc(SK("title"))}">
      <div class="mh"><div><h3>${esc(SK("title"))}</h3><div class="muted small">${esc(SK("posesCount")(stk.rows.filter((r) => r.on).length))} · ${esc(SK("hint"))}</div></div>
        <button class="btn sm" onclick="closeStickers()" aria-label="${esc(SK("close"))}">✕</button></div>
      ${S.canPose ? "" : `<div class="kp-notice">${esc(SK("builtIn"))}</div>`}
      <div class="muted" style="margin:10px 0 6px">${esc(SK("poses"))}</div>
      <div class="stk-grid">${stk.rows.map((r, i) => stkRowHtml(r, i)).join("") || `<div class="muted">${esc(SK("noPoses"))}</div>`}</div>
      <div class="toolbar" style="margin-top:10px">
        <select class="text" id="stkKind" onchange="updateMoreList()">${kindOpts.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join("")}</select>
        <select class="text" id="stkPick" style="min-width:200px"></select>
        <input class="text" id="stkOther" style="width:200px;display:none" placeholder="${esc(SK("other"))}" aria-label="${esc(SK("other"))}">
        <button class="btn sm primary" onclick="addStickerRow()">${esc(SK("add"))}</button>
      </div>
      <div class="opts" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line)">
        <label class="opt">${esc(SK("crop"))} <select class="text" onchange="stk.crop=this.value">${Object.entries(SK("crops")).map(([k, v]) => `<option value="${k}" ${k === stk.crop ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></label>
        <label class="opt" title="${esc(SK("holdHint"))}">${esc(SK("hold"))} <input class="text num" type="number" min="0.2" max="5" step="0.1" value="${stk.hold}" onchange="stk.hold=Number(this.value)||0.9"></label>
        <button class="btn primary" ${run ? "disabled" : ""} onclick="makeStickersNow()">${run ? esc(SK("going")(Math.min((J.done || 0) + 1, J.total || 1), J.total || 1)) : esc(SK("go"))}</button>
      </div>
      ${stkJobBlock(J, false)}
      <div class="muted" style="margin-top:10px">${esc(SK("saved"))} <code class="inline">${esc(J.folder || (stk.states && stk.states.folder) || "")}</code>
        <button class="btn sm" style="margin-left:8px" onclick="call('openStickers')">${esc(SK("folder"))}</button></div>
      <div class="muted" style="margin-top:6px">${esc(SK("paused"))}</div>
      <details class="det" style="margin-top:12px"><summary>${esc(SK("tgTitle"))}</summary><div class="muted" style="margin-top:6px">${SK("tg")}</div></details>
    </div></div>`;
  if (document.getElementById("stkKind")) { document.getElementById("stkKind").value = stk.more || "builtin"; updateMoreList(); }
  document.getElementById("stkOther").style.display = (document.getElementById("stkKind").value === "other") ? "" : "none";
}
function startStkPolling() {
  if (stk.timer) return;
  stk.timer = setInterval(pollStickers, 800);
}
async function makeStickersNow() {
  const items = stk.rows.filter((r) => r.on);
  if (!items.length) return toast(SK("none"));
  stk.imgs = {};
  try {
    const r = await call("makeStickers", { items: items.map((x) => ({ state: x.state, text: x.text || "", emoji: x.emoji || "🙂" })), crop: stk.crop, hold: Math.round(stk.hold * 1000) });
    if (r && r.busy) return toast(SK("idleJob"));
  } catch (e) { toast(String(e.message || e)); return; }
  stk.job = { state: "running", done: 0, total: items.length, files: [], folder: "", error: "" };
  startStkPolling();
  pollStickers();
}
async function pollStickers() {
  try {
    stk.job = await call("stickerJob");
    for (const f of stk.job.files || []) if (!stk.imgs[f.name]) {
      try { stk.imgs[f.name] = await call("stickerImage", { name: f.name }); } catch {}
    }
  } catch (e) { /* тихий опрос */ }
  if (!stk.job || stk.job.state !== "running") { clearInterval(stk.timer); stk.timer = null; }
  if (stk.open) drawStickers();
  if (typeof renderView === "function") renderView();
}
