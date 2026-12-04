/* ✨ ثيم الجمعة الدهبي — شغال يوم الجمعة بس بتوقيت القاهرة
   تجربة: أضف ?gold=1 للرابط لتشغيله دايماً، أو ?gold=0 لإيقافه */
(function () {
  "use strict";
  var root = document.documentElement;
  var STYLE_ID = "fri-gold-style", CANVAS_ID = "fri-sparks";
  var raf = 0, ctx = null, canvas = null, parts = [], sprite = null, W = 0, H = 0, dpr = 1;
  var origTheme = null;

  function isFriday() {
    var m = location.search.match(/[?&]gold=([01])/);
    if (m) return m[1] === "1";
    try {
      return new Intl.DateTimeFormat("en-US", { timeZone: "Africa/Cairo", weekday: "long" }).format(new Date()) === "Friday";
    } catch (e) {
      return new Date(Date.now() + 2 * 3600e3).getUTCDay() === 5;
    }
  }

  var CSS = [
    "html.fri,html.fri[data-theme=dark],html.fri[data-theme=light]{--canvas:#120c00;--surface:#1e1500;--fg:#ffd54a;--muted:#e3b52e;--accent2:#ffe27a;--divider:#6b4e0a;--green:#ffc400;--red:#ffb300;--gold:#ffd54a;color-scheme:dark}",
    "html.fri{background:radial-gradient(120% 90% at 50% 0%,#2a1c00 0%,#140d00 55%,#080500 100%) fixed #0d0900!important}",
    "html.fri body{background:transparent!important;text-shadow:0 0 10px rgba(255,200,0,.22)}",
    /* كل الكلام والأسماء والأيقونات دهبي */
    "html.fri *{color:#ffd54a!important}",
    "html.fri *::placeholder{color:#c99a1e!important;opacity:1}",
    "html.fri h1,html.fri h2{background:linear-gradient(180deg,#fff3b0 0%,#ffd54a 45%,#e0a000 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent!important;text-shadow:none}",
    /* أسطح شبه شفافة عشان الشرارات تلمع من ورا */
    "html.fri header,html.fri header.site{background:rgba(18,12,0,.9)!important;border-color:#6b4e0a!important}",
    "html.fri .card,html.fri .post{background:rgba(30,20,0,.62)!important;border-color:#8a6510!important;box-shadow:0 0 18px rgba(255,190,0,.08)!important}",
    "html.fri .drawer,html.fri #dr,html.fri .now-box{background:#140d00!important;border-color:#8a6510!important}",
    "html.fri input,html.fri select,html.fri textarea{background:rgba(25,17,0,.85)!important;border-color:#8a6510!important}",
    "html.fri hr{border-color:#6b4e0a!important}",
    /* أزرار خلفيتها دهبي: النص يبقى غامق عشان يتقري */
    "html.fri .btn-dark,html.fri .drawer nav a.current,html.fri .auth-btn .g,html.fri .go,html.fri.fri-games .btn{background:linear-gradient(180deg,#ffe27a,#e0a800)!important;color:#1a1200!important;text-shadow:none!important;border-color:#b98400!important}",
    "html.fri .btn-dark *,html.fri .go *{color:#1a1200!important}",
    "#" + CANVAS_ID + "{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}"
  ].join("\n");

  function makeSprite() {
    var s = document.createElement("canvas");
    s.width = s.height = 64;
    var g = s.getContext("2d");
    var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,250,200,1)");
    gr.addColorStop(0.25, "rgba(255,221,85,.9)");
    gr.addColorStop(0.6, "rgba(255,180,0,.25)");
    gr.addColorStop(1, "rgba(255,160,0,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    return s;
  }

  function spawn(initial) {
    return {
      x: Math.random() * W,
      y: initial ? Math.random() * H : H + 20,
      s: 5 + Math.random() * 16,            // حجم الشرارة
      vy: 0.25 + Math.random() * 0.9,       // سرعة الطلوع
      ph: Math.random() * 6.28,             // مرحلة التمايل
      sw: 8 + Math.random() * 28,           // سعة التمايل
      tw: 0.8 + Math.random() * 2.2         // سرعة الوميض
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.max(24, Math.min(70, Math.round(W * H / 17000)));
    while (parts.length < n) parts.push(spawn(true));
    parts.length = n;
  }

  function frame(t) {
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.y -= p.vy;
      var x = p.x + Math.sin(t / 1000 * 0.6 + p.ph) * p.sw;
      var fade = Math.min(1, Math.max(0, p.y / (H * 0.25)));          // تختفي وهي طالعة فوق
      var tw = 0.45 + 0.55 * Math.abs(Math.sin(t / 1000 * p.tw + p.ph));
      ctx.globalAlpha = 0.85 * fade * tw;
      ctx.drawImage(sprite, x - p.s / 2, p.y - p.s / 2, p.s, p.s);
      if (p.y < -20) parts[i] = spawn(false);
    }
    ctx.globalAlpha = 1;
    if (!window.__friStatic) raf = requestAnimationFrame(frame);
  }

  function startSparks() {
    if (canvas || !document.body) return;
    canvas = document.createElement("canvas");
    canvas.id = CANVAS_ID;
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");
    sprite = sprite || makeSprite();
    window.__friStatic = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
    resize();
    addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);
  }

  function stopSparks() {
    cancelAnimationFrame(raf);
    removeEventListener("resize", resize);
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    canvas = ctx = null; parts = [];
  }

  function setThemeColor(on) {
    var m = document.querySelector('meta[name="theme-color"]');
    if (!m) return;
    if (on) { if (origTheme === null) origTheme = m.getAttribute("content"); m.setAttribute("content", "#120c00"); }
    else if (origTheme !== null) { m.setAttribute("content", origTheme); origTheme = null; }
  }

  function apply() {
    var on = isFriday(), has = root.classList.contains("fri");
    if (on && !has) {
      if (!document.getElementById(STYLE_ID)) {
        var st = document.createElement("style");
        st.id = STYLE_ID; st.textContent = CSS;
        root.appendChild(st);
      }
      if (/games/i.test(location.pathname)) root.classList.add("fri-games");
      root.classList.add("fri");
      setThemeColor(true);
      if (document.body) startSparks();
    } else if (!on && has) {
      root.classList.remove("fri", "fri-games");
      var s = document.getElementById(STYLE_ID);
      if (s) s.parentNode.removeChild(s);
      setThemeColor(false);
      stopSparks();
    }
  }

  apply();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      if (root.classList.contains("fri")) { startSparks(); setThemeColor(true); }
    });
  }
  // يرجع طبيعي لوحده أول ما الجمعة تخلص (منتصف الليل بتوقيت القاهرة) من غير ريفريش
  setInterval(apply, 30000);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) apply();
  });
})();
