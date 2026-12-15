/* skin.js — السمات الثلاث لموقع طلاب الفرقة الأولى
   الاختيار يتم من صفحة themes.html ويتخزن في المتصفح. الافتراضي = بدون سمة.
   لوحة الشرف أول 3 فقط. الأقسام والروابط الأصلية كما هي، المنظر والترتيب فقط. */
(function () {
  var KEY = "azhar_skin";
  var root = document.documentElement;
  var skin = null;
  try { skin = localStorage.getItem(KEY); } catch (e) {}

  /* ---------- الألوان ---------- */
  var P = {
    emerald: {
      canvas: "#0b2a1e", surface: "#0f3324", soft: "#12402e", fg: "#f4ecd4", mut: "#b9c7b6",
      line: "rgba(217,180,74,.28)", a: "#e3c05a", b: "#a8802a", btnTx: "#1b1405", gold: "#e3c05a",
      sh: "0 10px 28px rgba(0,0,0,.45)",
      page: "radial-gradient(circle at 15% 0%,#14513a 0%,transparent 45%),linear-gradient(180deg,#0b3324 0%,#06201a 100%)",
      head: "linear-gradient(180deg,#0f4a33,#0a3626)", headBd: "1px solid rgba(217,180,74,.55)",
      headR: "22px", drawer: "#0a2a1d",
      card: "linear-gradient(180deg,#133b29,#0d2e21)", cardBd: "rgba(217,180,74,.3)", cr: "24px",
      segbg: "#08271b", blur: "none",
      ic: { a: "#e3c05a", b: "#b8902f", d: "#262626", p: "#f4ecd4", g: "#0e5f37" }
    },
    glass: {
      canvas: "#1d2a5a", surface: "rgba(255,255,255,.1)", soft: "rgba(255,255,255,.12)", fg: "#f4f6ff",
      mut: "rgba(235,240,255,.74)", line: "rgba(255,255,255,.22)", a: "#7fe3e8", b: "#4a8fd8",
      btnTx: "#0a1a3d", gold: "#ffd36b", sh: "0 12px 32px rgba(8,10,40,.35)",
      page: "linear-gradient(140deg,#1b1352 0%,#16525f 42%,#2b3a8a 68%,#8a3d74 100%)",
      head: "rgba(255,255,255,.13)", headBd: "1px solid rgba(255,255,255,.28)", headR: "34px",
      drawer: "rgba(26,28,84,.96)", card: "rgba(255,255,255,.12)", cardBd: "rgba(255,255,255,.24)", cr: "28px",
      segbg: "rgba(255,255,255,.12)", blur: "blur(18px) saturate(140%)",
      ic: { a: "#7fe3e8", b: "#4a8fd8", d: "#2b3a8a", p: "#ffffff", g: "#16525f" }
    },
    violet: {
      canvas: "#1d0d40", surface: "#241049", soft: "#2c1557", fg: "#f6eefc", mut: "#c2b0dc",
      line: "rgba(236,61,138,.35)", a: "#ff4fa0", b: "#c02a86", btnTx: "#ffffff", gold: "#ffcf5a",
      sh: "0 10px 26px rgba(10,0,30,.55)",
      page: "radial-gradient(circle at 85% 0%,#4a1578 0%,transparent 50%),linear-gradient(180deg,#1a0b3d,#12062a)",
      head: "linear-gradient(180deg,#22104d,#1a0b3d)", headBd: "1px solid rgba(236,61,138,.45)",
      headR: "0", drawer: "#1a0b3d",
      card: "linear-gradient(180deg,#2a1356,#20104a)", cardBd: "rgba(236,61,138,.38)", cr: "22px",
      segbg: "#190a38", blur: "none",
      ic: { a: "#ff4fa0", b: "#c02a86", d: "#2a1356", p: "#fff1f8", g: "#7b3fe4" }
    }
  };

  /* ---------- أيقونات SVG مرسومة ---------- */
  function ic(n, c) {
    var o = '<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">', e = "</svg>", s;
    if (n === "lec") {
      s = '<rect x="20" y="66" width="74" height="14" rx="3" fill="' + c.b + '"/><rect x="26" y="52" width="62" height="14" rx="3" fill="' + c.a + '"/><rect x="18" y="38" width="70" height="14" rx="3" fill="' + c.b + '"/>' +
        '<rect x="26" y="44" width="54" height="2.5" rx="1" fill="' + c.p + '" opacity=".8"/><rect x="32" y="58" width="44" height="2.5" rx="1" fill="' + c.p + '" opacity=".8"/>' +
        '<polygon points="54,6 98,22 54,38 10,22" fill="' + c.d + '"/><path d="M32 30v12c0 6 44 6 44 0V30l-22 8z" fill="' + c.d + '" opacity=".9"/>' +
        '<path d="M92 23v20" stroke="' + c.a + '" stroke-width="2.5"/><circle cx="92" cy="46" r="4" fill="' + c.a + '"/>' +
        '<path d="M108 10l2.4 6.6 6.6 2.4-6.6 2.4-2.4 6.6-2.4-6.6-6.6-2.4 6.6-2.4z" fill="' + c.a + '"/>';
    } else if (n === "post") {
      s = '<rect x="6" y="10" width="30" height="20" rx="7" fill="' + c.a + '"/><circle cx="15" cy="20" r="2.4" fill="' + c.d + '"/><circle cx="21" cy="20" r="2.4" fill="' + c.d + '"/><circle cx="27" cy="20" r="2.4" fill="' + c.d + '"/>' +
        '<rect x="70" y="16" width="38" height="52" rx="5" fill="' + c.p + '"/><rect x="76" y="24" width="26" height="12" rx="2" fill="' + c.a + '" opacity=".55"/><rect x="76" y="42" width="26" height="3" rx="1.5" fill="' + c.b + '" opacity=".6"/><rect x="76" y="50" width="26" height="3" rx="1.5" fill="' + c.b + '" opacity=".6"/><rect x="76" y="58" width="18" height="3" rx="1.5" fill="' + c.b + '" opacity=".6"/>' +
        '<path d="M22 46l44-24v56L22 62z" fill="' + c.a + '"/><path d="M22 46l44-24v14L22 54z" fill="#fff" opacity=".18"/>' +
        '<rect x="8" y="44" width="16" height="20" rx="4" fill="' + c.b + '"/><rect x="26" y="62" width="12" height="22" rx="4" fill="' + c.d + '"/>' +
        '<path d="M74 40q8 12 0 24" stroke="' + c.a + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    } else if (n === "game") {
      s = '<rect x="12" y="46" width="64" height="38" rx="18" fill="' + c.d + '"/><rect x="12" y="46" width="64" height="12" rx="6" fill="#fff" opacity=".1"/>' +
        '<path d="M28 58h16M36 50v16" stroke="' + c.a + '" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="58" r="4.5" fill="' + c.a + '"/><circle cx="68" cy="66" r="4.5" fill="' + c.b + '"/><circle cx="52" cy="66" r="4.5" fill="' + c.b + '"/>' +
        '<path d="M80 18h30v16c0 13-7 20-15 20s-15-7-15-20z" fill="' + c.a + '"/><path d="M80 22h-8c0 10 4 15 10 16M110 22h8c0 10-4 15-10 16" stroke="' + c.b + '" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="92" y="54" width="6" height="12" fill="' + c.b + '"/><rect x="85" y="66" width="20" height="7" rx="2.5" fill="' + c.b + '"/>' +
        '<rect x="14" y="14" width="22" height="22" rx="7" fill="' + c.a + '"/><text x="25" y="31" font-family="Cairo,Arial" font-weight="800" font-size="17" text-anchor="middle" fill="' + c.d + '">?</text>' +
        '<rect x="42" y="6" width="16" height="16" rx="5" fill="' + c.b + '"/><text x="50" y="19" font-family="Cairo,Arial" font-weight="800" font-size="13" text-anchor="middle" fill="#fff">?</text>';
    } else if (n === "exam") {
      s = '<path d="M30 10h52a6 6 0 0 1 6 6v58a6 6 0 0 1-6 6H44c0 6-4 10-10 10H30a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" fill="' + c.p + '"/>' +
        '<circle cx="46" cy="26" r="8" fill="' + c.a + '"/><path d="M42 33l-3 12 7-4 7 4-3-12z" fill="' + c.b + '"/>' +
        '<rect x="60" y="22" width="22" height="4" rx="2" fill="' + c.b + '" opacity=".7"/><rect x="60" y="32" width="18" height="4" rx="2" fill="' + c.b + '" opacity=".7"/>' +
        '<path d="M34 54l5 5 9-10" stroke="' + c.g + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="54" y="52" width="26" height="4" rx="2" fill="' + c.b + '" opacity=".7"/>' +
        '<path d="M34 70l5 5 9-10" stroke="' + c.g + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="54" y="68" width="22" height="4" rx="2" fill="' + c.b + '" opacity=".7"/>' +
        '<g transform="rotate(32 100 52)"><rect x="94" y="22" width="11" height="46" rx="2" fill="' + c.a + '"/><polygon points="94,68 105,68 99.5,80" fill="' + c.p + '"/><rect x="94" y="22" width="11" height="7" rx="2" fill="' + c.d + '"/></g>' +
        '<path d="M92 66h20v7l-7 9 7 9v7H92v-7l7-9-7-9z" fill="' + c.b + '"/><rect x="90" y="64" width="24" height="4" rx="2" fill="' + c.a + '"/><rect x="90" y="96" width="24" height="4" rx="2" fill="' + c.a + '"/>';
    } else if (n === "ver") {
      s = '<path d="M60 6l34 13v28c0 22-14 38-34 47C40 85 26 69 26 47V19z" fill="' + c.a + '"/><path d="M60 14l26 10v23c0 17-10 30-26 38-16-8-26-21-26-38V24z" fill="' + c.g + '"/>' +
        '<path d="M45 50l11 11 20-24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M104 14l2 5.6 5.6 2-5.6 2-2 5.6-2-5.6-5.6-2 5.6-2z" fill="' + c.a + '"/>';
    } else if (n === "hero") {
      s = '<polygon points="30,10 78,28 30,46 -18,28" transform="translate(6 0)" fill="' + c.d + '"/><path d="M14 36v14c0 7 46 7 46 0V36l-23 8z" transform="translate(6 0)" fill="' + c.d + '" opacity=".9"/>' +
        '<path d="M88 30v22" stroke="' + c.a + '" stroke-width="2.5"/><circle cx="88" cy="55" r="4" fill="' + c.a + '"/>' +
        '<g transform="translate(70 36)" fill="none" stroke="' + c.a + '" stroke-width="2.4"><polygon points="24,0 30,18 48,18 34,28 40,46 24,35 8,46 14,28 0,18 18,18" transform="translate(0 4)"/><circle cx="24" cy="26" r="9"/></g>' +
        '<path d="M16 76l42-10 42 10-4 12-38-8-38 8z" fill="' + c.p + '"/><path d="M58 66v22" stroke="' + c.b + '" stroke-width="2"/>';
    } else s = "";
    return o + s + e;
  }

  function wave(col) {
    var xs = [2, 8, 14, 20, 26, 32, 38, 44, 50, 56], hs = [8, 14, 22, 10, 26, 16, 24, 12, 20, 8], r = "";
    for (var i = 0; i < xs.length; i++) r += "<rect x='" + xs[i] + "' y='" + (15 - hs[i] / 2) + "' width='3.4' height='" + hs[i] + "' rx='1.7'/>";
    return "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 30'%3E%3Cg fill='" + col.replace("#", "%23") + "'%3E" +
      r.replace(/</g, "%3C").replace(/>/g, "%3E") + "%3C/g%3E%3C/svg%3E\") center/contain no-repeat";
  }

  /* ---------- هيكل الرئيسية لكل سمة ---------- */
  function tile(cls, href, title, sub, icon) {
    return '<a class="sk-t ' + cls + '" href="' + href + '"><div class="sk-tx"><b>' + title + '</b><small>' + sub + '</small></div><div class="sk-ic">' + icon + '</div></a>';
  }
  function chip(href, label, icon) {
    return '<a class="sk-chip" href="' + href + '"><span class="sk-ci">' + icon + '</span>' + label + '</a>';
  }
  function build(id, c) {
    if (id === "emerald") {
      return '<div class="sk-grid">' +
        tile("sk-lec", "#lectures", "المحاضرات", "المواد الشرعية والمحاضرات المسجلة", ic("lec", c)) +
        '<div class="sk-cols"><div class="sk-col">' +
        tile("sk-tall", "/games.html", "الألعاب التفاعلية", "تحديات ومسابقات", ic("game", c)) +
        tile("sk-wide", "/verify.html", "وثّق صفحتك", "تفعيل الحساب الجامعي", ic("ver", c)) +
        '</div><div class="sk-col">' +
        tile("sk-tall", "#posts", "المنشورات", "آخر التنبيهات والأخبار", ic("post", c)) +
        tile("sk-tall", "#exams", "امتحانات أعوام سابقة", "بنك الأسئلة والامتحانات", ic("exam", c)) +
        '</div></div></div>';
    }
    if (id === "glass") {
      return '<div class="sk-lecg"><div class="sk-lh"><span class="sk-ci">' + ic("lec", c) + '</span><b>المحاضرات</b></div>' +
        '<a class="sk-lb" href="#lectures"><div class="sk-ltx"><strong>أحدث المحاضرات والمواد الشرعية</strong><small>تصفّح المحاضرات المسجلة وتابع دراستك</small></div>' +
        '<div class="sk-play"><span class="sk-bub"><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2z" fill="#fff"/></svg></span><small>ابدأ التصفّح</small></div></a></div>' +
        '<div class="sk-chips">' + chip("#posts", "المنشورات", ic("post", c)) + chip("/games.html", "الألعاب", ic("game", c)) + chip("#exams", "الامتحانات", ic("exam", c)) + chip("/verify.html", "التوثيق", ic("ver", c)) + '</div>';
    }
    return '<div class="sk-hero"><div class="sk-hx"><div class="sk-h1">بوابة طلاب<br>الفرقة الأولى</div><div class="sk-h2">أصول الدين والدعوة</div><div class="sk-h3">انطلاقة واعدة نحو التميز</div></div><div class="sk-hi">' + ic("hero", c) + '</div></div>' +
      '<nav class="sk-tabs"><a class="on" href="#home">الرئيسية</a><a href="#lectures">المحاضرات</a><a href="#exams">الامتحانات</a></nav>' +
      tile("sk-ban", "#posts", "المنشورات والأخبار", "آخر الأخبار والمقالات الأكاديمية", ic("post", c)) +
      '<div class="sk-two">' + tile("sk-mini", "/verify.html", "وثّق صفحتك", "احصل على شارة التحقق", ic("ver", c)) + tile("sk-mini sk-pill", "/games.html", "الألعاب التفاعلية", "مسابقات وفقهيات", ic("game", c)) + '</div>';
  }

  /* ---------- CSS ---------- */
  function css(id, p) {
    var R = "html[data-skin][data-skin=" + id + "]", A = R + " #app ";
    var bf = p.blur === "none" ? "" : "backdrop-filter:" + p.blur + ";-webkit-backdrop-filter:" + p.blur + ";";
    var grad = "linear-gradient(180deg," + p.a + "," + p.b + ")";
    var btn = "background:" + grad + ";color:" + p.btnTx + ";border:0;box-shadow:0 8px 16px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.3);";
    var E = id === "emerald", G = id === "glass", V = id === "violet";
    var out = [
      R + "{color-scheme:dark;--canvas:" + p.canvas + ";--surface:" + p.surface + ";--fg:" + p.fg + ";--muted:" + p.mut + ";--divider:" + p.line + ";--line:" + p.line + ";--ink:" + p.fg + ";--ink2:" + p.mut + ";--soft:" + p.soft + ";--g1:" + p.a + ";--g2:" + p.b + ";--shadow:" + p.sh + ";--green:#2fd27a;--gold:" + p.gold + ";background:" + p.canvas + "}",
      R + " body{background:" + p.page + ";background-attachment:fixed;color:" + p.fg + "}",
      /* الهيدر */
      A + "header.site{background:transparent}",
      A + "header.site .site-inner{background:" + p.head + ";border:" + p.headBd + ";border-radius:" + p.headR + ";box-shadow:" + p.sh + ";" + bf + "}",
      A + "header.site .brand-name{color:" + p.fg + "}",
      A + "header.site .brand-sub{color:" + p.mut + "}",
      A + "header.site .icon-btn{filter:invert(1) brightness(1.4)}",
      /* القائمة الجانبية */
      A + ".drawer{background:" + p.drawer + ";color:" + p.fg + ";" + bf + "}",
      A + ".drawer nav a{color:" + p.fg + "}",
      A + ".drawer nav a:hover{background:" + p.soft + "}",
      A + ".drawer nav a.current{background:" + grad + ";color:" + p.btnTx + "}",
      A + ".drawer-head,#app .drawer-head label{color:" + p.fg + "}",
      /* عناوين وكروت */
      A + ".sec-head h1,#app .sec-head h2{color:" + p.fg + "}",
      A + ".sec-sub{color:" + p.mut + "}",
      A + ".post,#app .card{background:" + p.card + ";border:1px solid " + p.cardBd + ";border-radius:" + p.cr + ";box-shadow:" + p.sh + ";color:" + p.fg + ";" + bf + "}",
      A + ".post.featured{border-color:#2fd27a}",
      A + ".post .post-title,#app .post-body{color:" + p.fg + "}",
      A + ".post .post-date{background:" + p.soft + ";color:" + p.mut + "}",
      A + ".post a.btn,#app .btn-3d,#app .btn-dark{" + btn + "}",
      A + ".post a.btn.go{background:transparent;color:" + p.a + ";border:1.5px solid " + p.a + ";box-shadow:none}",
      A + ".post a.btn.go::before{color:" + p.a + "}",
      A + ".btn-ghost{background:transparent;color:" + p.fg + ";border-color:" + p.line + "}",
      A + ".seg{background:" + p.segbg + ";box-shadow:none}",
      A + ".seg a{color:" + p.mut + "}",
      A + ".seg a.on{background:" + grad + ";color:" + p.btnTx + "}",
      A + ".about,#app .home-about{background:" + p.card + "!important;border:1px solid " + p.cardBd + ";color:" + p.fg + "}",
      A + ".about p,#app .about h2{color:" + p.fg + "}",
      A + ".about li,#app .note{background:" + p.soft + ";border-color:" + p.line + ";color:" + p.fg + "}",
      A + ".composer textarea,#app .field input,#app .auth-btn{background:" + p.soft + ";color:" + p.fg + ";border-color:" + p.line + "}",
      A + ".comment .bubble{background:" + p.soft + ";color:" + p.fg + "}",
      A + ".comment .bubble .nm,#app .comment .bubble p{color:" + p.fg + "}",
      A + ".now-box,html[data-skin] .dl-card{background:" + p.drawer + ";color:" + p.fg + ";border-color:" + p.cardBd + "}",
      /* الترحيب والزر تحت الاسم */
      A + "#hello{background:transparent!important;box-shadow:none!important;border:0!important;padding:4px 0!important;color:" + p.fg + "}",
      A + "#hello .hello-name{color:" + (E ? p.a : p.fg) + "}",
      A + "#hello small{color:" + p.mut + "}",
      A + "#hello .av{width:56px;height:56px;border:3px solid " + p.a + ";box-shadow:0 0 0 3px rgba(255,255,255,.08)}",
      A + ".skin-open-wrap{margin:10px 0 14px}",
      A + ".skin-open{width:100%;height:46px;font-weight:800}",
      /* إخفاء الأصل واستبداله بتصميم السمة */
      A + "#v-home .sec-sub,#app #v-home .home-about,#app #v-home .home-btns{display:none!important}",
      /* بلاطات مشتركة */
      A + ".sk-grid,#app .sk-chips,#app .sk-two{margin-top:6px}",
      A + ".sk-t{display:flex;text-decoration:none;color:" + p.fg + ";position:relative;overflow:hidden}",
      A + ".sk-tx b{display:block;font:800 19px/1.5 Cairo,system-ui,sans-serif}",
      A + ".sk-tx small{display:block;color:" + p.mut + ";font:500 13px/1.7 Cairo,system-ui,sans-serif}",
      A + ".sk-ic svg{display:block;width:100%;height:auto}",
      /* لوحة الشرف: أول 3 فقط */
      A + ".hc-pod{direction:rtl;grid-template-columns:1fr 1fr 1fr}",
      A + ".hc-p1{order:1}#app .hc-p2{order:2}#app .hc-p3{order:3}",
      A + ".hc-ped,#app .hc-cr{display:none}",
      A + ".hc-pn{color:" + p.fg + "}",
      A + ".hc-pp{color:" + p.mut + "}",
      A + ".hc-empty{color:" + p.mut + "}",
      A + ".hc-me{background:" + p.soft + ";box-shadow:none;border:1px solid " + p.line + "}",
      A + ".hc-p1 .hc-pp::before{content:'الأول · '}#app .hc-p2 .hc-pp::before{content:'الثاني · '}#app .hc-p3 .hc-pp::before{content:'الثالث · '}",
      A + ".hc-p1 .hc-pn::before{content:'1. '}#app .hc-p2 .hc-pn::before{content:'2. '}#app .hc-p3 .hc-pn::before{content:'3. '}",
      /* الإذاعة */
      A + "#radio .radio-card{color:" + p.fg + ";border:2px solid " + p.a + ";" + bf + "}",
      A + "#radio .r-title{color:" + p.fg + "}",
      A + "#radio .r-switch{background:rgba(0,0,0,.25);border-color:" + p.line + "}",
      A + "#radio .r-tab{color:" + p.mut + "}",
      A + "#radio .r-tab[aria-pressed=true]{background:" + grad + ";color:" + p.btnTx + "}",
      A + "#radio .r-play{background:" + grad + ";color:" + p.btnTx + ";box-shadow:0 8px 16px rgba(0,0,0,.35)}"
    ];

    if (E) out.push(
      A + ".sec-head{background:radial-gradient(circle at 0 0,rgba(227,192,90,.18),transparent 55%);border-bottom:2px solid rgba(227,192,90,.55);border-radius:0 0 36px 36px;padding:6px 6px 18px;margin-bottom:16px}",
      A + ".sk-title{margin-top:12px}#app .sk-title b{display:block;font:800 30px/1.4 Cairo,sans-serif;color:" + p.a + "}#app .sk-title span{color:" + p.mut + ";font:500 16px Cairo,sans-serif}",
      A + ".sk-t{background:" + p.card + ";border:1px solid " + p.cardBd + ";border-radius:26px;padding:16px;box-shadow:" + p.sh + "}",
      A + ".sk-lec{flex-direction:row;align-items:center;justify-content:space-between;gap:10px;min-height:150px;background:linear-gradient(135deg,#17623f,#0d3b28);border:1.5px solid " + p.a + "}",
      A + ".sk-lec .sk-ic{width:46%;flex:none}",
      A + ".sk-cols{display:flex;gap:12px;margin-top:12px;align-items:flex-start}#app .sk-col{flex:1;min-width:0;display:flex;flex-direction:column;gap:12px}",
      A + ".sk-tall{flex-direction:column;gap:6px}#app .sk-tall .sk-ic{width:78%;margin:6px auto 0}",
      A + ".sk-wide{flex-direction:row;align-items:center;justify-content:space-between;gap:6px}#app .sk-wide .sk-ic{width:34%;flex:none}#app .sk-wide .sk-tx b{font-size:17px}",
      A + ".hc{background:transparent;border:0;box-shadow:none;margin-top:6px}",
      A + ".hc-h{background:none;text-align:right;padding:0 4px 10px;color:" + p.a + "}#app .hc-h::after,#app .hc-h p{display:none}",
      A + ".hc-h h3{display:inline;font:800 22px Cairo,sans-serif;color:" + p.a + "}#app .hc-t{display:inline;font-size:24px;margin-inline-start:6px}",
      A + ".hc-pod{padding:48px 0 0;gap:8px}",
      A + ".hc-p{border-radius:22px;padding:0 6px 12px;margin-top:6px;background:linear-gradient(180deg,#8d96a3,#5e6672);color:#fff}",
      A + ".hc-p1{background:linear-gradient(180deg,#d9b44a,#8b6a1c)}#app .hc-p3{background:linear-gradient(180deg,#c98a5f,#8a5636)}",
      A + ".hc-p .av{width:64px;height:64px;margin:-34px auto 6px;border:4px solid var(--c);background:#fff}#app .hc-p1 .av{width:74px;height:74px;margin-top:-44px}",
      A + ".hc-pn,#app .hc-pp{color:#fff}",
      A + "#radio .radio-card{background:linear-gradient(90deg,#3a2f0b 0%,#0d3324 60%);box-shadow:0 0 0 4px rgba(227,192,90,.14),0 14px 34px rgba(0,0,0,.45)}",
      A + "#radio .radio-card::before{background:" + wave("#e3c05a") + "}"
    );

    if (G) out.push(
      A + "#hello{background:rgba(255,255,255,.1)!important;border:1px solid rgba(255,255,255,.22)!important;border-radius:26px;padding:10px 16px!important}",
      A + ".sk-lecg{background:" + p.card + ";border:1px solid " + p.cardBd + ";border-radius:30px;padding:16px;box-shadow:" + p.sh + ";" + bf + "}",
      A + ".sk-lh{display:flex;align-items:center;gap:10px;margin-bottom:10px}#app .sk-lh b{font:800 20px Cairo,sans-serif}",
      A + ".sk-ci{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:12px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);flex:none}#app .sk-ci svg{width:24px;height:24px}",
      A + ".sk-lb{display:flex;align-items:center;justify-content:space-between;gap:12px;text-decoration:none;color:" + p.fg + "}",
      A + ".sk-ltx strong{display:block;font:800 21px/1.6 Cairo,sans-serif}#app .sk-ltx small{display:block;color:" + p.mut + ";font:500 14px/1.7 Cairo,sans-serif}",
      A + ".sk-play{text-align:center;flex:none}#app .sk-play small{display:block;color:" + p.mut + ";margin-top:4px;font:600 13px Cairo,sans-serif}",
      A + ".sk-bub{display:grid;place-items:center;width:78px;height:78px;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.55),rgba(255,255,255,.12) 60%,rgba(127,227,232,.25));border:1.5px solid rgba(255,255,255,.5);box-shadow:0 8px 24px rgba(8,10,40,.35)}#app .sk-bub svg{width:30px;height:30px}",
      A + ".sk-chips{display:flex;gap:10px;overflow-x:auto;padding:14px 2px 6px;scrollbar-width:none}#app .sk-chips::-webkit-scrollbar{display:none}",
      A + ".sk-chip{flex:none;display:inline-flex;align-items:center;gap:8px;padding:8px 16px 8px 12px;border-radius:999px;text-decoration:none;color:" + p.fg + ";font:700 15px Cairo,sans-serif;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.24);" + bf + "}",
      A + ".sk-chip .sk-ci{width:30px;height:30px;border-radius:10px}#app .sk-chip .sk-ci svg{width:20px;height:20px}",
      A + ".hc{background:" + p.card + ";border:1px solid " + p.cardBd + ";border-radius:30px;padding:6px 12px 14px;margin-top:10px;" + bf + "}",
      A + ".hc-h{background:none;text-align:right;padding:12px 4px 10px}#app .hc-h::after,#app .hc-h p{display:none}#app .hc-h h3{display:inline;font:800 20px Cairo,sans-serif;color:" + p.fg + "}#app .hc-t{display:inline;font-size:20px;margin-inline-start:6px}",
      A + ".hc-pod{padding:0;gap:8px;align-items:stretch}",
      A + ".hc-p{border-radius:20px;padding:14px 4px 12px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.24)}",
      A + ".hc-p .av{width:56px;height:56px;margin:0 auto 6px;border:3px solid rgba(255,255,255,.55);box-shadow:0 0 0 3px rgba(255,255,255,.1)}#app .hc-p1 .av{width:56px;height:56px}",
      A + ".hc-pp{display:inline-block;margin-top:4px;padding:1px 10px;border-radius:999px;border:1.5px solid #7fe3e8;color:#7fe3e8;font-weight:700}#app .hc-p1 .hc-pp,#app .hc-p3 .hc-pp{border-color:#ffd36b;color:#ffd36b}",
      A + "#radio .radio-card{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);border-radius:34px;box-shadow:0 12px 32px rgba(8,10,40,.4)}",
      A + "#radio .radio-card::before{background:" + wave("#7fe3e8") + "}"
    );

    if (V) out.push(
      A + ".sk-hero{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:18px 16px;border-radius:22px;margin:4px 0 14px;overflow:hidden;background:linear-gradient(115deg,#d02a82 0%,#7a2aa8 40%,#1a0b3d 40.2%);border:1px solid rgba(236,61,138,.4)}",
      A + ".sk-hx{flex:1;text-align:right;min-width:0}#app .sk-h1{font:800 27px/1.4 Cairo,sans-serif;color:#fff}#app .sk-h2{font:800 20px Cairo,sans-serif;color:#ff6db1}#app .sk-h3{font:500 14px Cairo,sans-serif;color:#e8d8f6;margin-top:2px}",
      A + ".sk-hi{width:44%;flex:none}",
      A + ".sk-tabs{display:flex;gap:6px;padding:6px;border-radius:999px;background:" + p.segbg + ";border:1px solid rgba(236,61,138,.3);margin-bottom:14px}#app .sk-tabs a{flex:1;text-align:center;padding:10px 6px;border-radius:999px;text-decoration:none;color:" + p.mut + ";font:700 15px Cairo,sans-serif}#app .sk-tabs a.on{background:" + grad + ";color:#fff;box-shadow:0 6px 16px rgba(255,79,160,.35)}",
      A + ".sk-ban{align-items:center;justify-content:space-between;gap:8px;min-height:130px;border-radius:22px;padding:16px;background:linear-gradient(105deg,#d02a82 0%,#7a2aa8 36%,#21104a 36.2%);border:1.5px solid #ff4fa0;margin-bottom:14px}#app .sk-ban .sk-ic{width:36%;flex:none;order:2}#app .sk-ban .sk-tx{order:1;flex:1}#app .sk-ban .sk-tx b{font-size:21px}",
      A + ".sk-two{display:flex;gap:12px}#app .sk-mini{flex:1;min-width:0;align-items:center;gap:6px;padding:12px;border-radius:20px;background:" + p.card + ";border:1.5px solid " + p.a + "}#app .sk-pill{border-radius:36px}#app .sk-mini .sk-ic{width:38%;flex:none}#app .sk-mini .sk-tx b{font-size:15px}#app .sk-mini .sk-tx small{font-size:12px;line-height:1.5}",
      A + ".hc{background:transparent;border:0;box-shadow:none;margin-top:14px}",
      A + ".hc-h{background:none;text-align:right;padding:0 4px 10px}#app .hc-h::after,#app .hc-h p{display:none}#app .hc-h h3{display:inline;font:800 22px Cairo,sans-serif;color:#fff}#app .hc-t{display:inline;font-size:22px;margin-inline-start:6px}",
      A + ".hc-pod{padding:0;gap:8px;align-items:stretch}",
      A + ".hc-p{border-radius:18px;padding:12px 4px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12)}",
      A + ".hc-p .av{width:60px;height:60px;margin:0 auto 6px;border:3px solid #ff4fa0;box-shadow:0 0 0 3px rgba(255,79,160,.18)}#app .hc-p1 .av{width:60px;height:60px;border-color:#ffcf5a}",
      A + "#radio .radio-card{background:linear-gradient(90deg,#3a1580,#6a1f6f);border:2px solid #ff4fa0;box-shadow:0 0 0 4px rgba(255,79,160,.18),0 14px 34px rgba(10,0,30,.5)}",
      A + "#radio .radio-card::before{background:" + wave("#ff4fa0") + "}"
    );
    return out.join("\n");
  }

  /* ---------- التنفيذ ---------- */
  if (!P[skin]) { root.removeAttribute("data-skin"); return; }
  var p = P[skin];
  root.setAttribute("data-skin", skin);
  var st = document.createElement("style");
  st.id = "skin-css";
  st.textContent = css(skin, p);
  (document.head || root).appendChild(st);

  function inject() {
    var head = document.querySelector("#v-home .sec-head");
    if (!head || document.getElementById("sk-home")) return;
    if (skin === "emerald") {
      var t = document.createElement("div");
      t.className = "sk-title";
      t.innerHTML = "<b>طلاب الفرقة الأولى</b><span>أصول الدين والدعوة · الزقازيق</span>";
      head.appendChild(t);
    }
    var box = document.createElement("div");
    box.id = "sk-home";
    box.innerHTML = build(skin, p.ic);
    head.parentNode.insertBefore(box, head.nextSibling);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inject);
  else inject();
})();
