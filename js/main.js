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

  // Teaser Sample Circles & Preview Modal
  const sampleCards = Array.from(document.querySelectorAll("[data-sample-id]"));
  const modal = document.querySelector("[data-sample-modal]");

  if (sampleCards.length && modal) {
    const teaserVideo = document.querySelector(".teaser-video");
    const modalVideo = modal.querySelector("[data-sample-video]");
    const circleFrame = modal.querySelector("[data-sample-circle-toggle]");
    const ringProgress = modal.querySelector("[data-sample-ring-progress]");
    const modalTag = modal.querySelector("[data-sample-modal-tag]");
    const modalTitle = modal.querySelector("[data-sample-modal-title]");
    const modalDesc = modal.querySelector("[data-sample-modal-desc]");
    const modalCta = modal.querySelector("[data-sample-cta]");
    const switcher = modal.querySelector("[data-sample-switcher]");
    const seekInput = modal.querySelector("[data-sample-seek]");
    const timeLabel = modal.querySelector("[data-sample-time]");
    const playBtn = modal.querySelector("[data-sample-toggle-play]");
    const muteBtn = modal.querySelector("[data-sample-toggle-mute]");
    const prevBtn = modal.querySelector("[data-sample-prev]");
    const nextBtn = modal.querySelector("[data-sample-next]");
    const closeBtn = modal.querySelector(".sample-modal-close");
    const closeTargets = modal.querySelectorAll("[data-sample-close]");

    const samples = sampleCards.map(function (card) {
      const titleEl = card.querySelector(".sample-title");
      return {
        id: card.getAttribute("data-sample-id") || "",
        src: card.getAttribute("data-sample-src") || "",
        poster: card.getAttribute("data-sample-poster") || "",
        title: card.getAttribute("data-sample-title") || "",
        shortTitle: titleEl ? titleEl.textContent.trim() : (card.getAttribute("data-sample-title") || ""),
        desc: card.getAttribute("data-sample-desc") || "",
        tag: card.getAttribute("data-sample-tag") || "",
        recipe: card.getAttribute("data-sample-recipe") || "from_landing"
      };
    });

    let activeIndex = 0;
    let lastTrigger = null;

    function formatTime(sec) {
      if (!isFinite(sec) || sec < 0) sec = 0;
      const whole = Math.floor(sec);
      const mins = Math.floor(whole / 60);
      const rem = whole % 60;
      return mins + ":" + (rem < 10 ? "0" + rem : String(rem));
    }

    function syncPlayState() {
      if (!modalVideo) return;
      const paused = modalVideo.paused;
      if (circleFrame) circleFrame.classList.toggle("is-paused", paused);
      if (playBtn) {
        playBtn.textContent = paused ? "▶" : "❚❚";
        playBtn.setAttribute("aria-label", paused ? "Воспроизвести" : "Пауза");
      }
    }

    function syncMuteState() {
      if (!modalVideo || !muteBtn) return;
      const muted = modalVideo.muted || modalVideo.volume === 0;
      muteBtn.textContent = muted ? "🔇" : "🔊";
      muteBtn.setAttribute("aria-label", muted ? "Включить звук" : "Выключить звук");
    }

    function syncProgress() {
      if (!modalVideo) return;
      const dur = isFinite(modalVideo.duration) && modalVideo.duration > 0 ? modalVideo.duration : 0;
      const cur = isFinite(modalVideo.currentTime) ? modalVideo.currentTime : 0;
      const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
      if (ringProgress) ringProgress.style.strokeDashoffset = String(100 - pct);
      if (seekInput) seekInput.value = String(pct);
      if (timeLabel) timeLabel.textContent = formatTime(cur) + " / " + formatTime(dur || 10);
    }

    const switchButtons = samples.map(function (item, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sample-switch-pill";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", "false");
      btn.textContent = item.shortTitle;
      btn.addEventListener("click", function () {
        loadSample(idx);
      });
      if (switcher) switcher.appendChild(btn);
      return btn;
    });

    function loadSample(index) {
      const len = samples.length;
      activeIndex = ((index % len) + len) % len;
      const item = samples[activeIndex];

      if (modalTag) modalTag.textContent = item.tag;
      if (modalTitle) modalTitle.textContent = item.title;
      if (modalDesc) modalDesc.textContent = item.desc;
      if (modalCta) {
        modalCta.href = "https://t.me/CircleProRobot?start=" + encodeURIComponent(item.recipe);
        modalCta.setAttribute("data-goal", "open_bot_sample_" + item.id);
      }

      switchButtons.forEach(function (btn, idx) {
        const isActive = idx === activeIndex;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", isActive ? "true" : "false");
      });

      if (ringProgress) ringProgress.style.strokeDashoffset = "100";
      if (seekInput) seekInput.value = "0";
      if (timeLabel) timeLabel.textContent = "0:00 / 0:10";

      if (modalVideo) {
        modalVideo.pause();
        modalVideo.poster = item.poster;
        modalVideo.src = item.src;
        modalVideo.currentTime = 0;
        modalVideo.muted = false;
        syncMuteState();
        const playPromise = modalVideo.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {
            modalVideo.muted = true;
            syncMuteState();
            modalVideo.play().catch(function () {
              syncPlayState();
            });
          });
        }
        syncPlayState();
      }
    }

    function openSample(index, triggerEl) {
      lastTrigger = triggerEl || document.activeElement;
      if (teaserVideo && !teaserVideo.paused) teaserVideo.pause();
      modal.hidden = false;
      document.body.classList.add("is-modal-open");
      loadSample(index);
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (modal.hidden) return;
      if (modalVideo) {
        modalVideo.pause();
        modalVideo.removeAttribute("src");
        modalVideo.load();
      }
      modal.hidden = true;
      document.body.classList.remove("is-modal-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    function togglePlay() {
      if (!modalVideo) return;
      if (modalVideo.paused) {
        modalVideo.play().catch(function () {});
      } else {
        modalVideo.pause();
      }
    }

    sampleCards.forEach(function (card, idx) {
      card.addEventListener("click", function () {
        openSample(idx, card);
      });
    });

    document.querySelectorAll("[data-open-sample]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const targetId = trigger.getAttribute("data-open-sample");
        const idx = samples.findIndex(function (item) {
          return item.id === targetId;
        });
        if (idx !== -1) openSample(idx, trigger);
      });
    });

    closeTargets.forEach(function (el) {
      el.addEventListener("click", closeModal);
    });

    if (circleFrame) circleFrame.addEventListener("click", togglePlay);
    if (playBtn) playBtn.addEventListener("click", togglePlay);

    if (muteBtn && modalVideo) {
      muteBtn.addEventListener("click", function () {
        modalVideo.muted = !modalVideo.muted;
        syncMuteState();
      });
    }

    if (seekInput && modalVideo) {
      seekInput.addEventListener("input", function () {
        const dur = modalVideo.duration;
        if (isFinite(dur) && dur > 0) {
          modalVideo.currentTime = (parseFloat(seekInput.value) / 100) * dur;
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        loadSample(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        loadSample(activeIndex + 1);
      });
    }

    if (modalVideo) {
      modalVideo.addEventListener("loadedmetadata", syncProgress);
      modalVideo.addEventListener("timeupdate", syncProgress);
      modalVideo.addEventListener("play", syncPlayState);
      modalVideo.addEventListener("pause", syncPlayState);
      modalVideo.addEventListener("volumechange", syncMuteState);
    }

    document.addEventListener("keydown", function (ev) {
      if (modal.hidden) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        closeModal();
      } else if (ev.key === "ArrowLeft" && document.activeElement !== seekInput) {
        ev.preventDefault();
        loadSample(activeIndex - 1);
      } else if (ev.key === "ArrowRight" && document.activeElement !== seekInput) {
        ev.preventDefault();
        loadSample(activeIndex + 1);
      }
    });
  }
})();
