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

  /* طبقة الزخرفة الإسلامية (islamic-bg.js) كانت بتفضل بيضاء في الليلي:
     نلاقي أي طبقة ثابتة بتغطي الشاشة ونغمّقها في الوضع الليلي ونرجّعها طبيعية في النهاري. */
  var DARKEN = "invert(1) hue-rotate(180deg) brightness(.42)";
  function fixLayers() {
    var dark = root.getAttribute("data-theme") === "dark";
    var kids = document.body ? document.body.children : [];
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el.tagName === "SCRIPT" || el.tagName === "STYLE") continue;
      var cs = getComputedStyle(el);
      if (cs.position !== "fixed") continue;
      var r = el.getBoundingClientRect();
      var full = r.width >= innerWidth * 0.95 && r.height >= innerHeight * 0.95;
      var behind = cs.pointerEvents === "none" || parseInt(cs.zIndex, 10) <= 0;
      if (!full || !behind) continue;
      if (dark) { el.setAttribute("data-bgfix", "1"); el.style.filter = DARKEN; }
      else if (el.getAttribute("data-bgfix")) { el.style.filter = ""; el.removeAttribute("data-bgfix"); }
    }
  }
  function watch() {
    fixLayers();
    if (window.MutationObserver && document.body) {
      var t = 0, mo = new MutationObserver(function () { if (!t) t = setTimeout(function () { t = 0; fixLayers(); }, 60); });
      mo.observe(document.body, { childList: true });
      setTimeout(function () { mo.disconnect(); }, 8000);
    }
  }
  var _apply = apply;
  apply = function (pref) { _apply(pref); fixLayers(); };
  document.addEventListener("DOMContentLoaded", watch);
  window.addEventListener("load", fixLayers);
})();
