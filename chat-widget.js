/* chat-widget.js — مساعد الفرقة الأولى (كرة عائمة + شات بملء الشاشة) */
(function () {
  if (window.__aiChat) return; window.__aiChat = 1;
  var BUSY = 'الذكاء الاصطناعي مشغول حاليًا، عاود مرة أخرى في وقت لاحق.';
  var CSS = `
:host{--g1:#1f8f55;--g2:#0e5f37;--bg:#f6f9f7;--card:#fff;--ink:#14201a;--line:#e6ece8;--muted:#5d7066;--sh:0 8px 24px rgba(20,60,40,.09),0 1px 3px rgba(20,60,40,.05);all:initial;font-family:"Cairo","Geist",system-ui,sans-serif}
:host(.dark){--bg:#0c110e;--card:#17201b;--ink:#eaf1ed;--line:#2a3631;--muted:#9db0a5;--sh:0 8px 24px rgba(0,0,0,.45)}
*{box-sizing:border-box;margin:0;font-family:inherit}
#dock{position:fixed;z-index:2147483000;width:66px;height:66px;touch-action:none;user-select:none;-webkit-user-select:none;direction:rtl}
.fab{width:66px;height:66px;border-radius:50%;border:0;cursor:grab;display:flex;align-items:center;justify-content:center;color:#fff;touch-action:none;background:radial-gradient(circle at 32% 25%,#5fd596,var(--g1) 45%,var(--g2));box-shadow:0 12px 22px rgba(14,95,55,.4),inset 0 2px 3px rgba(255,255,255,.5),inset 0 -6px 10px rgba(0,0,0,.2);animation:fl 3s ease-in-out infinite}
.fab:active{cursor:grabbing}
.ai{font:800 23px/1 "Cairo",sans-serif;letter-spacing:.5px;text-shadow:0 2px 5px rgba(0,0,0,.3)}
@keyframes fl{50%{transform:translateY(-5px)}}
.tip{position:absolute;white-space:nowrap;pointer-events:none;background:#fff;color:#0e5f37;font:800 13px "Cairo",sans-serif;padding:8px 14px;border-radius:16px;border:1px solid #cfe5d8;box-shadow:var(--sh);animation:tp 3s ease-in-out infinite}
.tip::after{content:"";position:absolute;bottom:-7px;left:26px;width:12px;height:12px;background:#fff;border:solid #cfe5d8;border-width:0 1px 1px 0;transform:rotate(45deg)}
.tip.r::after{left:auto;right:26px}.tip.dn::after{bottom:auto;top:-7px;transform:rotate(225deg)}
@keyframes tp{50%{transform:translateY(-4px)}}
.chat{position:fixed;left:0;top:var(--vt,0px);width:100%;height:var(--vh,100dvh);z-index:2147483001;display:flex;flex-direction:column;direction:rtl;color:var(--ink);background:radial-gradient(120% 60% at 50% 22%,rgba(31,143,85,.14),transparent 70%),var(--bg);clip-path:circle(0 at var(--ox,8%) var(--oy,92%));visibility:hidden;transition:clip-path .55s cubic-bezier(.2,.8,.2,1),visibility 0s .55s;padding:env(safe-area-inset-top,0) env(safe-area-inset-right,0) env(safe-area-inset-bottom,0) env(safe-area-inset-left,0);overflow:hidden}
.chat.on{clip-path:circle(150% at var(--ox,8%) var(--oy,92%));visibility:visible;transition:clip-path .55s cubic-bezier(.2,.8,.2,1)}
.top{display:flex;align-items:center;gap:10px;padding:10px 14px;flex:none}
.top b{flex:1;font-size:17px;font-weight:800}
.top small{display:block;font-size:11.5px;font-weight:500;color:var(--muted);line-height:1.4}
.x{width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:22px;line-height:1;cursor:pointer}
.lg{perspective:700px;flex:none;display:grid;place-items:center}
.lg img,.lg svg{width:100%;height:100%;object-fit:contain;animation:sw 6s ease-in-out infinite;transform-style:preserve-3d;filter:drop-shadow(0 14px 14px rgba(14,95,55,.35))}
@keyframes sw{0%,100%{transform:rotateY(-26deg) rotateX(3deg)}50%{transform:rotateY(26deg) rotateX(-3deg)}}
.body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:6px 16px 10px;display:flex;flex-direction:column;gap:10px}
.hero{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:auto 0;padding:4px 0}
.hero .lg{width:min(44vw,34vh,190px);height:min(44vw,34vh,190px)}
.hero h2{font-size:22px;font-weight:800}.hero p{font-size:14px;color:var(--muted);max-width:300px;line-height:1.8}
.chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}
.chips button{border:1px solid var(--line);background:var(--card);color:var(--ink);font:700 13px "Cairo",sans-serif;padding:8px 14px;border-radius:999px;cursor:pointer;box-shadow:var(--sh)}
.m{max-width:88%;padding:10px 14px;border-radius:20px;font-size:15px;line-height:1.9;box-shadow:var(--sh);word-break:break-word;white-space:pre-wrap}
.m.u{align-self:flex-start;background:linear-gradient(180deg,var(--g1),var(--g2));color:#fff;border-end-start-radius:6px}
.m.b{align-self:flex-end;background:var(--card);border:1px solid var(--line);border-end-end-radius:6px}
.m a{color:var(--g1);font-weight:700;text-decoration:underline;word-break:break-all}
.m.t{color:var(--muted)}
.m.t i{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:var(--g1);animation:db 1s infinite}
.m.t i:nth-child(2){animation-delay:.15s}.m.t i:nth-child(3){animation-delay:.3s}
@keyframes db{50%{transform:translateY(-5px);opacity:.4}}
.bar{display:flex;gap:8px;padding:10px 14px 14px;flex:none}
.bar input{flex:1;min-width:0;height:50px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:0 18px;font:500 16px "Cairo",sans-serif;outline:none}
.send{width:50px;height:50px;border-radius:50%;border:0;background:linear-gradient(180deg,var(--g1),var(--g2));color:#fff;font-size:18px;cursor:pointer;box-shadow:0 8px 16px rgba(14,95,55,.28);flex:none}
.send:disabled{opacity:.5}
.fab:focus-visible,.x:focus-visible,.send:focus-visible,.bar input:focus-visible,.chips button:focus-visible{outline:3px solid #5fd596;outline-offset:2px}
@media(prefers-reduced-motion:reduce){.fab,.tip,.lg img,.lg svg{animation:none}.chat,.chat.on{transition:none}}
@media print{#dock,.chat{display:none}}`;
  var FALLBACK = '<svg viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fd596"/><stop offset="1" stop-color="#0e5f37"/></linearGradient></defs><path d="M60 6 106 24v34c0 28-20 48-46 56C34 106 14 86 14 58V24z" fill="url(#g)"/><path d="M60 38c-10-6-22-6-30-3v40c8-3 20-3 30 3 10-6 22-6 30-3V35c-8-3-20-3-30 3z" fill="#fff"/></svg>';
  var LOGO = '<img src="/logo.png" alt="">';

  function init() {
    var host = document.createElement('div');
    host.id = 'ai-chat-host';
    var root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + CSS + '</style>' +
      '<div id="dock"><span class="tip" id="tip">اسأل مساعد الفرقة الأولى</span><button class="fab" id="fab" aria-label="فتح مساعد الفرقة الأولى"><span class="ai">AI</span></button></div>' +
      '<section class="chat" id="chat" role="dialog" aria-label="مساعد الفرقة الأولى">' +
      '<div class="top"><div class="lg" style="width:36px;height:36px">' + LOGO + '</div><b>مساعد الفرقة الأولى<small id="q"></small></b><button class="x" id="x" aria-label="إغلاق">×</button></div>' +
      '<div class="body" id="body"><div class="hero" id="hero"><div class="lg">' + LOGO + '</div><h2>أهلاً بيك يا بطل</h2><p>اسألني عن الملخصات والجداول وآخر المنشورات في الموقع.</p>' +
      '<div class="chips"><button>فين ملخص الفقه؟</button><button>امتى الامتحانات؟</button><button>في ايه جديد؟</button></div></div></div>' +
      '<form class="bar" id="f"><input id="in" maxlength="500" placeholder="اكتب سؤالك هنا" autocomplete="off"><button class="send" id="s" aria-label="إرسال">➤</button></form></section>';
    document.body.appendChild(host);
    root.querySelectorAll('.lg img').forEach(function (im) {
      im.addEventListener('error', function () { var d = document.createElement('div'); d.innerHTML = FALLBACK; im.replaceWith(d.firstChild); });
    });
    var $ = function (id) { return root.getElementById(id); };
    var dock = $('dock'), tip = $('tip'), fab = $('fab'), chat = $('chat'), body = $('body'), inp = $('in'), sendBtn = $('s');

    // يظهر بعد تسجيل الدخول بس
    function loggedIn() {
      var d = document.documentElement.dataset.auth;
      if (d) return d === 'in';
      var lo = document.getElementById('lo');
      return lo ? !lo.hidden : true;
    }
    var shown = null;
    function vis() {
      var ok = loggedIn();
      if (ok === shown) return; shown = ok;
      dock.style.display = ok ? '' : 'none';
      if (!ok && chat.classList.contains('on')) close();
    }
    // الثيم
    var mq = matchMedia('(prefers-color-scheme: dark)');
    function theme() {
      var t = document.documentElement.getAttribute('data-theme') || document.body.getAttribute('data-theme');
      host.classList.toggle('dark', t ? t === 'dark' : mq.matches);
    }
    theme();
    new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    new MutationObserver(theme).observe(document.body, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    if (mq.addEventListener) mq.addEventListener('change', theme);

    // الكرة: سحب وتحريك
    var S = 66, M = 8;
    function put(x, y) {
      x = Math.min(Math.max(x, M), innerWidth - S - M);
      y = Math.min(Math.max(y, M + 44), innerHeight - S - M);
      dock.style.left = x + 'px'; dock.style.top = y + 'px';
      var r = x >= innerWidth / 2, dn = y < 74;
      tip.style.left = r ? 'auto' : '0'; tip.style.right = r ? '0' : 'auto';
      tip.style.bottom = dn ? 'auto' : 'calc(100% + 12px)'; tip.style.top = dn ? 'calc(100% + 12px)' : 'auto';
      tip.classList.toggle('r', r); tip.classList.toggle('dn', dn);
    }
    var sv = null; try { sv = JSON.parse(localStorage.getItem('aiPos')); } catch (e) {}
    put(sv ? sv.x : 16, sv ? sv.y : innerHeight - S - 24);
    addEventListener('resize', function () { var b = dock.getBoundingClientRect(); put(b.left, b.top); });
    var sx, sy, ox, oy, down = false, moved = false;
    fab.addEventListener('pointerdown', function (e) {
      down = true; moved = false; sx = e.clientX; sy = e.clientY;
      var b = dock.getBoundingClientRect(); ox = b.left; oy = b.top;
      try { fab.setPointerCapture(e.pointerId); } catch (_) {}
    });
    fab.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true; put(ox + dx, oy + dy);
    });
    fab.addEventListener('pointerup', function () {
      down = false;
      if (moved) { var b = dock.getBoundingClientRect(); try { localStorage.setItem('aiPos', JSON.stringify({ x: b.left, y: b.top })); } catch (e) {} }
    });
    fab.addEventListener('pointercancel', function () { down = false; });

    // فتح وإغلاق (بحجم الشاشة الفعلي حتى مع الكيبورد)
    var prevOv = '';
    function fit() {
      var v = window.visualViewport;
      chat.style.setProperty('--vh', (v ? v.height : innerHeight) + 'px');
      chat.style.setProperty('--vt', (v ? v.offsetTop : 0) + 'px');
    }
    if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); }
    function open() {
      var b = dock.getBoundingClientRect();
      chat.style.setProperty('--ox', (b.left + S / 2) / innerWidth * 100 + '%');
      chat.style.setProperty('--oy', (b.top + S / 2) / innerHeight * 100 + '%');
      fit(); tip.style.display = 'none'; dock.style.visibility = 'hidden';
      prevOv = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
      chat.classList.add('on'); showQuota();
      setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 600);
    }
    function close() {
      chat.classList.remove('on'); dock.style.visibility = '';
      document.documentElement.style.overflow = prevOv;
    }
    fab.addEventListener('click', function () { if (moved) { moved = false; return; } open(); });
    $('x').addEventListener('click', close);
    dock.style.display = 'none'; vis(); setInterval(vis, 400);
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && chat.classList.contains('on')) close(); });

    // محتوى الصفحة (يتسحب تلقائياً من الكروت)
    function clean(t) { return (t || '').replace(/[ \t\u00a0]+/g, ' ').replace(/\s*\n\s*/g, ' ').trim(); }
    function shortUrl(h) { return /^https:\/\/(docs|drive)\.google\.com\//.test(h) ? h.split('?')[0] : h; }
    function collect() {
      var cards = [], used = [];
      document.querySelectorAll('article, .post, .card').forEach(function (el) {
        if (el.closest('#login,#ai-chat-host') || used.some(function (u) { return u.contains(el); })) return;
        used.push(el);
        var sec = el.closest('section[id^="v-"]'), sh = sec && sec.querySelector('h1,h2');
        var links = [], seen = {};
        el.querySelectorAll('a[href]').forEach(function (a) {
          var h = shortUrl(a.href);
          if (!/^https?:/i.test(h) || h.length > 300 || seen[h]) return;
          seen[h] = 1; links.push(h);
        });
        var c = el.cloneNode(true);
        c.querySelectorAll('script,style,svg,img,button,a').forEach(function (n) { n.remove(); });
        var t = clean(c.textContent.replace(/<br>/g, ' ')).replace(/تاريخ الإضافة:\s*يوم\s*/g, 'أضيف ').slice(0, 300);
        if (!t && !links.length) return;
        cards.push('- ' + (sh ? '[' + clean(sh.textContent) + '] ' : '') + t + (links.length ? ' | روابط: ' + links.join(' , ') : ''));
      });
      var g = document.body.cloneNode(true);
      g.querySelectorAll('script,style,svg,noscript,template,iframe,video,img,input,textarea,select,#login,#ai-chat-host,article,.post,.card').forEach(function (n) { n.remove(); });
      g.querySelectorAll('p,div,li,h1,h2,h3,h4,h5,tr,br,section,button').forEach(function (n) { n.appendChild(document.createTextNode('\n')); });
      var gt = (g.textContent || '').replace(/[ \t\u00a0]+/g, ' ').replace(/\s*\n\s*/g, '\n').replace(/\n{2,}/g, '\n').trim().slice(0, 3000);
      var gl = [], gs = {};
      document.querySelectorAll('a[href]').forEach(function (a) {
        if (a.closest('article,.post,.card,#login,#ai-chat-host')) return;
        var h = shortUrl(a.href);
        if (!/^https?:/i.test(h) || h.length > 300 || gs[h]) return;
        gs[h] = 1; var t = clean(a.textContent).slice(0, 60);
        if (t) gl.push(t + ' : ' + h);
      });
      return 'الصفحة: ' + document.title + ' (' + location.pathname + ')\n' + gt + '\n\nروابط عامة:\n' + gl.join('\n').slice(0, 1500) +
        '\n\nالبطاقات (ملخصات/امتحانات/منشورات...):\n' + cards.join('\n').slice(0, 11000);
    }

    // الرسائل
    function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function fmt(t) {
      return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
        .replace(/(https?:\/\/[^\s<)]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
    }
    function add(t, c, html) {
      var d = document.createElement('div'); d.className = 'm ' + c;
      if (html) d.innerHTML = html; else d.textContent = t;
      body.appendChild(d); body.scrollTop = body.scrollHeight; return d;
    }
    // وضع الفحص: افتح الموقع بـ ?aidebug=1 لإظهار اسم الموديل تحت كل رد (و ?aidebug=0 لإيقافه)
    var dbg = false;
    try {
      if (/[?&]aidebug=1/.test(location.search)) localStorage.setItem('aiDebug', '1');
      if (/[?&]aidebug=0/.test(location.search)) localStorage.removeItem('aiDebug');
      dbg = localStorage.getItem('aiDebug') === '1';
    } catch (e) {}
    // حصة يومية: 30 رسالة لكل مستخدم في اليوم (بتتحسب من الصفحة نفسها)
    var LIMIT = 30, LIMIT_MSG = 'عاود غدًا، لقد استهلكت حصتك من الذكاء الاصطناعي.';
    var uidP = null;
    function getUid() {
      if (uidP) return uidP;
      uidP = new Promise(function (res) {
        var done = function (v) { res(v || 'anon'); };
        try {
          var rq = indexedDB.open('firebaseLocalStorageDb');
          rq.onerror = function () { done(); };
          rq.onsuccess = function () {
            try {
              var db = rq.result, g = db.transaction('firebaseLocalStorage', 'readonly').objectStore('firebaseLocalStorage').getAll();
              g.onsuccess = function () {
                var u = (g.result || []).filter(function (r) { return /^firebase:authUser:/.test(r.fbase_key || ''); })[0];
                done(u && u.value && u.value.uid);
              };
              g.onerror = function () { done(); };
            } catch (e) { done(); }
          };
        } catch (e) { done(); }
        setTimeout(function () { done(); }, 1500);
      });
      return uidP;
    }
    function qKey(uid) { return 'aiq:' + uid + ':' + new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' }); }
    function qGet(uid) { try { return parseInt(localStorage.getItem(qKey(uid)), 10) || 0; } catch (e) { return 0; } }
    function qSet(uid, n) {
      try {
        localStorage.setItem(qKey(uid), String(n));
        for (var i = localStorage.length - 1; i >= 0; i--) { var k = localStorage.key(i); if (/^aiq:/.test(k) && k !== qKey(uid) && k.slice(-10) !== qKey(uid).slice(-10)) localStorage.removeItem(k); }
      } catch (e) {}
    }
    var locked = false;
    function lock() {
      if (locked) return; locked = true;
      inp.disabled = true; inp.value = ''; inp.placeholder = 'انتهت حصتك اليوم'; sendBtn.disabled = true;
      var h = $('hero'); if (h) h.style.display = 'none';
      add(LIMIT_MSG, 'b');
    }
    function showQuota() {
      return getUid().then(function (uid) {
        var used = qGet(uid), left = Math.max(0, LIMIT - used);
        $('q').textContent = left ? 'باقي ' + left + ' من ' + LIMIT + ' رسالة اليوم' : 'انتهت حصتك اليوم';
        if (!left) lock();
        return uid;
      });
    }
    var hist = [], busy = false;
    function send(q) {
      q = (q || '').trim().slice(0, 500);
      if (!q || busy || locked) return;
      busy = true; sendBtn.disabled = true;
      getUid().then(function (uid) {
        if (qGet(uid) >= LIMIT) { busy = false; showQuota(); return; }
        go(q, uid);
      });
    }
    function go(q, uid) {
      var h = $('hero'); if (h) h.style.display = 'none';
      add(q, 'u');
      var ty = add('', 't', '<i></i><i></i><i></i>');
      var payload = { message: q, history: hist.slice(-6), pageContent: collect(), page: location.pathname };
      var ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, 65000);
      fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctl.signal })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (o) {
          var rep = (o.d && o.d.reply) || BUSY;
          ty.remove(); var bm = add('', 'b', fmt(rep));
          if (dbg && o.d && o.d.model) { var sm = document.createElement('small'); sm.style.cssText = 'display:block;margin-top:6px;font-size:11px;opacity:.6;direction:ltr;text-align:left'; sm.textContent = '⚙ ' + o.d.model; bm.appendChild(sm); }
          if (o.ok) { hist.push({ role: 'user', content: q }, { role: 'assistant', content: rep }); qSet(uid, qGet(uid) + 1); showQuota(); }
        })
        .catch(function () { ty.remove(); add(BUSY, 'b'); })
        .then(function () { clearTimeout(to); busy = false; sendBtn.disabled = locked; });
    }
    root.querySelectorAll('.chips button').forEach(function (b) { b.addEventListener('click', function () { send(b.textContent); }); });
    $('f').addEventListener('submit', function (e) { e.preventDefault(); var v = inp.value; inp.value = ''; send(v); });
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
