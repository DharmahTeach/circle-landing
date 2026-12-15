/* CirclePro Interactive Prompt & Effects Master */
(function () {
  "use strict";

  var BOT_USERNAME = "CircleProRobot";

  var FMT_ENC = { video: "v", voice: "a" };
  var AR_ENC = { "9:16": "916", "16:9": "169", "1:1": "11", "4:5": "45" };
  var VIS_ENC = {
    vhs: "vhs",
    noir: "noi",
    cinema: "cin",
    neon: "neo",
    glitch: "gli",
    y2k: "y2k",
    kodak: "kod",
    teal_orange: "tor",
    cyberpunk: "cyb",
    cold_edit: "cld",
    warm_sunset: "sun",
    fisheye: "fsh",
    dramatic_zoom: "zom",
    comic: "com",
    sketch: "skt",
    pixel: "pix",
  };
  var VOX_ENC = {
    alisa: "ali",
    dmitry: "dmi",
    child: "chi",
    autotune: "aut",
    anon: "ano",
    chipmunk: "chp",
    demon: "dem",
    robot: "rob",
    radio: "rad",
    podcast: "pod",
    "8d": "8d",
    megaphone: "meg",
    underwater: "und",
    cave: "cav",
  };
  var FRAMING_ENC = { blur_bg: "bl", face_track: "ft" };
  var FBLUR_ENC = { blur: "b", pixel: "p" };
  var BG_ENC = { bokeh: "bk", color_pop: "cp", studio: "st" };
  var WF_STYLE_ENC = { wave: "w", circle: "c", bars: "b" };
  var WF_THEME_ENC = { neon: "n", fire: "f", gold: "g", minimal: "m" };
  var BOOL_FLAGS = [
    ["c", "voice_clean"],
    ["s", "silence_cut"],
    ["b", "boomerang"],
    ["a", "boomerang_audio"],
    ["r", "reverse"],
    ["l", "slowed_reverb"],
    ["z", "stabilize"],
    ["t", "subtitles"],
  ];

  var RECIPES = [
    {
      id: "anon",
      icon: "🕵️",
      title: "Анонимный инсайд",
      desc: "Мозаика лица + скрытый голос",
      patch: { face_blur: "pixel", voice_fx: "anon" },
    },
    {
      id: "blogger",
      icon: "🎙",
      title: "Топ-блогер",
      desc: "Face Track + Подкаст + без пауз + сабы",
      patch: { framing: "face_track", voice_fx: "podcast", silence_cut: true, subtitles: true, subtitle_style: "karaoke" },
    },
    {
      id: "y2k_fit",
      icon: "📼",
      title: "Вайб 2000-х",
      desc: "Камера Y2K + кадр без обрезки",
      patch: { visual_fx: "y2k", framing: "blur_bg" },
    },
    {
      id: "night_edit",
      icon: "🌙",
      title: "Ночной эдит",
      desc: "Slowed + Reverb + холодный 3D LUT",
      patch: { slowed_reverb: true, visual_fx: "cold_edit" },
    },
    {
      id: "circle_pod",
      icon: "⭕",
      title: "Круговой спектр",
      desc: "Золотое кольцо + караоке-сабы",
      patch: { waveform: true, waveform_style: "circle", waveform_theme: "gold", subtitles: true },
    },
    {
      id: "cinema_portrait",
      icon: "🎬",
      title: "Кино-портрет",
      desc: "Боке-фон + Teal & Orange + чистый звук",
      patch: { bg_fx: "bokeh", visual_fx: "teal_orange", voice_clean: true },
    },
  ];

  var FORMATS = [
    { id: "circle", icon: "⭕", title: "Кружочек", desc: "Нативный Telegram 640×640 до 60 сек", pro: false },
    { id: "video", icon: "🎞", title: "Обычное видео", desc: "До 180 сек в нужном соотношении сторон", pro: false },
    { id: "voice", icon: "🎙", title: "Голосовое", desc: "Чистое OGG-сообщение из аудио или видео", pro: false },
  ];

  var ASPECTS = [
    { id: "", label: "Исходные" },
    { id: "9:16", label: "9:16 Reels" },
    { id: "16:9", label: "16:9 YouTube" },
    { id: "1:1", label: "1:1 Квадрат" },
    { id: "4:5", label: "4:5 Пост" },
  ];

  var VISUAL_FX = [
    { id: "y2k", icon: "📼", title: "Y2K 2000-е", desc: "Мягкое свечение bloom, тёплая плёнка и штамп REC", pro: true },
    { id: "glitch", icon: "👾", title: "TikTok Глитч", desc: "Хроматические вспышки и цифровой сдвиг RGB", pro: true },
    { id: "vhs", icon: "🎞", title: "VHS 90-е", desc: "Зерно, сдвиг каналов, виньетка и значок PLAY ▶", pro: true },
    { id: "kodak", icon: "📷", title: "Kodak 35mm", desc: "3D LUT тёплой киноплёнки с лёгким зерном", pro: true },
    { id: "teal_orange", icon: "🎬", title: "Teal & Orange", desc: "Голливудский кино-цветокор: бирюза в тенях, янтарь в светах", pro: true },
    { id: "cyberpunk", icon: "🌆", title: "Киберпанк", desc: "Неоновый 3D LUT с пурпурно-голубым контрастом", pro: true },
    { id: "cold_edit", icon: "🧊", title: "Холодный эдит", desc: "Атмосферный приглушённый сине-серый 3D LUT", pro: true },
    { id: "warm_sunset", icon: "🌅", title: "Закат", desc: "Золотой час с тёплым янтарным сиянием", pro: true },
    { id: "cinema", icon: "🎥", title: "Кино", desc: "Глубокий контраст и насыщенные тона", pro: true },
    { id: "neon", icon: "⚡", title: "Неон", desc: "Сочная насыщенность и резкость деталей", pro: true },
    { id: "noir", icon: "🖤", title: "Ч/Б Нуар", desc: "Стильное контрастное чёрно-белое кино", pro: false },
    { id: "fisheye", icon: "🔮", title: "0.5x Рыбий глаз", desc: "Эффект сверхширокого объектива / дверного глазка", pro: true },
    { id: "dramatic_zoom", icon: "🔍", title: "Наезд камеры", desc: "Плавное драматическое приближение к центру", pro: true },
    { id: "comic", icon: "💥", title: "Комикс", desc: "Мультяшная заливка и чёрная обводка контуров", pro: true },
    { id: "sketch", icon: "✏️", title: "Скетч", desc: "Рисунок карандашом на бумаге", pro: true },
    { id: "pixel", icon: "🕹", title: "8-bit Пиксель", desc: "Ретро-графика в стиле старых игр", pro: true },
  ];

  var FRAMING_FX = [
    { id: "crop", icon: "📐", title: "Авто-кроп центра", desc: "Классическая квадратная обрезка по центру кадра", pro: false },
    { id: "face_track", icon: "🎯", title: "Face Track (ИИ)", desc: "Камера сама плавно следит за лицом спикера в 16:9", pro: true },
    { id: "blur_bg", icon: "🖼", title: "Без обрезки (Blur)", desc: "Вмещает весь кадр целиком поверх размытого фона", pro: false },
  ];

  var BG_FX = [
    { id: "bokeh", icon: "📸", title: "Портретное боке", desc: "Мягко размывает задний фон за человеком", pro: true },
    { id: "color_pop", icon: "🎨", title: "Color Pop", desc: "Фон становится чёрно-белым, а человек — в цвете", pro: true },
    { id: "studio", icon: "🌌", title: "Студийный фон", desc: "Меняет фон на тёмный неоново-фиолетовый градиент", pro: true },
  ];

  var FACE_BLUR_FX = [
    { id: "blur", icon: "🫥", title: "Размытие лица", desc: "Мягко скрывает все лица в движении", pro: true },
    { id: "pixel", icon: "🕵️", title: "Мозаика на лицо", desc: "Пикселизация лиц в движении как в расследованиях", pro: true },
  ];

  var VOICE_FX = [
    { id: "podcast", icon: "🎙", title: "Подкаст-студия", desc: "Плотный бархатный голос, чистка шума и компрессия", pro: true },
    { id: "autotune", icon: "🎤", title: "Автотюн", desc: "Мягкий трэп/поп автотюн с подтяжкой нот", pro: true },
    { id: "8d", icon: "🎧", title: "8D-звук", desc: "Объёмное вращение звука вокруг головы в наушниках", pro: true },
    { id: "anon", icon: "🕵️", title: "Анонимный", desc: "Правдоподобный низкий тембр для скрытия личности", pro: true },
    { id: "alisa", icon: "🌸", title: "Алиса (жен.)", desc: "Реалистичный женский тембр с сохранением интонаций", pro: true },
    { id: "dmitry", icon: "⚡", title: "Дмитрий (муж.)", desc: "Уверенный реалистичный мужской голос", pro: true },
    { id: "child", icon: "🧒", title: "Ребёнок", desc: "Лёгкий и естественный детский тембр", pro: true },
    { id: "demon", icon: "👹", title: "Демон", desc: "Низкий устрашающий бас с эхом", pro: true },
    { id: "chipmunk", icon: "🐿", title: "Бурундук", desc: "Ускоренно-высокий мемный голосок", pro: true },
    { id: "robot", icon: "🤖", title: "Робот", desc: "Металлический синтетический модулятор", pro: true },
    { id: "radio", icon: "📻", title: "Рация", desc: "Узкополосный эффект телефонной трубки / рации", pro: true },
    { id: "megaphone", icon: "📢", title: "Мегафон", desc: "Громкий уличный рупор с лёгким перегрузом", pro: true },
    { id: "underwater", icon: "🫧", title: "Под водой", desc: "Глубокое приглушённое булькающее звучание", pro: true },
    { id: "cave", icon: "🦇", title: "Пещера / Стадион", desc: "Густое длинное эхо большого пространства", pro: true },
  ];

  var SPEEDS = [
    { val: 0.7, label: "0.7x" },
    { val: 1.0, label: "1.0x (норма)" },
    { val: 1.3, label: "1.3x" },
    { val: 1.5, label: "1.5x" },
    { val: 2.0, label: "2.0x" },
  ];

  var SUB_LANGS = [
    { id: "", label: "Язык оригинала" },
    { id: "ru", label: "Русский (перевод)" },
    { id: "en", label: "English (перевод)" },
    { id: "es", label: "Español (перевод)" },
    { id: "de", label: "Deutsch (перевод)" },
    { id: "fr", label: "Français (перевод)" },
    { id: "tr", label: "Türkçe (перевод)" },
    { id: "uk", label: "Українська (перевод)" },
  ];

  var WF_STYLES = [
    { id: "wave", icon: "🌊", title: "Живая волна", desc: "Классическая светящаяся линия звука", pro: false },
    { id: "circle", icon: "⭕", title: "Круговой спектр", desc: "Пульсирующие лучи по окружности кружочка", pro: true },
    { id: "bars", icon: "📊", title: "Эквалайзер", desc: "Ритмичные частотные столбики", pro: true },
  ];

  var WF_THEMES = [
    { id: "neon", label: "Неон", color: "#60d5ff", pro: false },
    { id: "fire", label: "Огонь", color: "#ff7a33", pro: true },
    { id: "gold", label: "Золото", color: "#ffd24d", pro: true },
    { id: "minimal", label: "Минимал", color: "#f4f6fa", pro: true },
  ];

  var TABS = [
    { id: "visual", icon: "🎞", label: "Стиль и цвет" },
    { id: "frame", icon: "🎯", label: "Кадр и приватность" },
    { id: "voice", icon: "🎭", label: "Голос и звук" },
    { id: "motion", icon: "⚡", label: "Движение" },
    { id: "subs_wave", icon: "💬", label: "Сабы и волна" },
  ];

  function defaultState() {
    return {
      output_format: "circle",
      aspect_ratio: "",
      visual_fx: "none",
      voice_fx: "none",
      voice_clean: false,
      silence_cut: false,
      speed: 1.0,
      boomerang: false,
      boomerang_audio: false,
      reverse: false,
      slowed_reverb: false,
      stabilize: false,
      framing: "crop",
      face_blur: "none",
      bg_fx: "none",
      subtitles: false,
      subtitle_lang: "",
      subtitle_style: "karaoke",
      waveform: false,
      waveform_style: "wave",
      waveform_theme: "neon",
    };
  }

  function cloneState(s) {
    return Object.assign({}, defaultState(), s);
  }

  function sanitizeState(raw) {
    var s = cloneState(raw);
    var cleared = [];

    if (s.output_format !== "video") {
      s.aspect_ratio = "";
    }

    if (s.output_format === "voice") {
      if (s.visual_fx !== "none") { s.visual_fx = "none"; cleared.push("визуальный стиль"); }
      if (s.framing !== "crop") { s.framing = "crop"; cleared.push("кадрирование"); }
      if (s.bg_fx !== "none") { s.bg_fx = "none"; cleared.push("эффект фона"); }
      if (s.face_blur !== "none") { s.face_blur = "none"; cleared.push("скрытие лица"); }
      if (s.stabilize) { s.stabilize = false; cleared.push("стабилизация"); }
      if (s.boomerang) { s.boomerang = false; s.boomerang_audio = false; cleared.push("бумеранг"); }
      if (s.subtitles) { s.subtitles = false; s.subtitle_lang = ""; cleared.push("субтитры"); }
      if (s.waveform) { s.waveform = false; cleared.push("аудиоволна"); }
    }

    if (s.waveform) {
      if (s.visual_fx !== "none") { s.visual_fx = "none"; cleared.push("визуальный стиль"); }
      if (s.framing !== "crop") { s.framing = "crop"; cleared.push("кадрирование"); }
      if (s.bg_fx !== "none") { s.bg_fx = "none"; cleared.push("эффект фона"); }
      if (s.face_blur !== "none") { s.face_blur = "none"; cleared.push("скрытие лица"); }
      if (s.stabilize) { s.stabilize = false; cleared.push("стабилизация"); }
      if (s.boomerang) { s.boomerang = false; s.boomerang_audio = false; cleared.push("бумеранг"); }
    } else {
      s.waveform_style = s.waveform_style || "wave";
      s.waveform_theme = s.waveform_theme || "neon";
    }

    if (s.boomerang) {
      if (s.reverse) { s.reverse = false; cleared.push("реверс"); }
      if (s.subtitles) { s.subtitles = false; s.subtitle_lang = ""; cleared.push("субтитры"); }
      if (!s.boomerang_audio) {
        if (s.voice_fx !== "none") { s.voice_fx = "none"; cleared.push("эффект голоса"); }
        if (s.voice_clean) { s.voice_clean = false; cleared.push("чистка шума"); }
        if (s.silence_cut) { s.silence_cut = false; cleared.push("удаление пауз"); }
        if (s.slowed_reverb) { s.slowed_reverb = false; cleared.push("Slowed + Reverb"); }
      }
    } else {
      s.boomerang_audio = false;
    }

    if (s.slowed_reverb && Math.abs(s.speed - 1.0) > 0.02) {
      s.speed = 1.0;
      cleared.push("скорость");
    }

    if ((s.visual_fx === "noir" || s.visual_fx === "sketch") && s.bg_fx === "color_pop") {
      s.bg_fx = "none";
      cleared.push("Color Pop");
    }
    if ((s.visual_fx === "sketch" || s.visual_fx === "pixel") && s.bg_fx === "bokeh") {
      s.bg_fx = "none";
      cleared.push("портретное боке");
    }

    if (s.voice_fx === "podcast" && s.voice_clean) {
      s.voice_clean = false;
    }

    if (!s.subtitles) {
      s.subtitle_lang = "";
    }

    return { state: s, cleared: cleared };
  }

  function getDisabledReason(kind, value, state) {
    var isVoice = state.output_format === "voice";
    if (isVoice && ["visual_fx", "framing", "bg_fx", "face_blur", "stabilize", "boomerang", "boomerang_audio", "subtitles", "waveform", "aspect_ratio"].indexOf(kind) !== -1) {
      return "Недоступно для голосового сообщения";
    }

    if (state.waveform && ["visual_fx", "framing", "bg_fx", "face_blur", "stabilize", "boomerang", "boomerang_audio"].indexOf(kind) !== -1) {
      return "Аудиоволна заменяет видеоряд";
    }

    if (kind === "reverse" && state.boomerang) {
      return "Конфликтует с Бумерангом";
    }
    if (kind === "boomerang" && state.reverse) {
      return "Конфликтует с Реверсом";
    }
    if (kind === "subtitles" && state.boomerang) {
      return "На бумеранге субтитры не синхронизируются";
    }
    if (state.boomerang && !state.boomerang_audio && ["voice_fx", "voice_clean", "silence_cut", "slowed_reverb"].indexOf(kind) !== -1) {
      return "Включите «Бумеранг со звуком»";
    }
    if (kind === "speed" && value !== 1.0 && state.slowed_reverb) {
      return "Slowed + Reverb сам задаёт 0.83x";
    }
    if (kind === "slowed_reverb" && Math.abs(state.speed - 1.0) > 0.02) {
      return "Сбросьте скорость на 1.0x";
    }
    if (kind === "bg_fx" && value === "color_pop" && (state.visual_fx === "noir" || state.visual_fx === "sketch")) {
      return "Ч/Б стиль обесцветит передний план";
    }
    if (kind === "visual_fx" && (value === "noir" || value === "sketch") && state.bg_fx === "color_pop") {
      return "Конфликтует с Color Pop";
    }
    if (kind === "bg_fx" && value === "bokeh" && (state.visual_fx === "sketch" || state.visual_fx === "pixel")) {
      return "Стилизация перекроет размытие боке";
    }
    if (kind === "visual_fx" && (value === "sketch" || value === "pixel") && state.bg_fx === "bokeh") {
      return "Конфликтует с портретным боке";
    }
    if (kind === "voice_clean" && state.voice_fx === "podcast") {
      return "Чистка шума уже встроена в «Подкаст»";
    }
    return "";
  }

  function isProState(s) {
    if (s.subtitles) return true;
    if (s.voice_clean || s.silence_cut) return true;
    if (s.voice_fx && s.voice_fx !== "none") return true;
    if (s.visual_fx && s.visual_fx !== "none" && s.visual_fx !== "noir") return true;
    if (s.boomerang || s.reverse || s.slowed_reverb) return true;
    if (s.stabilize) return true;
    if (s.framing === "face_track") return true;
    if (s.face_blur && s.face_blur !== "none") return true;
    if (s.bg_fx && s.bg_fx !== "none") return true;
    if (s.waveform && (s.waveform_style !== "wave" || s.waveform_theme !== "neon")) return true;
    return false;
  }

  function encodeRecipe(rawState) {
    var s = sanitizeState(rawState).state;
    var tokens = [];

    if (FMT_ENC[s.output_format]) tokens.push("f" + FMT_ENC[s.output_format]);
    if (s.output_format === "video" && AR_ENC[s.aspect_ratio]) tokens.push("ar" + AR_ENC[s.aspect_ratio]);
    if (VIS_ENC[s.visual_fx]) tokens.push("vx" + VIS_ENC[s.visual_fx]);
    if (VOX_ENC[s.voice_fx]) tokens.push("ax" + VOX_ENC[s.voice_fx]);
    if (FRAMING_ENC[s.framing]) tokens.push("fr" + FRAMING_ENC[s.framing]);
    if (FBLUR_ENC[s.face_blur]) tokens.push("fb" + FBLUR_ENC[s.face_blur]);
    if (BG_ENC[s.bg_fx]) tokens.push("bg" + BG_ENC[s.bg_fx]);

    if (Math.abs(s.speed - 1.0) > 0.02 && !s.slowed_reverb) {
      var spInt = Math.round(s.speed * 10);
      tokens.push("sp" + (spInt < 10 ? "0" + spInt : String(spInt)));
    }
    if (s.subtitles) {
      if (s.subtitle_lang) tokens.push("sl" + s.subtitle_lang);
      if (s.subtitle_style === "classic") tokens.push("ssc");
    }
    if (s.waveform) {
      var ws = WF_STYLE_ENC[s.waveform_style] || "w";
      var wt = WF_THEME_ENC[s.waveform_theme] || "n";
      tokens.push("wf" + ws + wt);
    }
    var flags = "";
    for (var i = 0; i < BOOL_FLAGS.length; i++) {
      if (s[BOOL_FLAGS[i][1]]) flags += BOOL_FLAGS[i][0];
    }
    if (flags) tokens.push("o" + flags);

    if (!tokens.length) return "p_base";
    return ("p_" + tokens.join("-")).slice(0, 64);
  }

  // Expose codec for automated parity tests
  window.CircleBuilderCodec = {
    encodeRecipe: encodeRecipe,
    isProState: isProState,
    sanitizeState: sanitizeState,
    getDisabledReason: getDisabledReason,
  };

  var VIS_PROMPT = {
    y2k: "включи стиль Y2K 2000-х со штампом REC",
    glitch: "добавь эффект TikTok-глитча",
    vhs: "сделай в ретро-стиле VHS 90-х",
    kodak: "наложи киноплёнку Kodak 35mm",
    teal_orange: "примени киношный цветокор Teal & Orange",
    cyberpunk: "сделай в стиле Киберпанк",
    cold_edit: "наложи холодный цветокор для эдита",
    warm_sunset: "добавь тёплый закатный цветокор",
    cinema: "сделай контрастный кино-фильтр",
    neon: "сделай яркий неоновый фильтр",
    noir: "сделай чёрно-белый Нуар",
    fisheye: "включи эффект ширика 0.5x рыбий глаз",
    dramatic_zoom: "добавь плавный драматичный наезд камеры",
    comic: "стилизуй видео под комикс",
    sketch: "сделай как карандашный скетч",
    pixel: "стилизуй под 8-bit пиксель-арт",
  };

  var VOX_PROMPT = {
    podcast: "сделай студийный подкаст-голос",
    autotune: "добавь мягкий автотюн на голос",
    "8d": "сделай объёмный 8D-звук",
    anon: "измени голос на анонимный низкий",
    alisa: "смени голос на женский (Алиса)",
    dmitry: "смени голос на мужской (Дмитрий)",
    child: "смени голос на детский",
    demon: "сделай голос демона",
    chipmunk: "сделай голос бурундука",
    robot: "сделай голос робота",
    radio: "сделай эффект рации",
    megaphone: "сделай звук как через мегафон",
    underwater: "сделай звук как из-под воды",
    cave: "добавь эхо пещеры",
  };

  var SUB_LANG_PROMPT = {
    ru: "с переводом на русский",
    en: "с переводом на английский",
    es: "с переводом на испанский",
    de: "с переводом на немецкий",
    fr: "с переводом на французский",
    tr: "с переводом на турецкий",
    uk: "с переводом на украинский",
  };

  var WF_STYLE_PROMPT = {
    wave: "живая аудиоволна",
    circle: "круговой спектр",
    bars: "частотный эквалайзер",
  };

  var WF_THEME_PROMPT = {
    neon: "в неоновой теме",
    fire: "в огненной теме",
    gold: "в золотой теме",
    minimal: "в минималистичной белой теме",
  };

  function buildPrompt(s) {
    var head =
      s.output_format === "voice"
        ? "Сделай голосовое сообщение"
        : s.output_format === "video"
        ? (s.aspect_ratio ? "Сделай обычное видео (" + s.aspect_ratio + ")" : "Сделай обычное видео")
        : "Сделай кружочек";

    var parts = [];
    if (s.waveform) {
      parts.push("визуализатор «" + (WF_STYLE_PROMPT[s.waveform_style] || "живая аудиоволна") + "» " + (WF_THEME_PROMPT[s.waveform_theme] || ""));
    }
    if (s.framing === "face_track") parts.push("включи умное слежение за лицом (Face Track)");
    if (s.framing === "blur_bg") parts.push("впиши весь кадр без обрезки на размытом фоне");
    if (s.bg_fx === "bokeh") parts.push("размой задний фон (портретное боке)");
    if (s.bg_fx === "color_pop") parts.push("сделай фон чёрно-белым, а меня оставь цветным (Color Pop)");
    if (s.bg_fx === "studio") parts.push("замени фон на тёмный студийный градиент");
    if (s.face_blur === "blur") parts.push("размой лицо в движении");
    if (s.face_blur === "pixel") parts.push("запиксель лицо в движении (мозаика)");
    if (s.stabilize) parts.push("стабилизируй тряску камеры");
    if (s.visual_fx !== "none" && VIS_PROMPT[s.visual_fx]) parts.push(VIS_PROMPT[s.visual_fx]);
    if (s.voice_fx !== "none" && VOX_PROMPT[s.voice_fx]) parts.push(VOX_PROMPT[s.voice_fx]);
    if (s.voice_clean) parts.push("убери уличный шум и выровняй громкость");
    if (s.silence_cut) parts.push("вырежи паузы тишины");
    if (s.slowed_reverb) parts.push("примени Slowed + Reverb");
    else if (Math.abs(s.speed - 1.0) > 0.02) parts.push("установи скорость " + s.speed + "x");
    if (s.boomerang) parts.push(s.boomerang_audio ? "сделай бумеранг со звуком туда-обратно" : "сделай бумеранг (без звука)");
    if (s.reverse) parts.push("разверни видео задом наперёд (реверс)");
    if (s.subtitles) {
      var st = s.subtitle_style === "classic" ? "классические субтитры" : "караоке-субтитры";
      var sl = s.subtitle_lang && SUB_LANG_PROMPT[s.subtitle_lang] ? " " + SUB_LANG_PROMPT[s.subtitle_lang] : "";
      parts.push("добавь " + st + sl);
    }

    if (!parts.length) {
      return head + " в стандартной обработке с аккуратной цветокоррекцией.";
    }
    return head + ": " + parts.join(", ") + ".";
  }

  function findItemTitle(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i].icon + " " + list[i].title;
    }
    return id;
  }

  function buildActiveChips(s) {
    var chips = [];
    if (s.output_format === "video") {
      chips.push({ key: "format", label: "🎞 Видео", clearPatch: null });
      if (s.aspect_ratio) {
        chips.push({ key: "aspect_ratio", label: "📐 " + s.aspect_ratio, clearPatch: { aspect_ratio: "" } });
      }
    } else if (s.output_format === "voice") {
      chips.push({ key: "format", label: "🎙 Голосовое", clearPatch: null });
    } else {
      chips.push({ key: "format", label: "⭕ Кружочек", clearPatch: null });
    }

    if (s.visual_fx !== "none") {
      chips.push({ key: "visual_fx", label: findItemTitle(VISUAL_FX, s.visual_fx), clearPatch: { visual_fx: "none" } });
    }
    if (s.framing !== "crop") {
      chips.push({ key: "framing", label: findItemTitle(FRAMING_FX, s.framing), clearPatch: { framing: "crop" } });
    }
    if (s.bg_fx !== "none") {
      chips.push({ key: "bg_fx", label: findItemTitle(BG_FX, s.bg_fx), clearPatch: { bg_fx: "none" } });
    }
    if (s.face_blur !== "none") {
      chips.push({ key: "face_blur", label: findItemTitle(FACE_BLUR_FX, s.face_blur), clearPatch: { face_blur: "none" } });
    }
    if (s.stabilize) {
      chips.push({ key: "stabilize", label: "📐 Стабилизация", clearPatch: { stabilize: false } });
    }
    if (s.voice_fx !== "none") {
      chips.push({ key: "voice_fx", label: findItemTitle(VOICE_FX, s.voice_fx), clearPatch: { voice_fx: "none" } });
    }
    if (s.voice_clean) {
      chips.push({ key: "voice_clean", label: "✨ Без шума", clearPatch: { voice_clean: false } });
    }
    if (s.silence_cut) {
      chips.push({ key: "silence_cut", label: "✂️ Без пауз", clearPatch: { silence_cut: false } });
    }
    if (s.slowed_reverb) {
      chips.push({ key: "slowed_reverb", label: "🌙 Slowed+Reverb", clearPatch: { slowed_reverb: false } });
    } else if (Math.abs(s.speed - 1.0) > 0.02) {
      chips.push({ key: "speed", label: "⚡ " + s.speed + "x", clearPatch: { speed: 1.0 } });
    }
    if (s.boomerang) {
      chips.push({
        key: "boomerang",
        label: "🔁 Бумеранг",
        clearPatch: { boomerang: false, boomerang_audio: false },
      });
      if (s.boomerang_audio) {
        chips.push({
          key: "boomerang_audio",
          label: "🔊 Звук бумеранга",
          clearPatch: { boomerang_audio: false },
        });
      }
    }
    if (s.reverse) {
      chips.push({ key: "reverse", label: "⏪ Реверс", clearPatch: { reverse: false } });
    }
    if (s.subtitles) {
      chips.push({
        key: "subtitles",
        label: "💬 Сабы" + (s.subtitle_lang ? " (" + s.subtitle_lang.toUpperCase() + ")" : ""),
        clearPatch: { subtitles: false, subtitle_lang: "" },
      });
    }
    if (s.waveform) {
      chips.push({
        key: "waveform",
        label: "🌊 " + s.waveform_style + " · " + s.waveform_theme,
        clearPatch: { waveform: false },
      });
    }
    return chips;
  }

  function computeRenderSpeed(s) {
    var usesCv = s.framing === "face_track" || s.face_blur !== "none" || s.bg_fx !== "none" || s.visual_fx === "comic" || s.visual_fx === "sketch" || s.visual_fx === "pixel" || s.stabilize || (s.waveform && s.waveform_style === "circle");
    if (usesCv) return { icon: "🧠", text: "AI-обработка (~6–15 сек)" };
    if (s.subtitles || ["alisa", "dmitry", "child", "anon", "autotune"].indexOf(s.voice_fx) !== -1) {
      return { icon: "⏱", text: "Студийный рендер (~4–9 сек)" };
    }
    return { icon: "⚡", text: "Молниеносно (~2–4 сек)" };
  }

  // Mount Builder
  var root = document.getElementById("builder");
  if (!root) return;

  var recipesEl = root.querySelector("[data-builder-recipes]");
  var formatsEl = root.querySelector("[data-builder-formats]");
  var aspectWrapEl = root.querySelector("[data-builder-aspect-wrap]");
  var aspectsEl = root.querySelector("[data-builder-aspects]");
  var selectedBarEl = root.querySelector("[data-builder-selected-bar]");
  var tabsEl = root.querySelector("[data-builder-tabs]");
  var panelEl = root.querySelector("[data-builder-panel]");
  var toastEl = root.querySelector("[data-builder-toast]");
  var previewStageEl = root.querySelector("[data-builder-stage]");
  var previewHudEl = root.querySelector("[data-builder-hud]");
  var previewSubEl = root.querySelector("[data-builder-sub]");
  var previewFaceEl = root.querySelector("[data-builder-face]");
  var previewWaveEl = root.querySelector("[data-builder-wave]");
  var previewVoiceEl = root.querySelector("[data-builder-voice-preview]");
  var chipsEl = root.querySelector("[data-builder-chips]");
  var tierEl = root.querySelector("[data-builder-tier]");
  var speedBadgeEl = root.querySelector("[data-builder-speed]");
  var promptEl = root.querySelector("[data-builder-prompt]");
  var copyBtn = root.querySelector("[data-builder-copy]");
  var openBtn = root.querySelector("[data-builder-open]");
  var applyBtn = root.querySelector("[data-builder-apply]");
  var copyCloseBtn = root.querySelector("[data-builder-copy-close]");
  var resetBtn = root.querySelector("[data-builder-reset]");
  var mobileBar = root.querySelector("[data-builder-mobile-bar]");
  var mobileCopyBtn = root.querySelector("[data-builder-mobile-copy]");
  var mobileOpenBtn = root.querySelector("[data-builder-mobile-open]");

  var isWebApp = root.getAttribute("data-webapp") === "1";
  var tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  var launchSrc = "";
  try {
    launchSrc = new URLSearchParams(window.location.search).get("src") || "web";
  } catch (e) {
    launchSrc = "web";
  }

  function haptic(kind, val) {
    if (!tg || !tg.HapticFeedback) return;
    try {
      if (kind === "impact" && typeof tg.HapticFeedback.impactOccurred === "function") {
        tg.HapticFeedback.impactOccurred(val || "light");
      } else if (kind === "notify" && typeof tg.HapticFeedback.notificationOccurred === "function") {
        tg.HapticFeedback.notificationOccurred(val || "success");
      }
    } catch (e) {}
  }

  function syncWebAppTheme() {
    if (!isWebApp || !tg) return;
    var isDark = tg.colorScheme === "dark";
    document.body.classList.toggle("webapp-dark", isDark);
    try {
      if (typeof tg.setHeaderColor === "function") {
        tg.setHeaderColor(isDark ? "#110f24" : "#faf9fc");
      }
      if (typeof tg.setBackgroundColor === "function") {
        tg.setBackgroundColor(isDark ? "#0d0b1a" : "#faf9fc");
      }
    } catch (e) {}
  }

  var state = defaultState();
  var activeTab = "visual";
  var activeRecipeId = "";
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 3200);
  }

  function applyPatch(patch, recipeId) {
    activeRecipeId = recipeId || "";
    var next = cloneState(state);
    if (recipeId) {
      next = cloneState(patch);
    } else {
      Object.assign(next, patch);
    }
    var res = sanitizeState(next);
    state = res.state;
    haptic("impact", "light");
    if (res.cleared.length) {
      showToast("Автоматически отключены несовместимые: " + res.cleared.join(", "));
    }
    renderAll();
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function createFxCard(opts) {
    var reason = opts.disabledReason || "";
    var card = el("button", "fx-card" + (opts.active ? " is-active" : "") + (reason ? " is-disabled" : ""));
    card.type = "button";
    card.setAttribute("data-fx-kind", opts.kind);
    card.setAttribute("data-fx-val", String(opts.val));
    card.setAttribute("aria-pressed", opts.active ? "true" : "false");
    if (reason) {
      card.setAttribute("aria-disabled", "true");
      card.title = reason;
    }

    var top = el("div", "fx-card-top");
    var titleWrap = el("div", "fx-card-title");
    titleWrap.appendChild(el("span", "fx-card-icon", opts.icon));
    titleWrap.appendChild(el("span", "", opts.title));
    top.appendChild(titleWrap);
    top.appendChild(el("span", "fx-badge " + (opts.pro ? "fx-badge-pro" : "fx-badge-free"), opts.pro ? "PRO" : "FREE"));
    card.appendChild(top);

    card.appendChild(el("div", "fx-card-desc", opts.desc));
    if (reason) {
      card.appendChild(el("div", "fx-card-lock", "🔒 " + reason));
    }

    card.addEventListener("click", function () {
      if (reason) {
        haptic("notify", "warning");
        showToast(reason);
        return;
      }
      opts.onSelect();
    });
    return card;
  }

  function renderRecipes() {
    if (!recipesEl) return;
    recipesEl.innerHTML = "";
    RECIPES.forEach(function (r) {
      var btn = el("button", "recipe-pill" + (activeRecipeId === r.id ? " is-active" : ""));
      btn.type = "button";
      btn.setAttribute("data-recipe", r.id);
      btn.appendChild(el("span", "recipe-pill-icon", r.icon));
      var txt = el("span", "recipe-pill-text");
      txt.appendChild(el("strong", "", r.title));
      txt.appendChild(el("small", "", r.desc));
      btn.appendChild(txt);
      btn.addEventListener("click", function () {
        applyPatch(r.patch, r.id);
      });
      recipesEl.appendChild(btn);
    });
  }

  function renderFormats() {
    if (formatsEl) {
      formatsEl.innerHTML = "";
      FORMATS.forEach(function (f) {
        var btn = el("button", "format-pill" + (state.output_format === f.id ? " is-active" : ""));
        btn.type = "button";
        btn.setAttribute("data-format", f.id);
        btn.appendChild(el("span", "format-pill-icon", f.icon));
        var box = el("span", "format-pill-body");
        box.appendChild(el("strong", "", f.title));
        box.appendChild(el("small", "", f.desc));
        btn.appendChild(box);
        btn.addEventListener("click", function () {
          applyPatch({ output_format: f.id });
        });
        formatsEl.appendChild(btn);
      });
    }

    if (aspectWrapEl && aspectsEl) {
      aspectWrapEl.hidden = state.output_format !== "video";
      if (!aspectWrapEl.hidden) {
        aspectsEl.innerHTML = "";
        ASPECTS.forEach(function (ar) {
          var b = el("button", "chip-btn" + (state.aspect_ratio === ar.id ? " is-active" : ""), ar.label);
          b.type = "button";
          b.addEventListener("click", function () {
            applyPatch({ aspect_ratio: ar.id });
          });
          aspectsEl.appendChild(b);
        });
      }
    }
  }

  function renderTabs() {
    if (!tabsEl) return;
    tabsEl.innerHTML = "";
    TABS.forEach(function (tab) {
      var disabledForVoice = state.output_format === "voice" && ["visual", "frame", "subs_wave"].indexOf(tab.id) !== -1;
      var btn = el(
        "button",
        "builder-tab" + (activeTab === tab.id ? " is-active" : "") + (disabledForVoice ? " is-muted" : "")
      );
      btn.type = "button";
      btn.setAttribute("data-builder-tab", tab.id);
      btn.setAttribute("aria-selected", activeTab === tab.id ? "true" : "false");
      btn.textContent = tab.icon + " " + tab.label;
      btn.addEventListener("click", function () {
        activeTab = tab.id;
        renderTabs();
        renderPanel();
      });
      tabsEl.appendChild(btn);
    });
  }

  function renderPanel() {
    if (!panelEl) return;
    panelEl.innerHTML = "";

    if (activeTab === "visual") {
      panelEl.appendChild(el("div", "panel-hint", "Выберите один цветовой вайб или стилизацию кадра (повторный клик снимает эффект):"));
      var grid = el("div", "fx-grid");
      VISUAL_FX.forEach(function (item) {
        var active = state.visual_fx === item.id;
        grid.appendChild(createFxCard({
          kind: "visual_fx",
          val: item.id,
          icon: item.icon,
          title: item.title,
          desc: item.desc,
          pro: item.pro,
          active: active,
          disabledReason: getDisabledReason("visual_fx", item.id, state),
          onSelect: function () {
            applyPatch({ visual_fx: active ? "none" : item.id });
          },
        }));
      });
      panelEl.appendChild(grid);
    } else if (activeTab === "frame") {
      panelEl.appendChild(el("div", "panel-group-title", "Кадрирование видео (1 из 3)"));
      var g1 = el("div", "fx-grid");
      FRAMING_FX.forEach(function (item) {
        var active = state.framing === item.id;
        g1.appendChild(createFxCard({
          kind: "framing",
          val: item.id,
          icon: item.icon,
          title: item.title,
          desc: item.desc,
          pro: item.pro,
          active: active,
          disabledReason: getDisabledReason("framing", item.id, state),
          onSelect: function () {
            applyPatch({ framing: item.id });
          },
        }));
      });
      panelEl.appendChild(g1);

      panelEl.appendChild(el("div", "panel-group-title", "Фон портрета — AI-сегментация (можно сочетать с цветофильтрами)"));
      var g2 = el("div", "fx-grid");
      BG_FX.forEach(function (item) {
        var active = state.bg_fx === item.id;
        g2.appendChild(createFxCard({
          kind: "bg_fx",
          val: item.id,
          icon: item.icon,
          title: item.title,
          desc: item.desc,
          pro: item.pro,
          active: active,
          disabledReason: getDisabledReason("bg_fx", item.id, state),
          onSelect: function () {
            applyPatch({ bg_fx: active ? "none" : item.id });
          },
        }));
      });
      panelEl.appendChild(g2);

      panelEl.appendChild(el("div", "panel-group-title", "Приватность и стабилизация"));
      var g3 = el("div", "fx-grid");
      FACE_BLUR_FX.forEach(function (item) {
        var active = state.face_blur === item.id;
        g3.appendChild(createFxCard({
          kind: "face_blur",
          val: item.id,
          icon: item.icon,
          title: item.title,
          desc: item.desc,
          pro: item.pro,
          active: active,
          disabledReason: getDisabledReason("face_blur", item.id, state),
          onSelect: function () {
            applyPatch({ face_blur: active ? "none" : item.id });
          },
        }));
      });
      g3.appendChild(createFxCard({
        kind: "stabilize",
        val: "true",
        icon: "📐",
        title: "Стабилизация",
        desc: "Убирает тряску рук при съёмке на ходу (2 прохода)",
        pro: true,
        active: state.stabilize,
        disabledReason: getDisabledReason("stabilize", true, state),
        onSelect: function () {
          applyPatch({ stabilize: !state.stabilize });
        },
      }));
      panelEl.appendChild(g3);
    } else if (activeTab === "voice") {
      panelEl.appendChild(el("div", "panel-group-title", "Студийная чистка и динамика речи"));
      var gTop = el("div", "fx-grid");
      gTop.appendChild(createFxCard({
        kind: "voice_clean",
        val: "true",
        icon: "✨",
        title: "Чистый звук",
        desc: "Убирает шум улицы, ветер и выравнивает громкость",
        pro: true,
        active: state.voice_clean,
        disabledReason: getDisabledReason("voice_clean", true, state),
        onSelect: function () {
          applyPatch({ voice_clean: !state.voice_clean });
        },
      }));
      gTop.appendChild(createFxCard({
        kind: "silence_cut",
        val: "true",
        icon: "✂️",
        title: "Вырезать паузы",
        desc: "Автоматически удаляет длинные заминки тишины",
        pro: true,
        active: state.silence_cut,
        disabledReason: getDisabledReason("silence_cut", true, state),
        onSelect: function () {
          applyPatch({ silence_cut: !state.silence_cut });
        },
      }));
      panelEl.appendChild(gTop);

      panelEl.appendChild(el("div", "panel-group-title", "Тембр и аудио-эффекты (1 из 14)"));
      var gV = el("div", "fx-grid");
      VOICE_FX.forEach(function (item) {
        var active = state.voice_fx === item.id;
        gV.appendChild(createFxCard({
          kind: "voice_fx",
          val: item.id,
          icon: item.icon,
          title: item.title,
          desc: item.desc,
          pro: item.pro,
          active: active,
          disabledReason: getDisabledReason("voice_fx", item.id, state),
          onSelect: function () {
            applyPatch({ voice_fx: active ? "none" : item.id });
          },
        }));
      });
      panelEl.appendChild(gV);
    } else if (activeTab === "motion") {
      panelEl.appendChild(el("div", "panel-group-title", "Скорость воспроизведения"));
      var spRow = el("div", "chip-btn-row");
      SPEEDS.forEach(function (sp) {
        var r = getDisabledReason("speed", sp.val, state);
        var b = el(
          "button",
          "chip-btn" + (Math.abs(state.speed - sp.val) < 0.05 && !state.slowed_reverb ? " is-active" : "") + (r ? " is-disabled" : ""),
          sp.label
        );
        b.type = "button";
        b.setAttribute("data-fx-kind", "speed");
        b.setAttribute("data-fx-val", String(sp.val));
        if (r) {
          b.setAttribute("aria-disabled", "true");
          b.title = r;
        }
        b.addEventListener("click", function () {
          if (r) { showToast(r); return; }
          applyPatch({ speed: sp.val });
        });
        spRow.appendChild(b);
      });
      panelEl.appendChild(spRow);

      panelEl.appendChild(el("div", "panel-group-title", "Эффекты времени и петли"));
      var gM = el("div", "fx-grid");
      gM.appendChild(createFxCard({
        kind: "slowed_reverb",
        val: "true",
        icon: "🌙",
        title: "Slowed + Reverb",
        desc: "Замедление 0.83x с понижением тона, ревербом и виньеткой",
        pro: true,
        active: state.slowed_reverb,
        disabledReason: getDisabledReason("slowed_reverb", true, state),
        onSelect: function () {
          applyPatch({ slowed_reverb: !state.slowed_reverb });
        },
      }));
      gM.appendChild(createFxCard({
        kind: "boomerang",
        val: "true",
        icon: "🔁",
        title: "Бумеранг (до 15с)",
        desc: "Эффект туда-обратно (по умолчанию без звука)",
        pro: true,
        active: state.boomerang,
        disabledReason: getDisabledReason("boomerang", true, state),
        onSelect: function () {
          applyPatch({ boomerang: !state.boomerang });
        },
      }));
      if (state.boomerang) {
        gM.appendChild(createFxCard({
          kind: "boomerang_audio",
          val: "true",
          icon: "🔊",
          title: "Бумеранг со звуком",
          desc: "Сохраняет звук вперёд + назад синхронно с видео",
          pro: true,
          active: state.boomerang_audio,
          disabledReason: getDisabledReason("boomerang_audio", true, state),
          onSelect: function () {
            applyPatch({ boomerang_audio: !state.boomerang_audio });
          },
        }));
      }
      gM.appendChild(createFxCard({
        kind: "reverse",
        val: "true",
        icon: "⏪",
        title: "Реверс",
        desc: "Полная перемотка видео и звука задом наперёд",
        pro: true,
        active: state.reverse,
        disabledReason: getDisabledReason("reverse", true, state),
        onSelect: function () {
          applyPatch({ reverse: !state.reverse });
        },
      }));
      panelEl.appendChild(gM);
    } else if (activeTab === "subs_wave") {
      panelEl.appendChild(el("div", "panel-group-title", "Субтитры по речи (Whisper Large v3)"));
      var gS = el("div", "fx-grid");
      gS.appendChild(createFxCard({
        kind: "subtitles",
        val: "true",
        icon: "💬",
        title: "Караоке-субтитры",
        desc: "Крупные субтитры с подсветкой активного слова как в CapCut",
        pro: true,
        active: state.subtitles,
        disabledReason: getDisabledReason("subtitles", true, state),
        onSelect: function () {
          applyPatch({ subtitles: !state.subtitles });
        },
      }));
      panelEl.appendChild(gS);

      if (state.subtitles) {
        var subRow = el("div", "sub-options-box");
        var styleLabel = el("div", "panel-sub-label", "Стиль субтитров:");
        var styleBtns = el("div", "chip-btn-row");
        [
          { id: "karaoke", label: "✨ Караоке (подсветка слова)" },
          { id: "classic", label: "📝 Классика (белый текст)" },
        ].forEach(function (st) {
          var b = el("button", "chip-btn" + (state.subtitle_style === st.id ? " is-active" : ""), st.label);
          b.type = "button";
          b.addEventListener("click", function () { applyPatch({ subtitle_style: st.id }); });
          styleBtns.appendChild(b);
        });
        subRow.appendChild(styleLabel);
        subRow.appendChild(styleBtns);

        var langLabel = el("div", "panel-sub-label", "Язык субтитров:");
        var langSel = el("select", "builder-select");
        langSel.setAttribute("aria-label", "Язык субтитров");
        SUB_LANGS.forEach(function (lg) {
          var opt = el("option", "", lg.label);
          opt.value = lg.id;
          if (state.subtitle_lang === lg.id) opt.selected = true;
          langSel.appendChild(opt);
        });
        langSel.addEventListener("change", function () {
          applyPatch({ subtitle_lang: langSel.value });
        });
        subRow.appendChild(langLabel);
        subRow.appendChild(langSel);
        panelEl.appendChild(subRow);
      }

      panelEl.appendChild(el("div", "panel-group-title", "Визуализатор звука (для голосовых и аудио)"));
      var gW = el("div", "fx-grid");
      gW.appendChild(createFxCard({
        kind: "waveform",
        val: "true",
        icon: "🌊",
        title: "Живая аудиоволна",
        desc: "Заменяет картинку на студийный фон с анимацией звука",
        pro: false,
        active: state.waveform,
        disabledReason: getDisabledReason("waveform", true, state),
        onSelect: function () {
          applyPatch({ waveform: !state.waveform });
        },
      }));
      panelEl.appendChild(gW);

      if (state.waveform) {
        var wfBox = el("div", "sub-options-box");
        wfBox.appendChild(el("div", "panel-sub-label", "Форма визуализатора:"));
        var wfStyleGrid = el("div", "fx-grid");
        WF_STYLES.forEach(function (ws) {
          wfStyleGrid.appendChild(createFxCard({
            kind: "waveform_style",
            val: ws.id,
            icon: ws.icon,
            title: ws.title,
            desc: ws.desc,
            pro: ws.pro,
            active: state.waveform_style === ws.id,
            disabledReason: "",
            onSelect: function () { applyPatch({ waveform_style: ws.id }); },
          }));
        });
        wfBox.appendChild(wfStyleGrid);

        wfBox.appendChild(el("div", "panel-sub-label", "Цветовая тема:"));
        var themeRow = el("div", "chip-btn-row");
        WF_THEMES.forEach(function (wt) {
          var b = el("button", "chip-btn" + (state.waveform_theme === wt.id ? " is-active" : ""));
          b.type = "button";
          var dot = el("span", "theme-dot");
          dot.style.background = wt.color;
          b.appendChild(dot);
          b.appendChild(document.createTextNode(" " + wt.label + (wt.pro ? " · PRO" : "")));
          b.addEventListener("click", function () { applyPatch({ waveform_theme: wt.id }); });
          themeRow.appendChild(b);
        });
        wfBox.appendChild(themeRow);
        panelEl.appendChild(wfBox);
      }
    }
  }

  function renderPreviewAndOutput() {
    if (previewStageEl) {
      previewStageEl.setAttribute("data-fmt", state.output_format);
      previewStageEl.setAttribute("data-ar", state.aspect_ratio || "orig");
      previewStageEl.setAttribute("data-vis", state.visual_fx);
      previewStageEl.setAttribute("data-framing", state.framing);
      previewStageEl.setAttribute("data-bg", state.bg_fx);
      previewStageEl.setAttribute("data-fblur", state.face_blur);
      previewStageEl.setAttribute("data-wf", state.waveform ? state.waveform_style : "none");
      previewStageEl.setAttribute("data-wftheme", state.waveform_theme);
      previewStageEl.setAttribute("data-slowed", state.slowed_reverb ? "1" : "0");
    }

    if (previewHudEl) {
      if (state.visual_fx === "y2k") {
        previewHudEl.textContent = "REC ● 00:00:08";
        previewHudEl.hidden = false;
      } else if (state.visual_fx === "vhs") {
        previewHudEl.textContent = "PLAY ▶ 1998";
        previewHudEl.hidden = false;
      } else {
        previewHudEl.hidden = true;
      }
    }

    if (previewFaceEl) {
      previewFaceEl.hidden = state.face_blur === "none" || state.waveform || state.output_format === "voice";
    }

    if (previewWaveEl) {
      previewWaveEl.hidden = !state.waveform || state.output_format === "voice";
    }

    if (previewVoiceEl) {
      previewVoiceEl.hidden = state.output_format !== "voice";
    }

    if (previewSubEl) {
      previewSubEl.hidden = !state.subtitles || state.output_format === "voice";
      if (!previewSubEl.hidden) {
        if (state.subtitle_style === "classic") {
          previewSubEl.innerHTML = "<span>Субтитры точно в такт речи</span>";
        } else {
          previewSubEl.innerHTML = "Субтитры <span class=\"karaoke-pop\">точно</span> в такт";
        }
      }
    }

    function renderChipsInto(container, chips, onlyRemovable) {
      if (!container) return;
      container.innerHTML = "";
      chips.forEach(function (item) {
        if (!item.clearPatch) {
          if (!onlyRemovable) {
            container.appendChild(el("span", "preview-chip", item.label));
          }
          return;
        }
        var btn = el("button", "preview-chip is-removable");
        btn.type = "button";
        btn.setAttribute("data-remove-chip", item.key);
        btn.setAttribute("aria-label", "Отключить " + item.label);
        btn.title = "Нажмите, чтобы отключить";
        btn.appendChild(el("span", "", item.label));
        btn.appendChild(el("span", "chip-x", "×"));
        btn.addEventListener("click", function () {
          applyPatch(item.clearPatch);
        });
        container.appendChild(btn);
      });
    }

    var activeChips = buildActiveChips(state);
    renderChipsInto(chipsEl, activeChips, false);

    if (selectedBarEl) {
      var removableChips = activeChips.filter(function (c) { return !!c.clearPatch; });
      if (!removableChips.length) {
        selectedBarEl.hidden = true;
        selectedBarEl.innerHTML = "";
      } else {
        selectedBarEl.hidden = false;
        selectedBarEl.innerHTML = "";
        var headRow = el("div", "selected-bar-head");
        headRow.appendChild(el("span", "selected-bar-title", "Выбрано (нажмите ×, чтобы отключить):"));
        var clearAllBtn = el("button", "selected-bar-clear", "Очистить всё");
        clearAllBtn.type = "button";
        clearAllBtn.addEventListener("click", function () {
          activeRecipeId = "";
          state = defaultState();
          haptic("impact", "light");
          renderAll();
        });
        headRow.appendChild(clearAllBtn);
        selectedBarEl.appendChild(headRow);
        var chipsWrap = el("div", "selected-bar-chips");
        renderChipsInto(chipsWrap, removableChips, true);
        selectedBarEl.appendChild(chipsWrap);
      }
    }

    var pro = isProState(state);
    if (tierEl) {
      tierEl.textContent = pro ? "💎 PRO-рецепт" : "✨ Бесплатно (в дневном лимите)";
      tierEl.className = "tier-pill " + (pro ? "tier-pill-pro" : "tier-pill-free");
    }

    var spd = computeRenderSpeed(state);
    if (speedBadgeEl) {
      speedBadgeEl.textContent = spd.icon + " " + spd.text;
    }

    var promptText = buildPrompt(state);
    if (promptEl) {
      promptEl.value = promptText;
    }

    var code = encodeRecipe(state);
    var botUrl = "https://t.me/" + BOT_USERNAME + "?start=" + code;
    if (openBtn) openBtn.href = botUrl;
    if (mobileOpenBtn) mobileOpenBtn.href = botUrl;

    if (isWebApp && tg && tg.MainButton) {
      try {
        tg.MainButton.setParams({
          text: pro ? "🚀 Применить в боте (PRO)" : "🚀 Применить в боте",
          color: "#7c5cff",
          text_color: "#ffffff",
          is_active: true,
          is_visible: true,
        });
      } catch (e) {}
    }
  }

  function renderAll() {
    renderRecipes();
    renderFormats();
    renderTabs();
    renderPanel();
    renderPreviewAndOutput();
  }

  function writeClipboard(text, onDone) {
    function fallbackCopy() {
      if (promptEl) {
        promptEl.select();
        promptEl.setSelectionRange(0, 99999);
        try { document.execCommand("copy"); } catch (e) {}
      }
      onDone();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function copyPrompt(closeAfter) {
    var text = buildPrompt(state);
    writeClipboard(text, function () {
      haptic("notify", "success");
      showToast("✅ Промпт скопирован — вставь его в чат с @CircleProRobot!");
      var targetBtn = closeAfter ? copyCloseBtn : copyBtn;
      if (targetBtn) {
        var orig = targetBtn.getAttribute("data-orig-label") || targetBtn.textContent;
        targetBtn.setAttribute("data-orig-label", orig);
        targetBtn.textContent = "✅ Скопировано!";
        setTimeout(function () { targetBtn.textContent = orig; }, 1800);
      }
      if (typeof window.ym === "function") {
        try { window.ym(115063244, "reachGoal", "copy_builder_prompt"); } catch (e) {}
      }
      if (closeAfter && isWebApp && tg && typeof tg.close === "function") {
        setTimeout(function () { tg.close(); }, 320);
      }
    });
  }

  function applyToBot() {
    var code = encodeRecipe(state);
    var promptText = buildPrompt(state);
    var botUrl = "https://t.me/" + BOT_USERNAME + "?start=" + code;
    haptic("notify", "success");
    if (isWebApp && tg) {
      if (launchSrc === "kb" && typeof tg.sendData === "function") {
        tg.sendData(JSON.stringify({ code: code, prompt: promptText }));
        return;
      }
      if (typeof tg.openTelegramLink === "function") {
        tg.openTelegramLink(botUrl);
        setTimeout(function () {
          if (typeof tg.close === "function") tg.close();
        }, 120);
        return;
      }
    }
    window.location.href = botUrl;
  }

  if (copyBtn) copyBtn.addEventListener("click", function () { copyPrompt(false); });
  if (mobileCopyBtn) mobileCopyBtn.addEventListener("click", function () { copyPrompt(false); });
  if (copyCloseBtn) copyCloseBtn.addEventListener("click", function () { copyPrompt(true); });
  if (applyBtn) applyBtn.addEventListener("click", applyToBot);

  if (isWebApp && tg) {
    try {
      tg.ready();
      tg.expand();
      syncWebAppTheme();
      if (typeof tg.onEvent === "function") {
        tg.onEvent("themeChanged", syncWebAppTheme);
      }
      if (tg.MainButton && typeof tg.MainButton.onClick === "function") {
        tg.MainButton.onClick(applyToBot);
        tg.MainButton.show();
      }
    } catch (e) {}
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      activeRecipeId = "";
      state = defaultState();
      renderAll();
      showToast("Настройки сброшены до базового кружочка");
    });
  }

  if (mobileBar && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        mobileBar.classList.toggle("is-shown", entry.isIntersecting);
      });
    }, { threshold: 0.12 });
    io.observe(root);
  }

  renderAll();
})();
