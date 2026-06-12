/* Polaris — shared interactions (no dependencies) */
(function () {
  "use strict";

  // scroll-reveal
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && els.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }

  // footer year
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  // waitlist (placeholder — wire to a real backend later; see README)
  window.Polaris = {
    join: function (e) {
      e.preventDefault();
      var f = e.target, m = document.getElementById("jmsg");
      try {
        var l = JSON.parse(localStorage.getItem("polaris_wl") || "[]");
        l.push({ email: f.email.value, at: new Date().toISOString() });
        localStorage.setItem("polaris_wl", JSON.stringify(l));
      } catch (x) {}
      if (m) m.textContent = "✦ Thanks, you're on the list. We'll be in touch.";
      f.reset();
      return false;
    }
  };
})();
