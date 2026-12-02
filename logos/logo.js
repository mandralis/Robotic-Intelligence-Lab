/* Which logo (and, for previews, which lab name) the lab site shows.
 *
 * LOGO: the mark next to the lab name. To change it for good, set it to another
 * file name in this folder (without ".svg"): graph-m, lift, loop, fusion,
 * experience, diamond, formation, mesh, branch, lar-step, lar-valley, lar-spiral,
 * ril-arm, ril-net, ril-ri, m-arms, m-arms-base, m-arms-grip, m-arms-full,
 * m-serial, m-serial-light, m-reach, m-span, 3d, 3d-r, 3d-spring, 3d-fly, 3d-hop, 3d-r5, 3d-r4 (renders in logos/3d/).
 *
 * BRANDS: the lab names the site can switch between. To switch the whole site
 * for good, run   python3 brand.py ril   (or lar-lab, lar-group, mandralis)
 * in the site folder; it rewrites every page and sets LOGO below.
 *
 * To try things without editing anything, add to the address:
 *   ?logo=NAME            e.g. http://localhost:4000/?logo=lar-spiral
 *   ?brand=NAME           e.g. http://localhost:4000/?brand=ril
 * Both stick while you click around (this browser tab only).
 * ?logo=reset and ?brand=reset go back to what the pages say.
 */
