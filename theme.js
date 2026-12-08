/* theme.js — خيار المظهر: تلقائي (تابع للنظام) / نهاري / ليلي
   يتحمّل في <head> قبل رسم الصفحة عشان ما يحصلش وميض. */
(function () {
  var KEY = "theme-pref", root = document.documentElement;
  var mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  function get() { try { var v = localStorage.getItem(KEY); if (v === "light" || v === "dark" || v === "auto") return v; } catch (e) {} return "auto"; }
  function apply(pref) {
    var dark = pref === "dark" || (pref === "auto" && mq && mq.matches);
    if (dark) root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", dark ? "#0c110e" : "#f6f9f7");
    var bs = document.querySelectorAll("[data-theme-opt]");
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", String(bs[i].getAttribute("data-theme-opt") === pref));
  }
  function set(pref) { try { localStorage.setItem(KEY, pref); } catch (e) {} apply(pref); }
  apply(get());
  if (mq) { var f = function () { if (get() === "auto") apply("auto"); }; mq.addEventListener ? mq.addEventListener("change", f) : mq.addListener(f); }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-theme-opt]");
    if (b) set(b.getAttribute("data-theme-opt"));
  });
  document.addEventListener("DOMContentLoaded", function () { apply(get()); });
  window.addEventListener("storage", function (e) { if (e.key === KEY) apply(get()); });
})();
