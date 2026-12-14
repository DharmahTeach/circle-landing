/* CirclePro Landing — Interactive Studio Preview & Navigation */

(function () {
  "use strict";

  // Mobile navigation toggle
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-main-nav]");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuBtn.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  // Interactive Telegram Circle Simulator
  const stage = document.querySelector("[data-studio-inner]");
  const captionEl = document.querySelector("[data-studio-caption]");
  const labelEl = document.querySelector("[data-studio-label]");
  const descEl = document.querySelector("[data-studio-desc]");
  const tabs = document.querySelectorAll("[data-studio-tab]");

  if (stage && tabs.length) {
    const MODES = {
      video: {
        fx: "none",
        showCaption: false,
        caption: "",
        label: "Видео из галереи → 640×640",
        desc: "Бот сам обрежет видео в квадрат 1:1, поправит HDR-цвета с iPhone и отправит нативным кружочком до 60 сек."
      },
      subtitles: {
        fx: "cinema",
        showCaption: true,
        caption: "Субтитры точно в такт речи",
        label: "Караоке-субтитры + перевод (Whisper Large v3)",
        desc: "Автоопределение языка речи и перевод субтитров на любой язык (например, «сабы на русском»). Безопасные отступы — буквы не обрезаются краем круга."
      },
      wave: {
        fx: "wave",
        showCaption: true,
        caption: "Голосовое с живой волной",
        label: "Голосовое / аудио → кружочек с волной",
        desc: "Тихий голос автоматически выравнивается по громкости, а на атмосферном фоне оживает светящаяся аудиоволна."
      },
      vhs: {
        fx: "vhs",
        showCaption: false,
        caption: "",
        label: "Вайбы: VHS 90-х, Нуар, Кино, Неон",
        desc: "Один тап — и обычный ролик выглядит как кассета из 90-х, контрастный нуар или яркий неон. Плюс Бумеранг и Реверс."
      },
      ai: {
        fx: "neon",
        showCaption: true,
        caption: "Убрал паузы · шум · +субтитры",
        label: "ИИ-режиссёр по вашему описанию",
        desc: "Напишите: «Сделай как кино, убери шум улицы, вырежи паузы и добавь субтитры» — ИИ посмотрит кадры и соберёт монтаж."
      }
    };

    const SUB_LINES = [
      "Субтитры точно в такт речи",
      "Или с переводом на нужный язык",
      "Читаются даже без звука",
      "Ни одна буква не обрезана"
    ];
    let subIdx = 0;
    let subTimer = null;

    function setMode(key) {
      const mode = MODES[key] || MODES.video;
      stage.setAttribute("data-fx", mode.fx);
      if (labelEl) labelEl.textContent = mode.label;
      if (descEl) descEl.textContent = mode.desc;

      if (subTimer) {
        clearInterval(subTimer);
        subTimer = null;
      }

      if (captionEl) {
        if (mode.showCaption) {
          captionEl.textContent = mode.caption;
          captionEl.classList.add("is-visible");
          if (key === "subtitles") {
            subIdx = 0;
            subTimer = setInterval(function () {
              subIdx = (subIdx + 1) % SUB_LINES.length;
              captionEl.textContent = SUB_LINES[subIdx];
            }, 2200);
          }
        } else {
          captionEl.classList.remove("is-visible");
        }
      }

      tabs.forEach(function (btn) {
        const active = btn.getAttribute("data-studio-tab") === key;
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    tabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setMode(btn.getAttribute("data-studio-tab"));
      });
    });

    setMode("subtitles");
  }
})();
