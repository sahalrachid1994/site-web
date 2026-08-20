/* ICT-Moonshot SAS — interactions du site
   Aucune dépendance externe. Chargé en fin de <body>. */
(function () {
  "use strict";

  /* --- Thème clair / sombre ------------------------------------------------ */
  var STORAGE_KEY = "ictm-theme";
  var root = document.documentElement;

  function currentTheme() {
    var stored = root.getAttribute("data-theme");
    if (stored) return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) { /* stockage indisponible */ }
    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label",
        theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre");
    }
  }

  var themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    applyTheme(currentTheme());
    themeToggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  /* --- Menu mobile --------------------------------------------------------- */
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav-principal");

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("is-locked", open);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* --- Ombre de l'en-tête au défilement ------------------------------------ */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* --- Révélation progressive des sections --------------------------------- */
  var revealables = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealables.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = Number(el.dataset.revealDelay || 0);
        window.setTimeout(function () { el.classList.add("is-visible"); }, delay);
        observer.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    revealables.forEach(function (el) { observer.observe(el); });
  }

  /* --- Compteurs animés ---------------------------------------------------- */
  var counters = document.querySelectorAll("[data-count-to]");
  if (counters.length && "IntersectionObserver" in window && !reduceMotion) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        countObserver.unobserve(el);

        var target = parseFloat(el.dataset.countTo);
        var suffix = el.dataset.countSuffix || "";
        var duration = 1200;
        var start = null;

        function frame(timestamp) {
          if (start === null) start = timestamp;
          var progress = Math.min((timestamp - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          var value = target % 1 === 0
            ? Math.round(target * eased)
            : (target * eased).toFixed(1);
          el.textContent = value + suffix;
          if (progress < 1) window.requestAnimationFrame(frame);
        }
        window.requestAnimationFrame(frame);
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) { countObserver.observe(el); });
  }

  /* --- Validation du formulaire de contact --------------------------------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var status = form.querySelector(".form__status");

    var setError = function (field, message) {
      var holder = field.closest(".field");
      var slot = holder ? holder.querySelector(".error") : null;
      if (slot) slot.textContent = message;
      field.setAttribute("aria-invalid", message ? "true" : "false");
      return !message;
    };

    var validateField = function (field) {
      var value = field.value.trim();
      if (field.required && !value) {
        return setError(field, "Ce champ est obligatoire.");
      }
      if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        return setError(field, "Merci d'indiquer une adresse e-mail valide.");
      }
      if (field.name === "message" && value && value.length < 20) {
        return setError(field, "Décrivez votre besoin en quelques mots (20 caractères minimum).");
      }
      return setError(field, "");
    };

    var fields = Array.prototype.slice.call(
      form.querySelectorAll("input:not([type=checkbox]), textarea, select")
    );

    fields.forEach(function (field) {
      field.addEventListener("blur", function () { validateField(field); });
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (status) { status.classList.remove("is-visible"); }

      var valid = true;
      fields.forEach(function (field) {
        if (!validateField(field)) valid = false;
      });

      var consent = form.querySelector("input[type=checkbox][required]");
      if (consent) {
        var holder = consent.closest(".field");
        var slot = holder ? holder.querySelector(".error") : null;
        if (slot) slot.textContent = consent.checked ? "" : "Merci de cocher cette case pour poursuivre.";
        if (!consent.checked) valid = false;
      }

      if (!valid) {
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        (firstInvalid || (consent && !consent.checked ? consent : null) || form).focus();
        return;
      }

      // Démo statique : aucun envoi réseau n'est effectué. Branchez ici votre
      // service d'envoi (Formspree, Netlify Forms, API interne…) puis retirez ce bloc.
      if (status) {
        status.textContent =
          "Merci, votre demande est prête à être transmise. Ce site ne l'enregistre pas encore : "
          + "connectez le formulaire à votre service d'envoi, ou écrivez directement à "
          + "abas_ikbal@ict-moonshot.com.";
        status.classList.add("is-visible");
      }
      form.reset();
    });
  }

  /* --- Année courante dans le pied de page --------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
