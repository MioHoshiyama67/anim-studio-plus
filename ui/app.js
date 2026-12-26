// Контроллер Animation — вкладка плагина. Общается с бэкендом через window.astra.callBackend(method, params).
// Глобальные call / esc / toast / lang используются также в stickers.js (он подключается раньше).
const I18N = {
  ru: {
    tagline: "Свои анимации аватара, библиотека, танец под музыку и поведение",
    navAnims: "Анимации", navIdle: "От скуки", navDances: "Танцы под музыку", navBehavior: "Поведение",
    navChars: "Персонажи", navStickers: "Стикеры", navHelp: "Справка и команды",
    apply: "Применить", applying: "Применяю…", folder: "Папка", add: "Добавить анимацию",
    dirty: "Есть изменения — нажмите «Применить», аватар перезапустится на пару секунд.",
    applied: (r) => `Готово: набор «${r.pack}» загружен, ${r.clips} анимаций.`,
    problems: "Движок сообщил о проблемах:", timeout: "Аватар не ответил за 90 с — проверьте, что Astra запущена.",
    avatar: "Аватар", pack: "набор", attached: "привязан", notAttached: "не привязан", builtin: "встроенный набор",
    companionTitle: "Нужен напарник",
    search: "Поиск по названию, состоянию, пакету…", filterAll: "Все", filterOwn: "Свои", filterLib: "Библиотека",
    groupOwn: "Свои анимации", groupLib: "Библиотека Animation", packOther: "Без пакета",
    emptyOwn: "Своих анимаций пока нет", emptyOwnHint: "Нажмите «＋ Добавить» — подойдут .vrma, .fbx (Mixamo), .glb и Unity .anim. Анимации из «Библиотеки Animation» появятся здесь автоматически.",
    emptyLib: "Библиотечных клипов пока нет", emptyLibHint: "Включите клипы во вкладке «Библиотека Animation» — они появятся здесь с тем же управлением: скорость, плавность, «от скуки», темпы и показ.",
    emptySearch: "Ничего не найдено", emptySearchHint: "Измените запрос или сбросьте фильтры.",
    badgeOwn: "Своя", badgeLib: "Библиотека", badgeOff: "выключена", badgeIdle: "от скуки", badgeMusic: "под музыку",
    show: "▶ Показать", showing: "Показываю…", shown: "Аватар перезапущен и играет анимацию (вместо приветствия). Изменения применены.",
    edit: "✎ Редактор", settings: "Настроить", del: "Удалить", copyStateHint: "Нажмите, чтобы скопировать имя состояния",
    copied: "Скопировано", confirmDel: (t) => `Удалить анимацию «${t}»? Файл клипа тоже будет удалён.`,
    sec: "с", speed: "Скорость", speedHint: "0.25 — вчетверо медленнее, 2.0 — вдвое быстрее. Длительность пересчитывается сама.",
    presets: "Быстро:", presetSlow: "×0.5 медленнее", presetNorm: "×1 как есть", presetFast: "×1.5 быстрее",
    durationNow: (d) => `Длительность: ${d}`, durationFrom: (a, b) => `Длительность: ${a} → ${b}`, durationUnknown: "Длительность неизвестна",
    enabled: "Включена", idleOn: "Сама, от скуки", rare: "редко", sometimes: "иногда", often: "часто",
    music: "Под музыку", slow: "медленная", mid: "средняя", fast: "быстрая", fade: "Плавность (fade), с",
    inplace: "На месте", base: "В набор персонажа", baseHint: "Добавить состояние as_… в собственный набор персонажа: тогда его смогут запускать команды и триггеры Astra.",
    baseNone: "У персонажа встроенный набор — сначала сделайте свой набор во вкладке «Персонажи».",
    title: "Название", state: "Состояние", forWhom: "Кому", times: "Время суток",
    morning: "утро", day: "день", evening: "вечер", night: "ночь", anyTime: "в любое время",
    timesHint: "утро 5–12 · день 12–18 · вечер 18–24 · ночь 0–5. Когда наступает другая часть суток, аватар перезапускается сам, если минуту не трогать компьютер.",
    lastTime: "Хотя бы одна часть суток должна остаться",
    face: "Мимика", faceNone: "нет", happy: "радость", angry: "злость", sad: "грусть", relaxed: "спокойствие", surprised: "удивление",
    faceKeys: "по ключам редактора", faceKeysClear: "Сбросить ключи",
    fxLbl: "Значок", fxNone: "нет", fx_hearts: "💕 сердечки", fx_sparkle: "✨ искорки", fx_sweat: "💧 капля пота", fx_zzz: "💤 Z z z", fx_question: "❓ вопросики", fx_tears: "😢 слёзки", fx_notes: "🎵 ноты", fx_anger: "💢 злость",
    fxHint: "Значок и мимика видны, когда анимация играет сама: «Показать», поведение по времени суток, реакции на события. В случайных движениях от скуки и в танцах их нет. Значок работает у любых своих анимаций; нужен свой набор персонажа.",
    fxNoHub: "У персонажа встроенный набор — значок и мимику подключить некуда. Сделайте персонажу свой набор во вкладке «Персонажи».",
    fxCreate: "Создать значок…", fxCustom: "свой значок", fxLimit: "PNG или SVG до 256×256 и до 200 КБ. SVG переводится в PNG; картинка хранится в папке контроллера.",
    fxErrType: "Нужен файл PNG или SVG.", fxErrBig: "Файл больше 200 КБ — уменьшите картинку.", fxErrSvg: "SVG не подошёл: нужен обычный рисунок без скриптов и внешних ссылок.", fxErrSize: "Картинка больше 256×256 — уменьшите её.", fxDelete: "Удалить значок", fxUpload: "Своя картинка (PNG или SVG)",
    fingersLbl: "Пальцы", fingersStraight: "как в анимации", fingersHint: "Насколько согнуть пальцы к ладони поверх анимации (у Mixamo они часто прямые).",
    tempo: "Темп", tempoAuto: (n) => (n ? `авто: ${n} BPM` : "авто: не определён, 120 BPM"), tempoHint: "Темп, под который сделана анимация (BPM). Пусто — определённый автоматически. Если она вдвое быстрее или медленнее такта, поставьте вдвое больше или меньше.",
    loop: "Зациклить", src: "Источник", packLabel: "Пакет", category: "Категория",
    // ── От скуки ──
    idleTitle: "От скуки", idleHint: "Эти анимации аватар играет сам, когда стоит без дела. Отметить можно свои и библиотечные: галочка «от скуки» в «Библиотеке Animation» тоже добавляет клип сюда.",
    idleCount: (n) => `Отмечено: ${n}`, idleWeightSum: (w) => `Суммарный вес: ${w.toFixed(2)}`,
    idleWarn: "Пока ни одна анимация не отмечена — аватар не будет разыгрывать случайные позы сам. Добавьте анимации из списка ниже или отметьте «сама, от скуки» в «Библиотеке Animation».",
    idleAdd: "Добавить анимацию", idleAddBtn: "＋ Добавить", idleAddNone: "— все анимации уже отмечены —",
    idleRemove: "Убрать из «от скуки»", howOften: "Как часто", howLong: "Как долго",
    idleEveryTitle: "Как часто менять позу", idleEveryHint: "Движок сам выбирает вариант из [states.idle.variants] по весу и меняет его через случайный интервал reroll_secs (поддерживается движком Astra для [states.idle], проверено).",
    idleEveryAuto: "Как в наборе персонажа", idleEverySet: "Задать интервал, с", idleEveryOff: "Вернуть как в наборе",
    idleEveryRange: "от", idleEveryTo: "до", rareNote: "редко", oftenNote: "часто",
    idleDurationNote: (a, b) => `Длится: ${a} → ${b}`,
    idleDurLbl: "Длительность, с", fitBtn: "Подогнать под скуку", fitReset: "Сбросить подгонку", fitWorking: "Подгоняю…",
    fitRebuilt: "длительность — пересобранный клип", fitLoop: "цикл + скорость", fitSpeed: "только скорость",
    fitHint: "Без ИИ и токенов: проверяет цикл (loop) и совпадение первого и последнего кадра. Цикл — зацикливает и замедляет; одноразовый клип — пересобранная копия с удержанием последнего кадра (оригинал не тронут); одноразовый с чётким началом и концом — только скорость, с предупреждением.",
    // ── Танцы под музыку ──
    danceTitle: "Танцы под музыку", danceHint: "Выберите танцы, под какой темп музыки они играют, и как часто они меняются. Танцы из «Библиотеки Animation» тоже здесь: включите их сначала в библиотеке. После изменений нажмите «Применить».",
    danceOn: "Танцевать под музыку", danceOwn: "Свои танцы", danceLib: "Танцы из «Библиотеки Animation»",
    danceOwnEmpty: "Своих анимаций пока нет — добавьте их в разделе «Анимации».",
    danceLibEmpty: "В настройках контроллера пока нет танцев из библиотеки. Включите танец во вкладке «Библиотека Animation».",
    danceAllTempo: "Темп всем выбранным:", danceAllSpeed: "Скорость всем выбранным:",
    danceTempoHint: "Темп музыки, под который играет этот танец: медленная, средняя или быстрая.",
    danceEvery: "Как часто меняются:", danceEveryInterval: "через интервал", danceEveryTrack: "каждый трек",
    danceEveryHint: "«Каждый трек»: танец меняется, когда в плеере меняется песня; если плеер не сообщает название — по интервалу ниже.",
    danceNoTracks: "Плеер не сообщает название трека — переключение по интервалу.",
    danceLibOff: "не включён в библиотеке", danceSelected: (n) => `выбрано: ${n}`, danceSpeed: "скорость",
    danceSpeedNote: (s) => `×${Number(s).toFixed(2)}`, beat: "Танцы в такт музыке",
    beatHint: "Танец идёт в такт: под медленную, среднюю и быструю музыку каждый танец ускоряется или замедляется под её обычный темп и играется целиком, потом сменяется следующим.",
    smooth: "Плавные танцы", smoothHint: "Танцы сменяют друг друга плавно, без стойки ожидания между ними: из танцевальных состояний набора убираются «вход» и «выход» и добавляются плавный переход и смена танца по интервалу ниже.",
    to: "–", inPackShort: "в наборе персонажа", disabledShort: "выключена",
    // ── Поведение ──
    behWalk: "Прогулки", walkOn: "Иногда гуляет и выглядывает",
    walkHint: "Когда она стоит без дела (не сидит, не танцует), то иногда проходит немного вбок — окно плавно едет вместе с ней, — или выглядывает из-за правого края монитора. Походок может быть несколько — каждый раз берётся случайная. Выглядывание по умолчанию — встроенная Remind_peek из набора персонажа: она прячется в портал, появляется у правого края экрана, выглядывает с оглядкой, уходит за край и возвращается на прежнее место, прыжком появляясь в своём окне (как в напоминании). Своя анимация играет на месте, не сдвигая её. Нужны свой набор персонажа и команды Astra. После изменений — «Применить».",
    walkAnim: "Походки", walkAdd: "＋ походка", walkPeek: "Выглядывать (оглядывается)", walkNone: "— нет —", walkFlip: "наоборот",
    walkFlipHint: "Идёт не в ту сторону — отразить", walkEvery: "Раз в", walkMin: "мин", walkPace: "Скорость окна",
    walkPeekBuiltin: "Встроенная Remind_peek (из набора персонажа)", walkPeekSecs: "Выглядывать, с",
    walkPeekSecsHint: "Сколько секунд она выглядывает: встроенная Remind_peek держится у правого края ровно столько, а затем уходит за край и возвращается на место со своей анимацией появления; своя анимация тоже закончится не позже этого времени и играет на месте.",
    walkTest: "▶ Пройтись", peekTest: "▶ Выглянуть", walkNeedPack: "Прогулкам нужен свой набор персонажа: со встроенным они не работают.",
    walkFailed: (n) => `Не получилось: ${n}`, walkBuiltin: "Ходьба (встроенная, Quaternius)",
    walkPinned: "Она стоит на панели задач или сидит на краю окна — там окно держит сама Astra и сдвинуть его нельзя. Перетащите её мышкой повыше, в свободное место экрана.",
    behWork: "Работа", workOn: "Пока Astra выполняет задачу — работает, а не танцует",
    workHint: "Когда Astra что-то делает (ищет, открывает, читает файлы, включает музыку), она перестаёт танцевать и играть случайные анимации и работает: в руках голографическое окно под задачу, раскрашенное под её вид — видео розовое с роликами и кнопкой ▶, музыка — плеер с обложкой и эквалайзером, код — тёмный редактор, браузер — поиск, папки — файлы, программа — окно с плитками; пальцы нажимают на кнопки окна, а по умолчанию она делает свою стандартную рабочую анимацию (dance_work). Когда задача закончена — снова стоит, танцует под музыку. Нужен свой набор персонажа; после изменений — «Применить».",
    workKinds: { browser: "Браузер — поиск, ссылки", files: "Папки — файлы", app: "Окно программы — запуск, клики, команды", music: "Плеер — музыка", video: "Видео — YouTube, Twitch, плееры", code: "Код — GitHub, редакторы кода" },
    workAnim: "Анимация работы", workAnimDefaultLbl: "Для всех задач", workAnimAsDefault: "— как для всех задач —", workAnimStd: "Стандартная анимация работы (dance_work)",
    workAnimHint: "Что она делает, пока Astra выполняет задачу. По умолчанию — её стандартная анимация работы (та же, что при работе над задачей и кодом, dance_work) с голографическим окном в руках; можно выбрать свою или библиотечную анимацию для всех задач сразу или для каждого вида работы отдельно (она будет повторяться, пока идёт задача). После изменений — «Применить».",
    behMood: "Мышь и сон", mouseOn: "Реагирует на мышь",
    moodHint: "Задержите курсор на ней 1–2 секунды — сыграет выбранная анимация; тряхнёте мышью — оживится (не чаще раза в минуту). Подходят встроенные позы, свои анимации контроллера и клипы «Библиотеки Animation»: свои и библиотечные играют сразу, без перезапуска аватара (они заранее записываются в набор персонажа при «Применить»). Ночью, если долго ничего не трогать, зевает и засыпает стоя (Z z z над головой); тронете мышь или клавиатуру — проснётся и потянется.",
    mouseNear: "Курсор на ней", mouseShake: "Трясёшь мышью", mouseRandom: "— случайная: машет или короткая из набора —", lifeNone: "— ничего —", lifeOwn: "из набора персонажа", lifeMissing: "нет в наборе",
    mouseStatus: "Последняя реакция", mouseViaTemp: "играет (временная вставка в набор, набор восстановлен)", mouseViaDirect: "играет сразу",
    sleepOn: "Засыпает ночью", sleepFrom: "с", sleepTo: "до", sleepAfter: "если не трогать", sleepMin: "мин", sleepTest: "▶ Уснуть",
    behLife: "Время суток", lifeOn: "Поведение по времени суток", lifeVoice: "Говорить фразы",
    lifeVoiceHint: "Выключено — аватар молчит всегда: и сам по времени суток, и по кнопкам проверки. Включено — говорит только ваши фразы из полей ниже.",
    lifeHint: "Утром потягивается и здоровается, после долгого отсутствия машет, вечером иногда зевает, после полуночи зевает и намекает, что пора спать. В играх молчит. Анимация — состояние её набора, своя анимация контроллера или клип «Библиотеки Animation»: играет сразу, без перезапуска аватара. Фразы — только ваши: напишите текст для каждого случая; пустое поле — молчит.",
    lifeMorning: "Утро, первый раз за день", lifeBack: "Вернулся после 20+ минут", lifeEvening: "Вечер, после 22:00", lifeNight: "После полуночи", lifeTest: "▶",
    lifeStateLbl: "Анимация", lifePhraseLbl: "Фраза (пусто — молчит)", lifePhrasePh: "Что сказать в этот момент…", lifeSayNow: "Сказать сейчас",
    lifeVoiceOff: "Галочка «Говорить фразы» выключена — фраза не озвучена.", lifePhraseEmpty: "Текст фразы пустой — аватар молчит.", lifeSaid: (t) => `Сказано: «${t}»`, lifeNoState: "Такой анимации нет в наборе персонажа — выберите другую в списке.",
    cmdsOk: "Команды на месте — аватар будет реагировать и говорить.",
    cmdsMissing: "Чтобы аватар реагировал и говорил, нужны две команды Astra. Плагин может создать их сам.",
    cmdsRestart: "Команды записаны. Перезапустите Astra (значок в трее → Выход, затем откройте снова), чтобы она их подхватила. До перезапуска не меняйте команды в Astra — она перезапишет файл.",
    cmdsCreate: "Создать команды", cmdsCreated: (n) => `Создано команд: ${n}. Перезапустите Astra.`,
    behOutfit: "Наряд", outfitOn: "Менять наряд по времени суток и погоде",
    outfitHint: "Выберите, какой из её вариантов (персонажей) надевать. Погода важнее времени. Если переоденете её сами, ваш выбор останется до следующей смены времени суток или погоды.",
    outfitByTime: "По времени суток", outfitByWeather: "По погоде", outfitKeep: "— не менять —",
    outfitCity: "Город для погоды", outfitFind: "Найти", outfitFromAstra: "из настроек Astra", outfitNow: "сейчас", outfitNotFound: "Такой город не найден.",
    outfitRestart: "Переодевание — это перезапуск аватара: он ждёт, пока вы минуту не трогаете компьютер. Погода — Open-Meteo, туда уходят только координаты города.",
    wx_clear: "ясно", wx_cloud: "облачно", wx_rain: "дождь", wx_snow: "снег", wx_storm: "гроза", now: "сейчас",
    // ── Персонажи ──
    charsTitle: "Кто носит анимации контроллера", charsHint: "Отметьте персонажей — контроллер подключается к ним как дополнение, их собственный набор не меняется.",
    builtinWarn: "Сейчас надет встроенный персонаж — к нему нельзя подключить дополнение. В Astra → Модель → Персонажи нажмите «Добавить персонажа» (копия встроенного) и наденьте её, затем отметьте её здесь.",
    noChars: "Персонажей VRM не найдено. Создайте персонажа в Astra → Модель → Персонажи.", active: "сейчас надет",
    ownPackNeed: "У надетого персонажа встроенный набор анимаций Astra — в него нельзя добавить анимации, поэтому «В набор персонажа» серый. Контроллер может сделать ему свой набор: те же анимации, но в него можно добавлять свои.",
    ownPackBtn: "Сделать свой набор", ownPackDone: (n) => `Готово: у персонажа «${n}» свой набор. Нажмите «Применить» — аватар перезапустится с ним.`,
    copyTitle: "Все анимации от другого персонажа", copyFrom: "взять у", copyTo: "для", copyBtn: "Скопировать",
    copyHint: "Новому персонажу — весь набор другого: состояния, клипы, мимика, значки, работа, сон. Файлы не копируются, а связываются (место не тратится); прежний набор персонажа сохраняется в папке студии backups. Потом — «Применить».",
    copyDone: (p) => `Готово: у персонажа свой набор «${p}». Нажмите «Применить».`,
    // ── Справка ──
    helpTitle: "Как это работает", helpWhere: "Где взять анимации",
    helpHow: [
      "«Анимации» — свои файлы и клипы «Библиотеки Animation» в одном списке. Карточка открывает настройки: скорость, плавность, «от скуки», темпы, лицо и значок (в том числе свои значки PNG/SVG).",
      "«От скуки» — что аватар играет сам, когда стоит без дела. Вес варианта — как часто он выбирается; длительность — поле «Длительность, с» и кнопка «Подогнать под скуку» (без ИИ: цикл — зацикливание и скорость, одноразовый клип — пересобранная копия с удержанием последнего кадра); интервал смены — reroll_secs в [states.idle].",
      "«Танцы под музыку» — танец под темп (медленная, средняя, быстрая), скорость и частота смены; танцы библиотеки берутся из её настроек.",
      "«Поведение» — прогулки, работа за компьютером, реакция на мышь, сон, время суток (со своими фразами) и наряд.",
      "«Персонажи» — кто носит дополнение, свой набор персонажа и копирование анимаций другому персонажу.",
      "«Стикеры» — снимки аватара с прозрачным фоном 512×512 для Telegram: встроенные, свои и библиотечные позы.",
    ],
    helpSources: "Mixamo (FBX Binary, Without Skin, 30 fps), VRoid/BOOTH (VRMA), Quaternius Universal Animation Library (CC0, GLB). Файлы .vrma, .fbx, .glb и Unity .anim/.unitypackage.",
    helpLibTitle: "Нужны готовые анимации?",
    helpLibText: "Самый простой путь — установить «Библиотеку Animation» из Мастерской Astra: откройте Мастерская → Плагины, введите в поиск название и нажмите «Установить». Клипы библиотеки после установки сами появятся в разделе «Анимации».",
    helpLibOpen: "Открыть в Мастерской",
    helpLibCopy: "Скопировать название",
    helpLibName: "Библиотека Animation",
    helpRestart: "После изменений нажмите «Применить»: набор пересобирается из studio.json, аватар перезапускается на пару секунд.",
    // ── Импорт ──
    imp: "Добавить анимацию", impTitle: "Название", impPick: "Какие анимации взять из файла", impInplace: "Закрепить на месте (не уходит за край окна) — рекомендуется для танцев",
    impNotHuman: "В файле не найден человеческий скелет (Hips). Анимация может не подойти аватару.",
    impOk: "Добавить", cancel: "Отмена", added: (n) => `Добавлено: ${n}. Теперь выберите, когда играть, и нажмите «Применить».`,
    unsupported: "Этот файл не подходит: нужен .vrma, .fbx (Binary), .glb с анимациями или Humanoid-анимация Unity (.anim, .unitypackage).",
    impUnity: "Анимации Unity (Humanoid) переводятся в VRMA. Поза станет клипом на 3 секунды — длину и скорость можно поменять потом.",
    impPose: "поза", impHands: "только пальцы — жест рук", impAll: "все", impNone: "ни одной",
    impFace: "Мимика лица (FBX станет VRMA)", impFingers: "Расслабить пальцы", impTimes: "Когда играть (от скуки и под музыку)",
    ownPackWarn: "Нужен напарник", companionMissing: (h) => h,
  },
  en: {
    tagline: "Your own avatar animations, library, dancing to music and behaviour",
    navAnims: "Animations", navIdle: "When bored", navDances: "Dance to music", navBehavior: "Behaviour",
    navChars: "Characters", navStickers: "Stickers", navHelp: "Help & commands",
    apply: "Apply", applying: "Applying…", folder: "Folder", add: "Add animation",
    dirty: "There are changes — click “Apply”, the avatar restarts for a couple of seconds.",
    applied: (r) => `Done: pack “${r.pack}” loaded, ${r.clips} animations.`,
    problems: "The engine reported problems:", timeout: "The avatar did not answer in 90 s — check that Astra is running.",
    avatar: "Avatar", pack: "pack", attached: "attached", notAttached: "not attached", builtin: "built-in pack",
    companionTitle: "Companion needed",
    search: "Search by title, state, pack…", filterAll: "All", filterOwn: "Own", filterLib: "Library",
    groupOwn: "Own animations", groupLib: "Animation Library", packOther: "No pack",
    emptyOwn: "No animations of your own yet", emptyOwnHint: "Click “Add animation” — .vrma, .fbx (Mixamo), .glb and Unity .anim work. Clips from the Animation Library appear here automatically.",
    emptyLib: "No library clips yet", emptyLibHint: "Enable clips in the “Animation Library” tab — they appear here with the same controls: speed, fade, “when bored”, tempos and preview.",
    emptySearch: "Nothing found", emptySearchHint: "Change the query or reset the filters.",
    badgeOwn: "Own", badgeLib: "Library", badgeOff: "disabled", badgeIdle: "when bored", badgeMusic: "to music",
    show: "▶ Show", showing: "Showing…", shown: "The avatar restarted and plays the animation (instead of the greeting). Changes applied.",
    edit: "✎ Editor", settings: "Settings", del: "Delete", copyStateHint: "Click to copy the state name",
    copied: "Copied", confirmDel: (t) => `Delete animation “${t}”? The clip file will be deleted too.`,
    sec: "s", speed: "Speed", speedHint: "0.25 — four times slower, 2.0 — twice as fast. The duration is recalculated.",
    presets: "Quick:", presetSlow: "×0.5 slower", presetNorm: "×1 as is", presetFast: "×1.5 faster",
    durationNow: (d) => `Duration: ${d}`, durationFrom: (a, b) => `Duration: ${a} → ${b}`, durationUnknown: "Duration unknown",
    enabled: "Enabled", idleOn: "On her own, when bored", rare: "rare", sometimes: "sometimes", often: "often",
    music: "To music", slow: "slow", mid: "mid", fast: "fast", fade: "Smoothness (fade), s",
    inplace: "In place", base: "Into the character's pack", baseHint: "Add state as_… to the character's own pack so Astra commands and triggers can play it.",
    baseNone: "This character has a built-in pack — make its own pack in the “Characters” tab first.",
    title: "Title", state: "State", forWhom: "For", times: "Time of day",
    morning: "morning", day: "day", evening: "evening", night: "night", anyTime: "any time",
    timesHint: "morning 5–12 · day 12–18 · evening 18–24 · night 0–5. When another part of the day begins the avatar restarts by itself once you leave the computer alone for a minute.",
    lastTime: "At least one part of the day has to stay",
    face: "Face", faceNone: "none", happy: "happy", angry: "angry", sad: "sad", relaxed: "relaxed", surprised: "surprised",
    faceKeys: "by the editor’s keys", faceKeysClear: "Clear the keys",
    fxLbl: "Icon", fxNone: "none", fx_hearts: "💕 hearts", fx_sparkle: "✨ sparkles", fx_sweat: "💧 sweat drop", fx_zzz: "💤 Z z z", fx_question: "❓ question marks", fx_tears: "😢 tears", fx_notes: "🎵 notes", fx_anger: "💢 anger",
    fxHint: "The icon and face show while the animation plays as itself: “Show”, time-of-day behaviour, reactions to events. They don't show in random idle moves and dances. Icons work for any of your own animations; they need the character's own pack.",
    fxNoHub: "This character has a built-in pack — there is nowhere to attach an icon or a face. Make the character its own pack in the “Characters” tab.",
    fxCreate: "Create icon…", fxCustom: "custom icon", fxLimit: "PNG or SVG up to 256×256 and 200 KB. SVG is converted to PNG; the image is stored in the controller folder.",
    fxErrType: "A PNG or SVG file is needed.", fxErrBig: "The file is larger than 200 KB — make the image smaller.", fxErrSvg: "This SVG won't do: a plain drawing without scripts or external links is needed.", fxErrSize: "The image is larger than 256×256 — make it smaller.", fxDelete: "Delete icon", fxUpload: "Your image (PNG or SVG)",
    fingersLbl: "Fingers", fingersStraight: "as animated", fingersHint: "How far the fingers bend towards the palm on top of the animation.",
    tempo: "Tempo", tempoAuto: (n) => (n ? `auto: ${n} BPM` : "auto: not found, 120 BPM"), tempoHint: "The tempo the animation was made at (BPM). Empty: measured automatically.",
    loop: "Loop", src: "Source", packLabel: "Pack", category: "Category",
    idleTitle: "When bored", idleHint: "The avatar plays these animations by herself while idle. Mark your own and library clips: the “when bored” checkbox in the Animation Library adds clips here too.",
    idleCount: (n) => `Marked: ${n}`, idleWeightSum: (w) => `Total weight: ${w.toFixed(2)}`,
    idleWarn: "No animation is marked yet — the avatar will not play random poses by herself. Add animations below or tick “on her own, when bored” in the Animation Library.",
    idleAdd: "Add animation", idleAddBtn: "＋ Add", idleAddNone: "— all animations are marked —",
    idleRemove: "Remove from “when bored”", howOften: "How often", howLong: "How long",
    idleEveryTitle: "How often the pose changes", idleEveryHint: "The engine picks a variant from [states.idle.variants] by weight and changes it after a random reroll_secs interval (supported by the Astra engine for [states.idle]).",
    idleEveryAuto: "As in the character's pack", idleEverySet: "Set interval, s", idleEveryOff: "Back to the pack's own",
    idleEveryRange: "from", idleEveryTo: "to", rareNote: "rare", oftenNote: "often",
    idleDurationNote: (a, b) => `Lasts: ${a} → ${b}`,
    idleDurLbl: "Duration, s", fitBtn: "Fit to boredom", fitReset: "Reset fit", fitWorking: "Fitting…",
    fitRebuilt: "duration — rebuilt clip", fitLoop: "loop + speed", fitSpeed: "speed only",
    fitHint: "No AI, no tokens: checks the loop flag and whether the first and last frames match. A loop is looped and slowed; a one-shot clip becomes a rebuilt copy holding the last frame (the original stays untouched); a one-shot with a clear start and end gets speed only, with a warning.",
    danceTitle: "Dance to music", danceHint: "Pick dances, which music tempo they play to, and how often they change. Library dances are here too: enable them in the library first. Click Apply after changes.",
    danceOn: "Dance to music", danceOwn: "Own dances", danceLib: "Animation Library dances",
    danceOwnEmpty: "No animations of your own yet — add them in “Animations”.",
    danceLibEmpty: "There are no library dances in the settings yet. Enable a dance in the Animation Library tab.",
    danceAllTempo: "Tempo for all selected:", danceAllSpeed: "Speed for all selected:",
    danceTempoHint: "The music tempo this dance plays to: slow, mid or fast.",
    danceEvery: "How often they change:", danceEveryInterval: "every interval", danceEveryTrack: "every track",
    danceEveryHint: "“Every track”: the dance changes when the player switches the song; if the player does not report it — by the interval below.",
    danceNoTracks: "The player does not report the track — switching by interval.",
    danceLibOff: "not enabled in the library", danceSelected: (n) => `selected: ${n}`, danceSpeed: "speed",
    danceSpeedNote: (s) => `×${Number(s).toFixed(2)}`, beat: "Dances to the beat",
    beatHint: "A dance plays on the beat: to slow, mid and fast music each dance speeds up or slows down to its usual tempo and plays whole, then the next one comes.",
    smooth: "Smooth dances", smoothHint: "Dances flow into each other with no idle stance between them.",
    to: "–", inPackShort: "in the character's pack", disabledShort: "disabled",
    behWalk: "Walks", walkOn: "Walks and peeks now and then",
    walkHint: "While she stands idle she now and then walks a little to the side or peeks out from the monitor's right edge. By default the peek is the built-in Remind_peek animation from the character's pack: she hides in a portal, appears at the screen's right edge, peeks around, slips behind the edge and jumps back to her previous place with her appearance animation (as in a reminder). A custom animation plays in place without moving her. Needs the character's own pack and the Astra commands. After changes — Apply.",
    walkAnim: "Walks", walkAdd: "＋ walk", walkPeek: "Peek (looks around)", walkNone: "— none —", walkFlip: "reverse",
    walkFlipHint: "Goes the wrong way — mirror it", walkEvery: "Every", walkMin: "min", walkPace: "Window speed",
    walkPeekBuiltin: "Built-in Remind_peek (from the character's pack)", walkPeekSecs: "Peek for, s",
    walkPeekSecsHint: "How many seconds she peeks: the built-in Remind_peek holds at the right edge exactly that long, then slips behind the edge and returns to her place with her appearance animation; a custom animation also ends no later than this and plays in place.",
    walkTest: "▶ Walk", peekTest: "▶ Peek", walkNeedPack: "Walks need the character's own pack: they do not work with a built-in one.",
    walkFailed: (n) => `Did not work: ${n}`, walkBuiltin: "Walk (built in, Quaternius)",
    walkPinned: "She stands on the taskbar or sits on a window edge — there Astra itself holds her window and it cannot be moved.",
    behWork: "Work", workOn: "While Astra carries out a task — she works instead of dancing",
    workHint: "While Astra does something she stops dancing and playing random animations and works: a holographic window for the task in her hands, coloured to its theme — pink video with thumbnails and a ▶ button, a music player with cover art and an equalizer, a dark code editor, a browser, folders, an app window with tiles; her fingers press the window's buttons, and by default she plays her standard work animation (dance_work). Needs the character's own pack; after changes — Apply.",
    workKinds: { browser: "Browser — search, links", files: "Folders — files", app: "App window — launching, clicks, commands", music: "Player — music", video: "Video — YouTube, Twitch, players", code: "Code — GitHub, code editors" },
    workAnim: "Work animation", workAnimDefaultLbl: "For all tasks", workAnimAsDefault: "— same as for all tasks —", workAnimStd: "Standard work animation (dance_work)",
    workAnimHint: "What she does while Astra carries out a task. By default she plays her standard work animation (the same as when working on a task or code, dance_work) with the holographic window in her hands; you can pick your own or a library animation for all tasks at once or for each kind of work separately (it loops while the task runs). After changes — Apply.",
    behMood: "Pointer and sleep", mouseOn: "Reacts to the pointer",
    moodHint: "Hold the pointer over her for 1–2 seconds and the chosen animation plays; shake the mouse and she perks up (at most once a minute). Built-in poses, your own controller animations and Animation Library clips work: your own and library ones play at once, with no avatar restart (they are written into the character's pack in advance on Apply). At night, when nothing is touched for a while, she yawns and dozes off standing.",
    mouseNear: "Pointer over her", mouseShake: "Mouse shaken", mouseRandom: "— random: a wave or a short one from her pack —", lifeNone: "— nothing —", lifeOwn: "from the character's pack", lifeMissing: "not in pack",
    mouseStatus: "Last reaction", mouseViaTemp: "playing (temporary pack insert, pack restored)", mouseViaDirect: "playing at once",
    sleepOn: "Falls asleep at night", sleepFrom: "from", sleepTo: "to", sleepAfter: "when untouched for", sleepMin: "min", sleepTest: "▶ Sleep",
    behLife: "Time of day", lifeOn: "Behaviour by the time of day", lifeVoice: "Say phrases",
    lifeVoiceHint: "Off — the avatar never speaks: neither by time of day nor from the test buttons. On — she says only your phrases from the fields below.",
    lifeHint: "In the morning she stretches and says hello, after a long absence she waves, in the evening she yawns now and then, after midnight she yawns and hints it is time to sleep. The animation is a state of her pack, your own controller animation or an Animation Library clip: it plays at once, with no avatar restart. Phrases are yours only: type the text for each moment; an empty field means silence.",
    lifeMorning: "Morning, first time that day", lifeBack: "Back after 20+ minutes", lifeEvening: "Evening, after 22:00", lifeNight: "After midnight", lifeTest: "▶",
    lifeStateLbl: "Animation", lifePhraseLbl: "Phrase (empty — silent)", lifePhrasePh: "What to say at this moment…", lifeSayNow: "Say now",
    lifeVoiceOff: "“Say phrases” is off — the phrase was not spoken.", lifePhraseEmpty: "The phrase is empty — the avatar stays silent.", lifeSaid: (t) => `Said: “${t}”`, lifeNoState: "This animation is not in the character's pack — pick another one from the list.",
    cmdsOk: "The commands are in place — the avatar will react and talk.",
    cmdsMissing: "For the avatar to react and talk, two Astra commands are needed. The plugin can create them.",
    cmdsRestart: "The commands are written. Restart Astra (tray icon → Exit, then open it again) so it picks them up.",
    cmdsCreate: "Create commands", cmdsCreated: (n) => `Commands created: ${n}. Restart Astra.`,
    behOutfit: "Outfit", outfitOn: "Change her outfit by the time of day and the weather",
    outfitHint: "Pick which of her versions (characters) to wear. The weather wins over the time. If you change her yourself, your pick stays until the next part of the day or weather.",
    outfitByTime: "By the time of day", outfitByWeather: "By the weather", outfitKeep: "— keep —",
    outfitCity: "City for the weather", outfitFind: "Find", outfitFromAstra: "from Astra's settings", outfitNow: "now", outfitNotFound: "No such city found.",
    outfitRestart: "Changing her outfit restarts the avatar: it waits until you leave the computer alone for a minute. Weather is Open-Meteo; only the city's coordinates are sent.",
    wx_clear: "clear", wx_cloud: "cloudy", wx_rain: "rain", wx_snow: "snow", wx_storm: "storm", now: "now",
    charsTitle: "Who wears the controller animations", charsHint: "Tick characters — the controller is attached to them as an add-on, their own pack stays untouched.",
    builtinWarn: "A built-in character is worn now — add-ons can't be attached to it. In Astra → Model → Characters click “Add character” (a copy of the built-in), wear it, then tick it here.",
    noChars: "No VRM characters found. Create one in Astra → Model → Characters.", active: "worn now",
    ownPackNeed: "The character worn now plays Astra's built-in animation pack — nothing can be added to it. The plugin can make it a pack of its own.",
    ownPackBtn: "Make its own pack", ownPackDone: (n) => `Done: "${n}" has a pack of its own. Press Apply — the avatar restarts with it.`,
    copyTitle: "All animations from another character", copyFrom: "take from", copyTo: "for", copyBtn: "Copy",
    copyHint: "Give a new character another one's whole pack: states, clips, faces, icons, work, sleep. Files are linked, not copied; the old pack is kept in the studio's backups folder. Then — Apply.",
    copyDone: (p) => `Done: the character has a pack of her own, “${p}”. Click Apply.`,
    helpTitle: "How it works", helpWhere: "Where to get animations",
    helpHow: [
      "“Animations” — your own files and Animation Library clips in one list. A card opens its settings: speed, fade, “when bored”, tempos, face and icon (including your own PNG/SVG icons).",
      "“When bored” — what the avatar plays by herself while idle. Variant weight is how often it is picked; duration is the “Duration, s” field and the “Fit to boredom” button (no AI: a loop gets looping and speed, a one-shot clip becomes a rebuilt copy holding the last frame); the switch interval is reroll_secs in [states.idle].",
      "“Dance to music” — dance to a tempo (slow, mid, fast), speed and switch interval; library dances come from the library settings.",
      "“Behaviour” — walks, work at the computer, pointer reactions, sleep, time of day (with your own phrases) and outfit.",
      "“Characters” — who wears the add-on, the character's own pack and copying animations to another character.",
      "“Stickers” — 512×512 transparent-background shots of the avatar for Telegram: built-in, own and library poses.",
    ],
    helpSources: "Mixamo (FBX Binary, Without Skin, 30 fps), VRoid/BOOTH (VRMA), Quaternius Universal Animation Library (CC0, GLB). Files: .vrma, .fbx, .glb and Unity .anim/.unitypackage.",
    helpLibTitle: "Need ready-made animations?",
    helpLibText: "The easiest way is to install Animation Library from the Astra Workshop: open Workshop → Plugins, type the name into the search and click Install. Its clips show up in the Animations tab by themselves.",
    helpLibOpen: "Open in the Workshop",
    helpLibCopy: "Copy the name",
    helpLibName: "Библиотека Animation",
    helpRestart: "After changes click “Apply”: the pack is rebuilt from studio.json and the avatar restarts for a couple of seconds.",
    imp: "Add animation", impTitle: "Title", impPick: "Which animations to take from the file", impInplace: "Lock in place (does not slide out of the window) — recommended for dances",
    impNotHuman: "No humanoid skeleton (Hips) found in the file. It may not fit the avatar.",
    impOk: "Add", cancel: "Cancel", added: (n) => `Added: ${n}. Now choose when to play it and click “Apply”.`,
    unsupported: "This file won't work: use .vrma, .fbx (Binary), .glb with animations or a Unity Humanoid animation (.anim, .unitypackage).",
    impUnity: "Unity (Humanoid) animations become VRMA. A pose becomes a 3-second clip — change its length and speed later.",
    impPose: "pose", impHands: "fingers only — a hand gesture", impAll: "all", impNone: "none",
    impFace: "Face expression (an FBX becomes a VRMA)", impFingers: "Relax the fingers", impTimes: "When to play it (when bored and to music)",
    ownPackWarn: "Companion needed", companionMissing: (h) => h,
  },
};
let lang = (() => {
  try { return localStorage.getItem("kp-lang") || localStorage.getItem("as-lang") || "ru"; } catch { return "ru"; }
})();
if (!I18N[lang]) lang = "ru";
const T = (k) => I18N[lang][k];
const TB = (k) => (I18N[lang].workKinds || {})[k] || k;

