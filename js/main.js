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
        label: "Кружочек из любого видео",
        desc: "Бот сам соберёт кружочек Telegram по центру, с умным слежением за лицом или целиком без обрезки — и сохранит яркие цвета с iPhone."
      },
      subtitles: {
        fx: "cinema",
        showCaption: true,
        caption: "Субтитры точно в такт речи",
        label: "Караоке-субтитры с подсветкой слов и переводом",
        desc: "Слова появляются точно в такт речи — кружочки удобно смотреть даже без звука. Бот сам определяет язык, а по запросу переведёт субтитры на русский, английский или любой другой."
      },
      wave: {
        fx: "wave",
        showCaption: true,
        caption: "Голосовое с живой волной",
        label: "Голосовое → кружочек с живой волной",
        desc: "Живая волна, круговой спектр или эквалайзер в 4 стилях. Тихая речь выравнивается сама, а сверху легко добавить субтитры или сменить голос."
      },
      vhs: {
        fx: "vhs",
        showCaption: false,
        caption: "",
        label: "Y2K, VHS 90-х, Глитч, Slowed+Reverb и Бумеранг",
        desc: "Один тап — и ролик выглядит как камера 2000-х, кассета из 90-х, кино или комикс. Плюс размытие лица и фона, Бумеранг и Реверс."
      },
      ai: {
        fx: "neon",
        showCaption: true,
        caption: "Убрал паузы · шум · +субтитры",
        label: "ИИ-режиссёр: просто напишите словами",
        desc: "Напишите: «Сделай вайб 2000-х, убери шум улицы, вырежи паузы и добавь субтитры» — ИИ посмотрит видео и сам соберёт монтаж."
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
