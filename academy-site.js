/* The Academy @ USOP NPC: shared site behavior (nav order, Request info form, scrolling Next on court, new-tab links).
   Loaded site-wide. Every part only acts when its elements exist on the page. */
(function () {
  var EVENTS = "https://raw.githubusercontent.com/sboni16/npc-academy/main/events.json";
  var FORM = "https://www.usopnationalpickleballcenter.com/academy-request-info";
  var HOME = "/academy", CAL = document.getElementById("calendar") ? "#calendar" : HOME + "#calendar";
  function campName(r) { return /christmas/i.test(r[4]) ? "Christmas Camp" : "Academy Camp #2"; }
  var PATH = location.pathname, CAT = /junior/.test(PATH) ? "junior" : /adult/.test(PATH) ? "adult" : /camps/.test(PATH) ? "camp" : "home";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* ---------- styles ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".npcx .hs{max-width:520px;padding:20px;text-align:left}.npcx .hs h3{font-family:Oswald,sans-serif;font-size:26px;text-transform:uppercase;letter-spacing:.02em;margin:0 0 8px;color:#fff}.npcx .hs p{font-size:17px;line-height:1.4;margin:0 0 10px;color:#fff}" +
    ".npcx .hs .ways{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 14px}.npcx .hs button.way{font:inherit;text-align:left;cursor:pointer;transition:transform .2s,background .2s,border-color .2s}.npcx .hs button.way:hover,.npcx .hs button.way:focus-visible{background:rgba(11,213,43,.28);border-color:#0bd52b;transform:translateY(-2px)}.npcx .hs .way{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:12px;padding:10px}.npcx .hs .way b{display:block;font-family:Oswald,sans-serif;font-size:21px;text-transform:uppercase;color:#0bd52b}.npcx .hs .way span{font-size:16px;line-height:1.4;color:#fff}" +
    ".npcx .hs .tg{display:flex;gap:8px;margin:0 0 10px}.npcx .hs .tg button{font:600 17px Inter,sans-serif;padding:8px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.12);color:#fff;cursor:pointer}.npcx .hs .tg button[aria-pressed=true]{background:#0bd52b;border-color:#0bd52b;color:#0a243f}" +
    ".npcx .hs .pl{max-height:150px;overflow-y:auto;padding-right:6px}.npcx .hs .pr{padding:8px 0;border-top:1px solid rgba(255,255,255,.25);font-size:16px;line-height:1.4;color:#fff}.npcx .hs .pr b{font-size:17px}.npcx .hs .pr em{display:block;font-style:normal;opacity:.9}.npcx .hs small{display:block;font-size:15px;line-height:1.5;color:#fff;margin-top:10px}" +
    "@media(max-width:640px){.npcx .hs{padding:16px}.npcx .hs .ways{grid-template-columns:1fr}.npcx .hs h3{font-size:26px}}" +
    ".npcx .wksu{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 4px}.npcx .wksu .btn{font-size:18px;padding:14px 22px}" +
    ".npcx .nxw{overflow-y:auto;overflow-x:hidden;position:relative;padding-right:8px;scrollbar-width:auto;scrollbar-color:rgba(255,255,255,.85) rgba(255,255,255,.22)}" +
    ".npcx .nxw::-webkit-scrollbar{width:12px}.npcx .nxw::-webkit-scrollbar-track{background:rgba(255,255,255,.22);border-radius:8px}.npcx .nxw::-webkit-scrollbar-thumb{background:rgba(255,255,255,.85);border-radius:8px;border:2px solid rgba(10,36,63,.25)}" +
    "@media(min-width:1400px){.npcx .nextup{max-width:520px;padding:30px}.npcx .nextup small{font-size:14px}.npcx .nu{gap:16px;padding:16px 0}.npcx .nu .d{font-size:28px;min-width:56px}.npcx .nu .d span{font-size:12px}.npcx .nu b{font-size:19px}.npcx .nu em{font-size:16px}.npcx .nu .btn.sm{font-size:16px;padding:11px 22px}}" +
    "@media(min-width:1900px){.npcx .nextup{max-width:620px}.npcx .nu b{font-size:22px}.npcx .nu em{font-size:18px}.npcx .nu .d{font-size:32px}}" +
    ".npcx #tabs.hx{display:none}" +
    "html[style*=\"overflow: hidden\"] #npc-fab{display:none}#npc-fab{position:fixed;left:18px;bottom:18px;z-index:9990;display:inline-flex;align-items:center;justify-content:center;min-height:56px;padding:0 30px;border-radius:999px;background:#0bd52b;color:#0a243f;font:700 19px Inter,system-ui,sans-serif;letter-spacing:.02em;text-decoration:none;box-shadow:0 6px 20px rgba(10,36,63,.35);border:2px solid #fff;transition:transform .2s,background .2s}#npc-fab:hover,#npc-fab:focus-visible{transform:scale(1.05);background:#fff}" +
    "@media(max-width:560px){#npc-fab{left:12px;bottom:12px;min-height:54px;padding:0 24px}}" +
    "@media(min-width:1500px){.npcx .wrap,.npcx .nb{max-width:1400px!important}}@media(min-width:1800px){.npcx .wrap,.npcx .nb{max-width:1620px!important}}@media(min-width:2200px){.npcx .wrap,.npcx .nb{max-width:1900px!important}}@media(min-width:2800px){.npcx .wrap,.npcx .nb{max-width:2300px!important}}" +
    ".npcm{position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;padding:16px}" +
    ".npcm.on{display:flex}" +
    ".npcm-b{position:absolute;inset:0;background:rgba(10,36,63,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}" +
    ".npcm-p{position:relative;width:min(660px,100%);height:min(840px,94vh);border-radius:24px;overflow:hidden;background:#fff;padding:18px 0;box-sizing:border-box;box-shadow:0 30px 80px rgba(10,36,63,.45)}" +
    ".npcm-p iframe{width:100%;height:100%;border:0;display:block;background:#fff}" +
    ".npcm-x{position:absolute;top:10px;right:26px;z-index:3;width:44px;height:44px;padding:0;border-radius:50%;border:2px solid #0a243f;background:#fff;color:#0a243f;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(10,36,63,.25);font-size:0;line-height:0}.npcm-x:before,.npcm-x:after{content:\"\";position:absolute;left:50%;top:50%;width:18px;height:2.5px;margin:-1.25px 0 0 -9px;background:#0a243f;border-radius:2px;transform:rotate(45deg)}.npcm-x:after{transform:rotate(-45deg)}" +
    ".npcm-x:hover{background:#0bd52b;border-color:#0bd52b}";
  document.head.appendChild(css);


  /* ---------- photo focal points (keep faces in frame), lighter overlay ---------- */
  var FOC = { "168A0950": "50% 62%", "168A1457": "50% 22%", "168A1075": "50% 35%", "168A1217": "45% 30%", "168A0987": "40% 45%", "168A1033": "35% 45%", "168A0941": "50% 72%", "168A1003": "45% 42%", "168A1111": "50% 38%", "168A1149": "45% 30%", "168A1377": "45% 30%" };
  var fc = document.createElement("style");
  fc.textContent = Object.keys(FOC).map(function (k) { return '.npcx img[src*="' + k + '"]{object-position:' + FOC[k] + "}"; }).join("") +
    ".npcx .hbg:after{background:linear-gradient(100deg,rgba(7,26,46,.68) 8%,rgba(7,26,46,.26) 52%,rgba(7,26,46,.04)),linear-gradient(0deg,rgba(7,26,46,.5),transparent 28%)}" +
    "@media(max-width:900px){.npcx .hbg:after{background:linear-gradient(180deg,rgba(7,26,46,.5),rgba(7,26,46,.4) 55%,rgba(7,26,46,.62))}.npcx .hero{min-height:90vh}}";
  document.head.appendChild(fc);
  var lite = function (u) { return /1217/.test(u) || /-p-\d+\.avif/.test(u) ? u : u.replace(/\.avif$/, "-p-800.avif"); };

  /* ---------- calendar photo changes with the day of the week ---------- */
  var DAYPIC = { Sunday: "g1", Monday: "ph3", Tuesday: "g5", Wednesday: "ph4", Thursday: "g9", Friday: "ph2", Saturday: "ph1" };
  function dayPhotos() {
    var im = document.getElementById("sph"), dw = document.getElementById("sdw");
    if (!im || !dw || im.__dp) return;
    im.__dp = 1;
    var A = (window.NPC_CONFIG || {}).assets || {};
    function set() {
      var u = A[DAYPIC[(dw.textContent || "").trim()]];
      if (!u) return;
      u = lite(u);
      if (im.getAttribute("src") !== u) im.setAttribute("src", u);
    }
    new MutationObserver(set).observe(im, { attributes: true, attributeFilter: ["src"] });
    new MutationObserver(set).observe(dw, { childList: true, characterData: true, subtree: true });
    set();
  }
  function lighten() {
    [].forEach.call(document.querySelectorAll(".npcx .mas img"), function (i) { var u = i.getAttribute("src"); if (u) i.setAttribute("src", lite(u)); });
  }


  /* ---------- solid icon set (replaces the thin outline icons) ---------- */
  var NS = {
    ball: ['fill="currentColor" stroke="none"', '<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 8.7a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zM8 7.2a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zm8 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zM8 14.2a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zm8 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z"/>'],
    paddle: ['fill="currentColor" stroke="none"', '<g transform="rotate(40 12 12)"><rect x="6" y="1.5" width="12" height="14.5" rx="5.5"/><rect x="10.6" y="15.5" width="2.8" height="7" rx="1.2"/></g>'],
    cal: ['fill="currentColor" stroke="none"', '<path fill-rule="evenodd" d="M6.5 4.5h11A3.5 3.5 0 0 1 21 8v10.5a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 18.5V8a3.5 3.5 0 0 1 3.5-3.5zM4.8 10.2v8.3c0 .9.8 1.7 1.7 1.7h11c.9 0 1.7-.8 1.7-1.7v-8.3z"/><rect x="7.2" y="2" width="2" height="5" rx="1"/><rect x="14.8" y="2" width="2" height="5" rx="1"/>'],
    trophy: ['fill="currentColor" stroke="none"', '<path d="M6.5 3h11v6.2a5.5 5.5 0 0 1-4.6 5.4V18H16v2.5H8V18h3.1v-3.4A5.5 5.5 0 0 1 6.5 9.2z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M6.5 5H4v2.2A3.3 3.3 0 0 0 7 10.5M17.5 5H20v2.2a3.3 3.3 0 0 1-3 3.3"/>'],
    bolt: ['fill="currentColor" stroke="none"', '<path d="M13.8 2 4.5 13.6h6L9.2 22l10.3-12.1h-6.3z"/>'],
    star: ['fill="currentColor" stroke="none"', '<path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 2.9 1.1-6.3L2.9 9.5l6.3-.9z"/>'],
    kid: ['fill="currentColor" stroke="none"', '<circle cx="12" cy="7.5" r="4.2"/><path d="M4.5 21.5c0-4.6 3.2-7.8 7.5-7.8s7.5 3.2 7.5 7.8z"/>'],
    heart: ['fill="currentColor" stroke="none"', '<path d="M12 21.5S3 16.2 3 9.8A4.8 4.8 0 0 1 12 7.6a4.8 4.8 0 0 1 9 2.2c0 6.4-9 11.7-9 11.7z"/>'],
    sun: ['fill="currentColor" stroke="none"', '<circle cx="12" cy="12" r="4.8"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5"/>']
  };
  function solidIcons() {
    var ok = 0;
    Object.keys(NS).forEach(function (k) {
      var sy = document.getElementById("i-" + k);
      if (!sy || sy.__s) return;
      sy.__s = 1; ok++;
      sy.setAttribute("fill", "currentColor"); sy.setAttribute("stroke", "none");
      sy.innerHTML = NS[k][1];
    });
    return ok;
  }


  /* ---------- calendar clarity: bigger type, one dot per kind, no bouncing ball ---------- */
  var cc = document.createElement("style");
  cc.textContent =
    ".npcx .day.sn::after{display:none!important}" +
    ".npcx .day .n{font-size:22px;font-weight:500}" +
    ".npcx .dow span{font-size:13px;font-weight:600}" +
    ".npcx .day .pp{gap:5px;align-items:center}" +
    ".npcx .day .pp i{width:12px;height:12px;box-shadow:0 0 0 2px #fff}" +
    ".npcx .day .pp b{font:600 12px Inter,sans-serif;color:inherit;margin-left:2px}" +
    ".npcx .day.has{background:#fff;border:2px solid rgba(10,36,63,.22)}" +
    ".npcx .day.sel{border-color:var(--ink)}" +
    ".npcx .ev b{font-size:17px}.npcx .ev span{font-size:15px;color:var(--ink);opacity:.8}" +
    ".npcx .ev .ic{width:50px;height:50px}.npcx .ev .ic svg{width:26px;height:26px}" +
    ".npcx .ev{border-left:6px solid var(--c);padding:15px 16px}" +
    ".npcx .ev .btn.sm{font-size:15px;padding:11px 20px}" +
    ".npcx .nonet{margin:auto;text-align:center;padding:36px 24px;font-size:18px;color:var(--ink)}" +
    ".npcx .nonet small{display:block;margin-top:8px;font-size:15px;opacity:.75}" +
    ".npcx .calkey{display:flex;flex-wrap:wrap;gap:8px 18px;margin:16px 0 0;font-size:14px;color:var(--ink)}" +
    "@media(max-width:700px){.npcx .month{padding:16px 10px}.npcx .dow,.npcx .pgrid{gap:4px}.npcx .dow span{font-size:11px;letter-spacing:0}" +
    ".npcx .day{aspect-ratio:1/1;padding:4px 2px;align-items:center;justify-content:center;gap:4px;text-align:center;border-radius:12px;min-width:0}" +
    ".npcx .day .n{font-size:18px;line-height:1}.npcx .day .pp{justify-content:center;gap:3px;flex-wrap:wrap;max-width:100%}" +
    ".npcx .day .pp i{width:9px;height:9px;box-shadow:0 0 0 1.5px #fff}.npcx .day .pp b{font-size:10px;margin:0}.npcx .day.sel{transform:none}}" +
    ".npcx .chip[data-f=clinic],.npcx .chip[data-f=rr],.npcx .chip[data-f=event]{display:none!important}.npcx .calkey span{display:inline-flex;align-items:center;gap:7px}.npcx .calkey i{width:12px;height:12px;border-radius:50%;background:var(--c)}";
  document.head.appendChild(cc);

  var lc = document.createElement("style");
  lc.textContent =
    ".npcx .day .pp{display:none!important}" +
    ".npcx .day{aspect-ratio:auto;min-height:86px;justify-content:flex-start;gap:6px}" +
    ".npcx .day .lbl{display:flex;align-items:center;gap:4px;max-width:100%;padding:3px 6px;border-radius:8px;border-left:5px solid var(--c);background:color-mix(in srgb,var(--c) 16%,#fff);color:#0a243f;font:600 13px/1.2 Inter,sans-serif}" +
    ".npcx .day .lbl em{font-style:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.npcx .day .lbl u{text-decoration:none;font-weight:700}" +
    ".npcx .day.sel .lbl{background:#fff}" +
    "@media(max-width:700px){.npcx .day{min-height:58px;gap:3px;padding:4px 2px}.npcx .day .lbl{padding:0;border-left:0;border-radius:6px;width:80%;height:8px;background:var(--c);justify-content:center}" +
    ".npcx .day .lbl em{display:none}.npcx .day .lbl u{display:none}}";
  document.head.appendChild(lc);

  /* ---------- shared: direct sign-up links ---------- */
  var esc3 = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var regUrl2 = function (id) { var o = (window.NPC_CONFIG || {}).orgId || 15895; return id ? "https://app.courtreserve.com/Online/Events/Details/" + o + "/" + id + "?resId=" + id : "https://app.courtreserve.com/online/publicbookings/" + o + "?tab=explore"; };
  function itemsHtml(k, f) {
    var w = D2(k).getDay(), out = [];
    if (k >= "2027-01-04" && k <= "2027-04-16" && w > 0 && w < 6 && (f == "all" || f == "pathway")) out.push('<div class="it"><i style="--c:var(--pathway)"></i><span><b>Academy Pathway</b> · Mon–Fri training, all levels</span></div>');
    (window.__raw || []).filter(function (r) { return r[0] == k && (f == "all" || r[3] == f); }).forEach(function (r) {
      out.push('<div class="it"><i style="--c:var(--' + r[3] + ',var(--ink))"></i><span><b>' + esc3(r[4]) + "</b> · " + t12(r[1]) + " – " + t12(r[2]) + '</span><a class="btn sm' + (r[3] === "camp" ? " crok" : "") + '" target="_blank" rel="noopener" href="' + regUrl2(r[7]) + '">' + (r[3] === "camp" ? "Register" : "Sign up") + '</a></div>');
    });
    return out.join("");
  }
  function cleanT2(t) { return String(t).replace(/^The Academy:\s*/i, "").replace(/Week\s+\d+\s+/i, ""); }
  function D2(k) { return new Date(k + "T12:00:00"); }
  var wide = document.createElement("style");
  wide.textContent =
    ".npcx .board{grid-template-columns:1fr!important}.npcx .side{display:none!important}" +
    ".npcx .day .pp{display:none!important}.npcx .day .lbl{display:none!important}" +
    ".npcx .day{aspect-ratio:auto;min-height:118px;justify-content:flex-start;gap:6px;overflow:visible}" +
    ".npcx .day .cs{display:flex;flex-direction:column;gap:4px;width:100%;min-width:0}" +
    ".npcx .c2{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:4px 7px;border-radius:8px;border-left:5px solid var(--c);background:color-mix(in srgb,var(--c) 16%,#fff);color:#0a243f;font:600 13px/1.25 Inter,sans-serif;transition:background .2s,transform .2s,box-shadow .2s}" +
    ".npcx .c2 em{font-style:normal;font-weight:700}" +
    ".npcx a.c2:hover,.npcx a.c2:focus-visible{background:#0bd52b;color:#0a243f;transform:scale(1.04);box-shadow:0 6px 14px -6px rgba(10,36,63,.6)}" +
    ".npcx .c2.mo,.npcx .c2.np{background:rgba(10,36,63,.06)}.npcx .c2.mo{border-left-color:var(--ink)}" +
    ".npcx .day.sel .c2{background:#fff}" +
    ".npcx #dayp{margin-top:16px;padding:16px;border-radius:18px;background:#fff;border:2px solid var(--ink)}" +
    ".npcx #dayp h4{font:500 24px Oswald,sans-serif;margin-bottom:8px}" +
    ".npcx .it{display:flex;align-items:center;gap:10px;font-size:16px;line-height:1.3;padding:5px 0}.npcx .it>span{flex:1;min-width:0}" +
    ".npcx .it .btn.sm{flex:none;font-size:15px;padding:10px 18px}" +
    "@media(max-width:700px){.npcx .day{min-height:56px}.npcx .day .cs{display:none}.npcx .day.has::after,.npcx .day.sn::after{display:block}" +
    ".npcx .it{flex-wrap:wrap}.npcx .it .btn.sm{margin-left:22px}}";
  document.head.appendChild(wide);

  var pc = document.createElement("style");
  pc.textContent =
    ".npcx .day .cs,.npcx .day .c2{display:none!important}" +
    ".npcx .day{min-height:96px;justify-content:space-between;cursor:pointer}" +
    ".npcx .day .cp{display:flex;align-items:center;justify-content:center;gap:5px;padding:6px 8px;border-radius:10px;background:var(--ink);color:#fff;font:600 14px Inter,sans-serif;white-space:nowrap}" +
    ".npcx .day .cp b{font:500 18px Oswald,sans-serif}.npcx .day .cp i{font-style:normal}" +
    ".npcx .day .cp.np{background:color-mix(in srgb,var(--pathway) 22%,#fff);color:var(--ink);border:1px solid var(--pathway)}" +
    ".npcx .day:hover .cp{background:#0bd52b;color:#0a243f}" +
    ".npcx .day.sel{transform:none;background:#fff;color:var(--ink);box-shadow:none;border-color:var(--ink)}" +
    "@media(max-width:700px){.npcx .day{min-height:54px;padding:4px 2px;align-items:center}.npcx .day .cp i{display:none}.npcx .day .cp{padding:2px 8px;border-radius:999px}.npcx .day .cp.np{display:none}}";
  document.head.appendChild(pc);
  function calFix() {
    var g = document.getElementById("grid");
    if (g && !g.__cf) {
      g.__cf = 1;
      var fixDays = function () {
        [].forEach.call(g.querySelectorAll(".day"), function (d) {
          var pp = d.querySelector(".pp");
          if (!pp || d.__d) return;
          d.__d = 1;
          if (d.classList.contains("sn")) {
            var i = document.createElement("i"); i.style.setProperty("--c", "var(--pathway)"); i.title = "Academy Pathway";
            pp.appendChild(i); d.classList.add("has");
          }
          var k0 = d.dataset.k, f0 = (document.querySelector("#chips .chip.is-on") || {}).dataset;
          f0 = f0 ? f0.f : "all";
          var evl = (window.__raw || []).filter(function (r) { return r[0] == k0 && (f0 == "all" || r[3] == f0); });
          var pill = document.createElement("span");
          var cn0 = evl.length && evl.every(function (r) { return r[3] === "camp"; }) ? campName(evl[0]) : "";
          if (cn0 && evl.every(function (r) { return campName(r) === cn0; })) { pill.className = "cp"; pill.innerHTML = "<i>" + cn0 + "</i>"; }
          else if (evl.length) { pill.className = "cp"; pill.innerHTML = "<b>" + evl.length + "</b><i> session" + (evl.length > 1 ? "s" : "") + "</i>"; }
          else if (d.classList.contains("sn") && (f0 == "all" || f0 == "pathway")) { pill.className = "cp np"; pill.innerHTML = "<i>Pathway</i>"; }
          if (pill.className) d.appendChild(pill);
        });
      };
      new MutationObserver(fixDays).observe(g, { childList: true });
      g.addEventListener("click", function (e) {
        var c = e.target.closest(".day"); if (c && c.dataset.k && window.__npcDay) window.__npcDay(c.dataset.k);
      });
      fixDays();
      if (!document.getElementById("calkey")) {
        var k = document.createElement("div"); k.id = "calkey"; k.className = "calkey";
        k.innerHTML = '<span><i style="--c:var(--pathway)"></i>Programs (Mon–Fri)</span><span><i style="--c:var(--camp)"></i>Camps</span><span><i style="--c:var(--junior)"></i>Juniors</span>';
        g.parentNode.insertBefore(k, g.nextSibling);
      }
    }
    var l = document.getElementById("list");
    if (l && !l.__cf) {
      l.__cf = 1;
      var fixList = function () {
        var evs = l.querySelectorAll(".ev"), em = l.querySelector(".empty");
        var onlyPath = evs.length === 1 && evs[0].querySelector('a[href="#season"]');
        if (em || onlyPath) {
          l.innerHTML = '<div class="nonet">Nothing scheduled this day.<small>Pick a day with a colored dot.</small></div>';
        }
      };
      new MutationObserver(function () { if (!l.querySelector(".nonet")) fixList(); }).observe(l, { childList: true });
      fixList();
    }
  }



  var mobileCss =
    "@media(max-width:900px){.npcx .rv{opacity:1!important;transform:none!important}" +
    ".npcx section{padding:60px 0}.npcx .wrap{padding:0 18px}" +
    ".npcx .wrap>.rv,.npcx .final .wrap,.npcx .path .wrap>.rv{text-align:center}" +
    ".npcx .eyebrow{justify-content:center}.npcx .lead{margin-left:auto;margin-right:auto;font-size:18px}" +
    ".npcx h2{font-size:clamp(30px,8vw,40px)}" +
    ".npcx .hero .wrap{text-align:center;justify-items:center}.npcx .hero .cta{justify-content:center}.npcx .nextup{justify-self:center}" +
    ".npcx .coach{text-align:center}.npcx .coach .av{margin-left:auto;margin-right:auto}" +
    ".npcx .track{grid-template-columns:1fr!important;gap:10px!important;margin-top:24px!important}" +
    ".npcx .track:before,.npcx .fill{display:none}" +
    ".npcx .pstep{display:grid;grid-template-columns:60px 1fr;gap:0 14px;align-items:center;text-align:left;padding:12px 14px;background:#fff;border:2px solid var(--line);border-radius:18px;width:100%}" +
    ".npcx .pstep.is-on{border-color:var(--ink);box-shadow:0 0 0 3px rgba(11,213,43,.45)}" +
    ".npcx .pstep .nd{grid-row:1/3;margin:0;width:52px;height:52px}.npcx .pstep.is-on .nd{box-shadow:none}" +
    ".npcx .pstep b{font-size:20px}.npcx .pstep span{display:block!important;font-size:15px;color:var(--ink);opacity:.8}" +
    ".npcx .detail{text-align:center;padding:24px 18px;justify-items:center}.npcx .detail h3{font-size:30px}.npcx .detail p{font-size:17px}" +
    ".npcx .fq button{font-size:18px;padding:18px}.npcx .fq div p{font-size:16px;padding:0 18px 18px}" +
    ".npcx .tabs{display:flex;max-width:100%}.npcx .tabs button{flex:1;padding:12px 10px}}";

  /* ---------- week-by-week calendar view ---------- */
  var wcss = document.createElement("style");
  wcss.textContent =
    ".npcx .month.wkon .mh,.npcx .month.wkon .dow,.npcx .month.wkon #grid{display:none}" +
    ".npcx .wkbar{display:flex;justify-content:flex-end;margin-bottom:12px}" +
    ".npcx .wkbar button{font:600 15px Inter,sans-serif;padding:10px 18px;border-radius:999px;background:var(--soft2);color:var(--ink)}" +
    ".npcx .wkbar button:hover{background:var(--ink);color:#fff}" +
    ".npcx .wkh{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;margin-bottom:10px}" +
    ".npcx .wkh h3{font-size:26px;text-align:center}.npcx .wkh p{font-size:15px;color:var(--ink);opacity:.85;margin-top:0;text-align:center}" +
    ".npcx .wkh button{font:600 22px Inter,sans-serif;width:52px;height:52px;border-radius:14px;background:var(--ink);color:#fff;line-height:1}" +
    ".npcx .wkh button:disabled{opacity:.25;cursor:default}" +
    ".npcx .wd{display:grid;grid-template-columns:70px 1fr;gap:10px;align-items:center;width:100%;text-align:left;padding:8px 12px;margin-bottom:6px;border-radius:14px;background:rgba(10,36,63,.05);border:2px solid transparent;color:var(--ink)}" +
    ".npcx .wd.has{background:#fff;border-color:rgba(10,36,63,.22)}" +
    ".npcx .wd.sel{border-color:var(--ink);box-shadow:0 0 0 3px var(--green)}" +
    ".npcx .wd .dd b{display:block;font:500 20px Oswald,sans-serif;line-height:1.1}.npcx .wd .dd span{font-size:14px;opacity:.85}" +
    ".npcx .wd .it{display:flex;align-items:center;gap:8px;font-size:16px;line-height:1.25;padding:1px 0}" +
    ".npcx .wd .it i{width:12px;height:12px;border-radius:50%;flex:none;background:var(--c)}" +
    ".npcx .wd .none{font-size:15px;opacity:.55}.npcx .wd .go{font-size:24px;opacity:.5}" +
    ".npcx .month.wkon{padding:16px}" +
    "@media(max-width:900px){.npcx .side{min-height:0}.npcx .plist{max-height:none}}" +
    "@media(max-width:700px){.npcx .wd{grid-template-columns:58px 1fr auto;padding:8px 10px;gap:8px}.npcx .wd .dd b{font-size:18px}.npcx .wkh h3{font-size:22px}}" +
    mobileCss;
  document.head.appendChild(wcss);
  var TN = { camp: "Camp", clinic: "Clinic", pathway: "Program", rr: "Round robin", junior: "Juniors", event: "Event" };

  var ac = document.createElement("style");
  ac.textContent =
    ".npcx .wkw{margin-bottom:8px}" +
    ".npcx .wkt{display:grid;grid-template-columns:1fr auto 34px;gap:10px;align-items:center;width:100%;text-align:left;padding:14px 16px;border-radius:16px;background:#fff;border:2px solid rgba(10,36,63,.22);color:var(--ink);transition:background .2s,border-color .2s}" +
    ".npcx .wkt:hover{border-color:var(--ink);background:#f2f6fa}" +
    ".npcx .wkw.is-on .wkt{background:var(--ink);color:#fff;border-color:var(--ink)}" +
    ".npcx .wkt b{display:block;font:500 24px Oswald,sans-serif;line-height:1.1}.npcx .wkt small{font-size:15px;opacity:.85}" +
    ".npcx .wkt em{font-style:normal;font-size:15px;font-weight:600}" +
    ".npcx .wkt u{text-decoration:none;font:600 26px Inter,sans-serif;text-align:center}" +
    ".npcx .wkd{padding:8px 0 4px}" +
    "@media(max-width:700px){.npcx .wkt{grid-template-columns:1fr 30px;padding:12px}.npcx .wkt em{grid-column:1;grid-row:2;font-size:14px}.npcx .wkt u{grid-row:1/3;grid-column:2}}" +
    /* sign-up buttons: clear, obvious hover */
    ".npcx a.btn[href*='courtreserve'],.npcx .ev .btn,.npcx .nu .btn,.npcx a.btn[href^='mailto'],.npcx a.btn[href*='academy-request-info'],.npcx a.btn[href='#request']{transition:transform .2s,background .2s,color .2s,box-shadow .2s,border-color .2s}" +
    ".npcx a.btn[href*='courtreserve']:hover,.npcx a.btn[href*='courtreserve']:focus-visible,.npcx .ev .btn:hover,.npcx .ev .btn:focus-visible,.npcx .nu .btn:hover,.npcx .nu .btn:focus-visible,.npcx a.btn[href^='mailto']:hover,.npcx a.btn[href^='mailto']:focus-visible,.npcx a.btn[href*='academy-request-info']:hover,.npcx a.btn[href='#request']:hover{background:#0bd52b;color:#0a243f;border-color:#fff;transform:translateY(-3px) scale(1.08);box-shadow:0 0 0 4px rgba(11,213,43,.35),0 16px 30px -10px rgba(10,36,63,.6);font-weight:700}" +
    ".npcx .ev:hover{background:#fff;box-shadow:0 0 0 2px var(--c)}" +
    ".npcx a.btn:active{transform:scale(.97)}" +
    "@media(prefers-reduced-motion:reduce){.npcx a.btn:hover{transform:none!important}}";
  document.head.appendChild(ac);

  var vc = document.createElement("style");
  vc.textContent =
    ".npcx .wkq{font:600 18px Inter,sans-serif;color:var(--ink);margin:4px 0 12px}" +
    ".npcx .wtiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}" +
    ".npcx .dtiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}" +
    ".npcx .wt,.npcx .dt{display:flex;flex-direction:column;gap:3px;text-align:left;padding:16px;border-radius:18px;background:rgba(10,36,63,.05);border:2px solid transparent;color:var(--ink);transition:transform .2s,background .2s,border-color .2s,box-shadow .2s}" +
    ".npcx .wt.has,.npcx .dt.has{background:#fff;border-color:rgba(10,36,63,.22)}" +
    ".npcx .wt:hover,.npcx .dt:hover{transform:translateY(-3px);border-color:var(--ink);background:#fff;box-shadow:0 12px 24px -12px rgba(10,36,63,.45)}" +
    ".npcx .wt b,.npcx .dt b{font:500 26px Oswald,sans-serif;line-height:1.1}.npcx .wt span,.npcx .dt span{font-size:16px;opacity:.85}" +
    ".npcx .wt em,.npcx .dt em{font-style:normal;font-size:15px;font-weight:600;margin-top:4px}" +
    ".npcx .wt.has em,.npcx .dt.has em{color:var(--gdk)}" +
    ".npcx .crumbs{margin-bottom:10px}.npcx .crumbs button{font:600 16px Inter,sans-serif;padding:10px 16px;border-radius:999px;background:var(--soft2);color:var(--ink);margin-right:8px}" +
    ".npcx .crumbs button:hover{background:var(--ink);color:#fff}" +
    ".npcx .wkh2{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;margin-bottom:14px}.npcx .wkh2.one{grid-template-columns:1fr}" +
    ".npcx .wkh2 h3{font-size:32px;text-align:center}.npcx .wkh2 p{text-align:center;font-size:17px;color:var(--ink);opacity:.85}" +
    ".npcx .wkh2 button{font:600 26px Inter,sans-serif;width:56px;height:56px;border-radius:16px;background:var(--ink);color:#fff;line-height:1}.npcx .wkh2 button:disabled{opacity:.25}" +
    ".npcx .sg{margin-bottom:18px}.npcx .sg h4{display:flex;align-items:center;gap:10px;font:500 22px Oswald,sans-serif;margin-bottom:8px}.npcx .sg h4 i{width:14px;height:14px;border-radius:50%;background:var(--c)}" +
    ".npcx .sr{display:grid;grid-template-columns:104px 1fr auto;gap:14px;align-items:center;padding:12px 16px;margin-bottom:8px;border-radius:16px;background:#fff;border:2px solid rgba(10,36,63,.16)}" +
    ".npcx .sr .tm{font:500 20px Oswald,sans-serif}.npcx .sr b{font-weight:600;font-size:17px;line-height:1.3}" +
    ".npcx .sr .btn.sm{font-size:16px;padding:12px 24px}" +
    "@media(max-width:700px){.npcx .wtiles,.npcx .dtiles{grid-template-columns:1fr 1fr}.npcx .wt,.npcx .dt{padding:12px}.npcx .wt b,.npcx .dt b{font-size:22px}" +
    ".npcx .sr{grid-template-columns:1fr;gap:6px}.npcx .sr .btn.sm{justify-self:start}.npcx .wkh2 h3{font-size:24px}}";
  document.head.appendChild(vc);
  function weekView() {
    var grid = document.getElementById("grid"), raw = window.__raw;
    if (!grid || !raw || !grid.querySelector(".day") || grid.__wv) return false;
    grid.__wv = 1;
    for (var ri = raw.length - 1; ri >= 0; ri--) { var rr0 = raw[ri]; if (rr0[3] !== "pathway" && rr0[3] !== "junior" && rr0[3] !== "camp") { raw.splice(ri, 1); continue; } if ((rr0[3] === "pathway" || rr0[3] === "junior") && !rr0.__s && /^\d\d:\d\d$/.test(rr0[1])) { var pp = rr0[1].split(":"), mm = (+pp[0]) * 60 + (+pp[1]) - 60; rr0[1] = ("0" + Math.floor(mm / 60)).slice(-2) + ":" + ("0" + (mm % 60)).slice(-2); rr0.__s = 1; } }
    var month = grid.parentNode, esc2 = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var KK = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
    var D = function (k) { return new Date(k + "T12:00:00"); };
    var START = "2027-01-04", END = "2027-04-16", total = 15;
    var now = new Date(), tk = KK(now), S = D(START);
    var flt = function () { var c = document.querySelector("#chips .chip.is-on"); return c ? c.dataset.f : "all"; };
    var inS = function (k) { var w = D(k).getDay(); return k >= START && k <= END && w > 0 && w < 6; };
    var fm = function (d) { return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }); };
    var open = Math.max(0, Math.min(total - 1, Math.floor((now - S) / 6048e5)));
    var bar = document.createElement("div"); bar.className = "wkbar"; bar.innerHTML = '<button type="button"></button>';
    var box = document.createElement("div"); box.id = "wk";
    month.insertBefore(box, month.firstChild); month.insertBefore(bar, box);
    var tg = bar.firstChild, on = true;
    function mode() { month.classList.toggle("wkon", on); box.style.display = on ? "" : "none"; tg.textContent = on ? "Show full month" : "Show week by week"; }
    tg.onclick = function () { on = !on; mode(); if (on) draw(); };
    function pick(k) {
      var sp = document.getElementById("pv"), sn = document.getElementById("nx"), n = 0;
      while (!grid.querySelector('[data-k="' + k + '"]') && n++ < 30) {
        var cm = document.getElementById("mt").textContent, tgt = D(k).toLocaleDateString("en-US", { month: "long", year: "numeric" });
        (new Date(tgt + " 1") < new Date(cm + " 1") ? sp : sn).click();
      }
      var c = grid.querySelector('[data-k="' + k + '"]'); if (c) c.click();
      draw();
      if (window.innerWidth < 900) { var sd = document.querySelector(".npcx .side"); if (sd) sd.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }
    function evsOn(k, f) { return raw.filter(function (r) { return r[0] == k && (f == "all" || r[3] == f); }); }
    var view = "weeks", wi = 0, dk = "", GN = { camp: "Camps", clinic: "Clinics", pathway: "Programs", rr: "Round robins", junior: "Junior programs", event: "Leagues & events" };
    var cleanT = function (t) { return String(t).replace(/^The Academy:\s*/i, "").replace(/Week\s+\d+\s+/i, ""); };
    function weeksList(f) {
      var out = [], pre = [];
      raw.forEach(function (r) { if (r[0] < START && r[0] >= tk && (f == "all" || r[3] == f) && pre.indexOf(r[0]) < 0) pre.push(r[0]); });
      if (pre.length) { var pn = ""; raw.forEach(function (r) { if (pre.indexOf(r[0]) > -1 && (f == "all" || r[3] == f)) { var n = r[3] === "camp" ? campName(r) : "Before Week 1"; pn = pn === "" || pn === n ? n : "Before Week 1"; } }); out.push({ t: pn || "Before Week 1", d: pre.sort() }); }
      for (var i = 0; i < total; i++) { var ds = []; for (var j = 0; j < 5; j++) { var d = new Date(S); d.setDate(d.getDate() + i * 7 + j); ds.push(KK(d)); } out.push({ t: "Week " + (i + 1), d: ds }); }
      return out;
    }
    function countW(w, f) { var n = 0; w.d.forEach(function (k) { n += evsOn(k, f).length; }); return n; }
    function crumbs(parts) { return '<div class="crumbs">' + parts.map(function (p) { return p.go ? '<button type="button" data-go="' + p.go + '">‹ ' + p.t + "</button>" : "<span>" + p.t + "</span>"; }).join("") + "</div>"; }
    function draw() {
      var f = flt(), W = weeksList(f), h = "";
      if (view == "weeks") {
        h = '<p class="wkq">Choose a week</p><div class="wtiles">' + W.map(function (w, i) {
          var c = countW(w, f), path = w.d.some(inS) && (f == "all" || f == "pathway");
          return '<button type="button" class="wt' + (c ? " has" : "") + '" data-i="' + i + '"><b>' + w.t + "</b><span>" + fm(D(w.d[0])) + " – " + fm(D(w.d[w.d.length - 1])) + "</span><em>" + (path ? "Academy training" : c ? "Open" : "Nothing scheduled") + "</em></button>";
        }).join("") + "</div>";
      } else if (view == "week") {
        var w = W[wi] || W[0];
        h = crumbs([{ t: "All weeks", go: "weeks" }]) + '<div class="wkh2"><button type="button" data-step="-1"' + (wi ? "" : " disabled") + ' aria-label="Previous week">‹</button><div><h3>' + w.t + "</h3><p>" + fm(D(w.d[0])) + " – " + fm(D(w.d[w.d.length - 1])) + '</p></div><button type="button" data-step="1"' + (wi < W.length - 1 ? "" : " disabled") + ' aria-label="Next week">›</button></div><p class="wkq">Choose a day</p><div class="dtiles">' +
          w.d.map(function (k) {
            var c = evsOn(k, f).length, d = D(k), path = inS(k) && (f == "all" || f == "pathway");
            return '<button type="button" class="dt' + (c ? " has" : "") + '" data-k="' + k + '"><b>' + d.toLocaleDateString("en-US", { weekday: "short" }) + "</b><span>" + fm(d) + "</span><em>" + (path && CAT !== "camp" ? "Academy day" : c ? "Open" : "Nothing scheduled") + "</em></button>";
          }).join("") + '</div><div class="wksu"><button type="button" class="btn" data-su="daily">Sign up for a day</button><button type="button" class="btn" data-su="week">Sign up for this week</button><button type="button" class="btn" data-su="month">Sign up for the monthly package</button></div>';
      } else {
        var d = D(dk), its = evsOn(dk, f).sort(function (x, y) { return x[1] < y[1] ? -1 : 1; }), groups = {}, order = [];
        its.forEach(function (r) { if (!groups[r[3]]) { groups[r[3]] = []; order.push(r[3]); } groups[r[3]].push(r); });
        h = crumbs([{ t: "All weeks", go: "weeks" }, { t: (W[wi] || W[0]).t, go: "week" }]) + '<div class="wkh2 one"><div><h3>' + d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) + "</h3></div></div>";
        h += '<div class="wksu"><button type="button" class="btn" data-su="day">Sign up for this day</button></div>';
        
        order.forEach(function (t) {
          h += '<div class="sg"><h4><i style="--c:var(--' + t + ',var(--ink))"></i>' + (GN[t] || "Sessions") + "</h4>" + groups[t].map(function (r) {
            return '<div class="sr"><span class="tm">' + t12(r[1]) + '</span><b>' + esc2(cleanT(r[4])) + '</b><a class="btn sm' + (r[3] === "camp" ? " crok" : "") + '" target="_blank" rel="noopener" href="' + regUrl2(r[7]) + '">' + (r[3] === "camp" ? "Register" : "Sign up") + '</a></div>';
          }).join("") + "</div>";
        });
        if (!order.length) h += '<p class="wkq">Nothing scheduled this day.</p>';
      }
      box.innerHTML = h;
    }
    box.addEventListener("click", function (e) {
      var t;
      if ((t = e.target.closest("[data-go]"))) { view = t.dataset.go; draw(); return; }
      if ((t = e.target.closest(".wt"))) { wi = +t.dataset.i; view = "week"; draw(); return; }
      if ((t = e.target.closest("[data-step]"))) { wi = Math.max(0, Math.min(weeksList(flt()).length - 1, wi + (+t.dataset.step))); draw(); return; }
      if ((t = e.target.closest("[data-su]"))) { var ww = (weeksList(flt())[wi] || {}).d || [], a0 = t.dataset.su === "day" ? D(dk) : ww[0] ? D(ww[0]) : null; var lab = a0 ? (t.dataset.su === "day" ? a0.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : fm(a0)) : ""; openForm(null, "week=" + encodeURIComponent((t.dataset.su === "month" ? "Monthly package starting the week of " : t.dataset.su === "day" ? "Daily session on " : t.dataset.su === "daily" ? "Daily sessions during the week of " : "Weekly package for the week of ") + lab) + "&plan=" + (t.dataset.su === "day" || t.dataset.su === "daily" ? "daily" : t.dataset.su)); return; }
      if ((t = e.target.closest(".dt"))) { dk = t.dataset.k; view = "day"; draw(); }
    });
    window.__npcDay = function (k) {
      var f = flt(), W = weeksList(f), idx = -1;
      W.forEach(function (w, i) { if (w.d.indexOf(k) > -1) idx = i; });
      if (idx < 0) idx = 0;
      wi = idx; dk = k; view = "day"; on = true; mode(); draw(); box.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    var ch = document.getElementById("chips"); if (ch) ch.addEventListener("click", function () { setTimeout(function () { if (on) draw(); }, 60); });
    mode(); draw();
    return true;
  }
  function wvBoot() { var n = 0, t = setInterval(function () { if (weekView() || ++n > 60) clearInterval(t); }, 500); }


  window.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('#detail a[href="#calendar"]');
    if (a) { e.preventDefault(); e.stopImmediatePropagation(); location.href = CAL; }
  }, true);

  /* ---------- Request info modal ---------- */
  var M, lastFocus;
  function openForm(e, qs) {
    if (e) e.preventDefault();
    if (!M) {
      M = document.createElement("div");
      M.className = "npcm";
      M.innerHTML = '<div class="npcm-b"></div><div class="npcm-p" role="dialog" aria-modal="true" aria-label="Sign up"><button class="npcm-x" aria-label="Close">&times;</button><iframe title="Sign up form" src="' + FORM + '?pop=' + Date.now() + '"></iframe></div>';
      document.body.appendChild(M);
      M.querySelector(".npcm-b").onclick = closeForm;
      M.querySelector(".npcm-x").onclick = closeForm;
      var fr = M.querySelector("iframe");
      fr.addEventListener("load", function () {
        try {
          var t = (fr.contentDocument.title + " " + (fr.contentDocument.body ? fr.contentDocument.body.innerText.slice(0, 300) : "")).toLowerCase();
          if (/page not found|404/.test(t) || !fr.contentDocument.querySelector("form")) {
            closeForm();
            location.href = "mailto:academy@usopnpc.com?subject=Academy%20info%20request";
          }
        } catch (x) {}
      });
    }
    if (qs) M.querySelector("iframe").src = FORM + "?pop=" + Date.now() + "&" + qs;
    lastFocus = document.activeElement;
    M.classList.add("on");
    document.documentElement.style.overflow = "hidden";
    M.querySelector(".npcm-x").focus();
  }
  function closeForm() {
    if (!M) return;
    M.classList.remove("on");
    document.documentElement.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeForm(); });
  window.addEventListener("message", function (e) { if (e.data === "npc-close-form") closeForm(); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:academy@usopnpc.com"],a[href="#request"]');
    if (a) openForm(e, a.getAttribute("data-plan") ? "plan=" + a.getAttribute("data-plan") : undefined);
  }, true);

  /* ---------- external links open in a new tab ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".npcx a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var h = a.getAttribute("href") || "";
    if (!/^https?:/i.test(h)) return;
    var u; try { u = new URL(h); } catch (x) { return; }
    if (u.hostname.replace(/^www\./, "") === location.hostname.replace(/^www\./, "") || /(^|\.)usopnationalpickleballcenter\.com$/.test(u.hostname)) return;
    e.preventDefault();
    window.open(h, "_blank", "noopener");
  }, true);

  /* ---------- navigation order ---------- */
  function nav() {
    var links = [
      ["Calendar", CAL],
      ["Junior Programs", "/academy-junior-programs"],
      ["Adult Programs", "/academy-adult-programs"],
      ["Camps", "/academy-camps"],
      ["About", "/academy-about"],
      ["Back to National Pickleball Center", "https://www.usopnationalpickleballcenter.com/"]
    ];
    var h = links.map(function (n) {
      var ext = /^https?:/.test(n[1]);
      return '<a href="' + n[1] + '"' + (ext ? ' class="ext"' : "") + ">" + esc(n[0]) + (ext ? '<svg aria-hidden="true"><use href="#i-arrow"/></svg>' : "") + "</a>";
    }).join("");
    ["nl", "ns"].forEach(function (id) { var n = document.getElementById(id); if (n) n.innerHTML = h; });
    [].forEach.call(document.querySelectorAll(".nbk"), function (b) {
      b.textContent = "Sign up";
    });
    [].forEach.call(document.querySelectorAll(".npcx .logo"), function (a) { a.setAttribute("href", HOME); });
    [].forEach.call(document.querySelectorAll('.npcx a[href="/academy-calendar"]'), function (a) { a.setAttribute("href", CAL); });
    /* Junior and Adult pages show only their own pathway */
    if (CAT === "junior" || CAT === "adult") {
      var tabs = document.getElementById("tabs");
      if (tabs) {
        var want = tabs.querySelector('[data-t="' + (CAT === "junior" ? "kids" : "adult") + '"]');
        if (want) want.click();
        tabs.classList.add("hx");
      }
    }
  }

  /* ---------- scrolling Next on court ---------- */
  var fmtDate = function (d, o) { return new Date(d + "T12:00:00").toLocaleDateString("en-US", o); };
  var t12 = function (s) { var p = s.split(":"), h = +p[0]; return (h % 12 || 12) + ":" + p[1] + " " + (h < 12 ? "AM" : "PM"); };
  var P2 = function (n) { return String(n).padStart(2, "0"); };

  function entries(ev) {
    var now = new Date(), k = now.getFullYear() + "-" + P2(now.getMonth() + 1) + "-" + P2(now.getDate()), t = P2(now.getHours()) + ":" + P2(now.getMinutes());
    var map = {}, list = [];
    ev.filter(function (r) { return r[0] > k || (r[0] === k && r[2] >= t); }).forEach(function (r) {
      var name = String(r[4]).replace(/^The Academy:\s*/, ""), w = /Week (\d+)/.exec(name), base = name.split(" - ")[0], key;
      if (r[3] === "camp") key = "c|" + r[0] + "|" + base;
      else if (w) key = "w|" + w[1] + "|" + r[3];
      else key = "o|" + r[0] + "|" + name;
      var e = map[key];
      if (!e) { e = map[key] = { d: r[0], t: r[1], title: base, type: r[3], n: 0, id: r[7], week: !!w, last: r[0] }; list.push(e); }
      e.n++;
      if (r[0] > e.last) e.last = r[0];
    });
    list.sort(function (a, b) { return (a.d + a.t + a.title).localeCompare(b.d + b.t + b.title); });
    return list.slice(0, 12);
  }

  function row(e) {
    var d = new Date(e.d + "T12:00:00"), sub, href, label, ext = false;
    if (e.week) {
      sub = fmtDate(e.d, { month: "short", day: "numeric" }) + (e.last !== e.d ? " – " + fmtDate(e.last, { month: "short", day: "numeric" }) : "") + " · Mon–Fri";
      href = CAL; label = "View";
    } else {
      sub = t12(e.t) + (e.n > 1 ? " · " + e.n + " groups" : "");
      { href = e.type === "camp" ? regUrl2(e.n > 1 ? "" : e.id) : CAL; label = e.type === "camp" ? "Register" : "View"; ext = e.type === "camp"; }
    }
    return '<div class="nu"><div class="d"><span>' + d.toLocaleDateString("en-US", { month: "short" }) + "</span>" + d.getDate() + "</div><div><b>" + esc(e.title) + "</b><em>" + esc(sub) + '</em></div><a class="btn sm' + (ext ? " crok" : "") + '" data-ripple' + (ext ? ' target="_blank" rel="noopener"' : "") + ' href="' + href + '">' + label + "</a></div>";
  }

  var raf, obs, onResize;
  var SPEED = 15; /* pixels per second: slow and steady */
  function ticker(nx, list) {
    if (obs) obs.disconnect();
    cancelAnimationFrame(raf);
    if (onResize) window.removeEventListener("resize", onResize);
    var rows = list.map(row), n = list.length;
    nx.innerHTML = '<small>Next on court</small><div class="nxw" tabindex="0" aria-label="Upcoming sessions, scrollable">' + rows.join("") + "</div>";
    var w = nx.querySelector(".nxw"), items = [].slice.call(w.children), vis = 3;
    function size() {
      vis = window.innerWidth >= 1400 ? 4 : 3;
      var best = 0;
      for (var s = 0; s < n; s++) {
        var a = items[s], b = items[Math.min(s + vis - 1, n - 1)];
        best = Math.max(best, b.offsetTop + b.offsetHeight - a.offsetTop);
      }
      w.style.height = best + "px";
    }
    size();
    setTimeout(size, 500);
    onResize = size;
    window.addEventListener("resize", onResize);
    if (reduce || n <= 3) return watch(nx, list);
    var pos = 0, last = 0, hover = false, holdUntil = 0, endAt = 0;
    var touch = function () { holdUntil = performance.now() + 5000; pos = w.scrollTop; };
    function frame(t) {
      var max = w.scrollHeight - w.clientHeight;
      if (last && !hover && !document.hidden && t > holdUntil && max > 0) {
        if (pos >= max - 1) { endAt = endAt || t; if (t - endAt > 2500) { pos = 0; endAt = 0; w.scrollTop = 0; } }
        else { pos += SPEED * Math.min(t - last, 80) / 1000; w.scrollTop = pos; }
      }
      last = t;
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    w.addEventListener("mouseenter", function () { hover = true; });
    w.addEventListener("mouseleave", function () { hover = false; pos = w.scrollTop; });
    ["wheel", "touchstart", "touchmove", "pointerdown", "keydown"].forEach(function (ev) { w.addEventListener(ev, touch, { passive: true }); });
    watch(nx, list);
  }
  /* the page's own script may redraw this box after we do; draw ours again if so */
  function watch(nx, list) {
    obs = new MutationObserver(function () { if (!nx.querySelector(".nxw")) ticker(nx, list); });
    obs.observe(nx, { childList: true });
  }

  function howToSign() {
    var nx = document.getElementById("nextup");
    if (!nx) return false;
    nx.className = "glass hs rv in";
    nx.removeAttribute("aria-live");
    nx.innerHTML = "<h3>How to sign up</h3>" +
      "<p>Choose how you want to train. Tap an option to open the sign up form, then pick your program and send it. Our team will contact you to set your days.</p>" +
      '<div class="ways"><button type="button" class="way" data-p="daily"><b>Daily</b><span>One single session</span></button><button type="button" class="way" data-p="week"><b>Weekly</b><span>One full week</span></button><button type="button" class="way" data-p="month"><b>Monthly</b><span>A full month of training</span></button></div>' +
      "<p>Weekly and monthly plans can be <b>3 days at a time</b> or <b>5 days at a time</b>.</p>" +
      "<small>One coach for every 8 players. Programs at 4.0+ need a verified 4.0 rating. You can get verified by taking one of our clinics or emailing your tournament results to academy@usopnpc.com.</small>";
    nx.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("button[data-p]"); if (b) openForm(null, "plan=" + b.getAttribute("data-p"));
    });
    return true;
  }
  function nextUp() {
    var nx = document.getElementById("nextup");
    if (!nx) return;
    if (CAT !== "camp" && howToSign()) return;
    fetch(EVENTS).then(function (r) { return r.json(); }).then(function (d) {
      var list = entries(d.events || []);
      if (list.length) ticker(nx, list);
    }).catch(function () {});
  }


  /* ---------- FAQs that match each category page ---------- */
  var SIGN = ["How do I sign up?", "Tap Sign up at the top of any page, choose your program and plan, and send the form. Our team will contact you to confirm your days and finish your registration."];
  var FAQS = {
    junior: [["Who are the junior programs for?", "Players ages 4 to 18, from a first rally to elite junior training. Groups are set by age and level."], ["How big are the groups?", "One coach for every eight players, so every junior gets real coaching and real reps."], ["When do junior programs run?", "The Academy Pathway runs Monday to Friday, January 4 through April 16."], SIGN],
    adult: [["Which level is right for me?", "Groups start with NPC Start for newer players and run through Competitive, Tournament, Advanced and Elite (3.0 to 5.0), plus NPC Pro and a Senior Pro track. Not sure? Tap Sign up and we will point you to a group."], ["When do adult programs run?", "The Academy Pathway runs Monday to Friday, January 4 through April 16."], ["Is there a program for players 50 and over?", "Yes. NPC 50+ includes beginner classes, competitive groups, tournament teams, social leagues and travel tournaments."], SIGN],
    camp: [["How do the camps work?", "Camp #1 ran four days with 2.5 hours of coaching each day, 10 hours in total, in two groups (3.0\u20133.75 and 3.75\u20134.5) with three pros per group."], ["When is the next camp?", "See Next camps above for dates, times and groups, then tap Register to finish on Court Reserve."], ["How many players per coach?", "Camps are small groups with a 1:8 coach ratio and a pro on every court."], SIGN]
  };
  function faqs() {
    var f = document.getElementById("faqs"), Q = FAQS[CAT];
    if (!f || !Q || f.children.length) return;
    f.innerHTML = Q.map(function (q) {
      return '<div class="glass fq rv in"><button aria-expanded="false">' + esc(q[0]) + '<svg aria-hidden="true"><use href="#i-plus"/></svg></button><div><p>' + esc(q[1]) + "</p></div></div>";
    }).join("");
  }

  /* ---------- sign-up only: no direct Court Reserve links ---------- */
  var SU = "Sign up";
  function relabel(a) {
    var sv = a.querySelector("svg"), cur = a.textContent.trim();
    if (cur === SU) return;
    a.innerHTML = SU + (sv ? " " + sv.outerHTML : "");
  }
  function noCR() {
    [].forEach.call(document.querySelectorAll('.npcx a[href*="courtreserve.com"]'), function (a) {
      if (a.classList.contains("crok")) return;
      if (a.closest(".it,.sr,.ev,.nu")) { a.remove(); return; }
      if (a.classList.contains("c2")) { var sp = document.createElement("span"); sp.className = a.className; sp.setAttribute("style", a.getAttribute("style") || ""); sp.innerHTML = a.innerHTML; a.replaceWith(sp); return; }
      a.setAttribute("href", "#request"); a.removeAttribute("target"); a.removeAttribute("rel"); relabel(a);
    });
    if (CAT === "camp") campLinks();
    var cal = document.getElementById("calendar");
    if (cal) {
      var ld = cal.querySelector(".lead"); if (ld && /court reserve/i.test(ld.textContent)) ld.textContent = "Tap any day to see what is on court. When you are ready, tap Sign up at the top of the page.";
      var ey = cal.querySelector(".eyebrow"); if (ey && /book your session/i.test(ey.textContent)) { var sv0 = ey.querySelector("svg"); ey.innerHTML = (sv0 ? sv0.outerHTML : "") + "The schedule"; }
      var up = document.getElementById("upd"); if (up && /court reserve|sign-up links/i.test(up.textContent)) up.textContent = "Schedule for the Academy season";
      var al = document.getElementById("all"); if (al && al.tagName === "A") al.remove();
    }
    [].forEach.call(document.querySelectorAll('.npcx a[href="#request"], .npcx a[href^="mailto:academy@usopnpc.com"]'), function (a) {
      if (/request info|book a session|^info\b|get info/i.test(a.textContent.trim())) relabel(a);
    });
  }
  var CAMPID = [[/christmas/i, 64806754], [/group a/i, 64771895], [/group b/i, 64771970]];
  function campLinks() {
    [].forEach.call(document.querySelectorAll(".npcx .glass.coach a, .npcx .coach a.btn"), function (a) {
      if (a.classList.contains("crok") && a.getAttribute("href") && a.getAttribute("href").indexOf("courtreserve") > -1) return;
      var card = a.closest(".coach"), tx = card ? card.textContent : "", id = 0;
      CAMPID.forEach(function (c) { if (!id && c[0].test(tx)) id = c[1]; });
      if (!id) return;
      a.setAttribute("href", regUrl2(id)); a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); a.classList.add("crok");
      var sv = a.querySelector("svg"); a.innerHTML = "Register on Court Reserve" + (sv ? " " + sv.outerHTML : "");
    });
    [].forEach.call(document.querySelectorAll('.npcx .final a.btn[href="#request"], .npcx .wrap.rv > a.btn[href="#request"]'), function (a) {
      a.setAttribute("href", "#next-camps"); var sv = a.querySelector("svg"); a.innerHTML = "Choose a camp" + (sv ? " " + sv.outerHTML : "");
    });
  }
  var noCRt;
  function watchCR() {
    noCR();
    new MutationObserver(function () { clearTimeout(noCRt); noCRt = setTimeout(noCR, 60); }).observe(document.body, { childList: true, subtree: true });
  }
  /* ---------- Sign up form: Program and Plan dropdowns ---------- */
  var V4 = "\nThis program needs a verified 4.0 rating. Learn how to get verified on our open play page.";
  function d3(f, p) { return "3 hours total\nFitness: " + f + "\nPickleball instruction: " + p; }
  var HPT = "4 hours total\nFitness: 8:00 – 9:00 AM\nPickleball instruction: 9:00 – 11:00 AM\nRecovery: 11:00 AM – 12:00 PM";
  var PKT = "6 hours total\nMorning fitness: 8:00 – 9:00 AM\nMorning pickleball instruction: 9:00 – 11:00 AM\nAfternoon pickleball instruction: 2 hours\nRecovery: 1 hour, directly after afternoon pickleball";
  var FST = "1.5 hours total\nFitness: 30 minutes, directly before pickleball\nPickleball instruction: 1 hour", DVT = "2 hours total\nFitness: 30 minutes, directly before pickleball\nPickleball instruction: 1.5 hours";
  var PROGS = {
    junior: [
      ["Future Stars", "Ages 4–6", "1.5 hrs", FST],
      ["Development", "Ages 7–10", "2 hrs", DVT],
      ["Competitive", "Ages 11–14", "3 hrs", d3("3:00 – 4:00 PM", "4:00 – 6:00 PM")],
      ["Performance", "Level 3.5–4.0", "3 hrs", d3("10:00 – 11:00 AM", "11:00 AM – 1:00 PM")],
      ["High Performance", "Level 4.0+", "4 hrs", HPT + V4],
      ["Academy Package", "Level 4.0+", "6 hrs", PKT + V4]
    ],
    adult: [
      ["Future Stars", "Beginner", "1.5 hrs", FST],
      ["Development", "Level 2.5–3.0", "2 hrs", DVT],
      ["Competitive", "Level 3.0–3.5", "3 hrs", d3("10:00 – 11:00 AM", "11:00 AM – 1:00 PM")],
      ["Performance", "Level 3.5–4.0", "3 hrs", d3("10:00 – 11:00 AM", "11:00 AM – 1:00 PM")],
      ["High Performance", "Level 4.0+", "4 hrs", HPT + V4],
      ["Academy Package", "Level 4.0+", "6 hrs", PKT + V4]
    ]
  };
  function signupForm() {
    var pr = document.getElementById("program"), pl = document.getElementById("plan");
    if (!pr || !pl || pr.getAttribute("data-filled")) return;
    pr.setAttribute("data-filled", "1");
    var form = pr.closest("form"), msg = form && form.querySelector("textarea");
    function opts(sel, arr) { sel.innerHTML = '<option value=""></option>' + arr.map(function (o) { return '<option value="' + esc(o) + '">' + esc(o) + "</option>"; }).join(""); }
    function hide(sel) { var l = sel.previousElementSibling; if (l && l.tagName === "LABEL") l.style.display = "none"; sel.style.cssText = "position:absolute;opacity:0;height:1px;width:1px;pointer-events:none"; sel.tabIndex = -1; sel.removeAttribute("required"); }
    hide(pr); hide(pl);
    /* contact fields: first and last name, email, phone all required; remove the player box */
    if (form) {
      [].forEach.call(form.querySelectorAll("input"), function (i) {
        var l = i.previousElementSibling, lt = l && l.tagName === "LABEL" ? l.textContent : "";
        if (/player/i.test(lt) || /player/i.test(i.name || "")) { if (l) l.style.display = "none"; i.style.display = "none"; i.removeAttribute("required"); return; }
        var ty = (i.type || "").toLowerCase(), nm = (i.name || "").toLowerCase();
        if (ty === "submit" || ty === "hidden" || ty === "radio" || ty === "checkbox") return;
        if (ty === "email" || ty === "tel" || /name|email|phone/.test(nm)) {
          i.required = true; i.setAttribute("aria-required", "true");
          if (l && /name/.test(nm) && !/email/.test(nm)) { l.textContent = "First and last name"; i.placeholder = "For example: Sam Jones"; }
          if (l && /email/.test(nm)) l.textContent = "Email";
          if (l && /phone/.test(nm)) l.textContent = "Phone number";
          if (ty === "tel") i.autocomplete = "tel";
        }
      });
    }
    var who = "", typ = "", dys = "";
    function cards(name, items) {
      return items.map(function (t) { var p = t.split("|"); return '<label class="sx"><input type="radio" name="' + name + '" value="' + esc(p[0]) + '"><span><b>' + esc(p[0]) + "</b>" + (p[1] ? "<em>" + esc(p[1]) + "</em>" : "") + "</span></label>"; }).join("");
    }
    var ui = document.createElement("div");
    ui.className = "sxw";
    ui.innerHTML =
      '<div class="sxg"><div class="sxh">1. Choose a program</div><div class="sxr"><div class="sxr tog">' + cards("sxwho", ["Junior", "Adult"]) + '</div></div><div class="sxr"><select id="sx-sel" aria-label="Program"></select></div><div class="sxi" id="sx-info" hidden></div></div>' +
      '<div class="sxg"><div class="sxh">2. Choose a plan</div><div class="sxr">' + cards("sxtype", ["Daily", "Weekly", "Monthly"]) + '<span class="sxd" id="sx-dd" hidden>' + cards("sxdays", ["3 days", "5 days"]) + "</span></div></div>" +
      '<div class="sxerr" id="sx-err" role="alert" hidden></div>';
    var anchor = pr.previousElementSibling && pr.previousElementSibling.tagName === "LABEL" ? pr.previousElementSibling : pr;
    anchor.parentNode.insertBefore(ui, anchor);
    function pname(x) { return (who === "junior" ? "Junior " : "Adult ") + x[0] + " (" + x[1].replace("Ages ", "ages ").replace("Level ", "") + ")"; }
    function setProgs() {
      var L = PROGS[who] || [];
      opts(pr, L.map(pname)); pr.value = "";
      ui.querySelector("#sx-sel").innerHTML = '<option value="">' + (who ? "Choose a program" : "Choose Junior or Adult first") + '</option>' + L.map(function (x) { return '<option value="' + esc(pname(x)) + '">' + esc(x[0] + " · " + x[1] + " · " + x[2]) + "</option>"; }).join("");
      var inf = ui.querySelector("#sx-info"); inf.hidden = true; inf.textContent = "";
    }
    function setPlan() {
      var dd = ui.querySelector("#sx-dd"); dd.hidden = !typ || typ === "Daily";
      var v = typ === "Daily" ? "Daily (single session)" : typ && dys ? typ + ", " + dys : "";
      opts(pl, v ? [v] : []); pl.value = v;
    }
    setProgs();
    ui.addEventListener("change", function (ev) {
      var t = ev.target;
      if (t.name === "sxwho") { who = /Adult/.test(t.value) ? "adult" : "junior"; setProgs(); }
      else if (t.id === "sx-sel") { pr.value = t.value; var inf = ui.querySelector("#sx-info"), hit = PROGS[who].filter(function (x) { return pname(x) === t.value; })[0]; inf.innerHTML = hit ? esc(hit[3]).replace("our open play page", '<a href="/open-play" target="_blank" rel="noopener" style="color:inherit;font-weight:600;text-decoration:underline">our open play page</a>') : ""; inf.hidden = !hit; }
      else if (t.name === "sxtype") { typ = t.value; setPlan(); }
      else if (t.name === "sxdays") { dys = t.value; setPlan(); }
      if (pr.value && pl.value) ui.querySelector("#sx-err").hidden = true;
    });
    if (form) form.addEventListener("submit", function (ev) {
      var m = !pr.value ? "Please choose a program." : !typ ? "Please choose Daily, Weekly or Monthly." : !pl.value ? "Please choose 3 days or 5 days." : "";
      if (m) { ev.preventDefault(); ev.stopImmediatePropagation(); var e = ui.querySelector("#sx-err"); e.textContent = m; e.hidden = false; e.scrollIntoView({ block: "center", behavior: "smooth" }); }
      else {
        var par = ui.parentNode, nxt = ui.nextSibling;
        if (par) { par.removeChild(ui); setTimeout(function () { if (!ui.parentNode) par.insertBefore(ui, nxt && nxt.parentNode === par ? nxt : null); }, 2500); }
      }
    }, true);
    var st = document.createElement("style");
    st.textContent = "#rq .sxg{margin:0 0 12px}#rq .sxh{font:600 19px Inter,sans-serif;margin:0 0 6px}#rq .sxr{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 8px}#rq .sxd{flex:0 0 100%;display:flex;flex-wrap:wrap;gap:8px}#rq .sxd[hidden]{display:none}" +
      "#rq .sx{position:relative;display:block;cursor:pointer;margin:0}#rq .sx input{position:absolute;opacity:0;inset:0;width:100%;height:100%;cursor:pointer;margin:0}#rq .sx span{display:flex;gap:8px;min-height:48px;align-items:center;padding:8px 16px;border:2px solid #c9d1da;border-radius:999px;background:#fff;color:#0a243f;transition:.15s}#rq .sx b{font:600 18px Inter,sans-serif}#rq .sx em{font:400 16px Inter,sans-serif;font-style:normal;opacity:.8}" +
      "#rq .sx:hover span{border-color:#0bd52b}#rq .sx input:checked+span{border-color:#0bd52b;background:#e9fbed;box-shadow:0 0 0 3px rgba(11,213,43,.3)}#rq .sx input:focus-visible+span{outline:3px solid #0a243f;outline-offset:2px}#rq .tog .sx span{min-width:100px;justify-content:center}#rq .sxi{white-space:pre-line;font:400 17px/1.55 Inter,sans-serif;background:#e9fbed;border:1px solid rgba(11,213,43,.5);border-radius:12px;padding:12px 14px;margin:0 0 8px}#rq .sxi[hidden]{display:none}#rq #sx-sel{width:100%;max-width:100%;min-height:52px;font:500 18px Inter,sans-serif;padding:8px 14px;border:2px solid #c9d1da;border-radius:12px;background:#fff;color:#0a243f}#rq #sx-sel:focus{border-color:#0bd52b;outline:none;box-shadow:0 0 0 3px rgba(11,213,43,.3)}" +
      "#rq .sxerr{font:600 18px Inter,sans-serif;color:#b00020;margin:0 0 10px}";
    st.textContent += "#rq .w-form-done{text-align:center!important;font-size:20px!important;line-height:1.5;padding:32px 22px!important;margin:30px auto 0!important;max-width:460px}#rq .w-form-done div{text-align:center!important}#rq .w-form-fail{text-align:center!important}#rq{max-width:640px!important;padding:56px 24px 28px!important}#rq h1{font-size:32px!important}#rq p{font-size:17px!important;margin:12px 0 18px!important}#rq label.sx{display:block;margin:0!important;font-size:inherit;letter-spacing:0;text-transform:none;font-weight:inherit}#rq form>label:not(.sx){font-size:15px!important;margin:20px 0 8px!important}#rq .w-input{height:52px!important;font-size:17px!important}#rq textarea.w-input{height:96px!important}#rq .sxg{margin:0 0 6px!important}#rq .sxh{font-size:20px!important;margin:18px 0 10px!important}#rq .w-button{width:100%;margin-top:26px!important;height:56px!important;font-size:16px!important}#rq .sxr{gap:10px!important}#rq .sxr.tog{margin-bottom:12px!important}@media(max-width:560px){#rq{padding:56px 18px 24px!important}#rq h1{font-size:28px!important}#rq .sx span{padding:8px 14px}}";
    document.head.appendChild(st);
    try {
      var qp = new URLSearchParams(location.search), wk = qp.get("week"), pq = qp.get("plan");
      if (msg && wk) msg.value = wk;
      var map = { daily: "Daily", week: "Weekly", month: "Monthly" };
      if (pq && map[pq]) { var r = ui.querySelector('input[name=sxtype][value="' + map[pq] + '"]'); if (r) { r.checked = true; typ = map[pq]; setPlan(); } }
    } catch (x) {}
    if (msg) { msg.rows = 2; var ml = msg.previousElementSibling; if (ml && ml.tagName === "LABEL") ml.textContent = "Start week or notes"; msg.placeholder = "Dates you would like (for example: Jan 5, 7 and 9). If you leave this blank, we will call you."; }
  }

  /* ---------- Sign up everywhere: floating button + hero button ---------- */
  function everywhere() {
    if (window.self !== window.top || /academy-request-info/.test(PATH) || !document.querySelector(".npcx")) return;
    var h = document.querySelector(".npcx .hero .cta");
    if (h && !h.querySelector('a[href="#request"]')) h.insertAdjacentHTML("beforeend", '<a class="btn" data-ripple href="#request">Sign up</a>');
    if (!document.getElementById("npc-fab")) {
      var f = document.createElement("a");
      f.id = "npc-fab"; f.href = "#request"; f.textContent = "Sign up"; f.setAttribute("aria-label", "Sign up for the Academy");
      document.body.appendChild(f);
    }
  }
  function boot() {
    var ph = { phone: "(555) 555-5555", level: "For example: Sam, age 10, or 3.5 level", message: "For example: starting the week of January 4, Monday, Wednesday and Friday", name: "", email: "" };
    Object.keys(ph).forEach(function (k) { var el = document.getElementById(k); if (el && el.closest && el.closest("form") && /request/i.test(el.closest("form").getAttribute("data-name") || el.closest("form").name || "")) el.setAttribute("placeholder", ph[k]); });
    signupForm(); watchCR(); everywhere(); wvBoot(); calFix(); setTimeout(calFix, 800); solidIcons(); setTimeout(solidIcons, 300); nav(); faqs(); nextUp(); dayPhotos(); lighten(); setTimeout(dayPhotos, 1200); }
  if (document.readyState === "complete") boot(); else addEventListener("load", boot);
})();