const PERIODS = ["morning", "day", "evening", "night"];
const EXPRESSIONS = ["happy", "angry", "sad", "relaxed", "surprised"];
const DBANDS = ["slow", "mid", "fast"];
const OWN_STATES = { morning: "stretch", back: "hello", evening: "yawn", night: "yawn" };
const WEIGHT_MIN = 0.05, WEIGHT_MAX = 1.0;
const CAT_COLOR = { dances: "#ff7ab6", idle: "#5fb7ff", sitting: "#8b7cff", walking: "#3fc48b", combat: "#ff6b6b", work: "#f5b84a", workout: "#ff9f5a", emotions: "#c58bff", greeting: "#59d2c8", spawn: "#7fd1ff", my_animations: "#e2c15c", other: "#8a93a8", own: "#8b7cff" };
const CAT_TITLES = {
  ru: { dances: "Танцы", idle: "Стойки", sitting: "Сидение", walking: "Прогулки", combat: "Бой", work: "Работа", workout: "Зарядка", emotions: "Эмоции", greeting: "Приветствие", spawn: "Появление", my_animations: "Мои анимации", other: "Прочее", own: "Свои" },
  en: { dances: "Dances", idle: "Idles", sitting: "Sitting", walking: "Walks", combat: "Combat", work: "Work", workout: "Workout", emotions: "Emotions", greeting: "Greeting", spawn: "Spawn", my_animations: "My animations", other: "Other", own: "Own" },
};

