(function () {
  try {
    var t = localStorage.getItem("theme");
    var r = t === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", r);
    document.documentElement.style.colorScheme = r;
  } catch (_) {
    // Ignore storage access errors in restricted contexts.
  }
})();
