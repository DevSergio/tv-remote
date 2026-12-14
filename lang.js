// Shows the English or Russian version. Picks the browser language first,
// remembers a manual choice. Works without storage (private mode).
(function () {
  var sections = document.querySelectorAll("section[lang]");
  var buttons = document.querySelectorAll("nav.lang button");
  function show(lang) {
    sections.forEach(function (s) { s.classList.toggle("active", s.getAttribute("lang") === lang); });
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    document.documentElement.lang = lang;
  }
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var auto = /^(ru|uk|be|kk)/i.test(navigator.language || "") ? "ru" : "en";
  show(saved || auto);
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      show(b.dataset.lang);
      try { localStorage.setItem("lang", b.dataset.lang); } catch (e) {}
    });
  });
})();