let st = { anims: [], lib: [], characters: { list: [] }, reroll: [20, 35], rerollMode: "interval", danceOn: true, life: {}, commands: {}, idleReroll: null, speedMin: 0.25, speedMax: 2.0, companion: null };
let dirty = false;
let banner = null; // {cls, text}
let busy = false;
let previewing = null; // ключ "anim:id" | "lib:state"
let wx = null;
let iconCache = {};
let walkWhere = "";
let modal = null; // {kind: "anim"|"lib", key}
let importOpen = false;
let ui = { tab: "anims", q: "", src: "all", cat: "all" };
try {
  const saved = JSON.parse(localStorage.getItem("kp-ui") || "null");
  if (saved && typeof saved === "object") {
    if (["anims", "idle", "dances", "behavior", "chars", "stickers", "help"].includes(saved.tab)) ui.tab = saved.tab;
    if (typeof saved.q === "string") ui.q = saved.q;
    if (typeof saved.src === "string") ui.src = saved.src;
    if (typeof saved.cat === "string") ui.cat = saved.cat;
  }
} catch {}
function persistUi() {
  try { localStorage.setItem("kp-ui", JSON.stringify(ui)); } catch {}
  try { localStorage.setItem("kp-tab", ui.tab); } catch {}
}

const call = (m, p = {}) => window.astra.callBackend(m, p);
const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Строковый литерал для подстановки в onclick="..." внутри HTML-атрибута.
const A = (x) => esc(JSON.stringify(String(x ?? "")));
function toast(t) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = t;
  el.style.display = "block";
  clearTimeout(toast.t);
  toast.t = setTimeout(() => (el.style.display = "none"), 2600);
}
const clampSpeed = (v) => Math.round(Math.max(0.25, Math.min(2, Number(v) || 1)) * 100) / 100;
const fmtSec = (x) => {
  const v = Math.round(Number(x) * 100) / 100;
  return (Number.isFinite(v) ? String(v) : "?") + " " + T("sec");
};
const weightLabel = (w) => {
  const v = Number(w) || 0.15;
  return `${v < 0.2 ? T("rare") : (v < 0.5 ? T("sometimes") : T("often"))} · ${Math.round(v * 100)}%`;
};
const weightToSlider = (w) => Math.max(0, Math.min(100, Math.round(Math.log(Math.max(0.01, Math.min(1, Number(w) || 0.15)) / 0.01) / Math.log(100) * 100)));
const sliderToWeight = (v) => Math.round(0.01 * Math.pow(100, Number(v) / 100) * 1000) / 1000;
const timesOf = (a) => (Array.isArray(a.times) && a.times.length ? a.times : PERIODS);
const hasFaceKeys = (a) => Object.values(a.edit?.face || {}).some((k) => k?.length);
const CATS = ["dances", "idle", "sitting", "walking", "combat", "work", "workout", "emotions", "greeting", "spawn", "my_animations", "other"];

function libByState(state) { return (st.lib || []).find((x) => x && x.state === state) || null; }
function animById(id) { return (st.anims || []).find((x) => x.id === id) || null; }
function animFitOf(a) { return a && a.fit && typeof a.fit === "object" ? a.fit : null; }
function libFitOf(state) { return (st.fits || {})["lib:" + state] || null; }
function fitOf(kind, obj) { return kind === "anim" ? animFitOf(obj) : libFitOf(obj.state); }
function effDuration(kind, obj) {
  const f = fitOf(kind, obj);
  return f && f.rebuiltFile && Number(f.rebuiltDuration) > 0 ? Number(f.rebuiltDuration) : Number(obj.duration) || 0;
}
function fxLabel(fx) {
  if (!fx) return "";
  if (String(fx).startsWith("custom:")) {
    const n = String(fx).slice(7);
    const ic = (st.icons || []).find((x) => x.name === n);
    return ic ? (ic.title || n) : n;
  }
  return T("fx_" + fx) || fx;
}
function fxBadgeHtml(fx) {
  if (!fx) return "";
  if (String(fx).startsWith("custom:")) {
    const n = String(fx).slice(7), src = iconCache[n];
    return `<span class="pill fx-pill" title="${esc(T("fxLbl") + ": " + fxLabel(fx))}">${src ? `<img class="fx-ic" src="${src}" alt="">` : "🖼"} ${esc(fxLabel(fx))}</span>`;
  }
  return `<span class="pill">${esc(T("fx_" + fx) || fx)}</span>`;
}
function fitStatusHtml(kind, obj) {
  const f = fitOf(kind, obj);
  if (!f) return "";
  const bits = [];
  if (f.rebuiltFile) bits.push(`<span class="pill warn">${esc(T("fitRebuilt"))}</span>`);
  else if (f.mode === "loop") bits.push(`<span class="pill">${esc(T("fitLoop"))}</span>`);
  else if (f.mode === "speed") bits.push(`<span class="pill">${esc(T("fitSpeed"))}</span>`);
  const note = f.warning || f.note || "";
  return `<div class="fit-status">${bits.join(" ")}${note ? ` <span class="muted">${esc(note)}</span>` : ""}</div>`;
}
function boredFitBox(kind, key, obj) {
  if (!obj.idle?.on) return "";
  const f = fitOf(kind, obj);
  const target = f && f.target ? f.target : Math.max(1, Math.round(effDuration(kind, obj) * 10) / 10);
  const busyHere = fitBusy === `${kind}:${key}`;
  return `<div class="fit-box" onclick="event.stopPropagation()">
    <label class="opt" title="${esc(T("fitHint"))}">${esc(T("idleDurLbl"))}
      <input class="text num" type="number" min="1" max="120" step="0.1" data-fit="${esc(kind + ":" + key)}" value="${String(target).replace(/\.?0+$/, "")}"></label>
    <button class="btn sm primary" onclick="fitBored(${A(kind)},${A(key)})" ${busy ? "disabled" : ""}>${esc(busyHere ? T("fitWorking") : T("fitBtn"))}</button>
    ${f ? `<button class="btn sm" onclick="resetBored(${A(kind)},${A(key)})">${esc(T("fitReset"))}</button>` : ""}
    ${fitStatusHtml(kind, obj)}
  </div>`;
}
let fitBusy = "";

async function refresh() {
  st = await call("getState");
  for (const ic of (st.icons || [])) {
    if (ic && ic.name && !iconCache[ic.name]) {
      try { const d = await call("iconImage", { name: ic.name }); if (d) iconCache[ic.name] = d; } catch {}
    }
  }
  render();
  if (st.outfit?.on && !wx) {
    wx = { place: null, kind: "" };
    call("outfitWeather").then((w) => { wx = w; render(); }).catch(() => {});
  }
}

