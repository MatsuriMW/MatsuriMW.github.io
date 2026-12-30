(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var LANG_KEY = 'matsuri_jw_lang';

  var I18N = {
    zh: {
      caption: '一篇本地 Markdown 日记如何驱动 AI、认知地图与螺旋日程',
      ariaWidget: '一篇本地 Markdown 日记同时驱动螺旋日程、Agent Deck 与认知地图的交互图解',
      fileBadge: '✓ 本地纯文本',
      modeProj: '记号投影',
      modeRaw: '纯文本源码',
      noteFootProj: 'file over app · 零云端 · 任意编辑器可读写',
      noteFootRaw: '纯 Markdown 原文 · 无私有数据库或锁定',
      viewsHead: '同一份上下文自动长出的 3 个记号视图',
      viewsCount: '3 VIEWS',
      nextBtn: '下一步 →',
      toRawBtn: '查看纯文本正本',
      toProjBtn: '切回记号投影',
      scenarioAria: '选择一天中的工作时刻',
      stepPrefix: 'STEP ',
      lines: [
        { proj: '09:30–10:30 架构评审会', raw: '- 09:30-10:30 架构评审会', tag: '日程', accent: 'ink' },
        { proj: '- [ ] 写图解 Spec #A ⏱45m', raw: '- [ ] 写图解 Spec #A ⏱45m', tag: '计划', accent: 'ink' },
        { proj: '- [~] 派 Claude/Codex：补单测', raw: '- [~] 派 Claude/Codex：补单测', tag: 'AI', accent: 'blue' },
        { proj: '- 踩坑：rAF 锁 60fps → WAAPI', raw: '- 💡 rAF 锁 60fps → 改 CSS/WAAPI', tag: '踩坑', accent: 'green' },
        { proj: '  - 实际 ⏱52m · 已归档本地库', raw: '  - 实际 ⏱52m · 已归档本地库', tag: '回写', accent: 'ink' },
      ],
      cards: [
        { id: 'spiral', title: '管时间 · 螺旋日程', svgAria: '12 小时时间螺旋与内圈 AI 并行弧段' },
        { id: 'deck', title: '管 AI · Agent Deck', svgAria: '注意力刻度尺与 Dreaming 记忆回流' },
        { id: 'map', title: '管自己 · 认知地图', svgAria: 'FSRS-6 记忆柱与今日新增玻璃柱' },
      ],
      svgLabels: {
        spiralCenter: '12h',
        spiralDiff: '45→52m',
        deckHold: 'HOLD',
        deckWiki: 'Wiki',
        mapFsrs: 'FSRS',
        mapNew: '+1',
      },
      scenarios: [
        {
          id: 'overview',
          label: '01 全景：一文三端',
          activeLines: [0, 1, 2, 3, 4],
          cards: {
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ 只读同步', desc: '外圈排人的日程与番茄钟，内圈只读映射并行 AI 时段。' },
            deck: { mode: 'hold', badge: 'hold', bText: '! 1 个待审', desc: '注意力刻度尺盯住阻塞会话，Dreaming + Wiki 沉淀记忆。' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ 新建 FSRS', desc: '把工作里的踩坑转成间隔重复卡片，写进自己的长期权重。' },
          },
          diag: '你只写一篇本地 Markdown 日记；螺旋日程管时间、Agent Deck 盯并行 AI、认知地图帮你内化踩坑，零切屏搬运。',
          svgState: 'overview',
        },
        {
          id: 'morning',
          label: '02 早上：排程派活',
          activeLines: [0, 1, 2],
          cards: {
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ 3 路并行', desc: '外圈钉死评审会与 45m 写作块，内圈自动映射 3 个 AI 时段。' },
            deck: { mode: 'hold', badge: 'hold', bText: '! 1 个待审', desc: '委派写进日记后立即上尺；1 个会话停在 HOLD，一眼看见谁等你拍板。' },
            map: { mode: 'dim', badge: 'idle', bText: '· 待收割', desc: '上午专注推进与验收，等干活冒出新认知后再收割进认知地图。' },
          },
          diag: '早上你写了 3 行安排并派活给 3 个 Agent；系统把 AI 日志留在内圈只读映射，并把唯一卡住的会话推到眼前。',
          svgState: 'morning',
        },
        {
          id: 'afternoon',
          label: '03 午后：踩坑留痕',
          activeLines: [3],
          cards: {
            spiral: { mode: 'dim', badge: 'idle', bText: '· 计时中', desc: '番茄钟继续安静跑在螺旋外沿，不弹打断窗口。' },
            deck: { mode: 'hi', badge: 'pass', bText: '✓ 写入 Wiki', desc: '同一条踩坑经 Dreaming 提炼为本地记忆，下次派活自动带上。' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ 新建 FSRS', desc: '同时在认知地图长出低矮玻璃新柱，在黄金遗忘窗里考你直到内化。' },
          },
          diag: '午后顺手记下 1 行踩坑；同一句话双向分流：既喂给明天的 AI 避免再错，也写进你自己的 FSRS-6 记忆柱。',
          svgState: 'afternoon',
        },
        {
          id: 'evening',
          label: '04 晚间：30 秒复盘',
          activeLines: [1, 4],
          cards: {
            spiral: { mode: 'hold', badge: 'hold', bText: '! 超时 +7m', desc: '预计 45m、实际 52m，偏差直接落成对比条，校准明天的排程直觉。' },
            deck: { mode: 'hi', badge: 'pass', bText: '✓ 记忆归档', desc: '当天结论与会话摘要全部留在本地 Markdown，明天开工直接接力。' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ 巩固权重', desc: '复习曲线提示哪些概念还需强化，下周不靠翻聊天记录回忆。' },
          },
          diag: '晚间 30 秒对照「预计 45m → 实际 52m」；所有记录仍留在本地纯文本里，直接充当明天的 Context Layer。',
          svgState: 'evening',
        },
      ],
    },
    en: {
      caption: 'Interactive · One local Markdown note driving time, agents & your own memory',
      ariaWidget: 'Interactive diagram showing one local Markdown daily note driving Nautilus Spiral, Agent Deck, and Cognitive Map',
      fileBadge: '✓ Local Plain Text',
      modeProj: 'Projection',
      modeRaw: 'Plain Markdown',
      noteFootProj: 'file over app · No cloud · Any editor works',
      noteFootRaw: 'Raw Markdown source · No proprietary DB or lock-in',
      viewsHead: '3 NOTATIONAL VIEWS FROM ONE SHARED FILE',
      viewsCount: '3 VIEWS',
      nextBtn: 'Next →',
      toRawBtn: 'View Plain Markdown',
      toProjBtn: 'Back to Projection',
      scenarioAria: 'Choose a moment in your day',
      stepPrefix: 'STEP ',
      lines: [
        { proj: '09:30–10:30 Arch review', raw: '- 09:30-10:30 Arch review', tag: 'EVENT', accent: 'ink' },
        { proj: '- [ ] Write widget spec #A ⏱45m', raw: '- [ ] Write widget spec #A ⏱45m', tag: 'PLAN', accent: 'ink' },
        { proj: '- [~] Delegate: unit tests (ACP)', raw: '- [~] Delegate: unit tests (ACP)', tag: 'AI', accent: 'blue' },
        { proj: '- rAF capped 60fps → use WAAPI', raw: '- 💡 rAF capped 60fps → use CSS/WAAPI', tag: 'NOTE', accent: 'green' },
        { proj: '  - actual ⏱52m · saved locally', raw: '  - actual ⏱52m · saved locally', tag: 'LOG', accent: 'ink' },
      ],
      cards: [
        { id: 'spiral', title: 'Time · Nautilus Spiral', svgAria: '12-hour time spiral with read-only inner AI arcs' },
        { id: 'deck', title: 'Agents · Agent Deck', svgAria: 'Attention ruler and Dreaming memory feedback loop' },
        { id: 'map', title: 'Memory · Cognitive Map', svgAria: 'FSRS-6 memory columns with a new card tower' },
      ],
      svgLabels: {
        spiralCenter: '12h',
        spiralDiff: '45→52m',
        deckHold: 'HOLD',
        deckWiki: 'Wiki',
        mapFsrs: 'FSRS',
        mapNew: '+1',
      },
      scenarios: [
        {
          id: 'overview',
          label: '01 Overview',
          activeLines: [0, 1, 2, 3, 4],
          cards: {
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ Synced', desc: 'Outer ring holds human time; inner ring mirrors parallel AI runs read-only.' },
            deck: { mode: 'hold', badge: 'hold', bText: '! 1 Hold', desc: 'Attention Ruler flags blocked runs while Dreaming + Wiki keep memory.' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ New FSRS', desc: 'Turns pitfalls from work into spaced-repetition towers in your own brain.' },
          },
          diag: 'You write one local Markdown note; Spiral handles time, Agent Deck watches parallel agents, and Cognitive Map reinforces lessons.',
          svgState: 'overview',
        },
        {
          id: 'morning',
          label: '02 Morning: Plan & AI',
          activeLines: [0, 1, 2],
          cards: {
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ 3 Parallel', desc: 'Review and 45m spec lock outer slots; 3 AI runs map read-only inside.' },
            deck: { mode: 'hold', badge: 'hold', bText: '! 1 Hold', desc: 'Delegations land on the ruler; one HOLD session surfaces right away.' },
            map: { mode: 'dim', badge: 'idle', bText: '· Queued', desc: 'Stay in execution flow; harvest insights once real friction shows up.' },
          },
          diag: 'You log 3 lines and delegate to 3 agents; AI traces stay read-only inside the spiral while the single HOLD floats to the top.',
          svgState: 'morning',
        },
        {
          id: 'afternoon',
          label: '03 Afternoon: Pitfall',
          activeLines: [3],
          cards: {
            spiral: { mode: 'dim', badge: 'idle', bText: '· Running', desc: 'Outer-rail Pomodoro keeps ticking quietly without popup interrupts.' },
            deck: { mode: 'hi', badge: 'pass', bText: '✓ To Wiki', desc: 'Dreaming distills that note into Markdown memory for the next task.' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ New FSRS', desc: 'A new glass column grows in Cognitive Map for review before decay.' },
          },
          diag: 'One pitfall note splits two ways: Wiki feeds tomorrow’s AI agents, and FSRS-6 schedules it back into your long-term memory.',
          svgState: 'afternoon',
        },
        {
          id: 'evening',
          label: '04 Evening: Review',
          activeLines: [1, 4],
          cards: {
            spiral: { mode: 'hold', badge: 'hold', bText: '! +7m Over', desc: '45m planned vs 52m actual renders inline to calibrate tomorrow’s plan.' },
            deck: { mode: 'hi', badge: 'pass', bText: '✓ Archived', desc: 'Decisions and summaries stay in local Markdown for instant continuity.' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ Reinforced', desc: 'Decay curve highlights concepts due next—no digging through old chats.' },
          },
          diag: '30s evening check: 45m planned → 52m actual. Every line remains plain text on disk, ready as tomorrow’s Context Layer.',
          svgState: 'evening',
        },
      ],
    },
  };

  function detectInitialLang() {
    var attr = document.documentElement.getAttribute('data-jw-lang');
    if (attr === 'zh' || attr === 'en') return attr;
    try {
      var u = new URL(location.href);
      var q = u.searchParams.get('lang');
      if (q === 'en' || q === 'zh') return q;
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (_) {}
    var nav = (navigator.language || (navigator.languages && navigator.languages[0]) || 'zh').toLowerCase();
    return nav.startsWith('zh') ? 'zh' : 'en';
  }

  function svgEl(tag, attrs, parent) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function badgeClass(type) {
    if (type === 'pass') return 'iw-badge iw-badge--pass';
    if (type === 'hold') return 'iw-badge iw-badge--hold';
    if (type === 'block') return 'iw-badge iw-badge--block';
    return 'iw-badge iw-badge--idle';
  }

  function makeBridge() {
    var wrap = el('div', 'hcl-bridge');
    wrap.setAttribute('aria-hidden', 'true');

    var svgH = svgEl('svg', { viewBox: '0 0 22 240', class: 'hcl-bridge-h', preserveAspectRatio: 'none' }, wrap);
    svgEl('path', {
      d: 'M0 120 H9 M9 42 V198 M9 42 H20 M9 120 H20 M9 198 H20',
      fill: 'none', stroke: '#272720', 'stroke-width': '1.2', 'stroke-opacity': '0.7',
    }, svgH);
    svgEl('path', {
      d: 'M16 38 L21 42 L16 46 M16 116 L21 120 L16 124 M16 194 L21 198 L16 202',
      fill: 'none', stroke: '#272720', 'stroke-width': '1.2', 'stroke-opacity': '0.85',
    }, svgH);

    var svgV = svgEl('svg', { viewBox: '0 0 240 18', class: 'hcl-bridge-v' }, wrap);
    svgEl('path', {
      d: 'M120 1 V14 M115 10 L120 15 L125 10',
      fill: 'none', stroke: '#272720', 'stroke-width': '1.3', 'stroke-opacity': '0.85',
    }, svgV);

    return wrap;
  }

  function makeSpiralSvg() {
    var svg = svgEl('svg', { viewBox: '0 0 112 58', class: 'hcl-mini', role: 'img' });
    var mono = 'JetBrains Mono, SFMono-Regular, Menlo, monospace';
    var ringGroup = svgEl('g', {}, svg);
    svgEl('circle', { cx: 31, cy: 29, r: 21, fill: 'none', stroke: '#d8d6ce', 'stroke-width': 5.5 }, ringGroup);
    svgEl('path', { d: 'M31 8 A21 21 0 0 1 51.0 22.5', fill: 'none', stroke: '#272720', 'stroke-width': 5.5 }, ringGroup);
    var humanArc2 = svgEl('path', { d: 'M51.8 26.1 A21 21 0 0 1 37.5 49.0', fill: 'none', stroke: '#17569e', 'stroke-width': 5.5 }, ringGroup);
    var aiArc = svgEl('path', { d: 'M31 14.8 A14.2 14.2 0 0 1 44.3 33.8', fill: 'none', stroke: '#2b5b3f', 'stroke-width': 2.4, 'stroke-dasharray': '3.2 2' }, ringGroup);
    var centerLbl = svgEl('text', { x: 31, y: 31.8, 'text-anchor': 'middle', 'font-size': 8, 'font-weight': 600, fill: '#272720', 'font-family': mono }, ringGroup);

    // 计划 vs 实际对比条（始终保留位置避免跳动，evening 情景强化）
    var barGroup = svgEl('g', {}, svg);
    svgEl('rect', { x: 60, y: 17, width: 34, height: 7, fill: '#eceae3', stroke: '#272720', 'stroke-width': 0.9 }, barGroup);
    var actualBar = svgEl('rect', { x: 60, y: 28, width: 42, height: 7, fill: '#efe529', stroke: '#272720', 'stroke-width': 1 }, barGroup);
    var diffLbl = svgEl('text', { x: 60, y: 47, 'font-size': 8.5, 'font-weight': 600, fill: '#272720', 'font-family': mono }, barGroup);

    return {
      svg: svg,
      update: function (state, labels) {
        centerLbl.textContent = labels.spiralCenter;
        diffLbl.textContent = labels.spiralDiff;
        var isEvening = state === 'evening';
        barGroup.setAttribute('opacity', isEvening ? '1' : '0.45');
        actualBar.setAttribute('fill', isEvening ? '#efe529' : '#d3e8fc');
        aiArc.setAttribute('opacity', state === 'morning' || state === 'overview' ? '1' : '0.45');
        humanArc2.setAttribute('stroke', state === 'morning' ? '#17569e' : '#272720');
      },
    };
  }

  function makeDeckSvg() {
    var svg = svgEl('svg', { viewBox: '0 0 112 58', class: 'hcl-mini', role: 'img' });
    var mono = 'JetBrains Mono, SFMono-Regular, Menlo, monospace';
    svgEl('line', { x1: 8, y1: 42, x2: 104, y2: 42, stroke: '#272720', 'stroke-width': 1 }, svg);
    var b1 = svgEl('rect', { x: 10, y: 26, width: 11, height: 16, fill: '#17569e' }, svg);
    var b2 = svgEl('rect', { x: 25, y: 12, width: 11, height: 30, fill: '#efe529', stroke: '#272720', 'stroke-width': 1.2 }, svg);
    var b3 = svgEl('rect', { x: 40, y: 19, width: 11, height: 23, fill: '#2b5b3f' }, svg);
    var b4 = svgEl('rect', { x: 55, y: 31, width: 11, height: 11, fill: '#eceae3', stroke: '#57564f', 'stroke-width': 0.9 }, svg);
    var arc = svgEl('g', {}, svg);
    svgEl('path', { d: 'M45.5 16 C45.5 5, 89 5, 89 23', fill: 'none', stroke: '#272720', 'stroke-width': 1.1, 'stroke-dasharray': '3 2' }, arc);
    svgEl('path', { d: 'M86 20 L89 24 L92 20', fill: 'none', stroke: '#272720', 'stroke-width': 1.1 }, arc);
    var holdLbl = svgEl('text', { x: 30.5, y: 53, 'text-anchor': 'middle', 'font-size': 8, 'font-weight': 600, fill: '#272720', 'font-family': mono }, svg);
    var wikiLbl = svgEl('text', { x: 89, y: 36, 'text-anchor': 'middle', 'font-size': 8.2, 'font-weight': 600, fill: '#2b5b3f', 'font-family': mono }, svg);

    return {
      svg: svg,
      update: function (state, labels) {
        holdLbl.textContent = labels.deckHold;
        wikiLbl.textContent = labels.deckWiki;
        var showHold = state === 'overview' || state === 'morning';
        b2.setAttribute('fill', showHold ? '#efe529' : '#d3e8fc');
        holdLbl.setAttribute('opacity', showHold ? '1' : '0.45');
        b3.setAttribute('fill', state === 'afternoon' || state === 'evening' ? '#2b5b3f' : '#8ab398');
        arc.setAttribute('opacity', state === 'afternoon' || state === 'overview' ? '1' : '0.4');
        b1.setAttribute('opacity', state === 'evening' ? '0.6' : '1');
        b4.setAttribute('opacity', state === 'evening' ? '1' : '0.65');
      },
    };
  }

  function makeMapSvg() {
    var svg = svgEl('svg', { viewBox: '0 0 112 58', class: 'hcl-mini', role: 'img' });
    var mono = 'JetBrains Mono, SFMono-Regular, Menlo, monospace';
    svgEl('line', { x1: 10, y1: 44, x2: 102, y2: 44, stroke: '#272720', 'stroke-width': 1 }, svg);
    svgEl('rect', { x: 16, y: 12, width: 15, height: 32, fill: '#d3e8fc', stroke: '#17569e', 'stroke-width': 1 }, svg);
    var midSolid = svgEl('rect', { x: 38, y: 24, width: 15, height: 20, fill: '#82b0e3', stroke: '#17569e', 'stroke-width': 1 }, svg);
    svgEl('rect', { x: 38, y: 16, width: 15, height: 8, fill: '#eaf3fc', stroke: '#17569e', 'stroke-width': 1, 'stroke-dasharray': '2.5 2' }, svg);
    var newCol = svgEl('rect', { x: 60, y: 29, width: 15, height: 15, fill: '#efe529', stroke: '#272720', 'stroke-width': 1.2 }, svg);
    var plusLbl = svgEl('text', { x: 67.5, y: 24, 'text-anchor': 'middle', 'font-size': 9, 'font-weight': 700, fill: '#272720', 'font-family': mono }, svg);
    var fsrsLbl = svgEl('text', { x: 90, y: 31, 'text-anchor': 'middle', 'font-size': 8.2, 'font-weight': 600, fill: '#17569e', 'font-family': mono }, svg);

    return {
      svg: svg,
      update: function (state, labels) {
        plusLbl.textContent = labels.mapNew;
        fsrsLbl.textContent = labels.mapFsrs;
        var isNew = state === 'overview' || state === 'afternoon';
        newCol.setAttribute('fill', isNew ? '#efe529' : '#d3e8fc');
        plusLbl.setAttribute('opacity', isNew ? '1' : '0.35');
        midSolid.setAttribute('fill', state === 'evening' ? '#17569e' : '#82b0e3');
      },
    };
  }

  function mount(ctx) {
    var root = ctx.root;
    var stage = ctx.stage;
    var controls = ctx.controls;
    stage.classList.add('hcl-stage');
    controls.classList.add('hcl-controls');

    var state = {
      lang: detectInitialLang(),
      scenarioIdx: 0,
      rawMode: false,
    };

    // 构建视觉区
    var layout = el('div', 'hcl-layout');

    var notePane = el('div', 'hcl-note');
    var noteHead = el('div', 'hcl-note-head');
    var fileLabel = el('span', 'hcl-file', '2026-12-31.md');
    var headMeta = el('div', 'hcl-head-meta');
    var modeChip = el('span', 'hcl-mode-chip', '');
    var fileBadge = el('span', 'iw-badge iw-badge--pass', '');
    headMeta.appendChild(modeChip);
    headMeta.appendChild(fileBadge);
    noteHead.appendChild(fileLabel);
    noteHead.appendChild(headMeta);

    var linesWrap = el('div', 'hcl-note-lines');
    var rowEls = [];
    for (var i = 0; i < 5; i += 1) {
      var row = el('div', 'hcl-note-row');
      var ln = el('span', 'hcl-ln', String(i + 1));
      var txt = el('span', 'hcl-row-text', '');
      var tag = el('span', 'hcl-row-tag', '');
      row.appendChild(ln);
      row.appendChild(txt);
      row.appendChild(tag);
      linesWrap.appendChild(row);
      rowEls.push({ row: row, txt: txt, tag: tag });
    }

    var noteFoot = el('div', 'hcl-note-foot', '');
    notePane.appendChild(noteHead);
    notePane.appendChild(linesWrap);
    notePane.appendChild(noteFoot);

    var bridge = makeBridge();

    var viewsPane = el('div', 'hcl-views');
    var viewsHead = el('div', 'hcl-views-head');
    var viewsTitle = el('span', null, '');
    var viewsCount = el('span', null, '');
    viewsHead.appendChild(viewsTitle);
    viewsHead.appendChild(viewsCount);

    var cardsWrap = el('div', 'hcl-cards');
    var svgFactories = [makeSpiralSvg(), makeDeckSvg(), makeMapSvg()];
    var cardIds = ['spiral', 'deck', 'map'];
    var cardEls = {};

    for (var c = 0; c < 3; c += 1) {
      var cardId = cardIds[c];
      var card = el('div', 'hcl-card');
      var body = el('div', 'hcl-card-body');
      var top = el('div', 'hcl-card-top');
      var title = el('span', 'hcl-card-title', '');
      var badge = el('span', 'iw-badge iw-badge--pass', '');
      var desc = el('span', 'hcl-card-desc', '');
      top.appendChild(title);
      top.appendChild(badge);
      body.appendChild(top);
      body.appendChild(desc);
      card.appendChild(svgFactories[c].svg);
      card.appendChild(body);
      cardsWrap.appendChild(card);
      cardEls[cardId] = {
        card: card,
        title: title,
        badge: badge,
        desc: desc,
        mini: svgFactories[c],
      };
    }

    viewsPane.appendChild(viewsHead);
    viewsPane.appendChild(cardsWrap);

    layout.appendChild(notePane);
    layout.appendChild(bridge);
    layout.appendChild(viewsPane);

    stage.textContent = '';
    stage.appendChild(layout);

    // 构建控件区
    var scGroup = el('div', 'hcl-scenarios');
    scGroup.setAttribute('role', 'group');
    var scBtns = [];
    for (var s = 0; s < 4; s += 1) {
      (function (idx) {
        var btn = el('button', 'hcl-btn hcl-sc-btn', '');
        btn.type = 'button';
        btn.setAttribute('aria-pressed', 'false');
        btn.addEventListener('click', function () {
          state.scenarioIdx = idx;
          render();
        });
        scGroup.appendChild(btn);
        scBtns.push(btn);
      }(s));
    }

    var toolbar = el('div', 'hcl-toolbar');
    var actions = el('div', 'hcl-actions');
    var nextBtn = el('button', 'hcl-btn hcl-btn--ghost', '');
    nextBtn.type = 'button';
    nextBtn.addEventListener('click', function () {
      state.scenarioIdx = (state.scenarioIdx + 1) % 4;
      render();
    });

    var rawBtn = el('button', 'hcl-btn hcl-btn--raw', '');
    rawBtn.type = 'button';
    rawBtn.setAttribute('aria-pressed', 'false');
    rawBtn.addEventListener('click', function () {
      state.rawMode = !state.rawMode;
      render();
    });
    actions.appendChild(nextBtn);
    actions.appendChild(rawBtn);

    var stepNum = el('span', 'hcl-step-num', '');
    toolbar.appendChild(actions);
    toolbar.appendChild(stepNum);

    var diag = el('div', 'hcl-diag');
    diag.setAttribute('role', 'status');
    diag.setAttribute('aria-live', 'polite');
    var diagText = el('div', 'hcl-diag-text', '');
    diag.appendChild(diagText);

    controls.textContent = '';
    controls.appendChild(scGroup);
    controls.appendChild(toolbar);
    controls.appendChild(diag);

    function render() {
      var pack = I18N[state.lang] || I18N.zh;
      var sc = pack.scenarios[state.scenarioIdx] || pack.scenarios[0];

      root.dataset.caption = pack.caption;
      root.setAttribute('aria-label', pack.ariaWidget);
      scGroup.setAttribute('aria-label', pack.scenarioAria);

      notePane.classList.toggle('is-raw', state.rawMode);
      modeChip.textContent = state.rawMode ? pack.modeRaw : pack.modeProj;
      fileBadge.textContent = pack.fileBadge;
      noteFoot.textContent = state.rawMode ? pack.noteFootRaw : pack.noteFootProj;
      viewsTitle.textContent = pack.viewsHead;
      viewsCount.textContent = pack.viewsCount;

      for (var i = 0; i < rowEls.length; i += 1) {
        var line = pack.lines[i];
        var active = sc.activeLines.indexOf(i) !== -1;
        rowEls[i].txt.textContent = state.rawMode ? line.raw : line.proj;
        rowEls[i].tag.textContent = line.tag;
        rowEls[i].row.dataset.accent = line.accent;
        rowEls[i].row.classList.toggle('is-hi', active);
        rowEls[i].row.classList.toggle('is-dim', !active);
      }

      for (var c = 0; c < pack.cards.length; c += 1) {
        var meta = pack.cards[c];
        var cs = sc.cards[meta.id];
        var ce = cardEls[meta.id];
        ce.title.textContent = meta.title;
        ce.badge.className = badgeClass(cs.badge);
        ce.badge.textContent = cs.bText;
        ce.desc.textContent = cs.desc;
        ce.card.classList.toggle('is-hi', cs.mode === 'hi');
        ce.card.classList.toggle('is-hold', cs.mode === 'hold');
        ce.card.classList.toggle('is-dim', cs.mode === 'dim');
        ce.mini.svg.setAttribute('aria-label', meta.svgAria);
        ce.mini.update(sc.svgState, pack.svgLabels);
      }

      for (var s = 0; s < scBtns.length; s += 1) {
        scBtns[s].textContent = pack.scenarios[s].label;
        scBtns[s].setAttribute('aria-pressed', s === state.scenarioIdx ? 'true' : 'false');
      }

      nextBtn.textContent = pack.nextBtn;
      rawBtn.textContent = state.rawMode ? pack.toProjBtn : pack.toRawBtn;
      rawBtn.setAttribute('aria-pressed', state.rawMode ? 'true' : 'false');
      stepNum.textContent = pack.stepPrefix + (state.scenarioIdx + 1) + '/4';
      diagText.textContent = sc.diag;
    }

    // 监听 wishlist.js 写入的 html[data-jw-lang]，零侵入热切换
    if (typeof MutationObserver === 'function') {
      var mo = new MutationObserver(function () {
        var next = document.documentElement.getAttribute('data-jw-lang');
        if ((next === 'zh' || next === 'en') && next !== state.lang) {
          state.lang = next;
          render();
        }
      });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-jw-lang'] });
    }

    render();
  }

  if (window.MATSURI_WIDGETS) {
    window.MATSURI_WIDGETS.register('harness-context-loop-sim', mount);
  }
}());
