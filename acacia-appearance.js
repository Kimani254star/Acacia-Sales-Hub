/* Acacia Appearance - sidebar colour, sidebar text colour, font and font size.
 * Same feature as the Appearance card in the Developer site, shared by every module.
 *
 * Each site sets, BEFORE loading this file:
 *   window.ACACIA_APPEARANCE = { sidebar: '.sidebar', items: '.sidebar .nav-item' };
 * and puts <div data-acacia-appearance></div> wherever the Appearance card should show.
 * Settings are saved in localStorage ("acacia_appearance") and applied on every page load.
 * The right-hand tools bar (#acxsbBar from acacia-sidebar.js, or Plans' own #rightSidebar) follows the same
 * sidebar colour / text colour / font / font size. Override with window.ACACIA_APPEARANCE.rightbar / rightitems.
 * Anything left unset keeps the site's original look.
 */
(function () {
  var CFG = window.ACACIA_APPEARANCE || {};
  var KEY = "acacia_appearance";
  var SB = CFG.sidebar || ".sidebar";
  var IT = CFG.items || (SB + " button, " + SB + " a, " + SB + " .nav-item");
  var RB = CFG.rightbar || "#acxsbBar, #rightSidebar";
  var RBI = CFG.rightitems || "#acxsbBar button, #rightSidebar button, #rightSidebar a";
  function sel(list, suffix) { return list.split(",").map(function (x) { return x.trim() + (suffix || ""); }).join(","); }
  var PRESETS = [
    ["#0A1615", "#E7ECEB"], ["#0E2B29", "#E7ECEB"], ["#22615D", "#F1F7F6"], ["#1e3a8a", "#E8EEFF"],
    ["#4c1d95", "#F1E9FF"], ["#7f1d1d", "#FFEDED"], ["#374151", "#F3F4F6"], ["#ffffff", "#0e2b29"]
  ];
  var FONTS = [
    ["Default", [["", "Site default"]]],
    ["A", [["Aptos, 'Segoe UI', system-ui, sans-serif", "Aptos"], ["Arial, Helvetica, sans-serif", "Arial"], ["'Arial Black', system-ui, sans-serif", "Arial Black"]]],
    ["B", [["Bahnschrift, system-ui, sans-serif", "Bahnschrift"], ["Baskerville, serif", "Baskerville"], ["'Book Antiqua', serif", "Book Antiqua"]]],
    ["C", [["Calibri, Candara, sans-serif", "Calibri"], ["Cambria, 'Hoefler Text', Georgia, serif", "Cambria"], ["'Century Gothic', system-ui, sans-serif", "Century Gothic"]]],
    ["D", [["Dubai, system-ui, sans-serif", "Dubai"]]],
    ["E", [["Ebrima, system-ui, sans-serif", "Ebrima"], ["Elephant, serif", "Elephant"], ["'Engravers MT', serif", "Engravers MT"]]],
    ["F", [["Forte, cursive", "Forte"], ["'Franklin Gothic', system-ui, sans-serif", "Franklin Gothic"], ["'Freestyle Script', cursive", "Freestyle Script"]]],
    ["G", [["Garamond, serif", "Garamond"], ["Georgia, 'Times New Roman', serif", "Georgia"], ["'Gill Sans MT', system-ui, sans-serif", "Gill Sans MT"]]],
    ["H", [["Haettenschweiler, system-ui, sans-serif", "Haettenschweiler"], ["Helvetica, Arial, sans-serif", "Helvetica"], ["'High Tower Text', serif", "High Tower Text"]]],
    ["I", [["Impact, 'Arial Narrow Bold', sans-serif", "Impact"], ["'Ink Free', cursive", "Ink Free"], ["Inter, system-ui, sans-serif", "Inter"]]],
    ["J", [["'Javanese Text', system-ui, sans-serif", "Javanese Text"], ["Jokerman, cursive", "Jokerman"], ["'Juice ITC', cursive", "Juice ITC"]]],
    ["K", [["'Kristen ITC', cursive", "Kristen ITC"], ["'Kunstler Script', cursive", "Kunstler Script"]]],
    ["L", [["Lato, system-ui, sans-serif", "Lato"], ["'Lucida Console', ui-monospace, 'Courier New', monospace", "Lucida Console"], ["'Lucida Sans', system-ui, sans-serif", "Lucida Sans"]]],
    ["M", [["Merriweather, serif", "Merriweather"], ["'Microsoft Sans Serif', system-ui, sans-serif", "Microsoft Sans Serif"], ["Montserrat, system-ui, sans-serif", "Montserrat"]]],
    ["N", [["'Noto Sans', system-ui, sans-serif", "Noto Sans"], ["'Noto Serif', serif", "Noto Serif"], ["Nunito, system-ui, sans-serif", "Nunito"]]],
    ["O", [["'OCR A Extended', ui-monospace, 'Courier New', monospace", "OCR A Extended"], ["'Old English Text MT', serif", "Old English Text MT"], ["'Open Sans', system-ui, sans-serif", "Open Sans"]]],
    ["P", [["'Palatino Linotype', Palatino, serif", "Palatino Linotype"], ["'Playfair Display', serif", "Playfair Display"], ["Poppins, system-ui, sans-serif", "Poppins"]]],
    ["Q", [["Quicksand, system-ui, sans-serif", "Quicksand"]]],
    ["R", [["Roboto, system-ui, sans-serif", "Roboto"], ["'Roboto Mono', ui-monospace, 'Courier New', monospace", "Roboto Mono"], ["Rockwell, serif", "Rockwell"]]],
    ["S", [["'Segoe UI', Roboto, sans-serif", "Segoe UI"], ["Sitka, serif", "Sitka"], ["Stencil, system-ui, sans-serif", "Stencil"]]],
    ["T", [["Tahoma, Geneva, sans-serif", "Tahoma"], ["'Times New Roman', Times, serif", "Times New Roman"], ["'Trebuchet MS', system-ui, sans-serif", "Trebuchet MS"]]],
    ["V", [["Verdana, Geneva, sans-serif", "Verdana"], ["'Viner Hand ITC', cursive", "Viner Hand ITC"], ["Vivaldi, cursive", "Vivaldi"]]],
    ["W", [["'Wide Latin', system-ui, sans-serif", "Wide Latin"], ["Wingdings, 'Segoe UI Symbol', sans-serif", "Wingdings"]]],
    ["Y", [["'Yu Gothic', system-ui, sans-serif", "Yu Gothic"]]]
  ];
  var SIZES = [["", "Site default"], ["0.7rem", "Extra small"], ["0.8rem", "Small"], ["1rem", "Large"], ["1.125rem", "Extra large"], ["1.25rem", "Huge"]];
  var WEBFONT_URL = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Lato:wght@400;700&family=Merriweather:wght@400;700&family=Montserrat:wght@400;500;600&family=Noto+Sans:wght@400;500;700&family=Noto+Serif:wght@400;600;700&family=Nunito:wght@400;600;700&family=Open+Sans:wght@400;600;700&family=Playfair+Display:wght@400;600&family=Poppins:wght@400;500;600&family=Quicksand:wght@400;500;600&family=Roboto:wght@400;500;700&family=Roboto+Mono:wght@400;500&display=swap";

  function get() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }

  function loadWebFont(font) {
    if (!font || !/^'?(Inter|Lato|Merriweather|Montserrat|Noto\ Sans|Noto\ Serif|Nunito|Open\ Sans|Playfair\ Display|Poppins|Quicksand|Roboto|Roboto\ Mono)'?,/.test(font)) return;
    if (document.getElementById("acap-fonts")) return;
    var l = document.createElement("link");
    l.id = "acap-fonts"; l.rel = "stylesheet"; l.href = WEBFONT_URL;
    document.head.appendChild(l);
  }

  /* ---------- apply ---------- */
  function css(a) {
    var out = [];
    var bg = a.sbBg, tx = a.sbText;
    if (bg && !tx) {
      var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(bg);
      if (m) { var L = (0.299 * parseInt(m[1], 16) + 0.587 * parseInt(m[2], 16) + 0.114 * parseInt(m[3], 16)) / 255; tx = L > 0.6 ? "#0e2b29" : "#f3f6f5"; }
    }
    if (bg) out.push(SB + "," + RB + "{background:" + bg + " !important;}");
    if (tx) {
      out.push(SB + "," + SB + " *:not(svg):not(svg *){color:" + tx + " !important;}");
      out.push(RB.split(",").map(function (x) { x = x.trim(); return x + "," + x + " *:not(svg):not(svg *):not(#acxsbBadge)"; }).join(",") + "{color:" + tx + " !important;}");
      out.push(SB + " .disabled{opacity:.5;}");
      out.push(sel(RBI) + "{background:transparent !important;}");
      out.push(sel(RBI, ":hover") + "," + sel(RBI, ".on") + "{background:color-mix(in srgb," + tx + " 18%,transparent) !important;}");
      out.push(IT + "{background:transparent !important;}");
      out.push(IT.split(",").map(function (s) { return s.trim() + ":hover"; }).join(",") + "{background:color-mix(in srgb," + tx + " 14%,transparent) !important;}");
      out.push(IT.split(",").map(function (s) { s = s.trim(); return s + ".active," + s + ".sb-active"; }).join(",") + "{background:color-mix(in srgb," + tx + " 24%,transparent) !important;}");
    } else if (bg) {
      /* background changed but text left alone: keep a readable default */
    }
    if (a.font) out.push("body,body *:not(i):not(.fa):not(svg):not(svg *){font-family:" + a.font + " !important;}");
    if (a.fs) {
      out.push("body p,body td,body th,body li,body label,body input,body select,body textarea,body button,body a,body small," + SB + " *:not(svg):not(svg *)," + RB.split(",").map(function (x) { return x.trim() + " *:not(svg):not(svg *)"; }).join(",") + "{font-size:" + a.fs + " !important;}");
    }
    return out.join("\n");
  }
  function apply() {
    var a = get();
    var st = document.getElementById("acap-style");
    if (!st) { st = document.createElement("style"); st.id = "acap-style"; (document.head || document.documentElement).appendChild(st); }
    st.textContent = css(a);
    if (a.font) loadWebFont(a.font);
    syncControls();
  }

  /* ---------- UI ---------- */
  function toHex(c) {
    var m = /rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(c || "");
    if (!m) return null;
    return "#" + [m[1], m[2], m[3]].map(function (n) { return ("0" + (+n).toString(16)).slice(-2); }).join("");
  }
  function siteDefaults() {
    var d = { bg: "#0a1615", text: "#e7eceb" };
    try {
      var s = document.querySelector(SB.split(",")[0]);
      if (s) {
        /* temporarily read the original look: computed values already include overrides only if set */
        var cs = getComputedStyle(s);
        d.bg = toHex(cs.backgroundColor) || d.bg;
        d.text = toHex(cs.color) || d.text;
        var it = document.querySelector(IT.split(",")[0]);
        if (it) d.text = toHex(getComputedStyle(it).color) || d.text;
      }
    } catch (e) {}
    return d;
  }
  function esc(s) { return String(s).replace(/"/g, "&quot;"); }
  /* ---------- Theme picker (Light / Dark / System Default) - same cards as Books > Settings ---------- */
  var THEMES = [
    ["light", "Light", "#f8fafc", "#2563eb"],
    ["dark", "Dark", "#111827", "#60a5fa"],
    ["system", "System Default", "#ffffff", "#6b7280"]
  ];
  function themeHTML() {
    var cur = (window.AcaciaTheme && window.AcaciaTheme.get()) || "light";
    return '<div><label class="acap-l">Theme</label><div class="acx-theme-grid">' + THEMES.map(function (t) {
      var on = t[0] === cur;
      return '<button type="button" class="acx-theme-card' + (on ? " acx-theme-active" : "") + '" data-acx-theme-choice="' + t[0] + '">' +
        '<span class="acx-theme-check" style="display:' + (on ? "block" : "none") + '">\u2713</span>' +
        '<span class="acx-theme-swatch"><span style="background:' + t[2] + '"></span><span style="background:' + t[3] + '"></span></span>' +
        '<span class="acx-theme-label">' + t[1] + '</span></button>';
    }).join("") + '</div></div>';
  }
  function cardHTML() {
    var fonts = FONTS.map(function (g) {
      return '<optgroup label="' + g[0] + '">' + g[1].map(function (o) { return '<option value="' + esc(o[0]) + '">' + o[1] + "</option>"; }).join("") + "</optgroup>";
    }).join("");
    var sizes = SIZES.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + "</option>"; }).join("");
    var sw = PRESETS.map(function (p, i) { return '<button type="button" class="acap-sw" data-acap-preset="' + i + '" title="' + p[0] + '" style="background:' + p[0] + '"></button>'; }).join("");
    return '' +
      '<div class="acap-card">' +
      '<div class="acap-head"><h3>🎨 Appearance</h3><span class="acap-tag">Theme</span></div>' +
      '<div class="acap-body">' +
      themeHTML() +
      '<div><label class="acap-l">Sidebar colour</label><div class="acap-row"><input type="color" data-acap="sbBg"><span class="acap-v" data-acap-val="sbBg"></span></div><div class="acap-sws">' + sw + '</div></div>' +
      '<div><label class="acap-l">Sidebar text colour</label><div class="acap-row"><input type="color" data-acap="sbText"><span class="acap-v" data-acap-val="sbText"></span></div></div>' +
      '<div><label class="acap-l">Font</label><select data-acap="font">' + fonts + '</select></div>' +
      '<div><label class="acap-l">Font size</label><select data-acap="fs">' + sizes + '</select></div>' +
      '<button type="button" class="acap-reset" data-acap-reset>Reset appearance</button>' +
      '<p class="acap-note">Changes apply instantly and are remembered on this device.</p>' +
      '</div></div>';
  }
  function syncControls() {
    var a = get(), d = null;
    document.querySelectorAll("[data-acap]").forEach(function (el) {
      var k = el.getAttribute("data-acap"), v = a[k];
      if (el.type === "color") {
        if (!v) { d = d || siteDefaults(); v = k === "sbBg" ? d.bg : d.text; }
        el.value = v;
      } else { el.value = v || ""; }
    });
    document.querySelectorAll("[data-acap-val]").forEach(function (el) {
      var k = el.getAttribute("data-acap-val");
      el.textContent = a[k] || "site default";
    });
  }
  function mount() {
    document.querySelectorAll("[data-acacia-appearance]:not([data-acap-ready])").forEach(function (el) {
      el.setAttribute("data-acap-ready", "1");
      el.innerHTML = cardHTML();
    });
    syncControls();
    if (window.AcaciaTheme) window.AcaciaTheme.set(window.AcaciaTheme.get());
  }
  function setKey(k, v) {
    var a = get();
    if (v) a[k] = v; else delete a[k];
    save(a); apply();
  }

  document.addEventListener("input", function (e) {
    var el = e.target; if (!el || !el.getAttribute) return;
    var k = el.getAttribute("data-acap");
    if (k && el.type === "color") setKey(k, el.value);
  });
  document.addEventListener("change", function (e) {
    var el = e.target; if (!el || !el.getAttribute) return;
    var k = el.getAttribute("data-acap");
    if (k && el.tagName === "SELECT") setKey(k, el.value);
  });
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-acap-preset],[data-acap-reset]") : null;
    if (!t) return;
    if (t.hasAttribute("data-acap-reset")) { try { localStorage.removeItem(KEY); } catch (x) {} apply(); return; }
    var p = PRESETS[+t.getAttribute("data-acap-preset")];
    var a = get(); a.sbBg = p[0]; a.sbText = p[1]; save(a); apply();
  });

  /* ---------- styles for the card (neutral, works on any site/theme) ---------- */
  var base = document.createElement("style");
  base.id = "acap-base";
  base.textContent =
      ".acx-theme-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;margin-top:6px}" +
      ".acx-theme-card{position:relative;text-align:left;padding:8px;border:2px solid rgba(128,128,128,.3);border-radius:10px;background:transparent;color:inherit;cursor:pointer;font:inherit;transition:box-shadow .15s,border-color .15s}" +
      ".acx-theme-card:hover{box-shadow:0 2px 8px rgba(0,0,0,.15)}" +
      ".acx-theme-card.acx-theme-active{border-color:#2563eb;box-shadow:0 0 0 2px #2563eb inset}" +
      ".acx-theme-swatch{display:flex;height:2.5rem;width:100%;border-radius:.5rem;overflow:hidden;border:1px solid rgba(0,0,0,.1)}" +
      ".acx-theme-swatch span{flex:1}.acx-theme-swatch span:last-child{flex:0 0 30%}" +
      ".acx-theme-check{position:absolute;top:6px;right:8px;font-size:13px;font-weight:700;color:#2563eb;z-index:1}" +
      ".acx-theme-label{display:block;margin-top:8px;font-size:13px;font-weight:600}" +
    ".acap-card{border:1px solid rgba(128,128,128,.28);border-radius:10px;padding:18px 20px;max-width:560px;background:transparent;color:inherit;margin-bottom:16px}" +
    ".acap-head{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(128,128,128,.22);padding-bottom:10px;margin-bottom:14px}" +
    ".acap-head h3{margin:0;font-size:15px;font-weight:700}" +
    ".acap-tag{font-size:11px;padding:2px 8px;border-radius:5px;background:rgba(128,128,128,.16)}" +
    ".acap-body{display:flex;flex-direction:column;gap:14px}" +
    ".acap-l{display:block;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.7;margin-bottom:5px}" +
    ".acap-row{display:flex;align-items:center;gap:10px}" +
    ".acap-row input[type=color]{width:56px;height:36px;padding:2px;border:1px solid rgba(128,128,128,.4);border-radius:6px;background:transparent;cursor:pointer}" +
    ".acap-v{font-size:12px;opacity:.65}" +
    ".acap-sws{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}" +
    ".acap-sw{width:26px;height:26px;border-radius:50%;border:2px solid rgba(128,128,128,.45);padding:0;cursor:pointer}" +
    ".acap-sw:hover{transform:scale(1.12)}" +
    ".acap-card select{width:100%;padding:8px 10px;border:1px solid rgba(128,128,128,.4);border-radius:7px;background:transparent;color:inherit;font-size:13px}" +
    ".acap-card select option,.acap-card select optgroup{color:#222;background:#fff}" +
    ".acap-reset{width:100%;padding:9px 12px;border:1px solid rgba(128,128,128,.45);border-radius:7px;background:transparent;color:inherit;font-size:13px;cursor:pointer}" +
    ".acap-reset:hover{background:rgba(128,128,128,.12)}" +
    ".acap-note{margin:0;font-size:11.5px;opacity:.6}";
  (document.head || document.documentElement).appendChild(base);

  /* ---------- boot ---------- */
  apply();
  function boot() {
    mount(); apply();
    try {
      new MutationObserver(function () {
        if (document.querySelector("[data-acacia-appearance]:not([data-acap-ready])")) mount();
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();

  window.AcaciaAppearance = { apply: apply, mount: mount, reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} apply(); } };
})();