// ── Иконки разделов (inline SVG) ──────────────────────────────────────────
const ICONS = {
  anims: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 9l5 3-5 3z"/></svg>',
  idle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
  dances: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
  behavior: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M4 12h16M4 18h7"/><circle cx="18" cy="6" r="2"/><circle cx="15" cy="18" r="2"/></svg>',
  chars: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 11a2.6 2.6 0 100-5.2M17 14c2.3.5 4 2.4 4 6"/></svg>',
  stickers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h11l5 5v11a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1z"/><path d="M15 4v5h5"/><path d="M8.5 14.5c1 1.3 2.2 1.8 3.5 1.8s2.5-.5 3.5-1.8"/><circle cx="9" cy="11" r=".7" fill="currentColor"/><circle cx="15" cy="11" r=".7" fill="currentColor"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 115 1c-.7 1-2.5 1.2-2.5 2.7"/><circle cx="12" cy="17" r=".8" fill="currentColor"/></svg>',
};
const TABS = [
  ["anims", "navAnims"], ["idle", "navIdle"], ["dances", "navDances"], ["behavior", "navBehavior"],
  ["chars", "navChars"], ["stickers", "navStickers"], ["help", "navHelp"],
];

function idleMarked() {
  const own = (st.anims || []).filter((a) => a.idle?.on).map((a) => ({ kind: "anim", key: a.id, title: a.title, state: "as_" + a.id, obj: a }));
  const lib = (st.lib || []).filter((x) => x && x.idle?.on).map((x) => ({ kind: "lib", key: x.state, title: x.title, state: x.state, obj: x }));
  return [...own, ...lib];
}

// ── Обновление DOM на месте ──────────────────────────────────────────────
// Раньше refresh() пересоздавал innerHTML вкладки и модалки целиком: на каждое
// нажатие галочки модалка теряла прокрутку и фокус, а <details> в «Поведении»
// схлопывались. Теперь узлы переиспользуются: меняются только атрибуты и текст.
let detOpen = { walk: true, work: false, mood: false, life: false, outfit: false };
function setDet(k, on) { detOpen[k] = !!on; }
function nodeSig(n) {
  if (n.nodeType !== 1) return "#" + n.nodeType;
  return n.tagName + "|" + (n.getAttribute("class") || "") + "|" + (n.id || "");
}
function syncLiveProps(from, to) {
  const tag = from.tagName;
  if (tag === "INPUT") {
    const type = (from.getAttribute("type") || "text").toLowerCase();
    if (type === "file") return;
    if (type === "checkbox" || type === "radio") from.checked = to.checked;
    else if (type === "range") from.value = to.value;
    else if (document.activeElement !== from) from.value = to.value;
  } else if (tag === "SELECT") {
    const ov = [...from.options].map((o) => o.value).join("\u0001");
    const nv = [...to.options].map((o) => o.value).join("\u0001");
    if (ov !== nv) from.innerHTML = to.innerHTML;
    if (from.value !== to.value) from.value = to.value;
  } else if (tag === "DETAILS") {
    const want = to.hasAttribute("open");
    if (from.open !== want) from.open = want;
  }
}
function morphNode(from, to) {
  if (from.nodeType !== to.nodeType || (from.nodeType === 1 && from.tagName !== to.tagName)) { from.replaceWith(to); return; }
  if (from.nodeType === 3) { if (from.nodeValue !== to.nodeValue) from.nodeValue = to.nodeValue; return; }
  if (from.nodeType !== 1) return;
  if (from.tagName === "SELECT") { syncLiveProps(from, to); return; }
  for (const attr of [...from.attributes]) if (!to.hasAttribute(attr.name)) from.removeAttribute(attr.name);
  for (const attr of [...to.attributes]) {
    const name = attr.name;
    if ((name === "value" || name === "checked" || name === "selected" || name === "open") && (from.tagName === "INPUT" || from.tagName === "OPTION" || from.tagName === "SELECT" || from.tagName === "DETAILS")) continue;
    if (from.getAttribute(name) !== attr.value) from.setAttribute(name, attr.value);
  }
  syncLiveProps(from, to);
  morphChildren(from, to);
}
function morphChildren(from, to) {
  const olds = [...from.childNodes];
  const news = [...to.childNodes];
  let oi = 0;
  for (const n of news) {
    let k = oi;
    while (k < olds.length && nodeSig(olds[k]) !== nodeSig(n)) k++;
    if (k < olds.length && k - oi <= 8) {
      for (let d = oi; d < k; d++) if (olds[d].parentNode === from) olds[d].remove();
      morphNode(olds[k], n);
      oi = k + 1;
    } else {
      const ref = oi < olds.length && olds[oi].parentNode === from ? olds[oi] : null;
      from.insertBefore(n.cloneNode(true), ref);
    }
  }
  for (let d = oi; d < olds.length; d++) if (olds[d].parentNode === from) olds[d].remove();
}
function patchEl(el, html, sigKey) {
  if (!el) return;
  if (!html) {
    if (el.firstChild) el.innerHTML = "";
    el.dataset.sig = "";
    return;
  }
  if (!el.firstChild || el.dataset.sig !== sigKey) {
    el.innerHTML = html;
    el.dataset.sig = sigKey;
    return;
  }
  const tpl = document.createElement("template");
  tpl.innerHTML = html;
  morphChildren(el, tpl.content);
}

function renderNav() {
  const nav = document.getElementById("kp-nav");
  const counts = {
    anims: (st.anims || []).length + (st.lib || []).length,
    idle: idleMarked().length,
    dances: [...(st.anims || []).filter((a) => DBANDS.some((b) => a.music?.[b])), ...(st.lib || []).filter((x) => x && DBANDS.some((b) => x.music?.[b]))].length,
    chars: (st.characters?.list || []).filter((c) => c.attached).length,
  };
  patchEl(nav, TABS.map(([id, key]) => `<button class="kp-nav-item ${ui.tab === id ? "on" : ""}" onclick="goTab(${A(id)})" title="${esc(T(key))}">${ICONS[id]}<span class="t">${esc(T(key))}</span>${counts[id] !== undefined ? `<span class="cnt">${counts[id]}</span>` : ""}</button>`).join(""), "nav:" + lang);
}

function renderHead() {
  const ch = st.characters || { list: [] };
  const box = document.getElementById("kp-avatar");
  const txt = document.getElementById("kp-avatar-text");
  const act = (ch.list || []).find((c) => c.active);
  if (!act) {
    box.classList.add("off");
    txt.innerHTML = `<b>${esc(T("avatar"))}:</b> ${esc(T("builtin"))}`;
    box.title = "";
  } else {
    const attached = !!act.attached;
    box.classList.toggle("off", !attached);
    const pack = act.animpack && !String(act.animpack).includes(":") ? act.animpack : (act.animpack || T("builtin"));
    txt.innerHTML = `${esc(T("avatar"))}: <b>${esc(act.name)}</b> · ${esc(T("pack"))} ${esc(pack)} · ${esc(attached ? T("attached") : T("notAttached"))}`;
    box.title = `${act.name} · ${act.animpack || ""} · ${attached ? T("attached") : T("notAttached")}`;
  }
  const langBtn = document.getElementById("kp-lang");
  if (langBtn) langBtn.textContent = lang === "ru" ? "EN" : "RU";
  const ap = document.getElementById("kp-apply");
  if (ap) {
    ap.textContent = busy ? T("applying") : T("apply");
    ap.disabled = busy;
    ap.classList.toggle("dirty", dirty);
  }
}

function renderBanners() {
  const box = document.getElementById("kp-banners");
  const parts = [];
  if (banner) {
    parts.push(`<div class="${banner.cls || "kp-notice"}">${banner.html ?? esc(banner.text)}</div>`);
  } else if (dirty) {
    parts.push(`<div class="kp-notice">${esc(T("dirty"))}</div>`);
  }
  const comp = st.companion;
  if (comp && comp.ok === false) {
    parts.push(`<div class="kp-notice"><b>${esc(T("companionTitle"))}:</b> ${esc(comp.hint || "")} <button class="btn sm" style="margin-left:8px" onclick="call('openFolder')">${esc(T("folder"))}</button></div>`);
  }
  patchEl(box, parts.join(""), "banners:" + lang);
}

// ── Карточки и компоненты ────────────────────────────────────────────────
function stateTag(kind, key, state) {
  return `<span class="code" title="${esc(T("copyStateHint"))}" onclick="event.stopPropagation();copyState(${A(state)})">${esc(state)} ⧉</span>`;
}
function speedBox(kind, key, obj) {
  const speed = clampSpeed(obj.speed ?? 1);
  const dur = effDuration(kind, obj);
  const presets = [[0.5, T("presetSlow")], [1, T("presetNorm")], [1.5, T("presetFast")]];
  const presetsHtml = presets.map(([v, label]) => {
    const active = Math.abs(speed - v) < 0.001;
    return `<button class="btn sm ${active ? "primary" : ""}" title="${esc(T("presets"))} ${esc(label)}" onclick="event.stopPropagation();setSpeed(${A(kind)},${A(key)},${v})">${esc(label)}</button>`;
  }).join("");
  const min = Number(st.speedMin) || 0.25, max = Number(st.speedMax) || 2;
  let durLine = esc(T("durationUnknown"));
  if (dur > 0) {
    const eff = dur / speed;
    durLine = speed === 1 ? esc(T("durationNow")(fmtSec(dur))) : esc(T("durationFrom")(fmtSec(dur), fmtSec(eff)));
  }
  return `<div class="speed-box" onclick="event.stopPropagation()">
    <div class="speed-row" title="${esc(T("speedHint"))}">
      <span class="muted">${esc(T("speed"))}</span>
      <input type="range" min="${min}" max="${max}" step="0.05" value="${speed}" oninput="this.nextElementSibling.textContent='×'+Number(this.value).toFixed(2)" onchange="setSpeed(${A(kind)},${A(key)},this.value)">
      <span class="speed-val">×${speed.toFixed(2)}</span>
      <span class="speed-row">${presetsHtml}</span>
    </div>
    <div class="durline">${durLine}</div>
  </div>`;
}
function fadeControl(kind, key, obj) {
  const fade = Number(obj.fade ?? (kind === "anim" ? 0.5 : 0.35));
  return `<label class="opt" onclick="event.stopPropagation()" title="${esc(T("fade"))}"><span class="muted">${esc(T("fade"))}</span>
    <input type="number" class="text num" min="0" max="2" step="0.05" value="${Number.isFinite(fade) ? fade : 0.35}" onchange="setFade(${A(kind)},${A(key)},this.value)"></label>`;
}
function musicChips(kind, key, obj) {
  const m = obj.music || {};
  return `<span class="opt" onclick="event.stopPropagation()"><span class="muted">${esc(T("music"))}:</span>${DBANDS.map((b) => `<span class="chip ${m[b] ? "on" : ""}" onclick="setMusic(${A(kind)},${A(key)},${A(b)},${!m[b]})">${esc(T(b))}</span>`).join("")}</span>`;
}
function idleSwitch(kind, key, obj) {
  const on = !!obj.idle?.on;
  return `<span class="opt" onclick="event.stopPropagation()" title="${esc(T("idleOn"))}">
    <button class="switch ${on ? "on" : ""}" type="button" aria-label="${esc(T("idleOn"))}" onclick="setIdle(${A(kind)},${A(key)},{on:${!on}})"></button>${esc(T("idleOn"))}</span>`;
}
function idleWeightControl(kind, key, obj) {
  if (!obj.idle?.on) return "";
  const w = obj.idle.weight ?? 0.15;
  return `<label class="wslider" onclick="event.stopPropagation()" title="${esc(T("howOften"))}">
    <span class="muted">${esc(T("rare"))}</span>
    <input type="range" min="0" max="100" step="1" value="${weightToSlider(w)}" onchange="setIdle(${A(kind)},${A(key)},{weight:sliderToWeight(this.value)})">
    <span class="muted">${esc(T("often"))}</span><output>${esc(weightLabel(w))}</output></label>`;
}

function animCard(kind, obj) {
  const key = kind === "anim" ? obj.id : obj.state;
  const state = kind === "anim" ? "as_" + obj.id : obj.state;
  const title = obj.title || state;
  const enabled = obj.enabled !== false;
  const cat = kind === "anim" ? "own" : (obj.category || "other");
  const dur = effDuration(kind, obj);
  const speed = clampSpeed(obj.speed ?? 1);
  const bands = DBANDS.filter((b) => obj.music?.[b]);
  const fitNow = fitOf(kind, obj);
  const loopNow = kind === "lib" ? !!obj.loop : !!(obj.fitLoop || (fitNow && fitNow.mode === "loop"));
  const pills = [
    `<span class="pill ${kind === "anim" ? "own" : "lib"}">${esc(T(kind === "anim" ? "badgeOwn" : "badgeLib"))}</span>`,
    dur > 0 ? `<span class="pill">${esc(fmtSec(dur / speed))}${speed !== 1 ? ` · ×${speed.toFixed(2)}` : ""}</span>` : "",
    loopNow ? `<span class="pill">↻</span>` : "",
    kind === "anim" ? fxBadgeHtml(obj.fx) : "",
    fitNow && fitNow.rebuiltFile ? `<span class="pill warn">${esc(T("fitRebuilt"))}</span>` : "",
    bands.length ? `<span class="pill">${esc(T("badgeMusic"))}: ${bands.map((b) => esc(T(b))).join(", ")}</span>` : "",
    obj.idle?.on ? `<span class="pill warn">${esc(T("badgeIdle"))} · ${Math.round((obj.idle.weight ?? 0.15) * 100)}%</span>` : "",
    !enabled ? `<span class="pill">${esc(T("badgeOff"))}</span>` : "",
    obj.base && kind === "anim" ? `<span class="pill">${esc(T("inPackShort"))}</span>` : "",
  ].filter(Boolean).join("");
  const isPrev = previewing === `${kind}:${key}`;
  return `<article class="acard ${enabled ? "" : "off"}" style="--cat:${CAT_COLOR[cat] || CAT_COLOR.other}" onclick="openSettings(${A(kind)},${A(key)})" title="${esc(T("settings"))}">
    <div class="acard-top">
      <div class="acard-title"><b>${esc(title)}</b>${stateTag(kind, key, state)}</div>
      <button class="switch ${enabled ? "on" : ""}" type="button" title="${esc(T("enabled"))}" aria-label="${esc(T("enabled"))}" onclick="event.stopPropagation();setEnabled(${A(kind)},${A(key)},${!enabled})"></button>
    </div>
    <div class="pills">${pills}</div>
    <div class="acard-actions" onclick="event.stopPropagation()">
      <button class="btn sm primary" onclick="showItem(${A(kind)},${A(key)})" ${busy ? "disabled" : ""}>${isPrev ? esc(T("showing")) : esc(T("show"))}</button>
      <button class="btn sm" onclick="openSettings(${A(kind)},${A(key)})">${esc(T("settings"))}</button>
      ${kind === "anim" && obj.kind !== "glb" ? `<button class="btn sm" onclick="openEditor(${A(key)})">${esc(T("edit"))}</button>` : ""}
      ${kind === "anim" ? `<span class="sp"></span><button class="btn sm danger" onclick="delAnim(${A(key)})">${esc(T("del"))}</button>` : ""}
    </div>
  </article>`;
}

function visibleItems() {
  const q = ui.q.trim().toLowerCase();
  const match = (obj, kind) => {
    if (ui.src !== "all" && ui.src !== kind) return false;
    if (ui.cat !== "all") {
      const cat = kind === "anim" ? "own" : (obj.category || "other");
      if (cat !== ui.cat) return false;
    }
    if (!q) return true;
    const hay = [obj.title, obj.id, obj.state, obj.pack_title, obj.pack, obj.category, obj.source].filter(Boolean).join(" ").toLowerCase();
    return q.split(/\s+/).every((t) => hay.includes(t));
  };
  return {
    own: (st.anims || []).filter((a) => match(a, "anim")),
    lib: (st.lib || []).filter((x) => x && match(x, "lib")),
  };
}

