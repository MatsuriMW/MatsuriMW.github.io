(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var H_MIN = 36;
  var H_MAX = 172;
  var S_MAX = 120;
  var T_MAX = 60;
  var BASE_Y = 228;
  var COL_X = 132;
  var FRONT_W = 64;
  var SIDE_W = 44;
  var DX = 16;
  var DY = -10;

  var PRESETS = [
    { id: 'new', label: '新概念玻璃矮楼', S: 3, t: 1, lapses: 0, depth: 0 },
    { id: 'golden', label: '黄金修复窗', S: 14, t: 18, lapses: 1, depth: 2 },
    { id: 'hard', label: '高难卡壳老楼', S: 24, t: 60, lapses: 3, depth: 3 },
  ];

  function calcR(t, S) {
    return Math.pow(1 + (19 / 81) * (t / Math.max(0.5, S)), -0.5);
  }

  function calcZ(S) {
    return H_MIN + (H_MAX - H_MIN) * (Math.log(1 + S) / Math.log(1 + S_MAX));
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

  function domEl(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function mount(ctx) {
    var stage = ctx.stage;
    var controls = ctx.controls;
    stage.classList.add('cm-stage');
    controls.classList.add('cm-controls');

    // 默认首帧：黄金修复窗（S=14, t=18, lapses=1, depth=2）
    var state = { S: 14, t: 18, lapses: 1, depth: 2, preset: 'golden' };

    // 视觉区结构
    var layout = domEl('div', 'cm-layout');
    var svgWrap = domEl('div', 'cm-svg-wrap');
    var svg = svgEl('svg', {
      viewBox: '0 0 392 314',
      class: 'cm-svg',
      role: 'img',
      'aria-label': 'Cognitive Map 2.5D 记忆柱与 FSRS-6 几何映射示意图',
    });

    // 土壤底带与岩层线
    svgEl('rect', { x: 1, y: 1, width: 390, height: 312, fill: '#f9fafc', stroke: 'none' }, svg);
    svgEl('rect', { x: 96, y: BASE_Y + 10, width: 168, height: 66, fill: '#eef1f5' }, svg);
    svgEl('line', { x1: 96, y1: BASE_Y + 10, x2: 264, y2: BASE_Y + 10, stroke: '#9aa5b4', 'stroke-width': 1 }, svg);
    svgEl('line', { x1: 96, y1: BASE_Y + 64, x2: 264, y2: BASE_Y + 64, stroke: '#7a8694', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, svg);

    // 地下桩基容器
    var pilesGroup = svgEl('g', {}, svg);

    // 柱底落影与街坊基座
    svgEl('polygon', {
      points: (COL_X + FRONT_W + SIDE_W) + ',' + BASE_Y + ' ' + (COL_X + FRONT_W + SIDE_W + 24) + ',' + BASE_Y + ' ' + (COL_X + FRONT_W + SIDE_W + 14) + ',' + (BASE_Y - 9) + ' ' + (COL_X + FRONT_W + SIDE_W) + ',' + (BASE_Y - 9),
      fill: '#bcc7d6',
    }, svg);
    svgEl('rect', {
      x: 102, y: BASE_Y, width: 158, height: 10, rx: 1.5,
      fill: '#d9e1eb', stroke: '#5a6676', 'stroke-width': 1.1,
    }, svg);

    // 阶梯加宽承重基座（lapses >= 1）
    var steppedBase = svgEl('rect', {
      x: 118, y: BASE_Y - 10, width: 128, height: 10, rx: 1.5,
      fill: '#c8d2df', stroke: '#14181f', 'stroke-width': 1.3,
    }, svg);

    // 下部实心体块 Z·R
    var solidGroup = svgEl('g', {}, svg);
    var solidTop = svgEl('polygon', { fill: '#e6f2fe', stroke: '#17569e', 'stroke-width': 1.1 }, solidGroup);
    var solidFront = svgEl('rect', { fill: '#d3e8fc', stroke: '#17569e', 'stroke-width': 1.25 }, solidGroup);
    var solidSide = svgEl('rect', { fill: '#82b0e3', stroke: '#17569e', 'stroke-width': 1.25 }, solidGroup);

    // 碳黑十字抗震斜撑
    var bracesGroup = svgEl('g', {}, svg);

    // 上部风化虚线脚手架 Z·(1-R)
    var ghostGroup = svgEl('g', {}, svg);
    var ghostTop = svgEl('polygon', {
      fill: '#eaf3fc', 'fill-opacity': 0.35, stroke: '#17569e', 'stroke-width': 1.15, 'stroke-dasharray': '4 3',
    }, ghostGroup);
    var ghostFront = svgEl('rect', {
      fill: '#eaf3fc', 'fill-opacity': 0.25, stroke: '#17569e', 'stroke-width': 1.2, 'stroke-dasharray': '4 3',
    }, ghostGroup);
    var ghostMid = svgEl('line', {
      stroke: '#17569e', 'stroke-width': 1.1, 'stroke-dasharray': '4 3',
    }, ghostGroup);
    var ghostBack = svgEl('line', {
      stroke: '#17569e', 'stroke-width': 1.05, 'stroke-dasharray': '4 3',
    }, ghostGroup);

    // 水位线刻度指针
    var waterLine = svgEl('line', {
      stroke: '#14181f', 'stroke-width': 1.1, 'stroke-dasharray': '2 2',
    }, svg);

    // 左侧总高标尺 Z(S)
    var calLine = svgEl('line', { x1: 86, x2: 86, stroke: '#17569e', 'stroke-width': 1.25 }, svg);
    var calTop = svgEl('line', { x1: 80, x2: 92, stroke: '#17569e', 'stroke-width': 1.25 }, svg);
    var calBot = svgEl('line', { x1: 80, x2: 92, y1: BASE_Y, y2: BASE_Y, stroke: '#17569e', 'stroke-width': 1.25 }, svg);
    var calTick = svgEl('line', { x1: 72, x2: 86, stroke: '#17569e', 'stroke-width': 1.1 }, svg);

    var calLabel1 = svgEl('text', {
      x: 68, 'text-anchor': 'end', 'font-size': 12, 'font-weight': 700, fill: '#0f1318',
      'font-family': 'JetBrains Mono, SFMono-Regular, Menlo, monospace',
    }, svg);
    var calLabel2 = svgEl('text', {
      x: 68, 'text-anchor': 'end', 'font-size': 11, fill: '#434c58',
      'font-family': '-apple-system, PingFang SC, sans-serif',
    }, svg);

    // 右侧固定分层标注（防滑块拖动时文字碰撞）
    var labelFont = '-apple-system, PingFang SC, sans-serif';
    var monoFont = 'JetBrains Mono, SFMono-Regular, Menlo, monospace';
    svgEl('text', { x: 276, y: 70, 'font-size': 11.5, 'font-weight': 700, fill: '#0f1318', 'font-family': labelFont }, svg).textContent = '虚线风化层';
    var ghostReadout = svgEl('text', { x: 276, y: 86, 'font-size': 11, fill: '#17569e', 'font-family': monoFont }, svg);

    svgEl('text', { x: 276, y: 146, 'font-size': 11.5, 'font-weight': 700, fill: '#0f1318', 'font-family': labelFont }, svg).textContent = '实心柱体 Z·R';
    var solidReadout = svgEl('text', { x: 276, y: 162, 'font-size': 11, fill: '#17569e', 'font-family': monoFont }, svg);

    svgEl('text', { x: 276, y: 218, 'font-size': 11.5, 'font-weight': 700, fill: '#0f1318', 'font-family': labelFont }, svg).textContent = '斜撑与基座';
    var braceReadout = svgEl('text', { x: 276, y: 234, 'font-size': 11, fill: '#434c58', 'font-family': labelFont }, svg);

    svgEl('text', { x: 276, y: 270, 'font-size': 11.5, 'font-weight': 700, fill: '#0f1318', 'font-family': labelFont }, svg).textContent = '地下桩基';
    var pileReadout = svgEl('text', { x: 276, y: 286, 'font-size': 11, fill: '#434c58', 'font-family': labelFont }, svg);

    var leaderGhost = svgEl('line', { stroke: '#17569e', 'stroke-width': 0.9, 'stroke-dasharray': '2 2' }, svg);
    var leaderSolid = svgEl('line', { stroke: '#17569e', 'stroke-width': 0.9 }, svg);
    var leaderBrace = svgEl('line', { x1: 248, y1: BASE_Y - 5, x2: 272, y2: 220, stroke: '#14181f', 'stroke-width': 0.9 }, svg);

    // 顶部图标题
    svgEl('text', {
      x: 14, y: 22, 'font-size': 11, 'font-weight': 500, fill: '#434c58',
      'font-family': monoFont,
    }, svg).textContent = 'FSRS-6 · 2.5D COLUMN ANATOMY';

    svgWrap.appendChild(svg);

    // 右侧实时读数卡 + 迷你遗忘曲线
    var side = domEl('div', 'cm-side');
    var metrics = domEl('div', 'cm-metrics');

    var mR = domEl('div', 'cm-metric');
    mR.appendChild(domEl('span', 'cm-metric-k', '可提取率 R(t)'));
    var mRVal = domEl('span', 'cm-metric-v', '');
    mR.appendChild(mRVal);

    var mZ = domEl('div', 'cm-metric');
    mZ.appendChild(domEl('span', 'cm-metric-k', '封顶总高 Z(S)'));
    var mZVal = domEl('span', 'cm-metric-v', '');
    mZ.appendChild(mZVal);

    var mStatus = domEl('div', 'cm-metric cm-metric--full');
    mStatus.appendChild(domEl('span', 'cm-metric-k', '状态判定'));
    var statusBadge = domEl('span', 'iw-badge iw-badge--hold', '');
    mStatus.appendChild(statusBadge);

    metrics.appendChild(mR);
    metrics.appendChild(mZ);
    metrics.appendChild(mStatus);

    var curveCard = domEl('div', 'cm-curve-card');
    var curveHead = domEl('div', 'cm-curve-head');
    curveHead.appendChild(domEl('span', null, '遗忘曲线 R(t, S)'));
    var curveAxisVal = domEl('span', null, 'Δt 0–60d');
    curveHead.appendChild(curveAxisVal);

    var curveSvg = svgEl('svg', {
      viewBox: '0 0 220 132',
      class: 'cm-curve-svg',
      'aria-hidden': 'true',
    });
    var cPadL = 28;
    var cPadR = 10;
    var cPadT = 10;
    var cPadB = 22;
    var cW = 220 - cPadL - cPadR;
    var cH = 132 - cPadT - cPadB;

    function cx(t) { return cPadL + (t / T_MAX) * cW; }
    function cy(r) { return cPadT + (1 - r) * cH; }

    // 70%-90% 黄金修复窗色带
    svgEl('rect', {
      x: cPadL, y: cy(0.9), width: cW, height: cy(0.7) - cy(0.9),
      fill: 'rgba(239, 229, 41, 0.36)',
    }, curveSvg);
    svgEl('line', { x1: cPadL, y1: cy(0.9), x2: cPadL + cW, y2: cy(0.9), stroke: '#57564f', 'stroke-width': 0.8, 'stroke-dasharray': '3 2' }, curveSvg);
    svgEl('line', { x1: cPadL, y1: cy(0.7), x2: cPadL + cW, y2: cy(0.7), stroke: '#57564f', 'stroke-width': 0.8, 'stroke-dasharray': '3 2' }, curveSvg);

    // 坐标轴
    svgEl('line', { x1: cPadL, y1: cPadT, x2: cPadL, y2: cPadT + cH, stroke: '#272720', 'stroke-width': 1 }, curveSvg);
    svgEl('line', { x1: cPadL, y1: cPadT + cH, x2: cPadL + cW, y2: cPadT + cH, stroke: '#272720', 'stroke-width': 1 }, curveSvg);

    // 刻度文字
    [[1.0, '100'], [0.9, '90'], [0.7, '70'], [0.0, '0']].forEach(function (pair) {
      svgEl('text', {
        x: cPadL - 4, y: cy(pair[0]) + 3, 'text-anchor': 'end', 'font-size': 8.5, fill: '#434c58',
        'font-family': monoFont,
      }, curveSvg).textContent = pair[1];
    });
    [[0, '0d'], [30, '30d'], [60, '60d']].forEach(function (pair) {
      svgEl('text', {
        x: cx(pair[0]), y: cPadT + cH + 12,
        'text-anchor': pair[0] === 0 ? 'start' : pair[0] === 60 ? 'end' : 'middle',
        'font-size': 8.5, fill: '#434c58', 'font-family': monoFont,
      }, curveSvg).textContent = pair[1];
    });

    var curvePath = svgEl('path', { fill: 'none', stroke: '#17569e', 'stroke-width': 2 }, curveSvg);
    var dotV = svgEl('line', { stroke: '#272720', 'stroke-width': 0.9, 'stroke-dasharray': '2 2' }, curveSvg);
    var dotH = svgEl('line', { stroke: '#272720', 'stroke-width': 0.9, 'stroke-dasharray': '2 2' }, curveSvg);
    var dot = svgEl('circle', { r: 4, fill: '#9e2a2b', stroke: '#ffffff', 'stroke-width': 1.5 }, curveSvg);

    var keyRow = domEl('div', 'cm-key-row');
    var k1 = domEl('span', 'cm-key-item');
    k1.appendChild(domEl('span', 'cm-band'));
    k1.appendChild(document.createTextNode('黄金窗 70–90%'));
    var k2 = domEl('span', 'cm-key-item');
    k2.appendChild(domEl('span', 'cm-dot'));
    k2.appendChild(document.createTextNode('R(t, S)'));
    keyRow.appendChild(k1);
    keyRow.appendChild(k2);

    curveCard.appendChild(curveHead);
    curveCard.appendChild(curveSvg);
    curveCard.appendChild(keyRow);

    side.appendChild(metrics);
    side.appendChild(curveCard);

    layout.appendChild(svgWrap);
    layout.appendChild(side);

    stage.textContent = '';
    stage.appendChild(layout);

    // 控件区构建
    var presetsWrap = domEl('div', 'cm-presets');
    presetsWrap.setAttribute('role', 'group');
    presetsWrap.setAttribute('aria-label', '快捷预设与复习操作');

    var presetBtns = {};
    PRESETS.forEach(function (p) {
      var btn = domEl('button', 'cm-btn', p.label);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', function () {
        state.S = p.S;
        state.t = p.t;
        state.lapses = p.lapses;
        state.depth = p.depth;
        state.preset = p.id;
        lastNote = '';
        syncControls();
        render();
      });
      presetsWrap.appendChild(btn);
      presetBtns[p.id] = btn;
    });

    var reviewBtn = domEl('button', 'cm-btn cm-btn--review', '点一次「记得」复习');
    reviewBtn.type = 'button';
    var lastNote = '';
    reviewBtn.addEventListener('click', function () {
      var prevS = state.S;
      var curR = calcR(state.t, state.S);
      var nextS = Math.min(S_MAX, Math.max(prevS + 2, Math.round(prevS * (1.2 + 2.2 * (1 - curR)))));
      state.t = 0;
      state.S = nextS;
      state.preset = '';
      lastNote = '已完成一次「记得」复习：Δt 归零，稳定度 S 从 ' + prevS + ' 天升至 ' + nextS + ' 天，水位补满至 100%。';
      syncControls();
      render();
    });
    presetsWrap.appendChild(reviewBtn);

    var sliders = domEl('div', 'cm-sliders');

    function makeSlider(id, label, min, max, unit) {
      var field = domEl('div', 'cm-field');
      var top = domEl('div', 'cm-field-top');
      var lbl = domEl('label', null, label);
      lbl.setAttribute('for', id);
      var val = domEl('span', 'cm-field-val', '');
      top.appendChild(lbl);
      top.appendChild(val);

      var input = document.createElement('input');
      input.type = 'range';
      input.id = id;
      input.className = 'cm-range';
      input.min = String(min);
      input.max = String(max);
      input.step = '1';

      field.appendChild(top);
      field.appendChild(input);
      return { field: field, input: input, val: val, unit: unit };
    }

    var uid = 'cm-' + Math.random().toString(36).slice(2, 7);
    var sT = makeSlider(uid + '-t', '距上次复习 Δt', 0, T_MAX, ' 天');
    var sS = makeSlider(uid + '-s', '记忆稳定度 S', 1, S_MAX, ' 天');
    var sL = makeSlider(uid + '-l', '卡壳次数 lapses', 0, 5, ' 次');

    sT.input.addEventListener('input', function () {
      state.t = Number(sT.input.value);
      state.preset = '';
      lastNote = '';
      render();
    });
    sS.input.addEventListener('input', function () {
      state.S = Number(sS.input.value);
      state.preset = '';
      lastNote = '';
      render();
    });
    sL.input.addEventListener('input', function () {
      state.lapses = Number(sL.input.value);
      state.preset = '';
      lastNote = '';
      render();
    });

    var depthField = domEl('div', 'cm-field');
    var depthTop = domEl('div', 'cm-field-top');
    depthTop.appendChild(domEl('span', null, '苏格拉底深挖'));
    var depthVal = domEl('span', 'cm-field-val', '');
    depthTop.appendChild(depthVal);

    var seg = domEl('div', 'cm-seg');
    seg.setAttribute('role', 'group');
    seg.setAttribute('aria-label', '苏格拉底深挖档位');
    var depthBtns = [];
    for (var d = 0; d <= 3; d += 1) {
      (function (lvl) {
        var db = domEl('button', 'cm-seg-btn', String(lvl));
        db.type = 'button';
        db.setAttribute('aria-pressed', 'false');
        db.addEventListener('click', function () {
          state.depth = lvl;
          state.preset = '';
          lastNote = '';
          render();
        });
        seg.appendChild(db);
        depthBtns.push(db);
      }(d));
    }
    depthField.appendChild(depthTop);
    depthField.appendChild(seg);

    sliders.appendChild(sT.field);
    sliders.appendChild(sS.field);
    sliders.appendChild(sL.field);
    sliders.appendChild(depthField);

    var diag = domEl('div', 'cm-diag');
    diag.setAttribute('role', 'status');
    diag.setAttribute('aria-live', 'polite');
    var diagText = domEl('div', 'cm-diag-text', '');
    diag.appendChild(diagText);

    controls.textContent = '';
    controls.appendChild(presetsWrap);
    controls.appendChild(sliders);
    controls.appendChild(diag);

    function syncControls() {
      sT.input.value = String(state.t);
      sS.input.value = String(state.S);
      sL.input.value = String(state.lapses);
    }

    function renderPiles(depth) {
      pilesGroup.textContent = '';
      if (depth <= 0) return;
      var count = depth + 1; // 1->2, 2->3, 3->4
      var pileH = depth === 1 ? 18 : depth === 2 ? 36 : 54;
      var startX = 128;
      var endX = 238;
      var yTop = BASE_Y + 10;
      for (var i = 0; i < count; i += 1) {
        var x = count === 1 ? (startX + endX) / 2 : startX + ((endX - startX) * i) / (count - 1);
        svgEl('rect', {
          x: x - 3.5, y: yTop, width: 7, height: pileH,
          fill: depth === 3 ? '#14181f' : '#272720',
        }, pilesGroup);
        svgEl('rect', {
          x: x - 6, y: yTop + pileH - 3, width: 12, height: 3,
          fill: '#17569e',
        }, pilesGroup);
      }
      if (depth >= 2) {
        svgEl('line', {
          x1: startX, y1: yTop + 16, x2: endX, y2: yTop + 16,
          stroke: '#17569e', 'stroke-width': 1.5,
        }, pilesGroup);
      }
      if (depth === 3) {
        svgEl('line', {
          x1: startX, y1: yTop + 34, x2: endX, y2: yTop + 34,
          stroke: '#17569e', 'stroke-width': 1.5,
        }, pilesGroup);
      }
    }

    function renderBraces(reinforced, solidTopY, solidBottomY, solidH) {
      bracesGroup.textContent = '';
      if (!reinforced || solidH < 10) return;
      var bays = Math.min(3, Math.max(1, Math.floor(solidH / 44)));
      var bayH = solidH / bays;
      for (var i = 0; i < bays; i += 1) {
        var y1 = solidTopY + i * bayH + 2;
        var y2 = solidTopY + (i + 1) * bayH - 2;
        if (y2 <= y1 + 4) continue;
        svgEl('line', { x1: COL_X + 3, y1: y1, x2: COL_X + FRONT_W - 3, y2: y2, stroke: '#14181f', 'stroke-width': 1.25 }, bracesGroup);
        svgEl('line', { x1: COL_X + FRONT_W - 3, y1: y1, x2: COL_X + 3, y2: y2, stroke: '#14181f', 'stroke-width': 1.25 }, bracesGroup);
      }
    }

    function render() {
      var R = calcR(state.t, state.S);
      var rPct = Math.round(R * 1000) / 10;
      var Z = calcZ(state.S);
      var zSolid = Z * R;
      var zGhost = Z * (1 - R);
      var reinforced = state.lapses >= 1;
      var colTopY = BASE_Y - Z;
      var waterY = BASE_Y - zSolid;
      var colBaseY = reinforced ? BASE_Y - 10 : BASE_Y;
      var drawnSolidH = Math.max(0, colBaseY - waterY);

      steppedBase.setAttribute('opacity', reinforced ? '1' : '0');

      // 实心体块
      solidGroup.setAttribute('opacity', zSolid > 1 ? '1' : '0');
      var solidY = Math.min(waterY, colBaseY);
      solidFront.setAttribute('x', COL_X);
      solidFront.setAttribute('y', solidY);
      solidFront.setAttribute('width', FRONT_W);
      solidFront.setAttribute('height', drawnSolidH);
      solidSide.setAttribute('x', COL_X + FRONT_W);
      solidSide.setAttribute('y', solidY);
      solidSide.setAttribute('width', SIDE_W);
      solidSide.setAttribute('height', drawnSolidH);
      solidTop.setAttribute('points',
        COL_X + ',' + solidY + ' ' +
        (COL_X + DX) + ',' + (solidY + DY) + ' ' +
        (COL_X + FRONT_W + SIDE_W + DX) + ',' + (solidY + DY) + ' ' +
        (COL_X + FRONT_W + SIDE_W) + ',' + solidY
      );

      renderBraces(reinforced, solidY, colBaseY, drawnSolidH);

      // 顶部虚线风化层
      var hasGhost = zGhost >= 2;
      ghostGroup.setAttribute('opacity', hasGhost ? '1' : '0');
      ghostFront.setAttribute('x', COL_X);
      ghostFront.setAttribute('y', colTopY);
      ghostFront.setAttribute('width', FRONT_W + SIDE_W);
      ghostFront.setAttribute('height', zGhost);
      ghostMid.setAttribute('x1', COL_X + FRONT_W);
      ghostMid.setAttribute('y1', colTopY);
      ghostMid.setAttribute('x2', COL_X + FRONT_W);
      ghostMid.setAttribute('y2', waterY);
      ghostBack.setAttribute('x1', COL_X + FRONT_W + SIDE_W + DX);
      ghostBack.setAttribute('y1', colTopY + DY);
      ghostBack.setAttribute('x2', COL_X + FRONT_W + SIDE_W + DX);
      ghostBack.setAttribute('y2', waterY + DY);
      ghostTop.setAttribute('points',
        COL_X + ',' + colTopY + ' ' +
        (COL_X + DX) + ',' + (colTopY + DY) + ' ' +
        (COL_X + FRONT_W + SIDE_W + DX) + ',' + (colTopY + DY) + ' ' +
        (COL_X + FRONT_W + SIDE_W) + ',' + colTopY
      );

      waterLine.setAttribute('x1', COL_X - 18);
      waterLine.setAttribute('y1', waterY);
      waterLine.setAttribute('x2', COL_X + FRONT_W + SIDE_W + 16);
      waterLine.setAttribute('y2', waterY);
      waterLine.setAttribute('opacity', hasGhost ? '1' : '0');

      // 标尺
      var midY = (colTopY + BASE_Y) / 2;
      calLine.setAttribute('y1', colTopY);
      calLine.setAttribute('y2', BASE_Y);
      calTop.setAttribute('y1', colTopY);
      calTop.setAttribute('y2', colTopY);
      calTick.setAttribute('y1', midY);
      calTick.setAttribute('y2', midY);
      calLabel1.setAttribute('y', midY - 2);
      calLabel1.textContent = 'Z ' + Math.round(Z) + 'u';
      calLabel2.setAttribute('y', midY + 14);
      calLabel2.textContent = 'S = ' + state.S + ' 天';

      // 右侧引线与数值
      ghostReadout.textContent = Math.round(zGhost) + 'u (' + (100 - rPct).toFixed(1) + '%)';
      solidReadout.textContent = Math.round(zSolid) + 'u (' + rPct.toFixed(1) + '%)';
      braceReadout.textContent = reinforced ? '已启用 · ' + state.lapses + ' 次卡壳' : '未触发 · 无卡壳';
      pileReadout.textContent = state.depth + ' 档' + (state.depth === 0 ? ' · 浅表无桩' : state.depth === 3 ? ' · 直抵岩层' : '');

      var ghostMidY = colTopY + zGhost / 2;
      leaderGhost.setAttribute('x1', COL_X + FRONT_W + SIDE_W + 2);
      leaderGhost.setAttribute('y1', hasGhost ? ghostMidY : colTopY);
      leaderGhost.setAttribute('x2', 272);
      leaderGhost.setAttribute('y2', 74);
      leaderGhost.setAttribute('opacity', hasGhost ? '0.9' : '0.28');

      leaderSolid.setAttribute('x1', COL_X + FRONT_W + SIDE_W + 2);
      leaderSolid.setAttribute('y1', Math.min(BASE_Y - 12, waterY + zSolid / 2));
      leaderSolid.setAttribute('x2', 272);
      leaderSolid.setAttribute('y2', 150);
      leaderBrace.setAttribute('opacity', reinforced ? '0.9' : '0.25');

      renderPiles(state.depth);

      // 右侧读数与三重编码状态
      mRVal.textContent = rPct.toFixed(1) + '%';
      mZVal.textContent = Math.round(Z) + ' u';

      var statusText;
      if (R >= 0.9) {
        statusBadge.className = 'iw-badge iw-badge--pass';
        statusBadge.textContent = '✓ 稳固';
        statusText = '稳固记忆区（R ≥ 90%），暂无需打扰。';
      } else if (R >= 0.7) {
        statusBadge.className = 'iw-badge iw-badge--hold';
        statusBadge.textContent = '! 黄金修复窗';
        statusText = '黄金修复窗（70%–90%），此时复习性价比最高。';
      } else {
        statusBadge.className = 'iw-badge iw-badge--block';
        statusBadge.textContent = '✕ 遗忘风险';
        statusText = '遗忘风险区（R < 70%），顶部脚手架风化显著。';
      }

      // 迷你遗忘曲线
      var dStr = '';
      for (var t = 0; t <= T_MAX; t += 2) {
        dStr += (t === 0 ? 'M' : 'L') + cx(t).toFixed(1) + ',' + cy(calcR(t, state.S)).toFixed(1);
      }
      curvePath.setAttribute('d', dStr);
      var px = cx(state.t);
      var py = cy(R);
      dot.setAttribute('cx', px.toFixed(1));
      dot.setAttribute('cy', py.toFixed(1));
      dotV.setAttribute('x1', px.toFixed(1));
      dotV.setAttribute('x2', px.toFixed(1));
      dotV.setAttribute('y1', py.toFixed(1));
      dotV.setAttribute('y2', String(cPadT + cH));
      dotH.setAttribute('x1', String(cPadL));
      dotH.setAttribute('x2', px.toFixed(1));
      dotH.setAttribute('y1', py.toFixed(1));
      dotH.setAttribute('y2', py.toFixed(1));
      curveAxisVal.textContent = '当前 Δt=' + state.t + 'd';

      // 控件同步
      sT.val.textContent = state.t + sT.unit;
      sS.val.textContent = state.S + sS.unit;
      sL.val.textContent = state.lapses + sL.unit;
      depthVal.textContent = state.depth + ' 档';

      PRESETS.forEach(function (p) {
        presetBtns[p.id].setAttribute('aria-pressed', state.preset === p.id ? 'true' : 'false');
      });
      for (var b = 0; b < depthBtns.length; b += 1) {
        depthBtns[b].setAttribute('aria-pressed', state.depth === b ? 'true' : 'false');
      }

      svg.setAttribute(
        'aria-label',
        'FSRS-6 记忆立柱：稳定度 ' + state.S + ' 天，距上次复习 ' + state.t + ' 天，可提取率 ' + rPct.toFixed(1) + '%，封顶高度 ' + Math.round(Z) + 'u，卡壳 ' + state.lapses + ' 次，桩基 ' + state.depth + ' 档。'
      );

      diagText.textContent = lastNote || (
        '当前：S=' + state.S + 'd，Δt=' + state.t + 'd，R=' + rPct.toFixed(1) + '%。' +
        statusText + (reinforced ? ' 外墙已焊斜撑与阶梯基座。' : ' 尚未触发抗震斜撑。')
      );
    }

    syncControls();
    render();
  }

  if (window.MATSURI_WIDGETS) {
    window.MATSURI_WIDGETS.register('cognitive-map-dsr-sim', mount);
  }
}());
