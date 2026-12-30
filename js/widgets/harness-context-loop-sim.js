(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var LANG_KEY = 'matsuri_jw_lang';

  var I18N = {
    zh: {
      caption: '愿景图解 · 一份本地文本同时驱动 AI 记忆层、个人制卡内化与任务可视化复盘',
      ariaWidget: '开放上下文层愿景闭环图：多端输入汇入本地 Markdown，驱动 Agent Deck、认知地图与螺旋日程并持续回流',
      inputsHead: '01 · 多端输入汇流',
      coreHead: '02 · 开放上下文核心',
      coreName: 'Local Markdown',
      coreChipVision: 'file over app',
      coreChipRaw: '纯文本正本',
      surfacesHead: '03 · 三端记号界面平权协同',
      nextBtn: '下一步 →',
      toRawBtn: '查看底层文件形态',
      toVisionBtn: '切回愿景抽象层',
      scenarioAria: '选择愿景价值切片',
      stepPrefix: 'VIEW ',
      inputs: [
        { id: 'human', tag: 'HUMAN', title: '人的记录与思考', desc: '想法、问题、决策与日常工作脉络。' },
        { id: 'agents', tag: '21+ AGENTS', title: '多端 AI 会话轨迹', desc: '跨客户端本地对话与 ACP 执行流。' },
      ],
      strands: [
        {
          id: 'memory', accent: 'blue',
          vTitle: 'AI 记忆脉络', vSub: '结论、上下文与可复用规则',
          rTitle: 'Memory/*.md', rSub: '可审阅 Markdown 长期记忆',
        },
        {
          id: 'mind', accent: 'green',
          vTitle: '认知增量脉络', vSub: '旁问、盲区与待内化概念',
          rTitle: 'Cards/fsrs-deck.md', rSub: 'FSRS-6 间隔重复闪卡库',
        },
        {
          id: 'collab', accent: 'amber',
          vTitle: '协同与任务脉络', vSub: '多 Agent 委派、验收与推进',
          rTitle: 'Journal/*.md', rSub: '开放纯文本任务与会话索引',
        },
        {
          id: 'time', accent: 'ink',
          vTitle: '时间与轨迹脉络', vSub: '投入节奏、偏差与复盘依据',
          rTitle: 'Spiral/timeline', rSub: '本地只读派生视图，零锁定',
        },
      ],
      surfaces: [
        { id: 'deck', no: '01', title: 'Agent Deck · 记忆与协同', svgAria: '注意力刻度尺与记忆回流抽象记号' },
        { id: 'map', no: '02', title: '认知地图 · 制卡与内化', svgAria: '三根 2.5D 记忆柱与地下桩基抽象记号' },
        { id: 'spiral', no: '03', title: '螺旋日程 · 可视化与复盘', svgAria: '12 小时同心螺旋与只读 AI 内弧抽象记号' },
      ],
      scenarios: [
        {
          id: 'overview',
          label: '01 全景：开放上下文闭环',
          activeInputs: ['human', 'agents'],
          activeStrands: ['memory', 'mind', 'collab', 'time'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ 记忆 + 协同', desc: '沉淀可审阅记忆与 LLM Wiki，同时统筹并行 Agent 委派与验收。' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ 制卡内化', desc: '从日常记录与对话收割认知盲区，转成 FSRS-6 闪卡与 2.5D 记忆宫殿。' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ 可视化复盘', desc: '外圈承接人的时间节奏、内圈只读映射 AI 轨迹，直观完成复盘。' },
          },
          loopTone: 'ink',
          loopText: '三端产出写回本地纯文本，持续回流为下一次人机协作的 Context Layer。',
          diag: '一份开放本地文本记录同时长出四种价值：给 AI 做长期记忆、给人制卡长脑子、管住多 Agent 协同，以及可视化时间与复盘。',
          glyphState: 'overview',
        },
        {
          id: 'ai-memory',
          label: '02 对 AI：沉淀记忆层',
          activeInputs: ['human', 'agents'],
          activeStrands: ['memory'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ 记忆回流', desc: 'Dreaming 提炼经验、LLM Wiki 结构化知识，经 MCP 供给下次 AI 任务。' },
            map: { mode: 'support', badge: 'idle', bText: '· 同源反哺', desc: '沉淀出的高信号规律与洞见，也可同步候选送入认知地图。' },
            spiral: { mode: 'dim', badge: 'idle', bText: '· 只读背景', desc: '只消费会话时间段作为活动背景，不往日记写入冗余 AI 日志。' },
          },
          loopTone: 'blue',
          loopText: '经过核验的本地记忆自动带进下一次对话，让 AI 越用越懂你的项目。',
          diag: '跨客户端的会话与决策不再散落黑箱：经 Dreaming 提炼为可审阅的 Markdown 记忆层，持续喂养后续每一次 AI 协作。',
          glyphState: 'ai',
        },
        {
          id: 'cognitive',
          label: '03 对认知：制卡与内化',
          activeInputs: ['human', 'agents'],
          activeStrands: ['mind'],
          surfaces: {
            deck: { mode: 'support', badge: 'idle', bText: '· 同源供给', desc: '提供真实工作里的旁问与追问线索，避免脱离语境死记硬背。' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ FSRS-6 制卡', desc: '高信号概念收割进 Card Inbox 制成闪卡，用 2.5D 建筑与追问反复内化。' },
            spiral: { mode: 'dim', badge: 'idle', bText: '· 留出节奏', desc: '把零碎复习安排进真实时间空档，防止「一直学、却从没用起来」。' },
          },
          loopTone: 'green',
          loopText: '把人机协作里冒出的高信号增量，真正写进你大脑自己的「权重」。',
          diag: '对抗认知债务的关键不是刷更多摘要，而是把工作与对话中的盲区沉淀成闪卡，经间隔重复与深挖变成你自己的能力。',
          glyphState: 'mind',
        },
        {
          id: 'tasks-review',
          label: '04 对任务与时间：可视化复盘',
          activeInputs: ['human', 'agents'],
          activeStrands: ['collab', 'time'],
          surfaces: {
            deck: { mode: 'hi', badge: 'hold', bText: '! 刻度尺协同', desc: '把并行会话与阻塞状态折成语义标尺，把关键拍板可靠交回人手里。' },
            map: { mode: 'dim', badge: 'idle', bText: '· 事后收割', desc: '复盘时发现的反复卡壳模式，顺手转为下一轮认知卡片。' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ 螺旋复盘', desc: '同心环映射人与 AI 的并行轨迹，拉远星流图看清长程节奏与偏差。' },
          },
          loopTone: 'amber',
          loopText: '真实投入与偏差沉淀回本地文本，持续校准下一阶段的判断与排程。',
          diag: '任务协同与复盘只是这座开放文本库的切面之一：一边看清多 Agent 谁在等你，一边用时间螺旋诚实照见自己的节奏。',
          glyphState: 'time',
        },
      ],
    },
    en: {
      caption: 'Vision · One local text layer fueling AI memory, personal flashcards & visual review',
      ariaWidget: 'Open Context Layer vision loop: human and agent inputs converge into local Markdown to drive Agent Deck, Cognitive Map, and Nautilus Spiral',
      inputsHead: '01 · Inputs',
      coreHead: '02 · Context Core',
      coreName: 'Local Markdown',
      coreChipVision: 'file over app',
      coreChipRaw: 'Plain Files',
      surfacesHead: '03 · 3 Equal Notational Surfaces',
      nextBtn: 'Next →',
      toRawBtn: 'File Primitives',
      toVisionBtn: 'Vision Layer',
      scenarioAria: 'Choose a vision lens',
      stepPrefix: 'VIEW ',
      inputs: [
        { id: 'human', tag: 'HUMAN', title: 'Human Notes & Thinking', desc: 'Ideas, questions, decisions & plans.' },
        { id: 'agents', tag: '21+ AGENTS', title: 'Multi-Agent Traces', desc: 'Local chats & ACP runs by client.' },
      ],
      strands: [
        {
          id: 'memory', accent: 'blue',
          vTitle: 'AI Memory Strand', vSub: 'Decisions, context & reusable rules',
          rTitle: 'Memory/*.md', rSub: 'Reviewable Markdown memory notes',
        },
        {
          id: 'mind', accent: 'green',
          vTitle: 'Cognitive Delta', vSub: 'Questions, gaps & concepts to learn',
          rTitle: 'Cards/fsrs-deck.md', rSub: 'FSRS-6 spaced-repetition card store',
        },
        {
          id: 'collab', accent: 'amber',
          vTitle: 'Tasks & Delegation', vSub: 'Parallel runs, handoffs & sign-off',
          rTitle: 'Journal/*.md', rSub: 'Open plain-text index & task state',
        },
        {
          id: 'time', accent: 'ink',
          vTitle: 'Time & Trajectory', vSub: 'Focus rhythm, drift & review logs',
          rTitle: 'Spiral/timeline', rSub: 'Read-only derived view, no lock-in',
        },
      ],
      surfaces: [
        { id: 'deck', no: '01', title: 'Agent Deck · Memory & Sync', svgAria: 'Attention ruler and memory return loop glyph' },
        { id: 'map', no: '02', title: 'Cognitive Map · Cards & Mind', svgAria: 'Three 2.5D memory towers and foundation piles glyph' },
        { id: 'spiral', no: '03', title: 'Nautilus Spiral · Visual Review', svgAria: '12-hour concentric spiral with read-only inner AI arc glyph' },
      ],
      scenarios: [
        {
          id: 'overview',
          label: '01 Vision: Full Loop',
          activeInputs: ['human', 'agents'],
          activeStrands: ['memory', 'mind', 'collab', 'time'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ Memory + Sync', desc: 'Distills reviewable memory & LLM Wiki while orchestrating parallel agents.' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ Cards & Mind', desc: 'Harvests gaps into FSRS-6 flashcards and a 2.5D memory palace.' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ Visual Review', desc: 'Maps human rhythm outside and AI runs read-only inside for honest review.' },
          },
          loopTone: 'ink',
          loopText: 'Outputs return to plain local text as tomorrow’s Context Layer.',
          diag: 'One open local text layer powers four outcomes: long-term memory for AI, flashcards for your mind, agent coordination, and visual review.',
          glyphState: 'overview',
        },
        {
          id: 'ai-memory',
          label: '02 For AI: Memory Layer',
          activeInputs: ['human', 'agents'],
          activeStrands: ['memory'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ Recall Ready', desc: 'Dreaming distills insights and LLM Wiki feeds MCP context back to agents.' },
            map: { mode: 'support', badge: 'idle', bText: '· Shared Feed', desc: 'High-signal lessons distilled here can also seed future flashcards.' },
            spiral: { mode: 'dim', badge: 'idle', bText: '· Read-Only', desc: 'Reads session windows as timeline context without writing noisy logs.' },
          },
          loopTone: 'blue',
          loopText: 'Verified local memory carries straight into the next agent conversation.',
          diag: 'Decisions no longer vanish inside closed chat threads—Dreaming curates them into reviewable Markdown memory that compounds across agents.',
          glyphState: 'ai',
        },
        {
          id: 'cognitive',
          label: '03 For Mind: Flashcards',
          activeInputs: ['human', 'agents'],
          activeStrands: ['mind'],
          surfaces: {
            deck: { mode: 'support', badge: 'idle', bText: '· Source Feed', desc: 'Captures side questions & friction straight from real work context.' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ FSRS-6 Deck', desc: 'Moves insights into Card Inbox, 2.5D towers, and Socratic depth drills.' },
            spiral: { mode: 'dim', badge: 'idle', bText: '· Space Time', desc: 'Makes room in your real schedule so learned concepts stick in practice.' },
          },
          loopTone: 'green',
          loopText: 'High-signal deltas from AI work get written into your own mental weights.',
          diag: 'Fighting cognitive debt means turning live blind spots into spaced-repetition cards—not piling up unread summaries.',
          glyphState: 'mind',
        },
        {
          id: 'tasks-review',
          label: '04 Tasks, Visuals & Review',
          activeInputs: ['human', 'agents'],
          activeStrands: ['collab', 'time'],
          surfaces: {
            deck: { mode: 'hi', badge: 'hold', bText: '! Ruler Control', desc: 'Folds parallel runs and blockers onto an Attention Ruler for human sign-off.' },
            map: { mode: 'dim', badge: 'idle', bText: '· Post-Review', desc: 'Recurring friction surfaced in review feeds the next round of cards.' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ Spiral Review', desc: 'Concentric rings and streamgraphs reveal real pace, overlap, and drift.' },
          },
          loopTone: 'amber',
          loopText: 'Real effort and variance flow back to recalibrate future plans.',
          diag: 'Task tracking and review are just one lens over the same open text layer—keeping blockers visible and long-range rhythm honest.',
          glyphState: 'time',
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

  function makeBridgeIn() {
    var wrap = el('div', 'hcl-bridge');
    wrap.setAttribute('aria-hidden', 'true');
    var svgH = svgEl('svg', { viewBox: '0 0 18 220', class: 'hcl-bridge-h', preserveAspectRatio: 'none' }, wrap);
    svgEl('path', {
      d: 'M0 62 H8 M0 158 H8 M8 62 V158 M8 110 H16',
      fill: 'none', stroke: '#272720', 'stroke-width': '1.2', 'stroke-opacity': '0.68',
    }, svgH);
    svgEl('path', {
      d: 'M12 106 L17 110 L12 114',
      fill: 'none', stroke: '#272720', 'stroke-width': '1.2', 'stroke-opacity': '0.88',
    }, svgH);
    var svgV = svgEl('svg', { viewBox: '0 0 240 16', class: 'hcl-bridge-v' }, wrap);
    svgEl('path', {
      d: 'M120 1 V13 M115 9 L120 14 L125 9',
      fill: 'none', stroke: '#272720', 'stroke-width': '1.25', 'stroke-opacity': '0.85',
    }, svgV);
    return wrap;
  }

  function makeBridgeOut() {
    var wrap = el('div', 'hcl-bridge');
    wrap.setAttribute('aria-hidden', 'true');
    var svgH = svgEl('svg', { viewBox: '0 0 22 220', class: 'hcl-bridge-h', preserveAspectRatio: 'none' }, wrap);
    svgEl('path', {
      d: 'M0 110 H9 M9 42 V178 M9 42 H20 M9 110 H20 M9 178 H20',
      fill: 'none', stroke: '#272720', 'stroke-width': '1.2', 'stroke-opacity': '0.68',
    }, svgH);
    svgEl('path', {
      d: 'M16 38 L21 42 L16 46 M16 106 L21 110 L16 114 M16 174 L21 178 L16 182',
      fill: 'none', stroke: '#272720', 'stroke-width': '1.2', 'stroke-opacity': '0.88',
    }, svgH);
    var svgV = svgEl('svg', { viewBox: '0 0 240 16', class: 'hcl-bridge-v' }, wrap);
    svgEl('path', {
      d: 'M120 1 V13 M115 9 L120 14 L125 9',
      fill: 'none', stroke: '#272720', 'stroke-width': '1.25', 'stroke-opacity': '0.85',
    }, svgV);
    return wrap;
  }

  // 纯矢量抽象记号 01：Agent Deck（左侧注意力刻度柱 + 右侧层叠记忆页与回流弧）
  function makeDeckGlyph() {
    var svg = svgEl('svg', { viewBox: '0 0 84 48', class: 'hcl-mini', role: 'img' });
    var ruler = svgEl('g', {}, svg);
    svgEl('line', { x1: 7, y1: 37, x2: 39, y2: 37, stroke: '#272720', 'stroke-width': 1 }, ruler);
    svgEl('rect', { x: 9, y: 24, width: 7, height: 13, fill: '#17569e' }, ruler);
    var holdBar = svgEl('rect', { x: 19, y: 12, width: 7, height: 25, fill: '#efe529', stroke: '#272720', 'stroke-width': 1.1 }, ruler);
    svgEl('rect', { x: 29, y: 20, width: 7, height: 17, fill: '#7c4d12' }, ruler);

    var mem = svgEl('g', {}, svg);
    svgEl('rect', { x: 52, y: 12, width: 20, height: 22, fill: '#e8f1fb', stroke: '#17569e', 'stroke-width': 1 }, mem);
    svgEl('rect', { x: 48, y: 16, width: 20, height: 22, fill: '#ffffff', stroke: '#17569e', 'stroke-width': 1.1 }, mem);
    svgEl('line', { x1: 52, y1: 23, x2: 64, y2: 23, stroke: '#17569e', 'stroke-width': 1.1 }, mem);
    svgEl('line', { x1: 52, y1: 28, x2: 61, y2: 28, stroke: '#17569e', 'stroke-width': 1.1 }, mem);
    svgEl('path', { d: 'M58 12 C58 4, 22.5 4, 22.5 10', fill: 'none', stroke: '#272720', 'stroke-width': 1, 'stroke-dasharray': '2.8 2' }, mem);
    svgEl('path', { d: 'M20 8 L22.5 11 L25 8', fill: 'none', stroke: '#272720', 'stroke-width': 1 }, mem);

    return {
      svg: svg,
      update: function (mode) {
        ruler.setAttribute('opacity', mode === 'ai' ? '0.45' : '1');
        holdBar.setAttribute('fill', mode === 'time' || mode === 'overview' ? '#efe529' : '#d3e8fc');
        mem.setAttribute('opacity', mode === 'time' ? '0.45' : '1');
      },
    };
  }

  // 纯矢量抽象记号 02：认知地图（三根 2.5D 记忆柱 + 风化虚线顶 + 地下桩基）
  function makeMapGlyph() {
    var svg = svgEl('svg', { viewBox: '0 0 84 48', class: 'hcl-mini', role: 'img' });
    svgEl('line', { x1: 8, y1: 36, x2: 76, y2: 36, stroke: '#272720', 'stroke-width': 1 }, svg);
    // 地下桩基
    var piles = svgEl('g', {}, svg);
    [22, 42, 62].forEach(function (px) {
      svgEl('rect', { x: px - 1.5, y: 36, width: 3, height: 8, fill: '#272720' }, piles);
    });
    // 左：稳固高柱
    svgEl('rect', { x: 15, y: 11, width: 14, height: 25, fill: '#d3e8fc', stroke: '#17569e', 'stroke-width': 1 }, svg);
    // 中：风化虚线顶柱
    svgEl('rect', { x: 35, y: 20, width: 14, height: 16, fill: '#82b0e3', stroke: '#17569e', 'stroke-width': 1 }, svg);
    svgEl('rect', { x: 35, y: 13, width: 14, height: 7, fill: '#edf4ef', stroke: '#2b5b3f', 'stroke-width': 1, 'stroke-dasharray': '2.4 1.8' }, svg);
    // 右：今日新制卡柱
    var sprout = svgEl('rect', { x: 55, y: 24, width: 14, height: 12, fill: '#efe529', stroke: '#272720', 'stroke-width': 1.1 }, svg);
    var dot = svgEl('circle', { cx: 62, cy: 18, r: 2.5, fill: '#2b5b3f' }, svg);

    return {
      svg: svg,
      update: function (mode) {
        var hi = mode === 'overview' || mode === 'mind';
        sprout.setAttribute('fill', hi ? '#efe529' : '#d3e8fc');
        dot.setAttribute('opacity', hi ? '1' : '0.3');
        piles.setAttribute('opacity', hi ? '1' : '0.4');
      },
    };
  }

  // 纯矢量抽象记号 03：螺旋日程（12h 同心螺旋：外圈人工 + 内圈绿色只读 AI 虚弧 + 中心节律点）
  function makeSpiralGlyph() {
    var svg = svgEl('svg', { viewBox: '0 0 84 48', class: 'hcl-mini', role: 'img' });
    svgEl('circle', { cx: 29, cy: 24, r: 17, fill: 'none', stroke: '#dedcd4', 'stroke-width': 4.8 }, svg);
    svgEl('path', { d: 'M29 7 A17 17 0 0 1 45.2 18.8', fill: 'none', stroke: '#272720', 'stroke-width': 4.8 }, svg);
    var arc2 = svgEl('path', { d: 'M45.8 22.0 A17 17 0 0 1 34.3 40.2', fill: 'none', stroke: '#17569e', 'stroke-width': 4.8 }, svg);
    var aiArc = svgEl('path', { d: 'M29 12.8 A11.2 11.2 0 0 1 39.5 27.8', fill: 'none', stroke: '#2b5b3f', 'stroke-width': 2.2, 'stroke-dasharray': '2.8 1.8' }, svg);
    svgEl('circle', { cx: 29, cy: 24, r: 2.4, fill: '#272720' }, svg);

    // 右侧极简对比条（象征长程节奏 / 计划与实际）
    var bars = svgEl('g', {}, svg);
    svgEl('rect', { x: 54, y: 15, width: 18, height: 5, fill: '#eceae3', stroke: '#272720', 'stroke-width': 0.9 }, bars);
    var actual = svgEl('rect', { x: 54, y: 24, width: 23, height: 5, fill: '#efe529', stroke: '#272720', 'stroke-width': 0.9 }, bars);
    svgEl('line', { x1: 54, y1: 34, x2: 77, y2: 34, stroke: '#55544e', 'stroke-width': 1, 'stroke-dasharray': '2 2' }, bars);

    return {
      svg: svg,
      update: function (mode) {
        var hi = mode === 'overview' || mode === 'time';
        bars.setAttribute('opacity', hi ? '1' : '0.45');
        actual.setAttribute('fill', hi ? '#efe529' : '#d3e8fc');
        arc2.setAttribute('stroke', hi ? '#17569e' : '#57564f');
        aiArc.setAttribute('opacity', mode === 'mind' ? '0.4' : '1');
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

    // 构建宏观三栏舞台 + 底部回流闭环带
    var shell = el('div', 'hcl-shell');
    var flow = el('div', 'hcl-flow');

    // Col 1: Inputs
    var inCol = el('div', 'hcl-col');
    var inHead = el('div', 'hcl-pane-head', '');
    var inList = el('div', 'hcl-inputs');
    var inEls = {};
    ['human', 'agents'].forEach(function (id) {
      var card = el('div', 'hcl-in-card');
      card.dataset.src = id;
      var tag = el('span', 'hcl-in-tag', '');
      var title = el('span', 'hcl-in-title', '');
      var desc = el('span', 'hcl-in-desc', '');
      card.appendChild(tag);
      card.appendChild(title);
      card.appendChild(desc);
      inList.appendChild(card);
      inEls[id] = { card: card, tag: tag, title: title, desc: desc };
    });
    inCol.appendChild(inHead);
    inCol.appendChild(inList);

    // Col 2: Open Context Core
    var coreCol = el('div', 'hcl-col');
    var corePaneHead = el('div', 'hcl-pane-head', '');
    var coreBox = el('div', 'hcl-core-box');
    var coreHead = el('div', 'hcl-core-head');
    var coreName = el('span', 'hcl-core-name', '');
    var coreChip = el('span', 'hcl-core-chip', '');
    coreHead.appendChild(coreName);
    coreHead.appendChild(coreChip);
    var strandsWrap = el('div', 'hcl-strands');
    var strandEls = {};
    ['memory', 'mind', 'collab', 'time'].forEach(function (id) {
      var row = el('div', 'hcl-strand');
      var st = el('span', 'hcl-strand-title', '');
      var ss = el('span', 'hcl-strand-sub', '');
      row.appendChild(st);
      row.appendChild(ss);
      strandsWrap.appendChild(row);
      strandEls[id] = { row: row, title: st, sub: ss };
    });
    coreBox.appendChild(coreHead);
    coreBox.appendChild(strandsWrap);
    coreCol.appendChild(corePaneHead);
    coreCol.appendChild(coreBox);

    // Col 3: 3 Equal Notational Surfaces
    var surfCol = el('div', 'hcl-col');
    var surfHead = el('div', 'hcl-pane-head', '');
    var surfList = el('div', 'hcl-surfaces');
    var glyphs = {
      deck: makeDeckGlyph(),
      map: makeMapGlyph(),
      spiral: makeSpiralGlyph(),
    };
    var surfEls = {};
    ['deck', 'map', 'spiral'].forEach(function (id) {
      var card = el('div', 'hcl-card');
      var body = el('div', 'hcl-card-body');
      var top = el('div', 'hcl-card-top');
      var heading = el('div', 'hcl-card-heading');
      var no = el('span', 'hcl-card-no', '');
      var title = el('span', 'hcl-card-title', '');
      heading.appendChild(no);
      heading.appendChild(title);
      var badge = el('span', 'iw-badge iw-badge--pass', '');
      var desc = el('span', 'hcl-card-desc', '');
      top.appendChild(heading);
      top.appendChild(badge);
      body.appendChild(top);
      body.appendChild(desc);
      card.appendChild(glyphs[id].svg);
      card.appendChild(body);
      surfList.appendChild(card);
      surfEls[id] = { card: card, no: no, title: title, badge: badge, desc: desc, glyph: glyphs[id] };
    });
    surfCol.appendChild(surfHead);
    surfCol.appendChild(surfList);

    flow.appendChild(inCol);
    flow.appendChild(makeBridgeIn());
    flow.appendChild(coreCol);
    flow.appendChild(makeBridgeOut());
    flow.appendChild(surfCol);

    // Bottom Return Loop strip
    var loopStrip = el('div', 'hcl-loop');
    var loopMark = el('span', 'hcl-loop-mark', '↻');
    loopMark.setAttribute('aria-hidden', 'true');
    var loopText = el('span', 'hcl-loop-text', '');
    loopStrip.appendChild(loopMark);
    loopStrip.appendChild(loopText);

    shell.appendChild(flow);
    shell.appendChild(loopStrip);

    stage.textContent = '';
    stage.appendChild(shell);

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

      inHead.textContent = pack.inputsHead;
      corePaneHead.textContent = pack.coreHead;
      coreName.textContent = pack.coreName;
      coreChip.textContent = state.rawMode ? pack.coreChipRaw : pack.coreChipVision;
      coreBox.classList.toggle('is-raw', state.rawMode);
      surfHead.textContent = pack.surfacesHead;

      for (var i = 0; i < pack.inputs.length; i += 1) {
        var inp = pack.inputs[i];
        var ie = inEls[inp.id];
        var inOn = sc.activeInputs.indexOf(inp.id) !== -1;
        ie.tag.textContent = inp.tag;
        ie.title.textContent = inp.title;
        ie.desc.textContent = inp.desc;
        ie.card.classList.toggle('is-hi', inOn);
        ie.card.classList.toggle('is-dim', !inOn);
      }

      for (var k = 0; k < pack.strands.length; k += 1) {
        var st = pack.strands[k];
        var se = strandEls[st.id];
        var stOn = sc.activeStrands.indexOf(st.id) !== -1;
        se.row.dataset.accent = st.accent;
        se.title.textContent = state.rawMode ? st.rTitle : st.vTitle;
        se.sub.textContent = state.rawMode ? st.rSub : st.vSub;
        se.row.classList.toggle('is-hi', stOn);
        se.row.classList.toggle('is-dim', !stOn);
      }

      for (var c = 0; c < pack.surfaces.length; c += 1) {
        var sf = pack.surfaces[c];
        var cs = sc.surfaces[sf.id];
        var ce = surfEls[sf.id];
        ce.no.textContent = sf.no;
        ce.title.textContent = sf.title;
        ce.badge.className = badgeClass(cs.badge);
        ce.badge.textContent = cs.bText;
        ce.desc.textContent = cs.desc;
        ce.card.classList.toggle('is-hi', cs.mode === 'hi');
        ce.card.classList.toggle('is-support', cs.mode === 'support');
        ce.card.classList.toggle('is-dim', cs.mode === 'dim');
        ce.glyph.svg.setAttribute('aria-label', sf.svgAria);
        ce.glyph.update(sc.glyphState);
      }

      loopStrip.dataset.tone = sc.loopTone;
      loopText.textContent = sc.loopText;

      for (var s = 0; s < scBtns.length; s += 1) {
        scBtns[s].textContent = pack.scenarios[s].label;
        scBtns[s].setAttribute('aria-pressed', s === state.scenarioIdx ? 'true' : 'false');
      }

      nextBtn.textContent = pack.nextBtn;
      rawBtn.textContent = state.rawMode ? pack.toVisionBtn : pack.toRawBtn;
      rawBtn.setAttribute('aria-pressed', state.rawMode ? 'true' : 'false');
      stepNum.textContent = pack.stepPrefix + (state.scenarioIdx + 1) + '/4';
      diagText.textContent = sc.diag;
    }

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
