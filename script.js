// Work With Me dropdown: click toggles (touch/keyboard), hover handles
// desktop via CSS. Closes on outside click, Escape, or choosing a link.
(function () {
  var wrap = document.querySelector(".has-drop");
  if (!wrap) return;
  var btn = document.getElementById("workBtn");
  function setOpen(open) {
    wrap.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    setOpen(!wrap.classList.contains("open"));
  });
  document.addEventListener("click", function (e) {
    if (!wrap.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
  wrap.querySelectorAll(".drop-panel a").forEach(function (a) {
    a.addEventListener("click", function () { setOpen(false); });
  });
})();

// Reveal sections on scroll (respects reduced-motion via CSS-free fallback: if
// IntersectionObserver is missing, everything is shown immediately).
(function () {
  var els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();
