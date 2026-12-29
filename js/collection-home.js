/* ==========================================================================
   MATSURI — DATA-DRIVEN COLLECTION RENDERER (2026 AW, 2027 S/S, ...)
   Reads meta/capsules/plates from #cl-data JSON injected by collection-view.ejs
   ========================================================================== */

(() => {
  "use strict";

  const SVG_FLOURISH_H = `
    <svg class="l01-flourish" viewBox="0 0 640 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M210 74 C 145 92, 26 156, 8 134 C -8 114, 72 58, 165 44 C 242 32, 272 78, 326 62 C 378 46, 392 8, 360 12 C 328 16, 304 82, 344 96 C 392 112, 434 62, 518 60 C 566 59, 608 61, 636 62"
        stroke="#6B6A64" stroke-width="1.35" stroke-linecap="round" opacity="0.88"/>
      <path d="M168 43 C 234 31, 262 64, 294 64" stroke="#85847C" stroke-width="0.9" stroke-linecap="round" opacity="0.65"/>
    </svg>
  `;

  const SVG_FLOURISH_V = `
    <svg class="l07-flourish" viewBox="0 0 130 290" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M44 6 C 43 44, 40 78, 48 112 C 56 146, 22 140, 26 116 C 30 92, 68 96, 62 146 C 56 196, 114 236, 98 272 C 84 300, 42 252, 48 214 C 52 186, 66 176, 82 178"
        stroke="#6D6C65" stroke-width="1.25" stroke-linecap="round" opacity="0.86"/>
    </svg>
  `;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isExternalUrl(url) {
    return /^https?:\/\//i.test(String(url || ""));
  }

  function renderLinkAttr(url) {
    return isExternalUrl(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
  }

  /* Mobile header drawer fallback */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");
  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = mobileNavDrawer.hidden;
      mobileNavDrawer.hidden = !open;
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNavDrawer.addEventListener("click", (e) => {
      if (e.target.closest("a, [data-cl-nav]")) {
        mobileNavDrawer.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  const shellEl = document.getElementById("cl-shell");
  const dataEl = document.getElementById("cl-data");
  if (!shellEl || !dataEl) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || "{}");
  } catch {
    return;
  }

  const META = payload.meta || {};
  const CAPSULES = Array.isArray(payload.capsules) ? payload.capsules : [];
  const CAPSULE_MAP = new Map(CAPSULES.map((c) => [c.id, c]));
  const PLATES = Array.isArray(payload.plates) ? payload.plates : [];
  if (!PLATES.length) return;

  const state = {
    collectionMode: "spreads",
    plateFinish: "editorial",
    lang: "zh",
    lightboxIdx: -1,
    lightboxZoom: false,
  };
  let lookbookRendered = false;

  /* DOM refs */
  const collectionOpenerEl = document.getElementById("collection-opener");
  const collectionOpenerBtn = document.getElementById("collection-opener-btn");
  const capsuleStripEl = document.getElementById("capsule-strip");
  const spreadsEl = document.getElementById("spreads-container");
  const lookbookEl = document.getElementById("lookbook-container");

  const lightboxEl = document.getElementById("cl-lightbox");
  const lightboxFigure = lightboxEl.querySelector(".cl-lightbox-figure");
  const lightboxImg = document.getElementById("cl-lightbox-img");
  const lightboxFinishBtn = document.getElementById("cl-lightbox-finish-btn");
  const lightboxZoomBtn = document.getElementById("cl-lightbox-zoom-btn");
  const lightboxCounter = document.getElementById("cl-lightbox-counter");
  const lightboxTitle = document.getElementById("cl-lightbox-title");
  const lightboxColophon = document.getElementById("cl-lightbox-colophon");
  const lightboxLine = document.getElementById("cl-lightbox-line");

  function getPlateSrc(plate) {
    return state.plateFinish === "editorial" && plate.srcEnhanced ? plate.srcEnhanced : plate.src;
  }

  function getPlateMedium(plate) {
    const isZh = state.lang === "zh";
    if (state.plateFinish === "editorial" && plate.srcEnhanced && plate.mediumEnhanced) {
      return isZh && plate.mediumEnhancedZh ? plate.mediumEnhancedZh : plate.mediumEnhanced;
    }
    return isZh && plate.mediumZh ? plate.mediumZh : (plate.mediumEn || plate.medium || "");
  }

  function getPlateCopy(plate) {
    const isZh = state.lang === "zh";
    return {
      title: isZh && plate.titleZh ? plate.titleZh : (plate.title || plate.titleZh || ""),
      titleLines: isZh && plate.titleLinesZh ? plate.titleLinesZh : (plate.titleLines || [plate.title || ""]),
      sub: isZh ? (plate.subEnForZh || plate.zh || "") : (plate.zh || ""),
      tag: isZh && plate.tagZh ? plate.tagZh : (plate.tag || ""),
      platform: isZh ? (plate.platformZh || plate.platformEn || "") : (plate.platformEn || plate.platformZh || ""),
      status: isZh ? (plate.statusZh || plate.statusEn || "") : (plate.statusEn || plate.statusZh || ""),
      edition: isZh && plate.editionZh ? plate.editionZh : (plate.edition || plate.editionZh || ""),
      line: isZh && plate.lineZh ? plate.lineZh : (plate.line || ""),
      lineLead: isZh && plate.lineLeadZh ? plate.lineLeadZh : (plate.lineLead || ""),
      lineTail: isZh && plate.lineTailZh ? plate.lineTailZh : (plate.lineTail || ""),
      triplets: isZh && plate.tripletsZh ? plate.tripletsZh : (plate.triplets || ["", "", ""]),
      desc: isZh ? (plate.descZh || "") : (plate.descEn || ""),
      descEm: isZh ? (plate.descEmZh || "") : (plate.descEmEn || ""),
    };
  }

  function renderDescHTML(text, emphasis) {
    if (!text) return "";
    if (!emphasis || !text.includes(emphasis)) return `<p class="folio-desc">${esc(text)}</p>`;
    const idx = text.indexOf(emphasis);
    const before = text.slice(0, idx);
    const after = text.slice(idx + emphasis.length);
    return `<p class="folio-desc">${esc(before)}<strong class="folio-desc-em">${esc(emphasis)}</strong>${esc(after)}</p>`;
  }

  function getPlateContainBg(plate) {
    if (state.plateFinish === "editorial" && plate.srcEnhanced && plate.containBgEnhanced) {
      return plate.containBgEnhanced;
    }
    return plate.containBg || "";
  }

  function renderZineSheetHTML(plate, layoutId, opts = {}) {
    const isZh = state.lang === "zh";
    const copy = getPlateCopy(plate);
    const useContain = Boolean(plate.contain) && [2, 3, 4, 5, 6, 8, 9].includes(layoutId);
    const usePhone = Boolean(plate.phone) && [3, 5, 6, 9].includes(layoutId);
    const containBg = useContain ? getPlateContainBg(plate) : "";
    const cls = `zine-sheet layout-${String(layoutId).padStart(2, "0")}${isZh ? " is-zh" : ""}${useContain ? " is-contain" : ""}${usePhone ? " is-phone" : ""}${opts.clickable ? " zine-sheet-trigger" : ""}`;
    const styleAttr = containBg ? `style="--contain-bg:${esc(containBg)}"` : "";
    const loadingAttr = opts.eager ? "eager" : "lazy";
    const img = `<img class="zine-photo" src="${esc(getPlateSrc(plate))}" alt="${esc(copy.title)}" loading="${loadingAttr}" decoding="async" />`;
    const stackedTitle = copy.titleLines.map(esc).join("<br/>");
    const attr = opts.clickable ? `data-inspect="${plate.id}" tabindex="0" role="button" aria-label="Inspect ${esc(copy.title)}"` : "";

    let inner = "";
    switch (layoutId) {
      case 1:
        inner = `
          <div class="l01-photo">${img}</div>
          ${SVG_FLOURISH_H}
          <span class="l01-year">${esc(plate.date)}</span>
          <h2 class="l01-title">${esc(copy.title)}</h2>
          <p class="l01-caption">${esc(copy.line)}</p>
        `;
        break;
      case 2:
        inner = `
          <div class="l02-photo">${img}</div>
          <h2 class="l02-title">${esc(copy.title)}</h2>
          <span class="l02-year">${esc(plate.date)}</span>
          <p class="l02-caption">${esc(copy.line)}</p>
        `;
        break;
      case 3:
        inner = `
          <div class="l03-photo">${img}</div>
          <div class="l03-band">
            <h2 class="l03-title"><span>${esc(copy.title)}</span><span class="l03-reg">®</span></h2>
            <div class="l03-bottom">
              <p class="l03-caption">${esc(copy.line)}</p>
              <span class="l03-year">${esc(plate.date)}</span>
            </div>
          </div>
        `;
        break;
      case 4:
        inner = `
          <div class="l04-photo">${img}<div class="l04-scrim"></div></div>
          <h2 class="l04-title">${stackedTitle}</h2>
          <p class="l04-lead">${esc(copy.lineLead)}</p>
          <span class="l04-year">${esc(plate.date)}</span>
          <p class="l04-tail">${esc(copy.lineTail)}</p>
          <span class="l04-dot" aria-hidden="true"></span>
        `;
        break;
      case 5:
        inner = `
          <h2 class="l05-title"><span>${esc(copy.title)}</span><span class="l05-reg">®</span></h2>
          <div class="l05-photo">${img}</div>
          <span class="l05-year">${esc(plate.date)}</span>
          <p class="l05-caption">${esc(copy.line)}</p>
        `;
        break;
      case 6:
        inner = `
          <div class="l06-top-strip">
            <span>${esc(copy.triplets[0])}</span>
            <span>${esc(copy.triplets[1])}</span>
            <span>${esc(copy.triplets[2])}</span>
          </div>
          <h2 class="l06-title">${esc(copy.title)}</h2>
          <p class="l06-caption">${esc(copy.line)}</p>
          <div class="l06-notch" aria-hidden="true"></div>
          <div class="l06-photo">${img}</div>
        `;
        break;
      case 7:
        inner = `
          <span class="l07-year">${esc(plate.date)}</span>
          <h2 class="l07-title">${stackedTitle}</h2>
          <div class="l07-swatch" aria-hidden="true"></div>
          <div class="l07-photo">${img}</div>
          <p class="l07-caption">${esc(copy.line)}</p>
          ${SVG_FLOURISH_V}
        `;
        break;
      case 8:
        inner = `
          <p class="l08-stanza">${esc(copy.lineLead)}<br/>${esc(copy.lineTail)}</p>
          ${plate.qrSrc ? `<a class="l08-qr" href="${esc(plate.repoUrl || "#")}"${renderLinkAttr(plate.repoUrl)} aria-label="${esc(plate.qrAlt || copy.title)}"><img src="${esc(plate.qrSrc)}" alt="${esc(plate.qrAlt || "QR Code")}" loading="lazy" decoding="async" /></a>` : ""}
          <span class="l08-year">${esc(plate.date)}</span>
          <div class="l08-photo">${img}</div>
        `;
        break;
      case 9:
        inner = `
          <span class="l09-year">${esc(plate.date)}</span>
          <span class="l09-dot-tr" aria-hidden="true"></span>
          <span class="l09-dot-bl" aria-hidden="true"></span>
          <h2 class="l09-title">${stackedTitle}</h2>
          <div class="l09-photo">${img}</div>
          <p class="l09-lead">${esc(copy.lineLead)}</p>
          <p class="l09-tail">${esc(copy.lineTail)}</p>
        `;
        break;
      case 10:
      default:
        inner = `
          ${plate.isOpening ? "" : `<h2 class="l10-title">${stackedTitle}</h2>`}
          <p class="l10-lead">${esc(copy.lineLead)}</p>
          <div class="l10-photo">${img}</div>
          <span class="l10-year">${esc(plate.date)}</span>
          <span class="l10-tail">${esc(copy.lineTail)}</span>
        `;
        break;
    }

    return `<article class="${cls}" ${styleAttr} ${attr}>${inner}</article>`;
  }

  function renderCapsuleBand(cap) {
    const isZh = state.lang === "zh";
    const axis = isZh ? (cap.axisZh || cap.axisEn) : (cap.axisEn || cap.axisZh);
    const name = isZh ? (cap.nameZh || cap.nameEn) : (cap.nameEn || cap.nameZh);
    const subName = isZh && cap.nameEn && cap.nameEn !== name ? `<small>${esc(cap.nameEn)}</small>` : "";
    const tagline = isZh ? (cap.taglineZh || cap.taglineEn) : (cap.taglineEn || cap.taglineZh);
    const platform = isZh ? (cap.platformZh || cap.platformEn) : (cap.platformEn || cap.platformZh);
    const status = isZh ? (cap.statusZh || cap.statusEn) : (cap.statusEn || cap.statusZh);
    const actionLabel = isZh ? (cap.actionLabelZh || cap.actionLabelEn) : (cap.actionLabelEn || cap.actionLabelZh);
    const actionHTML = cap.actionUrl && actionLabel
      ? `<a class="text-action" href="${esc(cap.actionUrl)}"${renderLinkAttr(cap.actionUrl)}>${esc(actionLabel)} ↗</a>`
      : "";

    return `
      <header class="capsule-band" id="capsule-${esc(cap.id)}">
        <div class="capsule-band-inner">
          <div>
            <div class="capsule-band-kicker"><b>${esc(cap.no)}</b><span>CAPSULE · ${esc(axis)}</span></div>
            <h2 class="capsule-band-title">${esc(name)}${subName}</h2>
            <p class="capsule-band-desc">${esc(tagline)}</p>
          </div>
          <div class="capsule-band-meta">
            <div class="capsule-band-tags">
              ${platform ? `<span>${esc(platform)}</span>` : ""}
              ${status ? `<span>${esc(status)}</span>` : ""}
            </div>
            ${actionHTML}
          </div>
        </div>
      </header>
    `;
  }

  function renderColophon(plate, copy) {
    const isZh = state.lang === "zh";
    const editionHTML = plate.repoUrl
      ? `<a class="folio-source-link" href="${esc(plate.repoUrl)}"${renderLinkAttr(plate.repoUrl)}>${esc(copy.edition)}<span class="folio-source-arrow" aria-hidden="true">↗</span></a>`
      : esc(copy.edition);

    if (META.colophonMode === "app") {
      return `
        <dl class="folio-colophon">
          <dt>${isZh ? "类别" : "STUDY"}</dt><dd>${esc(copy.tag)}</dd>
          <dt>${isZh ? "平台" : "PLATFORM"}</dt><dd>${esc(copy.platform)}</dd>
          <dt>${isZh ? "发售" : "RELEASE"}</dt><dd>${esc(copy.status)}</dd>
          <dt>${isZh ? "入口" : "LINK"}</dt><dd>${editionHTML}</dd>
        </dl>
      `;
    }

    return `
      <dl class="folio-colophon">
        <dt>${isZh ? "类别" : "STUDY"}</dt><dd>${esc(copy.tag)}</dd>
        <dt>${isZh ? "工艺" : "PROCESS"}</dt><dd>${esc(getPlateMedium(plate))}</dd>
        <dt>${isZh ? "来源" : "EDITION"}</dt><dd>${editionHTML}</dd>
        <dt>${isZh ? "创建日期" : "CREATED"}</dt><dd>${esc(plate.date)}</dd>
      </dl>
    `;
  }

  function applyChromeLang() {
    const isZh = state.lang === "zh";
    document.body.classList.toggle("is-zh", isZh);
    document.documentElement.lang = isZh ? "zh-CN" : "en";
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el && text) el.textContent = text;
    };
    setText("collection-eyebrow", isZh ? META.eyebrowZh : META.eyebrowEn);
    setText("collection-sub", isZh ? META.subZh : META.subEn);
    setText("label-issue", isZh ? "刊期:" : "ISSUE:");
    setText("label-view", isZh ? "视图:" : "VIEW:");
    setText("btn-view-spreads", isZh ? "画册跨页" : "ZINE SPREADS");
    setText("btn-view-lookbook", isZh ? "索引网格" : "LOOKBOOK GRID");
    setText("opener-eyebrow", isZh ? META.openerEyebrowZh : META.openerEyebrowEn);
    setText("opener-title", isZh ? META.openerTitleZh : META.openerTitleEn);
    setText("opener-sub", isZh ? META.openerSubZh : META.openerSubEn);
    setText("opener-cue", isZh ? META.openerCueZh : META.openerCueEn);
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function renderSpreads() {
    const isZh = state.lang === "zh";
    let lastCapsule = "";
    spreadsEl.innerHTML = PLATES.map((plate, i) => {
      let bandHTML = "";
      if (plate.capsule && plate.capsule !== lastCapsule && CAPSULE_MAP.has(plate.capsule)) {
        lastCapsule = plate.capsule;
        bandHTML = renderCapsuleBand(CAPSULE_MAP.get(plate.capsule));
      }

      const copy = getPlateCopy(plate);
      const darkSpread = plate.defaultLayout === 5 || plate.defaultLayout === 4;
      const folioIndex = isZh ? (plate.formZh || "作品") : (plate.formEn || "WORK");
      const statementHTML = plate.isOpening
        ? `<p class="folio-statement">${esc(copy.line)}</p>`
        : "";
      const descHTML = renderDescHTML(copy.desc, copy.descEm);

      return `${bandHTML}
        <section class="spread-row${darkSpread ? " is-dark-spread" : ""}${plate.isOpening ? " is-opening-spread" : ""}" id="plate-${plate.num}">
          <div class="spread-inner">
            <aside class="folio-margin">
              <div class="folio-index">${esc(folioIndex)}</div>
              <div class="folio-title-block">
                <h3 class="folio-title">${esc(copy.title)}</h3>
                <p class="folio-zh">${esc(copy.sub)}</p>
              </div>
              ${statementHTML}
              ${descHTML}
              ${renderColophon(plate, copy)}
              <div class="folio-actions">
                <button class="text-action" data-inspect="${plate.id}" type="button">${isZh ? "放大审阅原图 +" : "INSPECT PLATE +"}</button>
              </div>
            </aside>
            <div class="spread-sheet-wrap">
              ${renderZineSheetHTML(plate, plate.defaultLayout, { clickable: true, eager: i === 0 })}
            </div>
          </div>
        </section>
      `;
    }).join("");
  }

  function renderLookbook() {
    lookbookRendered = true;
    lookbookEl.innerHTML = PLATES.map((plate) => {
      const copy = getPlateCopy(plate);
      const isPhone = Boolean(plate.phone);
      const styleAttr = isPhone && plate.containBg ? ` style="--contain-bg:${esc(plate.containBg)}"` : "";
      return `
      <button class="lookbook-item${isPhone ? " is-phone" : ""}"${styleAttr} data-inspect="${plate.id}" type="button" aria-label="Inspect ${esc(copy.title)}">
        <img src="${esc(getPlateSrc(plate))}" alt="${esc(copy.title)}" loading="lazy" decoding="async" />
        <span class="lookbook-label">${esc(copy.title)}</span>
        <span class="lookbook-num">${esc(plate.num)}</span>
      </button>
    `;
    }).join("");
  }

  function setCollectionMode(mode, skipHash = false) {
    state.collectionMode = mode === "lookbook" ? "lookbook" : "spreads";
    if (state.collectionMode === "lookbook" && !lookbookRendered) renderLookbook();
    if (collectionOpenerEl) collectionOpenerEl.hidden = state.collectionMode !== "spreads";
    if (capsuleStripEl) capsuleStripEl.hidden = state.collectionMode !== "spreads";
    spreadsEl.hidden = state.collectionMode !== "spreads";
    lookbookEl.hidden = state.collectionMode !== "lookbook";
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      const active = btn.dataset.mode === state.collectionMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    if (!skipHash) {
      history.replaceState(null, "", state.collectionMode === "lookbook" ? "#collection/lookbook" : location.pathname);
    }
  }

  function setPlateFinish(finish) {
    state.plateFinish = finish === "raw" ? "raw" : "editorial";
    document.querySelectorAll("[data-finish]").forEach((btn) => {
      const active = btn.dataset.finish === state.plateFinish;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    renderSpreads();
    if (lookbookRendered) renderLookbook();
    if (!lightboxEl.hidden && state.lightboxIdx >= 0) updateLightbox();
  }

  function setLang(lang) {
    state.lang = lang === "en" ? "en" : "zh";
    applyChromeLang();
    renderSpreads();
    if (lookbookRendered) renderLookbook();
    if (!lightboxEl.hidden && state.lightboxIdx >= 0) updateLightbox();
  }

  function setLightboxZoom(zoomed) {
    state.lightboxZoom = Boolean(zoomed);
    lightboxFigure.classList.toggle("is-zoomed", state.lightboxZoom);
    lightboxZoomBtn.textContent = state.lightboxZoom ? "ZOOM 1×" : "ZOOM 2×";
    lightboxZoomBtn.setAttribute("aria-pressed", String(state.lightboxZoom));
    if (state.lightboxZoom) {
      lightboxFigure.scrollTop = Math.round(Math.max(0, (lightboxFigure.scrollHeight - lightboxFigure.clientHeight) * 0.35));
      lightboxFigure.scrollLeft = Math.round(Math.max(0, (lightboxFigure.scrollWidth - lightboxFigure.clientWidth) * 0.35));
    }
  }

  function openLightbox(plateId) {
    const idx = PLATES.findIndex((p) => p.id === Number(plateId));
    if (idx === -1) return;
    state.lightboxIdx = idx;
    setLightboxZoom(false);
    updateLightbox();
    lightboxEl.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    setLightboxZoom(false);
    lightboxEl.hidden = true;
    document.body.style.overflow = "";
    state.lightboxIdx = -1;
  }

  function updateLightbox() {
    const plate = PLATES[state.lightboxIdx];
    if (!plate) return;
    const isZh = state.lang === "zh";
    const copy = getPlateCopy(plate);
    setLightboxZoom(false);
    lightboxImg.src = getPlateSrc(plate);
    lightboxImg.alt = copy.title;
    lightboxCounter.textContent = `${plate.num} / ${String(PLATES.length).padStart(2, "0")}`;
    lightboxTitle.textContent = copy.title;
    const mediumEsc = esc(getPlateMedium(plate));
    const editionEsc = esc(copy.edition);
    lightboxColophon.innerHTML = plate.repoUrl
      ? `${mediumEsc}  ·  <a class="cl-lightbox-repo-link" href="${esc(plate.repoUrl)}"${renderLinkAttr(plate.repoUrl)}>${editionEsc} ↗</a>`
      : `${mediumEsc}  ·  ${editionEsc}`;
    lightboxLine.textContent = copy.line;
    if (plate.srcEnhanced) {
      lightboxFinishBtn.hidden = false;
      lightboxFinishBtn.textContent = state.plateFinish === "editorial"
        ? (isZh ? "查看原图" : "RAW CAPTURE")
        : (isZh ? "35MM 实景" : "35MM STUDY");
    } else {
      lightboxFinishBtn.hidden = true;
    }
  }

  function stepLightbox(delta) {
    if (state.lightboxIdx < 0) return;
    state.lightboxIdx = (state.lightboxIdx + delta + PLATES.length) % PLATES.length;
    updateLightbox();
  }

  document.addEventListener("click", (e) => {
    const modeBtn = e.target.closest("[data-mode]");
    if (modeBtn) {
      setCollectionMode(modeBtn.dataset.mode);
      return;
    }

    const capJump = e.target.closest("[data-capsule-jump]");
    if (capJump) {
      e.preventDefault();
      const targetId = `capsule-${capJump.dataset.capsuleJump}`;
      if (state.collectionMode !== "spreads") setCollectionMode("spreads");
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const finishBtn = e.target.closest("[data-finish]");
    if (finishBtn) {
      setPlateFinish(finishBtn.dataset.finish);
      return;
    }

    const langBtn = e.target.closest("[data-lang]");
    if (langBtn) {
      setLang(langBtn.dataset.lang);
      return;
    }

    if (e.target.closest("a")) return;
    const inspectEl = e.target.closest("[data-inspect]");
    if (inspectEl) {
      openLightbox(inspectEl.dataset.inspect);
    }
  });

  if (collectionOpenerBtn) {
    collectionOpenerBtn.addEventListener("click", () => {
      document.getElementById("plate-01")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  document.getElementById("cl-lightbox-close-btn").addEventListener("click", closeLightbox);
  document.getElementById("cl-lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("cl-lightbox-next").addEventListener("click", () => stepLightbox(1));
  lightboxFinishBtn.addEventListener("click", () => {
    setPlateFinish(state.plateFinish === "editorial" ? "raw" : "editorial");
  });
  lightboxZoomBtn.addEventListener("click", () => setLightboxZoom(!state.lightboxZoom));
  lightboxImg.addEventListener("click", () => setLightboxZoom(!state.lightboxZoom));
  lightboxEl.addEventListener("click", (e) => {
    if (e.target === lightboxEl || e.target.classList.contains("cl-lightbox-stage")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!lightboxEl.hidden) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
      return;
    }

    if (e.key === "Enter" && document.activeElement?.matches("[data-inspect]")) {
      openLightbox(document.activeElement.dataset.inspect);
    }
  });

  applyChromeLang();
  renderSpreads();
  setCollectionMode(location.hash === "#collection/lookbook" || location.hash === "#lookbook" ? "lookbook" : "spreads", true);
})();
