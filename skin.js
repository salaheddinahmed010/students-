/* skin.js — يطبّق السمة التي اختارها الطالب من صفحة themes.html
   الافتراضي = بدون سمة (الشكل الحالي للموقع كما هو). الهيكل والأوامر لا تتغير، المنظر فقط. */
(function () {
  var KEY = "azhar_skin";
  var root = document.documentElement;
  var skin = null;
  try { skin = localStorage.getItem(KEY); } catch (e) {}

  var P = {
    /* 1) أخضر داكن مع ذهبي */
    emerald: {
      canvas: "#0b2a1e", surface: "#0f3324", soft: "#12402e", fg: "#f4ecd4", mut: "#b9c7b6",
      line: "rgba(217,180,74,.28)", a: "#e3c05a", b: "#a8802a", btnTx: "#1b1405", gold: "#e3c05a",
      sh: "0 10px 28px rgba(0,0,0,.45)",
      page: "radial-gradient(circle at 15% 0%,#14513a 0%,transparent 45%),linear-gradient(180deg,#0b3324 0%,#06201a 100%)",
      head: "linear-gradient(180deg,#0f4a33,#0a3626)", headBd: "1px solid rgba(217,180,74,.55)",
      headR: "22px 22px 34px 34px", drawer: "#0a2a1d",
      card: "linear-gradient(180deg,#133b29,#0d2e21)", cardBd: "rgba(217,180,74,.3)", cr: "24px",
      segbg: "#08271b",
      hcHead: "radial-gradient(120% 150% at 50% 0%,#14613f 0%,#0b3a28 60%,#06241a 100%)", blur: "none"
    },
    /* 2) زجاجي شفاف */
    glass: {
      canvas: "#1d2a5a", surface: "rgba(255,255,255,.1)", soft: "rgba(255,255,255,.12)", fg: "#f4f6ff",
      mut: "rgba(235,240,255,.72)", line: "rgba(255,255,255,.22)", a: "#7fe3e8", b: "#4a8fd8",
      btnTx: "#0a1a3d", gold: "#ffd36b", sh: "0 12px 32px rgba(8,10,40,.35)",
      page: "linear-gradient(140deg,#1b1352 0%,#16525f 42%,#2b3a8a 68%,#8a3d74 100%)",
      head: "rgba(255,255,255,.13)", headBd: "1px solid rgba(255,255,255,.28)", headR: "34px",
      drawer: "rgba(26,28,84,.94)", card: "rgba(255,255,255,.12)", cardBd: "rgba(255,255,255,.24)", cr: "28px",
      segbg: "rgba(255,255,255,.12)",
      hcHead: "linear-gradient(135deg,rgba(255,255,255,.2),rgba(255,255,255,.04))",
      blur: "blur(18px) saturate(140%)"
    },
    /* 3) بنفسجي مع وردي */
    violet: {
      canvas: "#1d0d40", surface: "#241049", soft: "#2c1557", fg: "#f6eefc", mut: "#c2b0dc",
      line: "rgba(236,61,138,.35)", a: "#ff4fa0", b: "#c02a86", btnTx: "#ffffff", gold: "#ffcf5a",
      sh: "0 10px 26px rgba(10,0,30,.55)",
      page: "radial-gradient(circle at 85% 0%,#4a1578 0%,transparent 50%),linear-gradient(180deg,#1a0b3d,#12062a)",
      head: "linear-gradient(180deg,#22104d,#1a0b3d)", headBd: "1px solid rgba(236,61,138,.45)",
      headR: "22px", drawer: "#1a0b3d",
      card: "linear-gradient(180deg,#2a1356,#20104a)", cardBd: "rgba(236,61,138,.38)", cr: "22px",
      segbg: "#190a38",
      hcHead: "linear-gradient(135deg,#6a2fc0 0%,#d02a82 100%)", blur: "none"
    }
  };

  function css(id, p) {
    var R = "html[data-skin][data-skin=" + id + "]";
    var A = R + " #app ";
    var bf = p.blur === "none" ? "" : "backdrop-filter:" + p.blur + ";-webkit-backdrop-filter:" + p.blur + ";";
    var btn = "background:linear-gradient(180deg," + p.a + "," + p.b + ");color:" + p.btnTx +
      ";border:0;box-shadow:0 8px 16px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.3);";
    return [
      R + "{color-scheme:dark;--canvas:" + p.canvas + ";--surface:" + p.surface + ";--fg:" + p.fg +
        ";--muted:" + p.mut + ";--divider:" + p.line + ";--line:" + p.line + ";--ink:" + p.fg +
        ";--ink2:" + p.mut + ";--soft:" + p.soft + ";--g1:" + p.a + ";--g2:" + p.b +
        ";--shadow:" + p.sh + ";--green:#2fd27a;--gold:" + p.gold + ";background:" + p.canvas + "}",
      R + " body{background:" + p.page + ";background-attachment:fixed;color:" + p.fg + "}",
      A + "header.site{background:transparent}",
      A + "header.site .site-inner{background:" + p.head + ";border:" + p.headBd + ";border-radius:" + p.headR +
        ";box-shadow:" + p.sh + ";" + bf + "}",
      A + "header.site .brand-name{color:" + p.fg + "}",
      A + "header.site .brand-sub{color:" + p.mut + "}",
      A + "header.site .icon-btn{filter:invert(1) brightness(1.4)}",
      A + ".drawer{background:" + p.drawer + ";color:" + p.fg + ";" + bf + "}",
      A + ".drawer nav a{color:" + p.fg + "}",
      A + ".drawer nav a:hover{background:" + p.soft + "}",
      A + ".drawer nav a.current{background:linear-gradient(180deg," + p.a + "," + p.b + ");color:" + p.btnTx + "}",
      A + ".drawer-head,.drawer-head label{color:" + p.fg + "}",
      A + ".sec-head h1,#app .sec-head h2{color:" + p.fg + "}",
      A + ".sec-sub{color:" + p.mut + "}",
      A + ".post,#app .card{background:" + p.card + ";border:1px solid " + p.cardBd + ";border-radius:" + p.cr +
        ";box-shadow:" + p.sh + ";color:" + p.fg + ";" + bf + "}",
      A + ".post.featured{border-color:#2fd27a}",
      A + ".post .post-title,#app .post-body{color:" + p.fg + "}",
      A + ".post .post-date{background:" + p.soft + ";color:" + p.mut + "}",
      A + ".post a.btn,#app .btn-3d,#app .btn-dark{" + btn + "}",
      A + ".post a.btn.go{background:transparent;color:" + p.a + ";border:1.5px solid " + p.a + ";box-shadow:none}",
      A + ".post a.btn.go::before{color:" + p.a + "}",
      A + ".btn-ghost{background:transparent;color:" + p.fg + ";border-color:" + p.line + "}",
      A + ".seg{background:" + p.segbg + ";box-shadow:none}",
      A + ".seg a{color:" + p.mut + "}",
      A + ".seg a.on{background:linear-gradient(180deg," + p.a + "," + p.b + ");color:" + p.btnTx + "}",
      A + ".about,#app .about p,#app .about h2{color:" + p.fg + "}",
      A + ".about li,#app .note{background:" + p.soft + ";border-color:" + p.line + ";color:" + p.fg + "}",
      A + ".composer textarea,#app .field input,#app .auth-btn{background:" + p.soft + ";color:" + p.fg + ";border-color:" + p.line + "}",
      A + ".comment .bubble{background:" + p.soft + ";color:" + p.fg + "}",
      A + ".comment .bubble .nm,#app .comment .bubble p{color:" + p.fg + "}",
      A + ".now-box{background:" + p.drawer + ";color:" + p.fg + ";border-color:" + p.cardBd + "}",
      /* لوحة الشرف */
      A + ".hc{background:" + p.card + ";border-color:" + p.cardBd + ";border-radius:" + p.cr + ";box-shadow:" + p.sh + ";" + bf + "}",
      A + ".hc-h{background:" + p.hcHead + "}",
      A + ".hc-pn{color:" + p.fg + "}",
      A + ".hc-pp{color:" + p.mut + "}",
      A + ".hc-empty{color:" + p.mut + "}",
      A + ".hc-me{background:" + p.soft + ";box-shadow:none;border:1px solid " + p.line + "}",
      A + ".skin-open-wrap{margin:12px 0 4px}"
    ].join("\n");
  }

  if (!P[skin]) { root.removeAttribute("data-skin"); return; }
  root.setAttribute("data-skin", skin);
  var st = document.createElement("style");
  st.id = "skin-css";
  st.textContent = css(skin, P[skin]);
  (document.head || root).appendChild(st);
})();
