/* 硫酸纸刊物档案袋，配 css/glass-folder.css。
   纯 CSS 刊物色板背板 + 半透明描图纸前板 + 目录索引纸卡（零 Canvas、零 FBM 主线程计算）。
   没有 JS 时退化为一串普通链接。 */
(function () {
  "use strict";

  var W = 340, H = 272, HEADROOM = 54, FRONT_H = H - 74, MAX_VISIBLE = 4;
  var BACK_PATH = "M0 34A8 8 0 0 1 8 26L158 26C172 26 176 0 190 0L332 0A8 8 0 0 1 340 8L340 264A8 8 0 0 1 332 272L8 272A8 8 0 0 1 0 264Z";
  var FRONT_PATH = "M0 8A8 8 0 0 1 8 0L124 0C138 0 142 22 156 22L332 22A8 8 0 0 1 340 30L340 " + (FRONT_H - 8) +
    "A8 8 0 0 1 332 " + FRONT_H + "L8 " + FRONT_H + "A8 8 0 0 1 0 " + (FRONT_H - 8) + "Z";
  var SVG = "http://www.w3.org/2000/svg", uid = 0;
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return h >>> 0;
  }

  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }

  function svgRim(cls, h, path, defs, parent) {
    var s = document.createElementNS(SVG, "svg");
    s.setAttribute("class", "gf-rim " + cls);
    s.setAttribute("viewBox", "0 0 " + W + " " + h);
    s.setAttribute("aria-hidden", "true");
    if (defs) s.innerHTML = defs;
    var p = document.createElementNS(SVG, "path");
    p.setAttribute("d", path);
    s.appendChild(p);
    parent.appendChild(s);
    return { svg: s, path: p };
  }

  function mount(root) {
    var d = root.dataset, id = ++uid;
    var files = Array.prototype.map.call(root.querySelectorAll(":scope > a"), function (a) {
      return {
        name: a.textContent.trim(),
        href: a.getAttribute("href"),
        no: a.dataset.no || "",
        meta: a.dataset.meta || "",
        excerpt: a.dataset.excerpt || ""
      };
    });
    var label = d.label || "";
    var metaText = d.meta || files.length + " 篇";
    var tone = d.tone || "t-paper";
    var secNo = d.no || "";

    var box = root.parentElement, cs = getComputedStyle(box);
    var room = cs.display === "grid"
      ? parseFloat(cs.gridTemplateColumns)
      : box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var width = Math.min(+d.width || 300, room > 0 ? room : 300);
    var k = width / W;

    root.textContent = "";
    root.classList.add("gf-root");
    root.dataset.tone = tone;
    root.style.width = width + "px";
    root.style.height = (H + HEADROOM) * k + "px";

    var stage = el("div", "gf-stage", root);
    stage.style.transform = "translateY(" + HEADROOM * k + "px) scale(" + k + ")";
    var tilt = el("div", "gf-tilt", stage);
    el("div", "gf-shadow", tilt).setAttribute("aria-hidden", "true");

    var back = el("div", "gf-back", tilt);
    back.style.clipPath = "path('" + BACK_PATH + "')";
    back.setAttribute("aria-hidden", "true");
    if (secNo) back.dataset.no = secNo;
    svgRim("gf-back-rim", H, BACK_PATH, "", tilt);

    var front = el("div", "gf-front", tilt);
    front.style.clipPath = "path('" + FRONT_PATH + "')";
    el("div", "gf-tint", front).setAttribute("aria-hidden", "true");
    el("div", "gf-spec", front).setAttribute("aria-hidden", "true");
    var rim = svgRim(
      "gf-front-rim",
      FRONT_H,
      FRONT_PATH,
      '<defs><linearGradient id="gf-rim-' + id + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#ffffff" stop-opacity=".92"/>' +
        '<stop offset=".4" stop-color="#272720" stop-opacity=".16"/>' +
        '<stop offset="1" stop-color="#272720" stop-opacity=".22"/>' +
      '</linearGradient></defs>',
      front
    );
    rim.path.setAttribute("stroke", "url(#gf-rim-" + id + ")");

    var hit = el("button", "gf-hit", front);
    hit.type = "button";
    var lab = el("div", "gf-label", front);
    el("span", "gf-title", lab).textContent = label;
    el("span", "gf-meta", lab).textContent = metaText;

    // 目录索引纸卡：最新的放最前，标题与年月顶置确保叠放时不互相遮挡
    var pile = el("div", "gf-files", tilt);
    pile.setAttribute("role", "list");
    pile.setAttribute("aria-label", label + " 里的文章");
    var visible = files.slice(0, MAX_VISIBLE).reverse();
    visible.forEach(function (f, v) {
      var slot = visible.length <= 1 ? 0 : (v / (visible.length - 1)) * 2 - 1;
      var jitter = rng(hashString(f.name) + v);
      var a = el("a", "gf-sheet", pile);
      a.href = f.href;
      a.setAttribute("role", "listitem");
      a.style.setProperty("--gf-slot", slot);
      a.style.setProperty("--gf-depth", visible.length - 1 - v);
      a.style.setProperty("--gf-jx", ((jitter() - 0.5) * 8).toFixed(2) + "px");
      a.style.setProperty("--gf-jr", ((jitter() - 0.5) * 2.6).toFixed(2) + "deg");
      a.style.zIndex = v + 1;

      var head = el("span", "gf-sheet-head", a);
      el("span", "gf-sheet-name", head).textContent = f.name;
      var metaBits = [];
      if (f.no) metaBits.push("NO." + f.no);
      if (f.meta) metaBits.push(f.meta);
      if (metaBits.length) el("span", "gf-sheet-meta", head).textContent = metaBits.join(" · ");

      if (f.excerpt) {
        var body = el("span", "gf-sheet-body", a);
        el("span", "gf-sheet-excerpt", body).textContent = f.excerpt;
      }
    });

    if (d.href) {
      var key = el("a", "gf-key", tilt);
      key.href = d.href;
      key.setAttribute("aria-label", d.key || "打开 " + label);
      key.title = d.key || "";
      key.innerHTML = '<svg class="gf-glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    }

    function setOpen(open) {
      root.toggleAttribute("data-open", open);
      pile.toggleAttribute("inert", !open);
      hit.setAttribute("aria-expanded", String(open));
      hit.setAttribute("aria-label", (open ? "合上 " : "打开 ") + label + "，" + metaText);
    }
    setOpen(false);

    hit.addEventListener("click", function () { setOpen(!root.hasAttribute("data-open")); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && root.hasAttribute("data-open")) { setOpen(false); hit.focus(); }
    });
    document.addEventListener("pointerdown", function (e) {
      if (root.hasAttribute("data-open") && !root.contains(e.target)) setOpen(false);
    });

    // 仅桌面端在未开启减弱动效时响应轻量视差
    if (!reducedMotion) {
      var raf = 0, px = 0, py = 0;
      var write = function () {
        raf = 0;
        root.style.setProperty("--gf-px", px.toFixed(3));
        root.style.setProperty("--gf-py", py.toFixed(3));
      };
      root.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") return;
        var r = root.getBoundingClientRect();
        px = ((e.clientX - r.left) / r.width) * 2 - 1;
        py = ((e.clientY - r.top) / r.height) * 2 - 1;
        if (!raf) raf = requestAnimationFrame(write);
      });
      root.addEventListener("pointerleave", function () {
        px = 0; py = 0;
        if (!raf) raf = requestAnimationFrame(write);
      });
    }

    if (d.autoopen) {
      if (reducedMotion) {
        setOpen(true);
      } else {
        requestAnimationFrame(function () {
          setTimeout(function () { setOpen(true); }, +d.autoopen || 240);
        });
      }
    }
  }

  document.querySelectorAll(".gfolder").forEach(mount);
})();