function renderAnims() {
  const cats = ["all", "own", ...CATS.filter((c) => c !== "own" && (st.lib || []).some((x) => (x.category || "other") === c || (c === "other" && !CATS.includes(x.category))))];
  const catLabels = (c) => c === "all" ? T("filterAll") : ((CAT_TITLES[lang] || CAT_TITLES.ru)[c] || c);
  const v = visibleItems();
  const ownCards = v.own.map((a) => animCard("anim", a)).join("");
  const libGroups = new Map();
  for (const x of v.lib) {
    const k = x.pack_title || x.pack || T("packOther");
    if (!libGroups.has(k)) libGroups.set(k, []);
    libGroups.get(k).push(x);
  }
  const libHtml = [...libGroups.entries()].map(([pack, list]) => `<div class="pack-head">${esc(pack)} · ${list.length}</div><div class="grid">${list.map((x) => animCard("lib", x)).join("")}</div>`).join("");
  const total = v.own.length + v.lib.length;
  let body = "";
  if ((st.anims || []).length || (st.lib || []).length) {
    body += `<div class="toolbar">
      <div class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        <input class="text" id="kp-q" type="search" placeholder="${esc(T("search"))}" value="${esc(ui.q)}" oninput="setQuery(this.value)"></div>
      <span class="seg"><button class="${ui.src === "all" ? "on" : ""}" onclick="setSrc('all')">${esc(T("filterAll"))}</button><button class="${ui.src === "anim" ? "on" : ""}" onclick="setSrc('anim')">${esc(T("filterOwn"))}</button><button class="${ui.src === "lib" ? "on" : ""}" onclick="setSrc('lib')">${esc(T("filterLib"))}</button></span>
      <span class="muted">${total} / ${(st.anims || []).length + (st.lib || []).length}</span>
    </div>
    <div class="filters">${cats.map((c) => `<span class="chip ${ui.cat === c ? "on" : ""}" onclick="setCat(${A(c)})">${esc(catLabels(c))}</span>`).join("")}</div>`;
  }
  if (total === 0 && (st.anims || []).length + (st.lib || []).length > 0) {
    body += `<div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M8 11h6"/></svg><b>${esc(T("emptySearch"))}</b><span>${esc(T("emptySearchHint"))}</span><button class="btn sm" onclick="resetFilters()">${esc(T("filterAll"))}</button></div>`;
  } else {
    if (v.own.length) body += `<div class="group-head">${esc(T("groupOwn"))} · ${v.own.length}</div><div class="grid">${ownCards}</div>`;
    else if (!v.lib.length && !(st.anims || []).length) body += `<div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M12 9v6M9 12h6"/></svg><b>${esc(T("emptyOwn"))}</b><span style="max-width:460px">${esc(T("emptyOwnHint"))}</span><button class="btn primary" onclick="startImport()">${esc(T("add"))}</button></div>`;
    if (v.lib.length) body += `<div class="group-head">${esc(T("groupLib"))} · ${v.lib.length}</div>${libHtml}`;
    else if (!v.own.length) body += `<div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5h16v14H4z"/><path d="M8 10h8M8 14h5"/></svg><b>${esc(T("emptyLib"))}</b><span style="max-width:480px">${esc(T("emptyLibHint"))}</span></div>`;
  }
  return `<section class="sec" style="background:transparent;border:0;box-shadow:none;padding:0">${body}</section>`;
}

function renderIdle() {
  const marked = idleMarked();
  const sum = marked.reduce((s, x) => s + (Number(x.obj.idle?.weight) || 0.15), 0);
  const candidates = [
    ...(st.anims || []).map((a) => ({ kind: "anim", key: a.id, label: `${a.title} · ${T("badgeOwn")}` })),
    ...(st.lib || []).filter((x) => x && x.enabled !== false).map((x) => ({ kind: "lib", key: x.state, label: `${x.title} · ${T("badgeLib")}` })),
  ].filter((c) => {
    const o = c.kind === "anim" ? animById(c.key) : libByState(c.key);
    return o && !o.idle?.on;
  });
  const ir = st.idleReroll;
  const everyBox = `<div class="sec" style="box-shadow:none">
    <div class="sec-head"><h2>${esc(T("idleEveryTitle"))} <span class="sub">${ir ? `${ir[0]}–${ir[1]} ${esc(T("sec"))}` : esc(T("idleEveryAuto"))}</span></h2></div>
    <div class="sec-hint">${esc(T("idleEveryHint"))}</div>
    <div class="opts">
      ${ir ? `<div class="opt">${esc(T("idleEveryRange"))} <input class="text num" type="number" min="5" max="600" value="${ir[0]}" onchange="setIdleReroll(${Number(ir[0])}, this.value)"> ${esc(T("idleEveryTo"))}
        <input class="text num" type="number" min="6" max="900" value="${ir[1]}" onchange="setIdleReroll(this.value, ${Number(ir[1])})"> ${esc(T("sec"))}</div>
        <button class="btn sm" onclick="setIdleRerollOff()">${esc(T("idleEveryOff"))}</button>`
        : `<button class="btn sm" onclick="setIdleReroll(20, 40)">${esc(T("idleEverySet"))}</button>`}
    </div>
  </div>`;
  const rows = marked.map((m) => {
    const o = m.obj;
    const dur = effDuration(m.kind, o);
    const speed = clampSpeed(o.speed ?? 1);
    const loopNow = m.kind === "lib" ? !!o.loop : !!(o.fitLoop || (animFitOf(o) && animFitOf(o).mode === "loop"));
    return `<div class="rowcard idle-row">
      <div class="grow"><b>${esc(m.title)}</b><small>${esc(m.state)} · ${esc(T(m.kind === "anim" ? "badgeOwn" : "badgeLib"))}${loopNow ? " · ↻" : ""}${dur > 0 ? ` · ${esc(T("durationFrom")(fmtSec(dur), fmtSec(dur / speed)))}` : ""}</small></div>
      <label class="wslider" title="${esc(T("howOften"))}"><span class="muted">${esc(T("howOften"))}</span>
        <input type="range" min="0" max="100" step="1" value="${weightToSlider(o.idle?.weight ?? 0.15)}" onchange="setIdle(${A(m.kind)},${A(m.key)},{weight:sliderToWeight(this.value)})">
        <output>${esc(weightLabel(o.idle?.weight ?? 0.15))}</output></label>
      ${speedBox(m.kind, m.key, o)}
      ${boredFitBox(m.kind, m.key, o)}
      <div class="ctl">
        <button class="btn sm" onclick="showItem(${A(m.kind)},${A(m.key)})" ${busy ? "disabled" : ""}>${esc(T("show"))}</button>
        <button class="btn sm danger" title="${esc(T("idleRemove"))}" onclick="setIdle(${A(m.kind)},${A(m.key)},{on:false})">✕ ${esc(T("idleRemove"))}</button>
      </div>
    </div>`;
  }).join("");
  const picker = candidates.length
    ? `<select class="text" id="kp-idle-pick" style="min-width:260px">${candidates.map((c) => `<option value="${esc(c.kind + ":" + c.key)}">${esc(c.label)}</option>`).join("")}</select>
       <button class="btn primary sm" onclick="addIdleFromPicker()">${esc(T("idleAddBtn"))}</button>`
    : `<span class="muted">${esc(T("idleAddNone"))}</span>`;
  return `<section class="sec">
      <div class="sec-head"><h2>${esc(T("idleTitle"))} <span class="sub">${esc(T("idleCount")(marked.length))} · ${esc(T("idleWeightSum")(sum))}</span></h2></div>
      <div class="sec-hint">${esc(T("idleHint"))}</div>
      ${marked.length ? "" : `<div class="kp-notice">${esc(T("idleWarn"))}</div>`}
      ${everyBox}
      ${rows || `<div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg><b>${esc(T("emptyOwn"))}</b><span>${esc(T("idleWarn"))}</span></div>`}
      <div class="toolbar" style="margin-top:12px;margin-bottom:0"><b>${esc(T("idleAdd"))}:</b> ${picker}</div>
    </section>`;
}

function renderDances() {
  const on = st.danceOn !== false;
  const mode = st.rerollMode === "track" ? "track" : "interval";
  const reroll = Array.isArray(st.reroll) ? st.reroll : [20, 35];
  const own = (st.anims || []).slice().sort((a, b) => (Number(DBANDS.some((x) => b.music?.[x])) - Number(DBANDS.some((x) => a.music?.[x]))) || String(a.title).localeCompare(String(b.title)));
  const lib = (st.lib || []).filter((x) => x && x.category === "dances" && x.state).slice().sort((a, b) => (Number(DBANDS.some((x) => b.music?.[x])) - Number(DBANDS.some((x) => a.music?.[x]))) || (Number(b.enabled !== false) - Number(a.enabled !== false)) || String(a.title).localeCompare(String(b.title)));
  const rowHtml = (kind, key, title, sub, music, speed, offNote) => {
    const any = DBANDS.some((b) => music && music[b]);
    const sp = clampSpeed(speed);
    return `<div class="rowcard ${any ? "" : "off"}">
      <label class="row opt" style="flex:1;min-width:200px"><input type="checkbox" ${any ? "checked" : ""} onchange="toggleDance(${A(kind)},${A(key)},this.checked)"> <span class="grow"><b>${esc(title)}</b><small>${esc(sub)}${offNote ? ` · <span style="color:var(--bad)">${esc(offNote)}</span>` : ""}</small></span></label>
      <span class="seg" title="${esc(T("danceTempoHint"))}">${DBANDS.map((b) => `<button class="${music && music[b] ? "on" : ""}" onclick="setOneDance(${A(kind)},${A(key)},{music:{${b}:${!(music && music[b])}}})">${esc(T(b))}</button>`).join("")}</span>
      <span class="wslider">${esc(T("danceSpeed"))} <input type="range" min="25" max="200" step="5" value="${Math.round(sp * 100)}" onchange="setOneDance(${A(kind)},${A(key)},{speed:this.value / 100})"><output>×${sp.toFixed(2)}</output></span>
    </div>`;
  };
  const selected = [...own.filter((a) => DBANDS.some((b) => a.music?.[b])), ...lib.filter((a) => a.enabled !== false && DBANDS.some((b) => a.music?.[b]))].length;
  return `<section class="sec" id="danceCard">
    <div class="sec-head"><h2>${esc(T("danceTitle"))} <span class="sub">${esc(T("danceSelected")(selected))}</span></h2></div>
    <div class="sec-hint">${esc(T("danceHint"))}</div>
    <div class="opts">
      <div class="opt"><button class="switch ${on ? "on" : ""}" type="button" onclick="setDance({on:${!on}})"></button>${esc(T("danceOn"))}</div>
      <div class="opt" title="${esc(T("beatHint"))}"><button class="switch ${st.beatSync !== false ? "on" : ""}" type="button" onclick="setBeat(${st.beatSync === false})"></button>${esc(T("beat"))}</div>
      <div class="opt" title="${esc(T("smoothHint"))}"><button class="switch ${st.smoothDance !== false ? "on" : ""}" type="button" onclick="setSmooth(${st.smoothDance === false})"></button>${esc(T("smooth"))}</div>
    </div>
    ${on ? `
    <div class="toolbar" style="padding:8px 12px;border:1px solid var(--line);border-radius:12px;background:var(--raised)">
      <span class="muted">${esc(T("danceAllTempo"))}</span>
      ${DBANDS.map((b) => `<span class="chip" onclick="setAllDanceTempo(${A(b)})">${esc(T(b))}</span>`).join("")}
      <span class="muted" style="margin-left:8px">${esc(T("danceAllSpeed"))}</span>
      <input type="range" min="25" max="200" step="5" value="100" onchange="setAllDanceSpeed(this.value / 100)">
    </div>
    <div class="group-head">${esc(T("danceOwn"))}</div>
    ${own.length ? own.map((a) => rowHtml("anim", a.id, a.title, `as_${a.id} · ${String(a.kind || "").toUpperCase()}${a.duration ? ` · ${fmtSec(a.duration)}` : ""}`, a.music || {}, a.speed || 1, a.enabled === false ? T("disabledShort") : "")).join("") : `<div class="muted">${esc(T("danceOwnEmpty"))}</div>`}
    <div class="group-head">${esc(T("danceLib"))}</div>
    ${lib.length ? lib.map((a) => rowHtml("lib", a.state, a.title, `${a.state}${a.pack_title ? ` · ${a.pack_title}` : ""}${a.loop ? " · ↻" : ""}`, a.music || {}, a.speed || 1, a.enabled === false ? T("danceLibOff") : "")).join("") : `<div class="muted">${esc(T("danceLibEmpty"))}</div>`}
    <div class="opts" style="margin-top:12px">
      <b>${esc(T("danceEvery"))}</b>
      <label class="opt"><input type="radio" name="rerollMode" ${mode === "interval" ? "checked" : ""} onchange="setDance({rerollMode:'interval'})"> ${esc(T("danceEveryInterval"))}</label>
      <input class="text num" type="number" min="5" value="${reroll[0]}" ${mode === "track" ? "disabled" : ""} onchange="setReroll(this.value, null)"> ${esc(T("to"))}
      <input class="text num" type="number" min="6" value="${reroll[1]}" ${mode === "track" ? "disabled" : ""} onchange="setReroll(null, this.value)"> ${esc(T("sec"))}
      <label class="opt"><input type="radio" name="rerollMode" ${mode === "track" ? "checked" : ""} onchange="setDance({rerollMode:'track'})"> ${esc(T("danceEveryTrack"))}</label>
    </div>
    <div class="muted">${esc(T("danceEveryHint"))}${mode === "track" && !st.trackWatch ? " " + esc(T("danceNoTracks")) : ""}</div>` : ""}
  </section>`;
}

