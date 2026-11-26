(function () {
  "use strict";
  var BREAKPOINT = 768;
  var drawer = document.getElementById("drawer");
  var openBtn = document.getElementById("hamburger");
  var closeBtn = document.getElementById("drawer-close");
  if (!drawer || !openBtn || !closeBtn) { return; }
  function setOpen(isOpen) {
    drawer.classList.toggle("open", isOpen);
    openBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    if (isOpen) { closeBtn.focus(); } else { openBtn.focus(); }
  }
  openBtn.addEventListener("click", function () { setOpen(true); });
  closeBtn.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("open")) { setOpen(false); }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > BREAKPOINT && drawer.classList.contains("open")) {
      drawer.classList.remove("open");
      openBtn.setAttribute("aria-expanded", "false");
      document.documentElement.style.overflow = "";
    }
  });
})();
