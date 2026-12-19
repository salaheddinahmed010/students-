/* chat-widget.js — مساعد الفرقة الأولى (كرة عائمة + شات بملء الشاشة) */
(function () {
  if (window.__aiChat) return; window.__aiChat = 1;
  var BUSY = 'الذكاء الاصطناعي مشغول حاليًا، عاود مرة أخرى في وقت لاحق.';
  var CSS = `
:host{--g1:#1f8f55;--g2:#0e5f37;--bg:#f6f9f7;--card:#fff;--ink:#14201a;--line:#e6ece8;--muted:#5d7066;--sh:0 8px 24px rgba(20,60,40,.09),0 1px 3px rgba(20,60,40,.05);all:initial;font-family:"Cairo","Geist",system-ui,sans-serif}
:host(.dark){--bg:#0c110e;--card:#17201b;--ink:#eaf1ed;--line:#2a3631;--muted:#9db0a5;--sh:0 8px 24px rgba(0,0,0,.45)}
*{box-sizing:border-box;margin:0;font-family:inherit}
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
.pic{display:block;max-width:100%;max-height:260px;border-radius:12px;margin:6px 0;object-fit:cover}
.src{margin-top:10px;padding-top:8px;border-top:1px dashed var(--line);font-size:12.5px;color:var(--muted);line-height:1.8;white-space:normal}
.src a{display:block;font-weight:600;font-size:12.5px;word-break:normal;text-decoration:underline}
.bw{align-self:stretch;display:flex;flex-direction:column;align-items:center;gap:8px;padding:6px 0 4px}
.bw small{font-size:12.5px;color:var(--muted);text-align:center;line-height:1.7}
.bb{width:100%;max-width:340px;border:0;border-radius:999px;padding:13px 18px;font:800 15px "Cairo",sans-serif;color:#fff;background:linear-gradient(180deg,var(--g1),var(--g2));box-shadow:0 8px 16px rgba(14,95,55,.28);cursor:pointer}
.x:focus-visible,.bb:focus-visible,.send:focus-visible,.bar input:focus-visible,.chips button:focus-visible{outline:3px solid #5fd596;outline-offset:2px}
@media(prefers-reduced-motion:reduce){.lg img,.lg svg{animation:none}.chat,.chat.on{transition:none}}
@media print{.chat{display:none}}`;
  var FALLBACK = '<svg viewBox="0 0 120 120"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fd596"/><stop offset="1" stop-color="#0e5f37"/></linearGradient></defs><path d="M60 6 106 24v34c0 28-20 48-46 56C34 106 14 86 14 58V24z" fill="url(#g)"/><path d="M60 38c-10-6-22-6-30-3v40c8-3 20-3 30 3 10-6 22-6 30-3V35c-8-3-20-3-30 3z" fill="#fff"/></svg>';
  var LOGO = '<img src="/logo.png" alt="">';

  function init() {
    var host = document.createElement('div');
    host.id = 'ai-chat-host';
    var root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + CSS + '</style>' +
            '<section class="chat" id="chat" role="dialog" aria-label="مساعد الفرقة الأولى">' +
      '<div class="top"><div class="lg" style="width:36px;height:36px">' + LOGO + '</div><b>مساعد الفرقة الأولى<small id="q"></small></b><button class="x" id="x" aria-label="إغلاق">×</button></div>' +
      '<div class="body" id="body"><div class="hero" id="hero"><div class="lg">' + LOGO + '</div><h2>أهلاً بيك يا بطل</h2><p>اسألني عن الملخصات والجداول وآخر المنشورات في الموقع.</p>' +
      '<div class="chips"><button>فين ملخص الفقه؟</button><button>امتى الامتحانات؟</button><button>في ايه جديد؟</button><button>اشرح لي مادة الفقه</button><button>اشرح لي مادة المنطق</button><button>ازاي أكسب نقاط كتير في الألعاب؟</button><button>يعني إيه تجميد الاستريك؟</button><button>ايه الأوراق المطلوبة للكلية؟</button></div></div></div>' +
      '<form class="bar" id="f"><input id="in" maxlength="500" placeholder="اكتب سؤالك هنا" autocomplete="off"><button class="send" id="s" aria-label="إرسال">➤</button></form></section>';
    document.body.appendChild(host);
    root.querySelectorAll('.lg img').forEach(function (im) {
      im.addEventListener('error', function () { var d = document.createElement('div'); d.innerHTML = FALLBACK; im.replaceWith(d.firstChild); });
    });
    var $ = function (id) { return root.getElementById(id); };
    var chat = $('chat'), body = $('body'), inp = $('in'), sendBtn = $('s');

    // يظهر بعد تسجيل الدخول بس
    function loggedIn() {
      var d = document.documentElement.dataset.auth;
      if (d) return d === 'in';
      var lo = document.getElementById('lo');
      return lo ? !lo.hidden : true;
    }
    function vis() { if (!loggedIn() && chat.classList.contains('on')) close(); }
    // الثيم
    var mq = matchMedia('(prefers-color-scheme: dark)');
    function theme() {
      var t = document.documentElement.getAttribute('data-theme') || document.body.getAttribute('data-theme');
      host.classList.toggle('dark', t ? t === 'dark' : mq.matches);
    }
    theme();
    new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    new MutationObserver(theme).observe(document.body, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    // ألوان المساعد تتبع توقيت الموقع
    var HUE = { dawn: 228, sunset: 33, night: 218 };
    var sheet = root.querySelector('style'), baseCss = sheet.textContent;
    function tint(css, h) {
      return css.replace(/#([0-9a-f]{6})\b|rgba\((\d+),\s*(\d+),\s*(\d+)/gi, function (x, hex, r, g, b) {
        var c = hex ? [0, 2, 4].map(function (i) { return parseInt(hex.substr(i, 2), 16); }) : [+r, +g, +b];
        var M = Math.max.apply(0, c), m = Math.min.apply(0, c), d = M - m, l = (M + m) / 510;
        if (!d) return x;
        var s = d / 255 / (1 - Math.abs(2 * l - 1));
        var old = 60 * (M === c[0] ? ((c[1] - c[2]) / d + 6) % 6 : M === c[1] ? (c[2] - c[0]) / d + 2 : (c[0] - c[1]) / d + 4);
        if (old < 85 || old > 175 || s < 0.06) return x;
        var out = [0, 8, 4].map(function (n) {
          var k = (n + h / 30) % 12;
          return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
        });
        return hex ? '#' + out.map(function (v) { return (v < 16 ? '0' : '') + v.toString(16); }).join('') : 'rgba(' + out.join(',');
      });
    }
    function byTime() {
      var t = document.documentElement.getAttribute('data-time');
      if (!t) return;
      var css = HUE[t] ? tint(baseCss, HUE[t]) : baseCss;
      if (sheet.textContent !== css) sheet.textContent = css;
      host.classList.toggle('dark', t === 'night');
    }
    new MutationObserver(byTime).observe(document.documentElement, { attributes: true, attributeFilter: ['data-time', 'data-theme'] });
    byTime();
    if (mq.addEventListener) mq.addEventListener('change', theme);

    // فتح وإغلاق (بحجم الشاشة الفعلي حتى مع الكيبورد)
    var prevOv = '';
    function fit() {
      var v = window.visualViewport;
      chat.style.setProperty('--vh', (v ? v.height : innerHeight) + 'px');
      chat.style.setProperty('--vt', (v ? v.offsetTop : 0) + 'px');
    }
    if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); }
    function open() {
      var el = document.getElementById('bnAI'), ref = el && (el.querySelector('.bn-ball') || el), r = ref && ref.getBoundingClientRect();
      var cx = r ? r.left + r.width / 2 : innerWidth / 2, cy = r ? r.top + r.height / 2 : innerHeight - 40;
      chat.style.setProperty('--ox', cx / innerWidth * 100 + '%');
      chat.style.setProperty('--oy', cy / innerHeight * 100 + '%');
      fit();
      prevOv = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
      chat.classList.add('on'); showQuota(); warm();
      setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 600);
    }
    function close() {
      chat.classList.remove('on');
      document.documentElement.style.overflow = prevOv;
    }
    // يُستدعى من دايرة المساعد في الشريط السفلي
    window.openAIChat = function (q) {
      if (!loggedIn()) return false;
      if (!chat.classList.contains('on')) open();
      if (q) setTimeout(function () { send(String(q)); }, 750);   // سؤال جاهز يتبعت أوتوماتيك (من الرسائل المنبثقة)
      return true;
    };
    $('x').addEventListener('click', close);
    setInterval(vis, 400);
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

    // ===== جولة في الموقع: بيفهرس كل أقسام وصفحات الموقع ويختار الأقرب للسؤال (من غير ما يزوّد استهلاك الذكاء الاصطناعي) =====
    var EXTRA_PAGES = ['/games.html'];   // صفحات تانية في الموقع تتفهرس (ضيف هنا أي صفحة جديدة)
    var SKIP_PAGES = /verify|login|admin|__\/auth/i;
    var SKIPSEL = 'script,style,svg,noscript,template,iframe,video,img,input,textarea,select,#login,#ai-chat-host';
    var PICK_MAX = 8000, OUTLINE_MAX = 2200, PAGE_MAX = 3500, IMG_MAX = 2200;
    var IMGS = {};   // صور الموقع (رابط → وصف) عشان الشات يعرضها لو الطالب طلب صورة
    function norm(s) {
      return (s || '').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
        .replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 1632; }).replace(/[^\u0621-\u064A0-9a-z\s]/g, ' ');
    }
    function stem(w) {
      w = w.replace(/^(وال|بال|فال|كال|لل|ال)/, '');
      if (w.length > 4) w = w.replace(/(ات|ون|ين|ها|ه|ي)$/, '');
      return w;
    }
    var STOPS = {};
    'في ما ماذا هو هي هل ايه اي امتي فين ازاي كام مين عايز عاوز اعرف علي من الي عن ده دي دا بتاع بتاعتي بتاعت بتاعه عند عندك لو ممكن يعني كده انا انت لي لك يا او ان كل بس مع الموقع موجود موجوده فيه فيها قولي قول اديني وريني ورني هات كان كانت'
      .split(' ').forEach(function (w) { STOPS[norm(w)] = 1; });
    // كلمات متقاربة: لو الطالب كتب واحدة، بندوّر بالباقي كمان
    var SYNG = [
      'امتحان اختبار نماذج اعوام سابقه ورقه امتحانات اختبارات',
      'ملخص مذكره مراجعه شرح ملازم ملخصات',
      'اذاعه راديو قران مواعظ صوت استماع تلاوه',
      'نقاط نقطه نظام ترتيب شرف لعبه العاب تفاعلي مسابقه شهاده ستريك استريك لوحه',
      'تجميد تجميده جمد مجمد فريز ستريك استريك سلسله ايقاف حمايه',
      'جدول مواعيد موعد محاضره محاضرات فيديو',
      'منتدي تعليق تعليقات نقاش',
      'تحميل رابط لينك تنزيل'
    ].map(function (g) { return g.split(' ').map(function (w) { return stem(norm(w)); }); });
    function tokMap(t) {
      var m = {};
      norm(t).split(/\s+/).forEach(function (w) { if (!w || STOPS[w]) return; var s = stem(w); if (s.length < 2) return; m[s] = (m[s] || 0) + 1; });
      return m;
    }
    function hit(m, s) {
      var n = m[s] || 0;
      if (s.length >= 4) for (var k in m) if (k !== s && k.length >= 3 && (k.indexOf(s) === 0 || s.indexOf(k) === 0)) n += m[k] * 0.5;
      return n;
    }
    function qTerms(q) {
      var seen = {}, base = [], extra = [];
      norm(q).split(/\s+/).forEach(function (w) {
        if (!w || STOPS[w]) return;
        var s = stem(w); if (s.length < 2 || STOPS[s] || seen[s]) return;
        seen[s] = 1; base.push(s);
      });
      base.forEach(function (s) {
        SYNG.forEach(function (g) {
          if (g.indexOf(s) < 0) return;
          g.forEach(function (x) { if (!seen[x]) { seen[x] = 1; extra.push(x); } });
        });
      });
      return base.map(function (s) { return { s: s, w: 1 }; }).concat(extra.map(function (s) { return { s: s, w: 0.4 }; }));
    }
    function scoreOf(c, terms) {
      if (!c.m) { c.m = tokMap(c.text); c.tm = tokMap(c.sec + ' ' + c.lab); }
      var sc = 0;
      terms.forEach(function (t) {
        var a = hit(c.m, t.s), b = hit(c.tm, t.s);
        if (a) sc += t.w * (1 + Math.log(1 + a));
        if (b) sc += t.w * 2;
      });
      return sc;
    }
    // استخراج الأقسام والكروت (نص + روابط التحميل) من أي صفحة
    function textOf(el, own) {
      var d = el.ownerDocument, g = own ? el : el.cloneNode(true);
      g.querySelectorAll(SKIPSEL).forEach(function (n) { n.remove(); });
      g.querySelectorAll('p,div,li,h1,h2,h3,h4,h5,tr,br,section,button').forEach(function (n) { n.appendChild(d.createTextNode('\n')); });
      return (g.textContent || '').replace(/[ \t\u00a0]+/g, ' ').replace(/\s*\n\s*/g, '\n').replace(/\n{2,}/g, '\n').trim();
    }
    function linksOf(el, base) {
      var res = [], seen = {};
      el.querySelectorAll('a[href],[data-href],[data-url],[data-link],[data-file],[data-pdf],[onclick]').forEach(function (n) {
        var cand = ['href', 'data-href', 'data-url', 'data-link', 'data-file', 'data-pdf'].map(function (a) { return n.getAttribute(a); });
        var oc = n.getAttribute('onclick'); if (oc) { var mm = oc.match(/https?:\/\/[^'"\s)]+/g); if (mm) cand = cand.concat(mm); }
        cand.forEach(function (h) {
          if (!h || /^(#|javascript:|mailto:|tel:)/i.test(h)) return;
          try { h = new URL(h, base).href; } catch (e) { return; }
          h = shortUrl(h);
          if (!/^https?:/i.test(h) || h.length > 300 || seen[h]) return;
          seen[h] = 1;
          var t = clean(n.textContent || n.getAttribute('aria-label') || n.getAttribute('title')).slice(0, 60);
          res.push((t || 'رابط') + ' : ' + h);
        });
      });
      return res;
    }
    function navLabel(doc, sec) {
      var id = sec.id; if (!id) return '';
      var sh = id.replace(/^v-/, ''), best = '', re = new RegExp('[\'"]#?(' + id.replace(/[^\w-]/g, '') + '|' + sh.replace(/[^\w-]/g, '') + ')[\'"]');
      [].slice.call(doc.querySelectorAll('a[href],button,[onclick],[data-v],[data-view],[data-go],[data-target],[data-page],[data-tab]')).some(function (n) {
        if (sec.contains(n) || (n.closest && n.closest('#ai-chat-host'))) return false;
        var vals = ['href', 'data-v', 'data-view', 'data-go', 'data-target', 'data-page', 'data-tab'].map(function (a) { return (n.getAttribute(a) || '').replace(/^#/, ''); });
        if (vals.indexOf(id) > -1 || (sh && vals.indexOf(sh) > -1) || re.test(n.getAttribute('onclick') || '')) {
          var t = clean(n.textContent).slice(0, 40);
          if (t) { best = t; return true; }
        }
        return false;
      });
      return best;
    }
    function splitText(t, n) {
      var out = [], cur = '';
      t.split('\n').forEach(function (ln) { if (cur && (cur + ln).length > n) { out.push(cur); cur = ''; } cur += (cur ? '\n' : '') + ln; });
      if (cur) out.push(cur);
      return out;
    }
    function chunksOf(doc, url, pname) {
      var out = [];
      var secs = [].slice.call(doc.querySelectorAll('section[id^="v-"]'));
      if (!secs.length) secs = [].slice.call(doc.querySelectorAll('section[id],main'));
      if (!secs.length && doc.body) secs = [doc.body];
      secs.forEach(function (sec) {
        if (sec.closest && sec.closest('#login,#ai-chat-host')) return;
        var h = sec.querySelector('h1,h2'), title = clean(h && h.textContent).slice(0, 60), nav = navLabel(doc, sec);
        var sname = title || nav || sec.id || 'القسم', lab = sname + (nav && nav !== sname ? ' (من القائمة: ' + nav + ')' : '');
        var add = function (text, links) { if (text || links.length) out.push({ pn: pname, url: url, sec: sname, lab: lab, text: text, links: links }); };
        [].slice.call(sec.querySelectorAll('article,.post,.card')).filter(function (el, i, arr) {
          return !arr.some(function (o) { return o !== el && o.contains(el); });
        }).forEach(function (el) { add(textOf(el).slice(0, 500), linksOf(el, url).slice(0, 4)); });
        var c = sec.cloneNode(true);
        c.querySelectorAll('article,.post,.card').forEach(function (n) { n.remove(); });
        var rl = linksOf(c, url).slice(0, 12);
        splitText(textOf(c, true), 1400).slice(0, 6).forEach(function (p, i) { add(p.slice(0, 1600), i ? [] : rl); });
      });
      return out;
    }
    function imgsOfDoc(doc, base, pname) {
      function put(src, label, sec) {
        if (!src || /^(data|blob):/i.test(src)) return;
        var u; try { u = new URL(src, base).href; } catch (e) { return; }
        if (!/^https?:/i.test(u) || u.length > 300 || /avatar|favicon|googleusercontent|gravatar|gstatic/i.test(u)) return;
        if (!label) { try { label = decodeURIComponent(u.split('?')[0].split('/').pop().replace(/\.[a-z0-9]+$/i, '')).replace(/[-_+]+/g, ' '); } catch (e) { label = ''; } }
        label = clean(label).slice(0, 80);
        if (!IMGS[u] || (!IMGS[u].l && label)) IMGS[u] = { l: label, s: sec || '', p: pname };
      }
      [].slice.call(doc.querySelectorAll('img[src]')).forEach(function (n) {
        if (n.closest('#ai-chat-host,#login')) return;
        var sec = n.closest('section[id]'), h = sec && sec.querySelector('h1,h2'), fc = n.closest('figure'), cap = fc && fc.querySelector('figcaption');
        put(n.getAttribute('src'), n.getAttribute('alt') || n.getAttribute('title') || (cap && cap.textContent) || '', clean(h && h.textContent).slice(0, 40));
      });
      [].slice.call(doc.querySelectorAll('[style*="url("]')).forEach(function (n) {
        if (n.closest('#ai-chat-host,#login')) return;
        var m = (n.getAttribute('style') || '').match(/url\(\s*['"]?([^'")]+)/);
        if (m) put(m[1], n.getAttribute('aria-label') || n.getAttribute('title') || '', '');
      });
      [].slice.call(doc.querySelectorAll('style')).forEach(function (st) {
        (st.textContent.match(/url\(\s*['"]?[^'")]+\.(?:jpe?g|png|webp|gif|avif)[^'")]*/gi) || []).slice(0, 10).forEach(function (m) { put(m.replace(/^url\(\s*['"]?/i, ''), '', ''); });
      });
    }
    var curSig = '', curCh = [];
    function curChunks() {
      var sig = document.body.getElementsByTagName('*').length + '|' + document.body.textContent.length;
      if (sig !== curSig) { var pn = clean(document.title) || 'الصفحة الحالية'; curCh = chunksOf(document, location.href, pn); imgsOfDoc(document, location.href, pn); curSig = sig; }
      return curCh;
    }
    // باقي صفحات الموقع (بتتحمّل مرة واحدة في الخلفية أول ما الشات يتفتح)
    var pagesP = null;
    function pageList() {
      var seen = {}, list = [], here = location.pathname.replace(/\/index\.html?$/, '/');
      function add(h) {
        try {
          var u = new URL(h, location.href);
          if (u.origin !== location.origin || SKIP_PAGES.test(u.pathname)) return;
          var p = u.pathname.replace(/\/index\.html?$/, '/');
          if (p === here || seen[p] || list.length >= 4 || !/(\.html?|\/)$/.test(p)) return;
          seen[p] = 1; list.push(u.origin + u.pathname);
        } catch (e) {}
      }
      EXTRA_PAGES.forEach(add);
      [].slice.call(document.querySelectorAll('a[href]')).forEach(function (a) { add(a.getAttribute('href')); });
      return list;
    }
    function pages() {
      if (pagesP) return pagesP;
      pagesP = Promise.all(pageList().map(function (u) {
        var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 4000);
        return fetch(u, { credentials: 'same-origin', signal: ctl.signal })
          .then(function (r) { if (!r.ok || !/html/i.test(r.headers.get('content-type') || '')) throw 0; return r.text(); })
          .then(function (h) { var d = new DOMParser().parseFromString(h, 'text/html'), nm = clean(d.title) || u.split('/').pop(); imgsOfDoc(d, u, nm); return chunksOf(d, u, nm); })
          .catch(function () { return []; })
          .then(function (r) { clearTimeout(t); return r; });
      })).then(function (a) {
        var f = [].concat.apply([], a);
        if (!f.length) setTimeout(function () { pagesP = null; }, 30000);
        return f;
      });
      return pagesP;
    }
    function warm() { if (loggedIn()) pages(); }
    function buildContent(q, others) {
      var all = curChunks().concat(others), terms = qTerms(q);
      var scored = all.map(function (c) { return { c: c, s: terms.length ? scoreOf(c, terms) : 0 }; })
        .filter(function (x) { return x.s >= 1; }).sort(function (a, b) { return b.s - a.s; });
      var picked = [], parts = [], used = 0;
      scored.slice(0, 10).forEach(function (x) {
        var c = x.c, t = '[صفحة: ' + c.pn + ' (' + c.url + ') | قسم: ' + c.lab + ']\n' + c.text + (c.links.length ? '\nروابط: ' + c.links.join(' , ') : '');
        if (used + t.length > PICK_MAX) return;
        used += t.length; parts.push(t);
        var k = c.pn + ' › ' + c.sec; if (picked.indexOf(k) < 0) picked.push(k);
      });
      var il = [];
      if (/صور/.test(norm(q))) {
        var iu = 0;
        Object.keys(IMGS).map(function (u) { var o = IMGS[u]; return { u: u, o: o, s: scoreOf({ text: o.l + ' ' + o.s, sec: o.s, lab: o.l }, terms) + (o.l ? 0.2 : 0) }; })
          .sort(function (a, b) { return b.s - a.s; }).slice(0, 25).forEach(function (x) {
            var ln = '- ' + (x.o.l || 'صورة') + (x.o.s ? ' (قسم: ' + x.o.s + ')' : '') + ' : ' + x.u;
            if (iu + ln.length > IMG_MAX) return; iu += ln.length; il.push(ln);
          });
      }
      var seenS = {}, ol = [], ou = 0;
      all.forEach(function (c) {
        var k = c.pn + '|' + c.sec; if (seenS[k]) return; seenS[k] = 1;
        var ln = '- ' + c.pn + ' › ' + c.lab + (c.url !== location.href ? ' [' + c.url + ']' : '') + ' : ' + c.text.replace(/\s+/g, ' ').slice(0, 70);
        if (ou + ln.length > OUTLINE_MAX) return; ou += ln.length; ol.push(ln);
      });
      var cur = collect().slice(0, picked.length ? PAGE_MAX : 11000);
      return {
        text: (parts.length ? '## أقرب أقسام للسؤال (ابدأ منها)\n' + parts.join('\n\n') + '\n\n' : '') + (il.length ? '## صور الموقع\n' + il.join('\n') + '\n\n' : '') + '## خريطة الموقع (كل الصفحات والأقسام)\n' + ol.join('\n') + '\n\n## الصفحة الحالية\n' + cur,
        picked: picked
      };
    }
    function siteContent(q) {
      return Promise.race([pages(), new Promise(function (r) { setTimeout(function () { r([]); }, 2500); })])
        .catch(function () { return []; })
        .then(function (others) {
          try { return buildContent(q, others); } catch (e) { return { text: collect(), picked: [] }; }
        });
    }

    // الرسائل
    function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function fmtText(t) {
      return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
        .replace(/(https?:\/\/[^\s<)]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
    }
    function imgOk(u) {
      if (!/^https?:\/\//i.test(u)) return false;
      if (IMGS[u]) return true;
      try { var x = new URL(u); return x.origin === location.origin && /\.(jpe?g|png|webp|gif|avif|svg)$/i.test(x.pathname); } catch (e) { return false; }
    }
    // [[صورة: رابط]] بتتعرض كصورة جوه الشات (لروابط صور الموقع بس)
    function fmt(t) {
      var out = '', last = 0, re = /\[\[\s*صورة\s*:\s*([^\]\s]+)\s*\]\]/g, m;
      while ((m = re.exec(t))) {
        out += fmtText(t.slice(last, m.index));
        if (imgOk(m[1])) out += '<a href="' + esc(m[1]) + '" target="_blank" rel="noopener noreferrer"><img class="pic" loading="lazy" referrerpolicy="no-referrer" alt="" src="' + esc(m[1]) + '"></a>';
        last = re.lastIndex;
      }
      return out + fmtText(t.slice(last));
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
    // حصة يومية: 15 رسالة لكل مستخدم في اليوم (بتتحسب من الصفحة نفسها) + استلاف أيام (تحت)
    var LIMIT = 15, LIMIT_MSG = 'عاود غدًا، لقد استهلكت حصتك من الذكاء الاصطناعي.';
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
    // الاستلاف: لو الحصة خلصت يقدر يستلف حصة يوم (+15) أو يومين (+30)، والأيام دي بتتخصم من حصته الجاية (أقصى حد يومين)
    function today() { return new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' }); }
    function addDays(k, n) { var d = new Date(k + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
    function bGet(uid) {
      var s = {}, t = today();
      try { s = JSON.parse(localStorage.getItem('aib:' + uid)) || {}; } catch (e) {}
      if (s.bd !== t) { s.b = 0; s.bd = t; }                       // الرسائل المستلفة بتنتهي بنهاية اليوم
      var from = addDays(t, -1);
      s.x = (s.x || []).filter(function (d) { return d >= from; }).sort();   // أيام حصتها اتخصمت (من امبارح وطالع)
      return s;
    }
    function bSet(uid, s) { try { localStorage.setItem('aib:' + uid, JSON.stringify(s)); } catch (e) {} }
    function blockedToday(s) { return s.x.indexOf(today()) > -1; }
    function ahead(s) { var t = today(); return s.x.filter(function (d) { return d > t; }).length; }
    function limitOf(s) { return (blockedToday(s) ? 0 : LIMIT) + (s.b || 0); }

    var locked = false, bw = null, PH = 'اكتب سؤالك هنا';
    function unlock() {
      if (!locked) return;
      locked = false; inp.disabled = false; inp.placeholder = PH; sendBtn.disabled = busy;
      if (bw) { bw.remove(); bw = null; }
    }
    function lock(uid, s) {
      if (locked) return; locked = true;
      inp.disabled = true; inp.value = ''; inp.placeholder = 'انتهت حصتك اليوم'; sendBtn.disabled = true;
      var h = $('hero'); if (h) h.style.display = 'none';
      var t = today();
      if (blockedToday(s)) {
        add(s.x.indexOf(addDays(t, -1)) > -1 ? 'لقد استنفذت حصتك من اليوم في استلافك السابق.' : 'لقد استنفذت حصتك من اليوم في استلافك بالأمس.', 'b');
        return;
      }
      add(LIMIT_MSG, 'b');
      var ah = ahead(s);
      if (ah >= 2) return;
      bw = document.createElement('div'); bw.className = 'bw';
      var sm = document.createElement('small');
      sm.textContent = ah ? 'تقدر تستلف يوم كمان من حصة الأيام الجاية (أقصى حد يومين):' : 'محتاج تكمل؟ استلف من حصة الأيام الجاية (أقصى حد يومين):';
      bw.appendChild(sm);
      [1, 2].forEach(function (k) {
        if (ah + k > 2) return;
        var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'bb';
        bt.textContent = k === 1 ? 'استلف حصة يوم · +15 رسالة' : 'استلف حصة يومين · +30 رسالة';
        bt.addEventListener('click', function () { borrow(uid, k); });
        bw.appendChild(bt);
      });
      body.appendChild(bw); body.scrollTop = body.scrollHeight;
    }
    function borrow(uid, k) {
      var s = bGet(uid), t = today();
      if (blockedToday(s) || qGet(uid) < limitOf(s) || ahead(s) + k > 2) { showQuota(); return; }
      var last = s.x.length ? s.x[s.x.length - 1] : t;
      if (last < t) last = t;
      for (var i = 0; i < k; i++) { last = addDays(last, 1); s.x.push(last); }
      s.b = (s.b || 0) + 15 * k; bSet(uid, s);
      unlock();
      add(k === 1 ? 'تمام! استلفت حصة يوم، ونزلتلك 15 رسالة جديدة 🎉 (حصتك بكرة هتتخصم).' : 'تمام! استلفت حصة يومين، ونزلتلك 30 رسالة جديدة 🎉 (حصتك في اليومين الجايين هتتخصم).', 'b');
      showQuota();
    }
    function showQuota() {
      return getUid().then(function (uid) {
        var s = bGet(uid), lim = limitOf(s), left = Math.max(0, lim - qGet(uid));
        $('q').textContent = left ? 'باقي ' + left + ' من ' + lim + ' رسالة اليوم' : (blockedToday(s) ? 'حصتك اليوم اتخصمت (استلاف)' : 'انتهت حصتك اليوم');
        if (left) unlock(); else lock(uid, s);
        return uid;
      });
    }
    var hist = [], busy = false;
    function send(q) {
      q = (q || '').trim().slice(0, 500);
      if (!q || busy || locked) return;
      busy = true; sendBtn.disabled = true;
      getUid().then(function (uid) {
        if (qGet(uid) >= limitOf(bGet(uid))) { busy = false; showQuota(); return; }
        go(q, uid);
      });
    }
    function go(q, uid) {
      var h = $('hero'); if (h) h.style.display = 'none';
      add(q, 'u');
      var ty = add('', 't', '<i></i><i></i><i></i>');
      var ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, 90000), picked = [];
      function ask(search) {
        var pre = search ? Promise.resolve({ text: '', picked: [] }) : siteContent(q);
        return pre.then(function (t) {
          if (!search) picked = t.picked;
          var payload = { message: q, history: hist.slice(-6), pageContent: t.text, page: location.pathname };
          if (search) payload.search = true;
          return fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctl.signal });
        }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); });
      }
      ask(false)
        .then(function (o) {
          // الإجابة مش في الموقع → بنبحث في جوجل (وبنعرّف الطالب)
          if (o.ok && o.d && o.d.needSearch) { ty.innerHTML = '🔎 مش لاقي الإجابة في الموقع، بدوّر في جوجل<i></i><i></i><i></i>'; return ask(true); }
          return o;
        })
        .then(function (o) {
          var rep = (o.d && o.d.reply) || BUSY;
          ty.remove(); var bm = add('', 'b', fmt(rep));
          bm.querySelectorAll('img.pic').forEach(function (im) { im.addEventListener('error', function () { var a = im.parentNode; (a && a.tagName === 'A' ? a : im).remove(); }); });
          if (o.d && o.d.searched) {
            var sb = document.createElement('div'); sb.className = 'src';
            sb.appendChild(document.createTextNode('🔎 تم البحث في جوجل' + (o.d.queries && o.d.queries[0] ? ' عن: ' + String(o.d.queries[0]).slice(0, 80) : '')));
            (o.d.sources || []).slice(0, 4).forEach(function (s) {
              if (!s || !/^https?:\/\//i.test(s.uri || '')) return;
              var a = document.createElement('a'); a.href = s.uri; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = String(s.title || 'مصدر').slice(0, 40);
              sb.appendChild(a);
            });
            bm.appendChild(sb); body.scrollTop = body.scrollHeight;
          }
          if (dbg && o.d && o.d.model) { var sm = document.createElement('small'); sm.style.cssText = 'display:block;margin-top:6px;font-size:11px;opacity:.6;direction:ltr;text-align:left'; sm.textContent = '⚙ ' + o.d.model + (picked.length ? ' | 📄 ' + picked.join(' • ') : ''); bm.appendChild(sm); }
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