function renderBehavior() {
  const W = st.walk || {};
  const usable = (st.anims || []).filter((a) => a.kind !== "glb");
  const styles = W.styles || [];
  const animSel = (on) => usable.map((a) => `<option value="${esc(a.id)}" ${a.id === on ? "selected" : ""}>${esc(a.title)}</option>`).join("");
  const styleSel = (on) => `<option value="builtin" ${on === "builtin" ? "selected" : ""}>${esc(T("walkBuiltin"))}</option>${animSel(on)}`;
  const styleRow = (s, i) => `<div class="rowcard">
    <span class="ctl"><select class="text" onchange="setStyle(${i}, {id: this.value})">${styleSel(s.id)}</select>
      ${s.id === "builtin" ? "" : `<span class="opt" title="${esc(T("walkFlipHint"))}"><span class="switch ${s.flip ? "on" : ""}" role="button" onclick="setStyle(${i}, {flip: ${!s.flip}})"></span>${esc(T("walkFlip"))}</span>`}</span>
    <span class="ctl" style="margin-left:auto"><button class="btn sm" onclick="testWalk('walk', ${A(s.id)})">${esc(T("walkTest"))}</button><button class="btn sm danger" onclick="delStyle(${i})">✕</button></span>
  </div>`;
  const every = W.every || [3, 8];
  const peekOn = W.peek == null ? "remind_peek" : String(W.peek);
  const peekSel = (on) => {
    const opts = [["remind_peek", T("walkPeekBuiltin")], ["", T("walkNone")]];
    for (const a of usable) opts.push([a.id, `${a.title}${a.enabled === false ? ` · ${T("badgeOff")}` : ""}`]);
    if (on && !opts.some(([v]) => v === on)) opts.push([on, `${on} (${a_off(on)})`]);
    return opts.map(([v, t]) => `<option value="${esc(v)}" ${v === on ? "selected" : ""}>${esc(t)}</option>`).join("");
  };
  const a_off = (id) => {
    const a = (st.anims || []).find((x) => x.id === id);
    return a ? T("badgeOff") : T("lifeMissing");
  };
  const walkSec = `<details class="det sec" data-det="walk" ${detOpen.walk ? "open" : ""} ontoggle="setDet('walk', this.open)"><summary>${esc(T("behWalk"))}</summary>
    <div class="sec-hint" style="margin-top:8px">${esc(T("walkHint"))}</div>
    ${st.basePack ? "" : `<div class="kp-notice">${esc(T("walkNeedPack"))}</div>`}
    ${W.on && walkWhere === "pinned" ? `<div class="kp-notice">${esc(T("walkPinned"))}</div>` : ""}
    <div class="opts"><div class="opt"><button class="switch ${W.on ? "on" : ""}" type="button" onclick="setWalk({on:${!W.on}})"></button>${esc(T("walkOn"))}</div></div>
    ${W.on ? `<div class="sec-head" style="margin-bottom:4px"><b>${esc(T("walkAnim"))}</b><button class="btn sm" onclick="addStyle()">${esc(T("walkAdd"))}</button></div>
      ${styles.map(styleRow).join("")}
      <div class="rowcard"><span>${esc(T("walkPeek"))}</span><span class="ctl" style="margin-left:auto"><select class="text" onchange="setWalk({peek:this.value})">${peekSel(peekOn)}</select><button class="btn sm" onclick="testWalk('peek')">${esc(T("peekTest"))}</button></span></div>
      <div class="rowcard"><span>${esc(T("walkPeekSecs"))}</span><span class="ctl" style="margin-left:auto"><input class="text num" type="number" min="1" max="60" step="1" value="${Math.round(W.peekSecs || 4)}" onchange="setWalk({peekSecs:this.value})"> ${lang === "ru" ? "с" : "s"}</span></div>
      <div class="sec-hint" style="margin:0 0 6px">${esc(T("walkPeekSecsHint"))}</div>
      ${st.peekNote ? `<div class="kp-notice">${esc(st.peekNote)}</div>` : ""}
      <div class="opts"><div class="opt">${esc(T("walkEvery"))} <input class="text num" type="number" min="1" value="${every[0]}" onchange="setWalk({every:[this.value, ${every[1]}]})"> – <input class="text num" type="number" min="1" value="${every[1]}" onchange="setWalk({every:[${every[0]}, this.value]})"> ${esc(T("walkMin"))}</div>
        <div class="opt">${esc(T("walkPace"))} <input type="range" min="30" max="300" value="${Math.round((W.pace || 1) * 100)}" onchange="setWalk({pace:this.value / 100})"> ${Math.round((W.pace || 1) * 100)}%</div></div>` : ""}
  </details>`;
  const Wk = st.work || {};
  const kinds = ["browser", "video", "code", "files", "app", "music"];
  const wAn = Wk.anims || {};
  const selectWorkAnim = (k) => {
    const cur = wAn[k] || "";
    const opts = [["", k === "default" ? T("workAnimStd") : T("workAnimAsDefault")]];
    opts.push(...(st.anims || []).filter((a) => a.kind !== "glb").map((a) => [`as_${a.id}`, `${a.title} (${T("badgeOwn")})${a.enabled === false ? ` · ${T("badgeOff")}` : ""}`]));
    opts.push(...(st.lib || []).filter((x) => x && x.enabled !== false).map((x) => [x.lib_state || ("lib_" + String(x.state).replace(/^as_lib_/, "")), `${x.title} (${T("badgeLib")})`]));
    if (cur && !opts.some(([v]) => v === cur)) opts.push([cur, cur]);
    return `<select class="text" onchange="setWork({anims:{${k}:this.value}})">${opts.map(([v, t]) => `<option value="${esc(v)}" ${v === cur ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
  };
  const workSec = `<details class="det sec" data-det="work" ${detOpen.work ? "open" : ""} ontoggle="setDet('work', this.open)"><summary>${esc(T("behWork"))}</summary>
    <div class="sec-hint" style="margin-top:8px">${esc(T("workHint"))}</div>
    ${st.basePack ? "" : `<div class="kp-notice">${esc(T("walkNeedPack"))}</div>`}
    <div class="opts"><div class="opt"><button class="switch ${Wk.on ? "on" : ""}" type="button" onclick="setWork({on:${!Wk.on}})"></button>${esc(T("workOn"))}</div></div>
    ${Wk.on ? `<div class="opts">${kinds.map((k) => `<div class="opt"><button class="switch ${Wk.kinds?.[k] ? "on" : ""}" type="button" onclick="setWork({kinds:{${k}:${!Wk.kinds?.[k]}}})"></button>${esc(TB(k))}
      <button class="btn sm" title="${esc(TB(k))}" onclick="call('testWork', {kind:${A(k)}})">▶</button></div>`).join("")}</div>
      <div class="sec-head" style="margin:10px 0 2px"><b>${esc(T("workAnim"))}</b></div>
      <div class="sec-hint" style="margin:0 0 6px">${esc(T("workAnimHint"))}</div>
      <div class="kv" style="margin-bottom:6px"><span>${esc(T("workAnimDefaultLbl"))}</span><div>${selectWorkAnim("default")}</div>${kinds.map((k) => `<span>${esc(TB(k))}</span><div>${selectWorkAnim(k)}</div>`).join("")}</div>` : ""}
  </details>`;
  const M = st.mouse || {}, S = st.sleep || {};
  const ownStates = (Array.isArray(st.ownStates) && st.ownStates.length) ? st.ownStates : ["hello", "excited", "shy", "clap", "peace", "kiss", "laugh", "celebrate"];
  const selectMouse = (k) => {
    const opts = [["random", T("mouseRandom")], ["", T("lifeNone")]];
    if (st.basePack) opts.push(...ownStates.map((x) => [x, `${x} (${T("lifeOwn")})`]));
    opts.push(...(st.anims || []).map((a) => [`as_${a.id}`, `${a.title} (${T("badgeOwn")})${a.enabled === false ? ` · ${T("badgeOff")}` : ""}`]));
    if (st.basePack) opts.push(...(st.lib || []).filter((x) => x && x.enabled !== false).map((x) => [x.lib_state || ("lib_" + String(x.state).replace(/^as_lib_/, "")), `${x.title} (${T("badgeLib")})`]));
    if (M[k] && !opts.some(([v]) => v === M[k])) opts.push([M[k], M[k]]);
    return `<select class="text" onchange="setMouse({${k}:this.value})">${opts.map(([v, t]) => `<option value="${esc(v)}" ${v === (M[k] ?? "") ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
  };
  const hour = (k) => `<input class="text num" type="number" min="0" max="23" value="${S[k] ?? 0}" onchange="setSleep({${k}:this.value})">`;
  const ms = st.mouseStatus;
  const msLine = ms && ms.at ? `<div class="muted" style="margin:2px 0 8px">${esc(T("mouseStatus"))}: <b>${esc(ms.state || "—")}</b> — ${ms.ok ? esc(ms.via === "temp" ? T("mouseViaTemp") : T("mouseViaDirect")) : esc(ms.note || "")}</div>` : "";
  const moodSec = `<details class="det sec" data-det="mood" ${detOpen.mood ? "open" : ""} ontoggle="setDet('mood', this.open)"><summary>${esc(T("behMood"))}</summary>
    <div class="sec-hint" style="margin-top:8px">${esc(T("moodHint"))}</div>
    <div class="opts">
      <div class="opt"><button class="switch ${M.on ? "on" : ""}" type="button" onclick="setMouse({on:${!M.on}})"></button>${esc(T("mouseOn"))}</div>
      <div class="opt"><button class="switch ${S.on ? "on" : ""}" type="button" onclick="setSleep({on:${!S.on}})"></button>${esc(T("sleepOn"))}</div>
    </div>
    ${M.on && st.mouseNotice ? `<div class="kp-notice">${esc(st.mouseNotice)}</div>` : ""}
    ${M.on ? `<div class="kv" style="margin-bottom:10px"><span>${esc(T("mouseNear"))}</span><div>${selectMouse("near")}</div><span>${esc(T("mouseShake"))}</span><div>${selectMouse("shake")}</div></div>${msLine}` : ""}
    ${S.on ? `<div class="row opt">${esc(T("sleepFrom"))} ${hour("from")} ${esc(T("sleepTo"))} ${hour("to")} · ${esc(T("sleepAfter"))} <input class="text num" type="number" min="1" max="120" value="${S.after ?? 5}" onchange="setSleep({after:this.value})"> ${esc(T("sleepMin"))} <button class="btn sm" onclick="call('testSleep')">${esc(T("sleepTest"))}</button></div>` : ""}
  </details>`;
  const L = st.life || {};
  const P2 = (L.phrases && typeof L.phrases === "object") ? L.phrases : {};
  const c = st.commands || {};
  const allCmds = ["anim_play", "anim_say"];
  const listening = allCmds.every((t) => c[t]?.listening);
  const inFile = allCmds.every((t) => c[t]?.inFile);
  const cmdsHtml = listening ? `<div class="kp-ok">${esc(T("cmdsOk"))}</div>` : inFile ? `<div class="kp-notice">${esc(T("cmdsRestart"))}</div>` : `<div class="kp-notice">${esc(T("cmdsMissing"))} <button class="btn sm primary" style="margin-left:8px" onclick="createCommands()">${esc(T("cmdsCreate"))}</button></div>`;
  const selectLife = (k) => {
    const libOpts = (st.lib || []).filter((x) => x && x.enabled !== false).map((x) => [x.lib_state || ("lib_" + String(x.state).replace(/^as_lib_/, "")), `${x.title} (${T("badgeLib")})`]);
    const ownStates = Array.isArray(st.ownStates) ? st.ownStates : [];
    const opts = [[OWN_STATES[k], `${OWN_STATES[k]} (${T("lifeOwn")})`], ["", T("lifeNone")]];
    for (const s of ownStates)
      if (!opts.some(([v]) => v === s)) opts.push([s, `${s} (${T("lifeOwn")})`]);
    opts.push(...(st.anims || []).map((a) => [`as_${a.id}`, a.title]), ...libOpts);
    if (L[k] && !opts.some(([v]) => v === L[k])) opts.push([L[k], `${L[k]} (${T("lifeMissing")})`]);
    return `<select class="text" onchange="setLife({${k}:this.value})">${opts.map(([v, t]) => `<option value="${esc(v)}" ${v === (L[k] ?? "") ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
  };
  const lifeRow = (k, label) => `<div class="rowcard life-row">
    <div class="grow"><b>${esc(label)}</b><small>${esc(T("lifeStateLbl"))}</small></div>
    <span class="ctl">${selectLife(k)}<button class="btn sm" title="${esc(label)}" onclick="testLife(${A(k)}, true, false)">${esc(T("lifeTest"))}</button></span>
    <label class="grow life-phrase"><small class="muted">${esc(T("lifePhraseLbl"))}</small>
      <input class="text" maxlength="300" placeholder="${esc(T("lifePhrasePh"))}" value="${esc(P2[k] || "")}" onchange="setLife({phrases:{${k}:this.value}})"></label>
    <span class="ctl"><button class="btn sm" onclick="testLife(${A(k)}, false, true)">${esc(T("lifeSayNow"))}</button></span>
  </div>`;
  const lifeSec = `<details class="det sec" data-det="life" ${detOpen.life ? "open" : ""} ontoggle="setDet('life', this.open)"><summary>${esc(T("behLife"))} · ${esc(T("now"))}: ${esc(T(st.period || "day"))}</summary>
    <div class="sec-hint" style="margin-top:8px">${esc(T("lifeHint"))}</div>
    ${cmdsHtml}
    <div class="opts">
      <div class="opt"><button class="switch ${L.on ? "on" : ""}" type="button" onclick="setLife({on:${!L.on}})"></button>${esc(T("lifeOn"))}</div>
      <div class="opt"><button class="switch ${L.voice ? "on" : ""}" type="button" onclick="setLife({voice:${!L.voice}})"></button>${esc(T("lifeVoice"))}</div>
    </div>
    ${!L.voice ? `<div class="kp-notice">${esc(T("lifeVoiceHint"))}</div>` : ""}
    ${L.on ? lifeRow("morning", T("lifeMorning")) + lifeRow("back", T("lifeBack")) + lifeRow("evening", T("lifeEvening")) + lifeRow("night", T("lifeNight")) : ""}
    <div class="muted" style="margin-top:8px">${esc(T("timesHint"))}</div>
  </details>`;
  const o = st.outfit || { time: {}, weather: {} };
  const chars = st.characters?.list || [];
  const selOutfit = (group, k) => `<select class="text" style="min-width:180px" onchange="setOutfit({${group}:{${k}:this.value}})"><option value="">${esc(T("outfitKeep"))}</option>${chars.map((c2) => `<option value="${esc(c2.id)}" ${o[group]?.[k] === c2.id ? "selected" : ""}>${esc(c2.name)}</option>`).join("")}</select>`;
  const place = wx?.place;
  const outfitSec = `<details class="det sec" data-det="outfit" ${detOpen.outfit ? "open" : ""} ontoggle="setDet('outfit', this.open)"><summary>${esc(T("behOutfit"))}</summary>
    <div class="sec-hint" style="margin-top:8px">${esc(T("outfitHint"))}</div>
    <div class="opts"><div class="opt"><button class="switch ${o.on ? "on" : ""}" type="button" onclick="setOutfit({on:${!o.on}})"></button>${esc(T("outfitOn"))}</div></div>
    ${o.on ? `<div class="group-head">${esc(T("outfitByTime"))}</div><div class="kv">${PERIODS.map((p) => `<span>${esc(T(p))}</span><div>${selOutfit("time", p)}</div>`).join("")}</div>
      <div class="group-head">${esc(T("outfitByWeather"))}</div>
      <div class="toolbar">${place?.fromAstra ? `<span class="muted">${esc(place.name)} (${esc(T("outfitFromAstra"))})</span>` : `<input class="text" id="outfitCity" style="width:220px" placeholder="${esc(T("outfitCity"))}" value="${esc(o.place?.name || "")}"><button class="btn sm" onclick="setOutfit({city: document.getElementById('outfitCity').value})">${esc(T("outfitFind"))}</button>`}${place ? `<span class="muted">${esc(T("outfitNow"))}: ${wx?.kind ? esc(T("wx_" + wx.kind)) : "…"}</span>` : ""}</div>
      <div class="kv">${["clear", "cloud", "rain", "snow", "storm"].map((k) => `<span>${esc(T("wx_" + k))}</span><div>${selOutfit("weather", k)}</div>`).join("")}</div>
      <div class="muted" style="margin-top:10px">${esc(T("outfitRestart"))}</div>` : ""}
  </details>`;
  return walkSec + workSec + moodSec + lifeSec + outfitSec;
}

function renderChars() {
  const ch = st.characters || { list: [] };
  const cards = (ch.list || []).map((c) => `<div class="rowcard">
    <span class="switch ${c.attached ? "on" : ""}" role="button" aria-label="${esc(c.name)}" onclick="setChar(${A(c.id)}, ${!c.attached})"></span>
    <span class="grow"><b>${esc(c.name)}${c.active ? ` <span class="pill">${esc(T("active"))}</span>` : ""}</b><small>${esc(c.animpack || T("builtin"))}</small></span>
  </div>`).join("");
  const srcChars = (ch.list || []).filter((c) => c.animpack && !c.animpack.includes(":"));
  const copy = (ch.list || []).length > 1 ? `<div class="sec" style="box-shadow:none">
    <b>${esc(T("copyTitle"))}</b>
    <div class="toolbar" style="margin-top:8px">${esc(T("copyFrom"))} <select class="text" id="copySrc">${srcChars.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("")}</select>
      ${esc(T("copyTo"))} <select class="text" id="copyDst">${(ch.list || []).map((c) => `<option value="${esc(c.id)}" ${c.active ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>
      <button class="btn sm primary" onclick="copyAnims()">${esc(T("copyBtn"))}</button></div>
    <div class="muted">${esc(T("copyHint"))}</div></div>` : "";
  return `<section class="sec">
    <div class="sec-head"><h2>${esc(T("charsTitle"))}</h2></div>
    <div class="sec-hint">${esc(T("charsHint"))}</div>
    ${ch.activeIsBuiltin ? `<div class="kp-notice">${esc(T("builtinWarn"))}</div>` : ""}
    ${st.ownPackable ? `<div class="kp-notice">${esc(T("ownPackNeed"))} <button class="btn sm primary" style="margin-left:8px" onclick="makeOwnPack()" ${busy ? "disabled" : ""}>${esc(T("ownPackBtn"))}</button></div>` : ""}
    ${(ch.list || []).length ? cards : `<div class="muted">${esc(T("noChars"))}</div>`}
    ${copy}
  </section>`;
}

function renderHelp() {
  return `<section class="sec">
      <div class="sec-head"><h2>${esc(T("helpTitle"))}</h2></div>
      <div class="help-grid">${T("helpHow").map((p, i) => `<div class="help-card"><b>${i + 1}</b><p>${esc(p)}</p></div>`).join("")}</div>
      <div class="sec-hint" style="margin-top:12px">${esc(T("helpRestart"))}</div>
    </section>
    <section class="sec">
      <div class="sec-head"><h2>${esc(T("helpWhere"))}</h2></div>
      <p class="sec-hint">${esc(T("helpSources"))}</p>
      <div class="help-card" style="margin-top:10px">
        <b>${esc(T("helpLibTitle"))}</b>
        <p>${esc(T("helpLibText"))}</p>
        <div class="toolbar" style="margin:8px 0 0">
          <a class="btn sm primary" href="https://knice.tech/plugins/anim-library" target="_blank" rel="noopener">${esc(T("helpLibOpen"))}</a>
          <button class="btn sm" onclick="copyLibName()">${esc(T("helpLibCopy"))}</button>
        </div>
      </div>
      <div class="toolbar" style="margin-bottom:0"><button class="btn sm" onclick="call('openFolder')">${esc(T("folder"))}: animpack.toml / studio.json</button></div>
    </section>`;
}

function copyLibName() {
  const s = T("helpLibName");
  try { navigator.clipboard?.writeText(s).catch(() => {}); } catch {}
  toast(`${T("copied")}: ${s}`);
}

function renderView() {
  const box = document.getElementById("kp-view");
  let html = "";
  if (ui.tab === "anims") html = renderAnims();
  else if (ui.tab === "idle") html = renderIdle();
  else if (ui.tab === "dances") html = renderDances();
  else if (ui.tab === "behavior") html = renderBehavior();
  else if (ui.tab === "chars") html = renderChars();
  else if (ui.tab === "stickers") html = (typeof stickerCard === "function" ? stickerCard() : "");
  else if (ui.tab === "help") html = renderHelp();
  patchEl(box, html, `view:${ui.tab}:${lang}`);
}

// ── Модальное окно настроек анимации ─────────────────────────────────────
function ensureModalRoot() {
  let m = document.getElementById("kp-modal-root");
  if (!m) {
    m = document.createElement("div");
    m.id = "kp-modal-root";
    document.body.appendChild(m);
  }
  return m;
}
function openSettings(kind, key) {
  modal = { kind, key };
  renderModal();
}
function closeModal() {
  modal = null;
  renderModal();
}
function renderModal() {
  const root = ensureModalRoot();
  if (!modal) { if (root.firstChild) root.innerHTML = ""; root.dataset.sig = ""; return; }
  const kind = modal.kind, key = modal.key;
  const o = kind === "anim" ? animById(key) : libByState(key);
  if (!o) { if (root.firstChild) root.innerHTML = ""; root.dataset.sig = ""; return; }
  const state = kind === "anim" ? "as_" + o.id : o.state;
  const sec = '<div class="kp-modal-bg" onmousedown="if(event.target===this)closeModal()">';
  const titleBlock = `<div class="mh"><div><h3>${esc(o.title || state)}</h3><div class="state">${esc(state)} · ${esc(T(kind === "anim" ? "badgeOwn" : "badgeLib"))}${kind === "lib" && o.pack_title ? " · " + esc(o.pack_title) : ""}</div></div><button class="btn sm" onclick="closeModal()" aria-label="${esc(T("cancel"))}">✕</button></div>`;
  let body = "";
  if (kind === "anim") {
    const a = o;
    const w = a.idle?.weight ?? 0.15;
    body += `<div class="opts">
        <div class="opt"><button class="switch ${a.enabled ? "on" : ""}" type="button" onclick="setEnabled('anim',${A(a.id)},${!a.enabled})"></button>${esc(T("enabled"))}</div>
        ${idleSwitch("anim", a.id, a)}
        ${musicChips("anim", a.id, a)}
      </div>
      <label class="fld">${esc(T("title"))}<input class="text" value="${esc(a.title)}" onchange="updAnim(${A(a.id)}, {title:this.value})"></label>
      <div class="opts">${fadeControl("anim", a.id, a)}
        <div class="opt"><button class="switch ${a.inplace ? "on" : ""}" type="button" onclick="updAnim(${A(a.id)}, {inplace:${!a.inplace}})"></button>${esc(T("inplace"))}</div>
        <div class="opt" title="${esc(T(st.basePack ? "baseHint" : "baseNone"))}"><button class="switch ${a.base ? "on" : ""} ${st.basePack ? "" : "disabled"}" type="button" onclick="${st.basePack ? `updAnim(${A(a.id)}, {base:${!a.base}})` : ""}"></button>${esc(T("base"))}</div>
      </div>
      ${speedBox("anim", a.id, a)}`;
    if (a.idle?.on) body += `<div class="opts">${idleWeightControl("anim", a.id, a)}</div>${boredFitBox("anim", a.id, a)}`;
    if (st.beatSync !== false && DBANDS.some((b) => a.music?.[b])) {
      body += `<label class="fld" title="${esc(T("tempoHint"))}">${esc(T("tempo"))} (BPM) <span class="muted">${esc(T("tempoAuto")(a.bpmAuto))}</span>
        <input class="text num" type="number" min="40" max="240" value="${a.bpm ?? ""}" placeholder="${a.bpmAuto || 120}" onchange="updAnim(${A(a.id)}, {bpm:this.value})"></label>`;
    }
    body += `<div class="fld"><span class="muted" title="${esc(T("timesHint"))}">${esc(T("times"))}: ${Array.isArray(a.times) && a.times.length && a.times.length < 4 ? esc(a.times.map((p) => T(p)).join(", ")) : esc(T("anyTime"))}</span>
      <div class="filters" style="margin:6px 0 0">${PERIODS.map((p) => `<span class="chip ${timesOf(a).includes(p) ? "on" : ""}" onclick="toggleTime(${A(a.id)}, ${A(p)})">${esc(T(p))}</span>`).join("")}</div></div>`;
    const attachedChars = (st.characters?.list || []).filter((c) => c.attached);
    if (attachedChars.length > 1) {
      body += `<div class="fld"><span class="muted">${esc(T("forWhom"))}:</span><div class="filters" style="margin:6px 0 0">${attachedChars.map((c) => `<span class="chip ${(a.skip || []).includes(c.id) ? "" : "on"}" onclick="toggleWho(${A(a.id)}, ${A(c.id)})">${esc(c.name)}</span>`).join("")}</div></div>`;
    }
    if (a.kind !== "glb") {
      const curFx = String(a.fx || "");
      const curCustom = curFx.startsWith("custom:") ? curFx.slice(7) : "";
      const iconOpts = [["", T("fxNone")], ...(st.fxIcons || []).map((f) => [f, T("fx_" + f)]), ...(st.icons || []).map((ic) => ["custom:" + ic.name, `${ic.title || ic.name} (${T("fxCustom")})`])];
      if (curFx && !iconOpts.some(([v]) => v === curFx)) iconOpts.push([curFx, fxLabel(curFx)]);
      body += `<div class="opts">
        <div class="opt">${esc(T("face"))} ${hasFaceKeys(a) ? `<span class="muted">${esc(T("faceKeys"))}</span><button class="btn sm" onclick="clearFaceKeys(${A(a.id)})">${esc(T("faceKeysClear"))}</button>` : `<select class="text" onchange="updAnim(${A(a.id)}, {expr:this.value})">${["", ...EXPRESSIONS].map((e) => `<option value="${e}" ${(a.expr || "") === e ? "selected" : ""}>${e ? esc(T(e)) : esc(T("faceNone"))}</option>`).join("")}</select>`}</div>
        <div class="opt" title="${esc(T(st.fxReady ? "fxHint" : "fxNoHub"))}">${esc(T("fxLbl"))} <select class="text" ${st.fxReady ? "" : "disabled"} onchange="updAnim(${A(a.id)}, {fx:this.value})">${iconOpts.map(([f, t]) => `<option value="${esc(f)}" ${curFx === f ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></div>
        <div class="opt" title="${esc(T("fingersHint"))}">${esc(T("fingersLbl"))} <input type="range" min="0" max="60" value="${a.fingers || 0}" onchange="updAnim(${A(a.id)}, {fingers:Number(this.value)})"><span class="muted">${a.fingers ? `${a.fingers}°` : esc(T("fingersStraight"))}</span></div>
      </div>
      <div class="fx-box">
        ${curCustom && iconCache[curCustom] ? `<img class="fx-prev" src="${iconCache[curCustom]}" alt="">` : ""}
        <span class="muted">${esc(T("fxLimit"))}</span>
        <button class="btn sm" ${st.fxReady ? "" : "disabled"} onclick="document.getElementById('fx-file-${A(a.id)}').click()">${esc(T("fxCreate"))}</button>
        ${curCustom ? `<button class="btn sm danger" onclick="deleteIcon(${A(curCustom)})">${esc(T("fxDelete"))}</button>` : ""}
        <input id="fx-file-${A(a.id)}" type="file" accept=".png,.svg,image/png,image/svg+xml" style="display:none" onchange="addIconFromFile(${A(a.id)}, this)">
      </div>`;
    }
  } else {
    const x = o;
    body += `<div class="opts">
        <div class="opt"><button class="switch ${x.enabled !== false ? "on" : ""}" type="button" onclick="setEnabled('lib',${A(x.state)},${x.enabled === false})"></button>${esc(T("enabled"))}</div>
        ${idleSwitch("lib", x.state, x)}
        ${musicChips("lib", x.state, x)}
        <div class="opt"><button class="switch ${x.loop ? "on" : ""}" type="button" onclick="updLib(${A(x.state)}, {loop:${!x.loop}})"></button>${esc(T("loop"))}</div>
      </div>
      ${speedBox("lib", x.state, x)}
      <div class="opts">${fadeControl("lib", x.state, x)}
        <span class="muted">${esc(T("packLabel"))}: ${esc(x.pack_title || x.pack || "—")}</span>
        <span class="muted">${esc(T("category"))}: ${esc(x.category || "other")}</span>
        ${x.source ? `<span class="muted">${esc(T("src"))}: ${esc(x.source)}</span>` : ""}
      </div>
      ${x.idle?.on ? `<div class="opts">${idleWeightControl("lib", x.state, x)}</div>${boredFitBox("lib", x.state, x)}` : ""}
      ${fitStatusHtml("lib", x)}
      <div class="muted" style="margin-top:8px">${esc(T("dirty"))}</div>`;
  }
  let foot = "";
  if (kind === "anim") {
    foot = `<button class="btn sm danger" onclick="delAnim(${A(key)})">${esc(T("del"))}</button><span style="flex:1"></span>
      <button class="btn sm primary" onclick="showItem('anim',${A(key)})" ${busy ? "disabled" : ""}>${esc(T("show"))}</button>
      ${o.kind !== "glb" ? `<button class="btn sm" onclick="openEditor(${A(key)})">${esc(T("edit"))}</button>` : ""}`;
  } else {
    foot = `<span style="flex:1"></span><button class="btn sm primary" onclick="showItem('lib',${A(key)})" ${busy ? "disabled" : ""}>${esc(T("show"))}</button>`;
  }
  patchEl(root, `${sec}<div class="kp-modal" role="dialog" aria-modal="true">${titleBlock}${body}<div class="mf">${foot}<button class="btn sm" onclick="closeModal()">${esc(T("cancel"))}</button></div></div></div>`, `modal:${kind}:${key}:${lang}`);
}

function render() {
  renderNav();
  renderHead();
  renderBanners();
  renderView();
  renderModal();
}

// ── Навигация и фильтры ──────────────────────────────────────────────────
function goTab(id) {
  if (ui.tab !== id) {
    const box = document.getElementById("kp-view");
    if (box) { box.dataset.sig = ""; }
  }
  ui.tab = id;
  if (id === "behavior" && st.walk?.on) checkWalkPlace();
  persistUi();
  render();
}
function setQuery(v) {
  ui.q = v;
  persistUi();
  renderView();
  const inp = document.getElementById("kp-q");
  if (inp) { inp.focus(); inp.setSelectionRange(v.length, v.length); }
}
function setSrc(v) { ui.src = v; persistUi(); renderView(); }
function setCat(v) { ui.cat = v; persistUi(); renderView(); }
function resetFilters() { ui.q = ""; ui.src = "all"; ui.cat = "all"; persistUi(); renderView(); }
function toggleLang() {
  lang = lang === "ru" ? "en" : "ru";
  try { localStorage.setItem("kp-lang", lang); localStorage.setItem("as-lang", lang); } catch {}
  render();
  if (typeof drawStickers === "function" && typeof stk !== "undefined" && stk.open) drawStickers();
}

// ── Изменения анимаций и библиотечных клипов ─────────────────────────────
async function updAnim(id, patch) {
  try {
    await call("updateAnim", { id, patch });
    dirty = true;
    banner = null;
  } catch (e) {
    banner = { cls: "kp-err", text: e.message };
  }
  await refresh();
}
async function updLib(state, patch) {
  try {
    await call("updateLib", { state, patch });
    dirty = true;
    banner = null;
  } catch (e) {
    banner = { cls: "kp-err", text: e.message };
  }
  await refresh();
}
function setEnabled(kind, key, on) { return kind === "anim" ? updAnim(key, { enabled: !!on }) : updLib(key, { enabled: !!on }); }
function setSpeed(kind, key, v) {
  const speed = clampSpeed(v);
  return kind === "anim" ? updAnim(key, { speed }) : updLib(key, { speed });
}
function setFade(kind, key, v) {
  const fade = Math.max(0, Math.min(2, Number(v) || 0));
  return kind === "anim" ? updAnim(key, { fade }) : updLib(key, { fade });
}
function setMusic(kind, key, band, on) {
  const patch = { music: { [band]: !!on } };
  return kind === "anim" ? updAnim(key, patch) : updLib(key, patch);
}
function setIdle(kind, key, patch) {
  return kind === "anim" ? updAnim(key, { idle: patch }) : updLib(key, { idle: patch });
}
function addIdleFromPicker() {
  const sel = document.getElementById("kp-idle-pick");
  if (!sel || !sel.value) return;
  const i = sel.value.indexOf(":");
  const kind = sel.value.slice(0, i), key = sel.value.slice(i + 1);
  return setIdle(kind, key, { on: true, weight: 0.15 });
}
async function setIdleReroll(lo, hi) {
  try {
    await call("setIdleReroll", { lo: Number(lo), hi: Number(hi) });
    dirty = true;
    banner = null;
  } catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
async function setIdleRerollOff() {
  try {
    await call("setIdleReroll", { off: true });
    dirty = true;
    banner = null;
  } catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
async function toggleTime(id, p) {
  const a = animById(id);
  const cur = timesOf(a);
  const next = cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p];
  if (!next.length) return toast(T("lastTime"));
  await updAnim(id, { times: next });
}
async function toggleWho(id, who) {
  const a = animById(id);
  const skip = a.skip || [];
  await updAnim(id, { skip: skip.includes(who) ? skip.filter((x) => x !== who) : [...skip, who] });
}
const hasFace = hasFaceKeys;
async function clearFaceKeys(id) {
  const a = animById(id);
  try {
    await call("editorSave", { id, edit: { ...(a.edit || {}), face: {} } });
    dirty = true;
    banner = null;
  } catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}

// ── Танцы под музыку ─────────────────────────────────────────────────────
async function setDance(patch) {
  try { await call("setDance", { patch }); dirty = true; banner = null; }
  catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
async function setDances(patches) {
  if (!patches || !Object.keys(patches).length) return;
  try { await call("setDances", { patches }); dirty = true; banner = null; }
  catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
function toggleDance(kind, key, on) {
  const patch = on ? { music: { slow: false, mid: true, fast: false } } : { music: { slow: false, mid: false, fast: false } };
  return setDances({ [`${kind}:${key}`]: patch });
}
function setOneDance(kind, key, patch) {
  if ("speed" in patch) patch = { ...patch, speed: clampSpeed(patch.speed) };
  return setDances({ [`${kind}:${key}`]: patch });
}
function danceKeys() {
  const out = [];
  for (const a of st.anims || []) if (DBANDS.some((b) => a.music?.[b])) out.push(["anim", a.id]);
  for (const a of st.lib || []) if (a && a.category === "dances" && a.enabled !== false && DBANDS.some((b) => a.music?.[b])) out.push(["lib", a.state]);
  return out;
}
function setAllDanceTempo(band) {
  const music = { slow: band === "slow", mid: band === "mid", fast: band === "fast" };
  const patches = {};
  for (const [kind, key] of danceKeys()) patches[`${kind}:${key}`] = { music };
  return setDances(patches);
}
function setAllDanceSpeed(speed) {
  const patches = {};
  for (const [kind, key] of danceKeys()) patches[`${kind}:${key}`] = { speed: clampSpeed(speed) };
  return setDances(patches);
}
async function setBeat(on) {
  try { await call("setBeat", { on }); dirty = true; banner = null; } catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
async function setSmooth(on) {
  try { await call("setSmooth", { on }); dirty = true; banner = null; } catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
async function setReroll(lo, hi) {
  try {
    const r = await call("setReroll", { lo: lo ?? st.reroll[0], hi: hi ?? st.reroll[1] });
    if (Array.isArray(r)) st.reroll = r;
    dirty = true;
    banner = st.rerollMode === "track" ? { cls: "kp-notice", text: T("danceNoTracks") } : null;
  } catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}

// ── Поведение ────────────────────────────────────────────────────────────
async function setOutfit(patch) {
  try { await call("setOutfit", { patch }); banner = null; }
  catch (e) { banner = { cls: "kp-err", text: patch.city !== undefined ? T("outfitNotFound") : e.message }; }
  wx = null;
  await refresh();
}
async function setMouse(patch) { try { await call("setMouse", { patch }); } catch (e) { banner = { cls: "kp-err", text: e.message }; } await refresh(); }
async function setSleep(patch) {
  try { await call("setSleep", { patch }); if ("on" in patch) dirty = true; } catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
async function setWork(patch) { try { await call("setWork", { patch }); dirty = true; } catch (e) { banner = { cls: "kp-err", text: e.message }; } await refresh(); }
const walkStylesNow = () => (st.walk?.styles || []).map((s) => ({ ...s }));
async function setStyle(i, patch) {
  const styles = walkStylesNow();
  Object.assign(styles[i], patch);
  await setWalk({ styles });
}
async function addStyle() {
  const used = new Set(walkStylesNow().map((s) => s.id));
  const a = (st.anims || []).find((x) => x.kind !== "glb" && !used.has(x.id));
  await setWalk({ styles: [...walkStylesNow(), { id: a ? a.id : "builtin", flip: false }] });
}
async function delStyle(i) { await setWalk({ styles: walkStylesNow().filter((_, k) => k !== i) }); }
async function setWalk(patch) {
  try {
    await call("setWalk", { patch });
    if (patch.on) checkWalkPlace();
    if (["on", "peek", "styles"].some((k) => k in patch)) dirty = true;
  } catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
function checkWalkPlace() {
  if (!st.walk?.on) return;
  call("walkPlace").then((w) => { if (w !== "busy" && w !== walkWhere) { walkWhere = w; render(); } }).catch(() => {});
}
async function testWalk(what, id) {
  try {
    const r = await call("testWalk", { what, id });
    if (r?.note === "pinned") walkWhere = "pinned";
    else if (r?.ok) walkWhere = "free";
    if (r && r.ok === false) {
      banner = r.note === "pinned" ? { cls: "kp-notice", text: T("walkPinned") } : { cls: "kp-err", text: T("walkFailed")(r.note) };
      render();
    }
  } catch (e) { banner = { cls: "kp-err", text: e.message }; render(); }
}
async function setLife(patch) { try { await call("setLife", { patch }); dirty = true; } catch (e) { banner = { cls: "kp-err", text: e.message }; } await refresh(); }
async function testLife(k, withState, say) {
  try {
    const r = await call("testLife", { phrase: k, state: withState ? (st.life?.[k] || "") : "", say: !!say });
    if (r && r.spoken) toast(T("lifeSaid")(r.text || ""));
    else if (r && r.reason === "voice") toast(T("lifeVoiceOff"));
    else if (r && r.reason === "empty") toast(T("lifePhraseEmpty"));
    else if (r && r.reason === "no-state") toast(T("lifeNoState"));
  } catch (e) { banner = { cls: "kp-err", text: e.message }; render(); }
  if (withState) await refresh();
}
async function fitBored(kind, key) {
  const inp = document.querySelector(`[data-fit="${kind}:${key}"]`);
  const target = Number(inp?.value) || 0;
  if (!target) return toast(T("idleDurLbl"));
  fitBusy = `${kind}:${key}`;
  busy = true;
  render();
  try {
    const r = await call("fitBored", { kind, key, target });
    banner = r.fit && r.fit.warning ? { cls: "kp-notice", text: r.fit.warning } : { cls: "kp-ok", text: `${T("fitBtn")}: ${r.fit?.note || ""}` };
    dirty = true;
  } catch (e) { banner = { cls: "kp-err", text: e.message }; }
  fitBusy = "";
  busy = false;
  await refresh();
}
async function resetBored(kind, key) {
  try { await call("resetBored", { kind, key }); dirty = true; banner = null; }
  catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
function iconDataUrlToPng(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result || ""));
    r.onerror = () => reject(new Error(T("fxErrType")));
    r.readAsDataURL(file);
  });
}
async function svgToPngDataUrl(text) {
  if (!/<svg[\s>]/i.test(text) || /<script|on\w+\s*=|javascript:|<foreignObject/i.test(text) || /(?:href|xlink:href)\s*=\s*["']\s*(?:https?:|\/\/|data:text\/html)/i.test(text)) throw new Error(T("fxErrSvg"));
  const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error(T("fxErrSvg"))); i.src = url; });
    const nw = img.naturalWidth || 256, nh = img.naturalHeight || 256;
    const side = 256;
    const k = Math.min(1, side / Math.max(nw, nh));
    const w = Math.max(1, Math.round(nw * k)), h = Math.max(1, Math.round(nh * k));
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    const cx = cv.getContext("2d");
    cx.imageSmoothingQuality = "high";
    cx.drawImage(img, 0, 0, w, h);
    return cv.toDataURL("image/png");
  } finally { URL.revokeObjectURL(url); }
}
async function addIconFromFile(id, input) {
  const file = input?.files?.[0];
  if (input) input.value = "";
  if (!file) return;
  try {
    const name = file.name || "icon";
    const isSvg = /\.svg$/i.test(name) || file.type === "image/svg+xml";
    const isPng = /\.png$/i.test(name) || file.type === "image/png";
    if (!isSvg && !isPng) throw new Error(T("fxErrType"));
    if (file.size > 200 * 1024) throw new Error(T("fxErrBig"));
    let dataUrl;
    if (isSvg) dataUrl = await svgToPngDataUrl(await file.text());
    else {
      dataUrl = await iconDataUrlToPng(file);
      const dim = await new Promise((res) => { const i = new Image(); i.onload = () => res([i.naturalWidth, i.naturalHeight]); i.onerror = () => res([0, 0]); i.src = dataUrl; });
      if (!dim[0] || !dim[1] || dim[0] > 256 || dim[1] > 256) throw new Error(T("fxErrSize"));
    }
    if (dataUrl.length * 0.75 > 200 * 1024 + 64) throw new Error(T("fxErrBig"));
    const title = name.replace(/\.[^.]+$/, "").slice(0, 60);
    const r = await call("addIcon", { title, fileName: name, dataBase64: dataUrl });
    if (r && r.icon && r.icon.name && r.dataUrl) iconCache[r.icon.name] = r.dataUrl;
    await updAnim(id, { fx: r?.fx || "" });
    toast(T("fxCreate"));
  } catch (e) {
    banner = { cls: "kp-err", text: String(e?.message || e) };
    render();
  }
}
async function deleteIcon(name) {
  if (!(await ask(T("fxDelete") + ": " + name + "?", T("del")))) return;
  try { await call("deleteIcon", { name }); delete iconCache[name]; dirty = true; banner = null; }
  catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}

// ── Персонажи ────────────────────────────────────────────────────────────
async function makeOwnPack() {
  try { const r = await call("makeOwnPack"); banner = { cls: "kp-ok", text: T("ownPackDone")(r.name) }; dirty = true; }
  catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
async function createCommands() {
  try { const r = await call("createCommands"); banner = { cls: "kp-ok", text: T("cmdsCreated")(r.added) }; }
  catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
async function copyAnims() {
  const source = document.getElementById("copySrc")?.value, target = document.getElementById("copyDst")?.value;
  if (!source || !target || source === target) return;
  try { const r = await call("copyAnims", { source, target }); banner = { cls: "kp-ok", text: T("copyDone")(r.pack) }; dirty = true; }
  catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
async function setChar(id, on) {
  try { await call("setCharacter", { id, on }); dirty = true; banner = null; }
  catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}

// ── Удаление, показ, редактор, применение ────────────────────────────────
function ask(text, okLabel) {
  return new Promise((resolve) => {
    const bg = document.createElement("div");
    bg.className = "kp-modal-bg";
    bg.style.zIndex = "320";
    bg.innerHTML = `<div class="kp-modal"><h3>${esc(text)}</h3>
      <div class="mf"><button class="btn sm" data-a="0">${esc(T("cancel"))}</button><button class="btn sm danger" data-a="1">${esc(okLabel)}</button></div></div>`;
    bg.onclick = (e) => {
      const a = e.target.dataset?.a;
      if (a === undefined && e.target !== bg) return;
      bg.remove();
      resolve(a === "1");
    };
    document.body.appendChild(bg);
  });
}
async function delAnim(id) {
  const a = animById(id);
  if (!a) return;
  if (!(await ask(T("confirmDel")(a.title || id), T("del")))) return;
  try {
    await call("deleteAnim", { id });
    dirty = true;
    banner = null;
    if (modal && modal.kind === "anim" && modal.key === id) modal = null;
  } catch (e) { banner = { cls: "kp-err", text: e.message }; }
  await refresh();
}
function loadEditor() {
  if (window.AnimEditor) return Promise.resolve(window.AnimEditor);
  return (loadEditor.p ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "editor.js";
    s.onload = () => resolve(window.AnimEditor);
    s.onerror = () => reject(new Error("editor.js did not load"));
    document.head.appendChild(s);
  }));
}
async function openEditor(id) {
  const a = animById(id);
  if (!a) return;
  try {
    const ed = await loadEditor();
    await ed.open(a, { lang, call, esc, toast, ask, onSaved: () => { dirty = true; banner = null; refresh(); } });
  } catch (e) { banner = { cls: "kp-err", text: e.message }; render(); }
}
function copyState(s) {
  try { navigator.clipboard?.writeText(s).catch(() => {}); } catch {}
  toast(`${T("copied")}: ${s}`);
}
async function runJob(method, params) {
  const started = await call(method, params);
  if (!started || !started.id) return started || { ok: false, note: "timeout" };
  for (let i = 0; i < 150; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    const j = await call("job");
    if (j && j.id === started.id && j.done) return j.result;
  }
  return { ok: false, note: "timeout" };
}
async function apply() {
  busy = true;
  render();
  try {
    const r = await runJob("apply");
    if (!r.ok) banner = { cls: "kp-err", text: T("timeout") };
    else if (r.problems?.length) banner = { cls: "kp-err", text: `${T("problems")}\n${r.problems.join("\n")}` };
    else banner = { cls: "kp-ok", text: T("applied")(r) };
    dirty = false;
  } catch (e) { banner = { cls: "kp-err", text: e.message }; }
  busy = false;
  await refresh();
}
async function showItem(kind, key) {
  busy = true;
  previewing = `${kind}:${key}`;
  render();
  try {
    const r = kind === "anim" ? await runJob("preview", { id: key }) : await runJob("previewLib", { state: key });
    banner = r.ok ? (r.problems?.length ? { cls: "kp-err", text: `${T("problems")}\n${r.problems.join("\n")}` } : { cls: "kp-ok", text: T("shown") })
      : { cls: "kp-err", text: r.note === "timeout" ? T("timeout") : (r.error || r.note || T("timeout")) };
  } catch (e) { banner = { cls: "kp-err", text: e.message }; }
  busy = false;
  previewing = null;
  await refresh();
}

// ── Импорт своей анимации ────────────────────────────────────────────────
async function startImport() {
  if (importOpen) return;
  let path = "";
  try { const r = await call("pickFile"); path = r?.path || ""; } catch (e) { banner = { cls: "kp-err", text: e.message }; render(); return; }
  if (!path) return;
  let info;
  try { info = await call("inspectFile", { path }); }
  catch (e) {
    const why = String(e?.message || "");
    banner = { cls: "kp-err", text: /unsupported|noanims/.test(why) ? T("unsupported") : `${T("unsupported")}\n${why}` };
    return render();
  }
  const name = path.split(/[\\/]/).pop().replace(/\.[^.]+$/, "");
  const multi = info.kind === "glb" || info.kind === "unity";
  importOpen = true;
  const bg = document.createElement("div");
  bg.className = "kp-modal-bg";
  bg.innerHTML = `<div class="kp-modal">
    <div class="mh"><h3>${esc(T("imp"))}</h3><button class="btn sm" id="impCancel">✕</button></div>
    <div class="muted" style="margin-bottom:10px;word-break:break-all">${esc(path)}</div>
    ${info.humanoid ? "" : `<div class="kp-notice">${esc(T("impNotHuman"))}</div>`}
    ${info.kind === "unity" ? `<div class="kp-notice">${esc(T("impUnity"))}</div>` : ""}
    ${multi ? `<div class="row" style="display:flex;justify-content:space-between;gap:8px"><span class="muted">${esc(T("impPick"))}</span>
        ${info.animations.length > 3 ? `<span class="row" style="display:flex;gap:6px"><button class="btn sm" id="impAll">${esc(T("impAll"))}</button><button class="btn sm" id="impNone">${esc(T("impNone"))}</button></span>` : ""}</div>
      <div style="max-height:280px;overflow:auto;margin:6px 0 10px">${info.animations.map((a, i) => `
        <label class="chk"><input type="checkbox" class="pick" value="${esc(a.name)}" ${i < 1 ? "checked" : ""}> ${esc(a.name)} <span class="muted">${a.pose ? esc(T("impPose")) : `${a.duration} ${esc(T("sec"))}`}${a.hands ? ` · ${esc(T("impHands"))}` : ""}</span></label>`).join("")}</div>`
      : `<label class="fld">${esc(T("impTitle"))}<input class="text" id="impTitle" value="${esc(name)}"></label>`}
    <div class="muted">${esc(T("impTimes"))}</div>
    <div class="filters" style="margin:6px 0 4px">${PERIODS.map((p) => `<span class="chip on" data-time="${p}">${esc(T(p))}</span>`).join("")}</div>
    <div class="muted" style="margin-bottom:10px">${esc(T("timesHint"))}</div>
    ${info.kind === "glb" ? "" : `
    <div class="opt" style="margin:6px 0">${esc(T("impFace"))}
      <select class="text" id="impExpr">${["", ...EXPRESSIONS].map((e) => `<option value="${e}">${e ? esc(T(e)) : esc(T("faceNone"))}</option>`).join("")}</select></div>
    <label class="chk"><input type="checkbox" id="impFingers" ${info.kind === "unity" ? "" : "checked"}> ${esc(T("impFingers"))}</label>`}
    <label class="chk"><input type="checkbox" id="impInplace" checked> ${esc(T("impInplace"))}</label>
    <div class="mf"><button class="btn sm" id="impCancel2">${esc(T("cancel"))}</button><button class="btn sm primary" id="impOk">${esc(T("impOk"))}</button></div>
  </div>`;
  document.body.appendChild(bg);
  const close = () => { importOpen = false; bg.remove(); };
  bg.querySelector("#impCancel").onclick = close;
  bg.querySelector("#impCancel2").onclick = close;
  const all = (on) => bg.querySelectorAll(".pick").forEach((x) => (x.checked = on));
  if (bg.querySelector("#impAll")) { bg.querySelector("#impAll").onclick = () => all(true); bg.querySelector("#impNone").onclick = () => all(false); }
  for (const chip of bg.querySelectorAll("[data-time]")) {
    chip.onclick = () => {
      if (chip.classList.contains("on") && bg.querySelectorAll("[data-time].on").length === 1) return toast(T("lastTime"));
      chip.classList.toggle("on");
    };
  }
  bg.querySelector("#impOk").onclick = async () => {
    const picks = [...bg.querySelectorAll(".pick:checked")].map((x) => x.value);
    const times = [...bg.querySelectorAll("[data-time].on")].map((x) => x.dataset.time);
    const params = { path, title: bg.querySelector("#impTitle")?.value, inplace: bg.querySelector("#impInplace")?.checked, times,
      expr: bg.querySelector("#impExpr")?.value || undefined, fingers: bg.querySelector("#impFingers")?.checked ? 20 : 0 };
    if (multi) {
      if (!picks.length) return;
      params.picks = picks;
    }
    bg.querySelector("#impOk").disabled = true;
    try {
      const r = await call("importFile", params);
      banner = { cls: "kp-ok", text: T("added")(r.added.length) };
      dirty = true;
    } catch (e) { banner = { cls: "kp-err", text: e.message }; }
    close();
    await refresh();
  };
}

refresh().then(() => {
  if (ui.tab === "behavior" && st.walk?.on) checkWalkPlace();
  if (ui.tab === "stickers" && typeof refreshStickers === "function") refreshStickers();
}).catch((e) => {
  const view = document.getElementById("kp-view");
  if (view) view.innerHTML = `<div class="kp-err">Контроллер Animation: ${esc(e.message)}</div>`;
});
