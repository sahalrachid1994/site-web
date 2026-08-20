/* Applique le thème mémorisé avant le premier rendu (évite le flash blanc). */
(function () {
  try {
    var t = localStorage.getItem("ictm-theme");
    if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t);
  } catch (e) { /* stockage indisponible */ }
})();
