/* CirclePro — Cookie Consent Manager (152-FZ & Google Consent Mode v2)
 *
 * Как подключить счётчики, когда они будут готовы:
 * Просто впишите свои ID в объект CIRCLEPRO_ANALYTICS ниже.
 * Скрипт сам загрузит Яндекс.Метрику и Google Analytics 4 строго после
 * согласия пользователя и начнёт автоматически отправлять цели data-goal="...".
 */

(function () {
  "use strict";

  // =========================================================================
  // КОНФИГУРАЦИЯ СЧЁТЧИКОВ (заполните позже, когда пришлёте ID)
  // =========================================================================
  window.CIRCLEPRO_ANALYTICS = window.CIRCLEPRO_ANALYTICS || {
    yandexMetrikaId: 115063244,
    gtmContainerId: "GTM-TZ4NLBT5",
    ga4MeasurementId: null // при необходимости, если GA4 не внутри GTM
  };

  var STORAGE_KEY = "circlepro_cookie_consent_v1";
  var loaded = { ym: false, ga4: false };

  // Google Consent Mode v2 (default уже задан в <head> до загрузки GTM)
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  function readConsent() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed.analytics === "boolean") {
        return parsed;
      }
    } catch (e) {
      return null;
    }
    return null;
  }

  function saveConsent(prefs) {
    var payload = {
      necessary: true,
      analytics: Boolean(prefs.analytics),
      marketing: Boolean(prefs.marketing),
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      // ignore storage errors in restricted private modes
    }
    applyConsent(payload);
    return payload;
  }

  function loadYandexMetrika(id) {
    if (!id || loaded.ym) return;
    loaded.ym = true;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) {
        if (document.scripts[j].src === r) return;
      }
      k = e.createElement(t);
      a = e.getElementsByTagName(t)[0];
      k.async = 1;
      k.src = r;
      a.parentNode.insertBefore(k, a);
    })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js?id=" + id, "ym");

    window.ym(id, "init", {
      ssr: true,
      webvisor: true,
      clickmap: true,
      ecommerce: "dataLayer",
      referrer: document.referrer,
      url: location.href,
      accurateTrackBounce: true,
      trackLinks: true
    });
  }

  function loadGA4(measurementId) {
    if (!measurementId || loaded.ga4) return;
    loaded.ga4 = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    document.head.appendChild(s);
    window.gtag("js", new Date());
    window.gtag("config", measurementId, { anonymize_ip: true });
  }

  function applyConsent(prefs) {
    window.gtag("consent", "update", {
      analytics_storage: prefs.analytics ? "granted" : "denied",
      ad_storage: prefs.marketing ? "granted" : "denied",
      ad_user_data: prefs.marketing ? "granted" : "denied",
      ad_personalization: prefs.marketing ? "granted" : "denied"
    });

    var ymId = window.CIRCLEPRO_ANALYTICS.yandexMetrikaId;
    if (ymId) {
      window["disableYaCounter" + ymId] = !prefs.analytics;
      if (prefs.analytics && typeof window.ym !== "function") {
        loadYandexMetrika(ymId);
      }
    }

    if (prefs.analytics) {
      loadGA4(window.CIRCLEPRO_ANALYTICS.ga4MeasurementId);
    }
  }

  // Трекинг кликов по кнопкам перехода в бота (data-goal="...")
  function bindGoalTracking() {
    document.addEventListener("click", function (ev) {
      var target = ev.target && ev.target.closest ? ev.target.closest("[data-goal]") : null;
      if (!target) return;
      var goal = target.getAttribute("data-goal");
      var consent = readConsent();
      if (!goal || (consent && consent.analytics === false)) return;

      var ymId = window.CIRCLEPRO_ANALYTICS.yandexMetrikaId;
      if (ymId && typeof window.ym === "function") {
        window.ym(ymId, "reachGoal", goal);
      }
      if (window.dataLayer && Array.isArray(window.dataLayer)) {
        window.dataLayer.push({
          event: goal,
          event_category: "telegram_bot",
          event_label: "CircleProRobot"
        });
      }
      if (consent && consent.analytics && window.CIRCLEPRO_ANALYTICS.ga4MeasurementId && typeof window.gtag === "function") {
        window.gtag("event", goal, {
          event_category: "telegram_bot",
          event_label: "CircleProRobot"
        });
      }
    });
  }

  // Рендер компактного баннера и модального окна настроек
  function mountUI() {
    var banner = document.createElement("aside");
    banner.className = "cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Уведомление об использовании файлов cookie");
    banner.innerHTML =
      '<p>Мы используем технические cookie для корректной работы сайта и аналитические cookie (Яндекс.Метрика, Google Analytics) для улучшения сервиса. Подробнее — в <a href="/cookies.html">Политике cookie</a>.</p>' +
      '<div class="cookie-actions">' +
      '  <button type="button" class="cookie-btn cookie-btn-accept" data-cookie-accept>Принять все</button>' +
      '  <button type="button" class="cookie-btn" data-cookie-reject>Только необходимые</button>' +
      '  <button type="button" class="cookie-btn" data-cookie-customize>Настроить</button>' +
      '</div>';

    var backdrop = document.createElement("div");
    backdrop.className = "cookie-modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "cookie-modal-title");
    backdrop.innerHTML =
      '<div class="cookie-modal">' +
      '  <h3 id="cookie-modal-title">Настройки файлов cookie</h3>' +
      '  <p>Выберите категории файлов cookie. Вы можете изменить решение в любой момент через ссылку в подвале сайта.</p>' +
      '  <div class="cookie-row">' +
      '    <div><strong>Необходимые</strong><span>Сохраняют ваш выбор настроек cookie и базовую работу сайта. Всегда активны.</span></div>' +
      '    <input type="checkbox" class="cookie-switch" checked disabled aria-label="Необходимые cookie">' +
      '  </div>' +
      '  <div class="cookie-row">' +
      '    <div><strong>Аналитика</strong><span>Помогают понимать посещаемость и удобство сайта (Яндекс.Метрика, Google Analytics 4).</span></div>' +
      '    <input type="checkbox" class="cookie-switch" id="cookie-opt-analytics" aria-label="Аналитические cookie">' +
      '  </div>' +
      '  <div class="cookie-row">' +
      '    <div><strong>Маркетинг</strong><span>Используются для оценки эффективности рекламных переходов в Telegram-бот.</span></div>' +
      '    <input type="checkbox" class="cookie-switch" id="cookie-opt-marketing" aria-label="Маркетинговые cookie">' +
      '  </div>' +
      '  <div class="cookie-modal-footer">' +
      '    <button type="button" class="btn btn-ghost btn-sm" data-cookie-close>Отмена</button>' +
      '    <button type="button" class="btn btn-primary btn-sm" data-cookie-save>Сохранить выбор</button>' +
      '  </div>' +
      '</div>';

    document.body.appendChild(banner);
    document.body.appendChild(backdrop);

    var optAnalytics = backdrop.querySelector("#cookie-opt-analytics");
    var optMarketing = backdrop.querySelector("#cookie-opt-marketing");

    function openModal() {
      var cur = readConsent() || { analytics: true, marketing: false };
      optAnalytics.checked = cur.analytics;
      optMarketing.checked = cur.marketing;
      backdrop.classList.add("is-open");
    }

    function closeModal() {
      backdrop.classList.remove("is-open");
    }

    banner.querySelector("[data-cookie-accept]").addEventListener("click", function () {
      saveConsent({ analytics: true, marketing: true });
      banner.classList.remove("is-open");
    });

    banner.querySelector("[data-cookie-reject]").addEventListener("click", function () {
      saveConsent({ analytics: false, marketing: false });
      banner.classList.remove("is-open");
    });

    banner.querySelector("[data-cookie-customize]").addEventListener("click", function () {
      openModal();
    });

    backdrop.querySelector("[data-cookie-close]").addEventListener("click", closeModal);
    backdrop.addEventListener("click", function (ev) {
      if (ev.target === backdrop) closeModal();
    });

    backdrop.querySelector("[data-cookie-save]").addEventListener("click", function () {
      saveConsent({
        analytics: optAnalytics.checked,
        marketing: optMarketing.checked
      });
      banner.classList.remove("is-open");
      closeModal();
    });

    document.querySelectorAll("[data-open-cookie-settings]").forEach(function (btn) {
      btn.addEventListener("click", openModal);
    });

    var existing = readConsent();
    if (existing) {
      applyConsent(existing);
    } else {
      // Небольшая задержка чтобы не мешать первому рендеру (LCP)
      setTimeout(function () {
        banner.classList.add("is-open");
      }, 650);
    }
  }

  bindGoalTracking();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountUI);
  } else {
    mountUI();
  }
})();