(function () {
  "use strict";
  var LOGO = "balloon/final/jet-soft/ril-mark-header-on-page.png";

  // brands:start  (read by brand.py; keep it valid JSON)
  var BRANDS = {
    "mandralis": { "name": "Mandralis Lab", "kind": "robotics group", "logo": "graph-m" },
    "lar-lab":   { "name": "Learning and Adaptive Robotics Lab", "kind": "research group", "logo": "lar-step" },
    "lar-group": { "name": "Learning and Adaptive Robotics Group", "kind": "research group", "logo": "lar-step" },
    "ril":       { "name": "Robotic Intelligence Lab", "kind": "robotics group", "logo": "ril-arm" }
  };
  // brands:end

  function param(key, store) {
    try {
      var q = new URLSearchParams(location.search).get(key);
      if (q === "reset") sessionStorage.removeItem(store);
      else if (q) sessionStorage.setItem(store, q);
      return sessionStorage.getItem(store);
    } catch (e) { return null; }
  }

  // which brand the pages were written for: the name in the header
  var nameEl = document.querySelector(".brand-name");
  var current = null;
  Object.keys(BRANDS).forEach(function (k) {
    if (nameEl && (nameEl.getAttribute("data-name") || nameEl.textContent.trim()) === BRANDS[k].name) current = k;
  });

  // ?brand= preview: swap the name in the page text, title and description
  var want = param("brand", "lab-brand");
  var preview = want && BRANDS[want] && current && want !== current ? BRANDS[want] : null;
  if (preview) {
    var from = BRANDS[current];
    var pairs = [
      ["The " + from.name + " is a " + from.kind, "The " + preview.name + " is a " + preview.kind],
      [from.name, preview.name]
    ];
    var swap = function (s) {
      pairs.forEach(function (p) { s = s.split(p[0]).join(p[1]); });
      return s;
    };
    var walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (var n = walk.nextNode(); n; n = walk.nextNode()) {
      if (n.nodeValue.indexOf(from.name) !== -1) n.nodeValue = swap(n.nodeValue);
    }
    document.title = swap(document.title);
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = swap(meta.content);
    document.documentElement.classList.add("brand-" + want);
  }

  var pick = param("logo", "lab-logo") || (preview ? preview.logo : LOGO);
  var base = document.currentScript ? document.currentScript.src.replace(/logo\.js.*$/, "") : "logos/";
  document.querySelectorAll(".brand-mark").forEach(function (img) {
    // rendered marks (PNG) live in logos/3d/; anything with an extension or a folder is used as given
    var RENDERED = { "3d": "3d/ril-arm-3d.png", "3d-r": "3d/ril-arm-3d-r.png", "3d-spring": "3d/ril-arm-3d-spring.png",
                     "3d-fly": "3d/ril-arm-3d-fly.png", "3d-hop": "3d/ril-arm-3d-hop.png",
                     "3d-r5": "3d/ril-arm-3d-r5.png", "3d-r4": "3d/ril-arm-3d-r4.png" };
    var file = RENDERED[pick] || (/[\/.]/.test(pick) ? pick : pick + ".svg");
    img.src = base + file;
  });

  // robin:start  RobIn previews (try-out only; delete this block and the robin*.svg files to remove)
  //   Lettering ideas (arm mark unless noted):
  //   ?robin=a  "Rob" and "In" picked out in the full name
  //   ?robin=b  "RobIn" as the name, full name beneath
  //   ?robin=f  "RobIn" in two colours: Rob in black, In in rust
  //   ?robin=g  an R drawn as a robot arm, "RobIn" beside it
  //   ?robin=h  the I of "RobIn" drawn as one arm link: a joint on top, the rust end-effector at its foot
  //   ?robin=i  full name as now; "RobIn" as a quiet nickname next to University of Cambridge
  //   "RobIn Lab" (In in rust), University of Cambridge right below; the full name spelled out
  //   in the home-page intro and the footer, and also:
  //   ?robin=j  at the right-hand end of the header
  //   ?robin=k  at the right-hand end of the menu line
  //   ?robin=l  nowhere else
  //   Bird logos (kept for later):
  //   ?robin=c  robin mark; full name as now
  //   ?robin=d  robin mark; "RobIn" as the name
  //   ?robin=e  graph robin; "Rob" and "In" picked out
  //   ?robin=reset  back to the normal header
  (function () {
    var STYLES = {
      a: { logo: null,         word: "letters" },
      b: { logo: null,         word: "robin" },
      c: { logo: "robin",      word: null },
      d: { logo: "robin",      word: "robin" },
      e: { logo: "robin-node", word: "letters" },
      f: { logo: null,         word: "two-tone" },
      g: { logo: "robin-r",    word: "robin" },
      h: { logo: null,         word: "link-i" },
      i: { logo: null,         word: "nickname" },
      j: { logo: null,         word: "robin-lab", full: "header" },
      k: { logo: null,         word: "robin-lab", full: "menu" },
      l: { logo: null,         word: "robin-lab", full: null }
    };
    var v = param("robin", "lab-robin"), s = v && STYLES[v];
    if (!s) return;
    var css = document.createElement("style");
    css.textContent =
      ".brand-name .rb-dim{color:#a8a297;font-weight:500}" +
      ".brand-name .rb-in{color:var(--warm)}" +
      ".brand-name .rb-li{display:inline-block;height:.82em;width:auto;margin:0 .04em 0 .06em;vertical-align:-.1em;overflow:visible}" +
      ".brand-sub .rb-full{color:var(--ink);font-weight:500;letter-spacing:.01em}" +
      ".brand-sub .rb-sep{color:var(--rule);margin:0 .5em}" +
      ".rb-aside{color:var(--muted);font-size:15.5px;letter-spacing:.01em;white-space:nowrap}" +
      ".rb-aside b{color:var(--ink);font-weight:600}" +
      ".robin-full-header .brand-row{display:flex;align-items:flex-end;justify-content:space-between;gap:24px}" +
      ".robin-full-header .brand-row .rb-aside{padding-bottom:3px}" +
      ".robin-full-menu .nav{align-items:baseline}" +
      ".robin-full-menu .nav .rb-aside{margin-left:auto;padding:4px 0 14px;font-size:14.5px}" +
      ".site-footer .rb-foot-full{margin:2px 0 0;font-size:14.5px;color:var(--muted)}" +
      "@media (max-width:760px){.rb-aside{display:none}}";
    document.head.appendChild(css);
    var FULL = "Robotic Intelligence Lab";
    var LINK_I = '<svg class="rb-li" viewBox="-5 -4.6 10 33.4" aria-hidden="true"><line x1="0" y1="0" x2="0" y2="23" stroke="currentColor" stroke-width="3.6"/><circle cx="0" cy="0" r="3.2" fill="var(--bg)" stroke="currentColor" stroke-width="2.6"/><circle cx="0" cy="24.2" r="4.4" fill="var(--warm)"/></svg>';
    var NAME = {
      letters: '<span>Rob</span><span class="rb-dim">otic</span> <span>In</span><span class="rb-dim">telligence</span> Lab',
      robin: "RobIn",
      "two-tone": 'Rob<span class="rb-in">In</span>',
      "link-i": 'Rob<span class="rb-i" aria-label="I">' + LINK_I + '</span>n',
      "robin-lab": 'Rob<span class="rb-in">In</span> Lab'
    };
    var shortName = s.word === "robin" || s.word === "two-tone" || s.word === "link-i";
    document.querySelectorAll(".brand").forEach(function (b) {
      var name = b.querySelector(".brand-name"), sub = b.querySelector(".brand-sub");
      if (!name || (name.getAttribute("data-name") || name.textContent.trim()) !== FULL) return;
      if (NAME[s.word]) name.innerHTML = NAME[s.word];
      if (sub && shortName) sub.innerHTML = '<span class="rb-full">' + FULL + '</span><span class="rb-sep">|</span>' + sub.textContent.trim();
      if (sub && s.word === "nickname") sub.innerHTML = sub.textContent.trim() + '<span class="rb-sep">|</span><span class="rb-full">RobIn</span>';
    });
    if (shortName) document.title = document.title.replace(FULL, "RobIn \u00b7 " + FULL);
    if (s.word === "robin-lab") {
      var aside = '<span class="rb-aside"><b>Rob</b>otic <b>In</b>telligence Lab</span>';
      if (s.full === "header") document.querySelectorAll(".brand-row").forEach(function (r) { r.insertAdjacentHTML("beforeend", aside); });
      if (s.full === "menu") document.querySelectorAll(".navbar .nav").forEach(function (n) { n.insertAdjacentHTML("beforeend", aside); });
      if (s.full) document.documentElement.classList.add("robin-full-" + s.full);
      document.querySelectorAll(".lede").forEach(function (p) {
        p.innerHTML = p.innerHTML.replace("The " + FULL + " is", "The " + FULL + " (RobIn Lab) is");
      });
      document.querySelectorAll(".site-footer .lab").forEach(function (f) {
        if ((f.getAttribute("data-name") || f.textContent.trim()) !== FULL) return;
        f.innerHTML = 'Rob<span style="color:var(--warm)">In</span> Lab';
        f.insertAdjacentHTML("afterend", '<p class="rb-foot-full">' + FULL + '</p>');
      });
      document.title = document.title.replace(FULL, "RobIn Lab \u00b7 " + FULL);
    }
    if (s.logo) {
      document.querySelectorAll(".brand-mark").forEach(function (img) { img.src = base + s.logo + ".svg"; });
      if (s.logo === "robin") document.querySelectorAll('link[rel="icon"][type="image/svg+xml"]').forEach(function (l) {
        l.href = base + "favicon-robin.svg";
      });
    }
  })();
  // robin:end

  // nav:start  menu-band previews: ?nav=column | pill | bleed | tab   (?nav=reset: full-width band)
  (function () {
    var NAV = { column: 1, pill: 1, bleed: 1, tab: 1 };
    var v = param("nav", "lab-nav");
    if (v && NAV[v]) document.documentElement.classList.add("nav-" + v);
  })();
  // nav:end
})();
