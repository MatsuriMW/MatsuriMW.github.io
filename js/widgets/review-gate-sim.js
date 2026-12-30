(function () {
  'use strict';

  var BADGES = {
    pass: { cls: 'iw-badge iw-badge--pass', text: '✓ PASS' },
    hold: { cls: 'iw-badge iw-badge--hold', text: '! HOLD' },
    block: { cls: 'iw-badge iw-badge--block', text: '✕ BLOCK' },
    idle: { cls: 'iw-badge iw-badge--idle', text: '· WAIT' },
  };

  var STATIONS = [
    { idx: '01', title: 'PR 事件门铃', desc: '仅传 repo/PR#/SHA，隔离正文防注入' },
    { idx: '02', title: '独立 Review Loop', desc: '物理隔离审查模型，输出结论、线程与正文建议' },
    { idx: '03', title: '双层合前硬闸门', desc: 'L1 封死 --admin，L2 校验状态检查与建议锁' },
    { idx: '04', title: '落主干 & L3 审计', desc: '合并后定时回溯已合 PR，兜底受限私有仓' },
  ];

  var SCENARIOS = [
    {
      id: 'pass',
      label: '正常通过',
      diag: '命中层级：全部放行 ｜ 原因：当前 head_sha 已有 approved 回执、0 未决线程且正文无遗留建议 ｜ 解锁动作：可由人工拍板正常合并。',
      nodes: [
        { state: 'pass', foot: 'meta only' },
        { state: 'pass', foot: '0 线程 / 0 建议' },
        { state: 'pass', foot: 'L1/L2 全绿' },
        { state: 'pass', foot: '已留痕归档' },
      ],
      locks: [
        { name: 'L1 本地闸门', state: 'pass', val: '✓ 放行' },
        { name: 'L2 远端保护', state: 'pass', val: '✓ 全绿' },
        { name: '正文建议锁', state: 'pass', val: '✓ 清零' },
        { name: 'L3 审计看门狗', state: 'pass', val: '✓ 留痕' },
      ],
      steps: [
        '步骤 1/4：纯元数据门铃唤醒审查，不包含不可信 PR 标题或正文。',
        '步骤 2/4：独立审查基于最新 head_sha 给出 approved，无未决线程与正文建议。',
        '步骤 3/4：L1 本地闸门与 L2 远端状态检查同时亮绿灯，允许进入拍板环节。',
        '步骤 4/4：人工拍板合并落主干，L3 看门狗记录通过回执并归档。',
      ],
    },
    {
      id: 'approved-notes',
      label: '正文藏建议',
      diag: '命中层级：L1 + L2 正文建议锁 ｜ 原因：Review 为 approved，但正文附带 2 条可执行建议 ｜ 解锁动作：逐条修复复审或授权账号显式确认。',
      nodes: [
        { state: 'pass', foot: 'SHA a1b2c3d' },
        { state: 'hold', foot: 'approved+2建议' },
        { state: 'hold', foot: '正文锁亮灯' },
        { state: 'idle', foot: '等待确认解锁' },
      ],
      locks: [
        { name: 'L1 本地闸门', state: 'block', val: '✕ 拦截' },
        { name: 'L2 远端保护', state: 'hold', val: '! 待确认' },
        { name: '正文建议锁', state: 'hold', val: '! 未确认' },
        { name: 'L3 审计看门狗', state: 'idle', val: '· 待命' },
      ],
      steps: [
        '步骤 1/4：门铃仅传递仓库名、PR 号与提交哈希 a1b2c3d，无注入面。',
        '步骤 2/4：模型虽返回 approved，但正文「其他建议」里藏着 2 条可修复问题。',
        '步骤 3/4：正文确认锁触发拦截，防止 AI 只盯通过标签而把问题合进主干。',
        '步骤 4/4：主干合并被挂起，须逐条修复或由授权账号显式回应后才放行。',
      ],
    },
    {
      id: 'force-admin',
      label: '强行 --admin',
      diag: '命中层级：L1 CLI 包装器与钩子 ｜ 原因：检测到 --admin 强合参数且缺当前提交有效回执 ｜ 解锁动作：撤掉强合参数，补齐修复与复审。',
      nodes: [
        { state: 'pass', foot: '已触发门铃' },
        { state: 'block', foot: '缺有效批准' },
        { state: 'block', foot: '封死 --admin' },
        { state: 'idle', foot: '主干未被污染' },
      ],
      locks: [
        { name: 'L1 本地闸门', state: 'block', val: '✕ 封死' },
        { name: 'L2 远端保护', state: 'block', val: '✕ 锁合并' },
        { name: '正文建议锁', state: 'idle', val: '· 未进入' },
        { name: 'L3 审计看门狗', state: 'pass', val: '✓ 兜底' },
      ],
      steps: [
        '步骤 1/4：事件门铃已唤醒独立审查，等待当前提交的规范回执。',
        '步骤 2/4：当前提交尚未获批或仍有未关闭线程，不具备合并前提。',
        '步骤 3/4：L1 命令行包装器与调用前钩子直接阻断 --admin 强合尝试。',
        '步骤 4/4：违规合并被挡在本地；即便平台侧绕过，L3 事后巡检仍会告警。',
      ],
    },
    {
      id: 'stale-sha',
      label: '过期 SHA / 漏审',
      diag: '命中层级：L2 远端保护 + L3 审计 ｜ 原因：旧 approved 只绑定 a1b2c3d，未覆盖新提交 f9e8d7c ｜ 解锁动作：按最新 SHA 重跑独立复审。',
      nodes: [
        { state: 'pass', foot: '新提交 f9e8d7c' },
        { state: 'block', foot: '旧 SHA 已失效' },
        { state: 'block', foot: 'SHA 不匹配' },
        { state: 'hold', foot: '私有仓 L3 兜底' },
      ],
      locks: [
        { name: 'L1 本地闸门', state: 'block', val: '✕ 拒合' },
        { name: 'L2 远端保护', state: 'block', val: '✕ SHA失配' },
        { name: '正文建议锁', state: 'idle', val: '· 未进入' },
        { name: 'L3 审计看门狗', state: 'hold', val: '! 巡检' },
      ],
      steps: [
        '步骤 1/4：分支新增提交 f9e8d7c，门铃需携带新 SHA 重新唤醒审查。',
        '步骤 2/4：此前批准仅绑定旧哈希 a1b2c3d，不能代表最新代码改动。',
        '步骤 3/4：L2 状态检查核验 SHA 失配，远端合并按钮保持禁用红灯。',
        '步骤 4/4：若规则受限的私有仓发生漏审，L3 看门狗将在巡检中标红追责。',
      ],
    },
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function makeArrow() {
    var wrap = el('div', 'rg-arrow');
    wrap.setAttribute('aria-hidden', 'true');
    var ns = 'http://www.w3.org/2000/svg';
    var svgH = document.createElementNS(ns, 'svg');
    svgH.setAttribute('class', 'rg-arrow-h');
    svgH.setAttribute('viewBox', '0 0 14 14');
    var pH = document.createElementNS(ns, 'path');
    pH.setAttribute('d', 'M1 7h10M8 3.5L11.5 7 8 10.5');
    pH.setAttribute('fill', 'none');
    pH.setAttribute('stroke', 'currentColor');
    pH.setAttribute('stroke-width', '1.4');
    svgH.appendChild(pH);

    var svgV = document.createElementNS(ns, 'svg');
    svgV.setAttribute('class', 'rg-arrow-v');
    svgV.setAttribute('viewBox', '0 0 14 14');
    var pV = document.createElementNS(ns, 'path');
    pV.setAttribute('d', 'M7 1v10M3.5 8L7 11.5 10.5 8');
    pV.setAttribute('fill', 'none');
    pV.setAttribute('stroke', 'currentColor');
    pV.setAttribute('stroke-width', '1.4');
    svgV.appendChild(pV);

    wrap.appendChild(svgH);
    wrap.appendChild(svgV);
    return wrap;
  }

  function mount(ctx) {
    var stage = ctx.stage;
    var controls = ctx.controls;
    stage.classList.add('rg-stage');
    controls.classList.add('rg-controls');

    // 构建视觉区（替代 fallback 静态图）
    var head = el('div', 'rg-head');
    head.appendChild(el('span', null, 'PIPELINE · 4 STATIONS + 3-LAYER GATE'));
    var legend = el('div', 'rg-legend');
    [
      ['rg-swatch--pass', 'PASS'],
      ['rg-swatch--hold', 'HOLD'],
      ['rg-swatch--block', 'BLOCK'],
    ].forEach(function (item) {
      var li = el('span', 'rg-legend-item');
      var sw = el('span', 'rg-swatch ' + item[0]);
      sw.setAttribute('aria-hidden', 'true');
      li.appendChild(sw);
      li.appendChild(document.createTextNode(item[1]));
      legend.appendChild(li);
    });
    head.appendChild(legend);

    var flow = el('div', 'rg-flow');
    var nodeEls = [];
    for (var i = 0; i < STATIONS.length; i += 1) {
      var st = STATIONS[i];
      var card = el('div', 'rg-node');
      card.dataset.state = 'idle';

      var top = el('div', 'rg-node-top');
      var idx = el('span', 'rg-idx', st.idx);
      var badge = el('span', BADGES.idle.cls, BADGES.idle.text);
      top.appendChild(idx);
      top.appendChild(badge);

      var title = el('div', 'rg-node-title', st.title);
      var desc = el('div', 'rg-node-desc', st.desc);
      var foot = el('div', 'rg-node-foot', '');

      card.appendChild(top);
      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(foot);
      flow.appendChild(card);
      nodeEls.push({ card: card, badge: badge, foot: foot });

      if (i < STATIONS.length - 1) flow.appendChild(makeArrow());
    }

    var locksWrap = el('div', 'rg-locks');
    var lockEls = [];
    for (var j = 0; j < 4; j += 1) {
      var lockCard = el('div', 'rg-lock');
      var lockName = el('span', 'rg-lock-name', '');
      var lockVal = el('span', 'rg-lock-val', '');
      lockCard.appendChild(lockName);
      lockCard.appendChild(lockVal);
      locksWrap.appendChild(lockCard);
      lockEls.push({ card: lockCard, name: lockName, val: lockVal });
    }

    stage.textContent = '';
    stage.appendChild(head);
    stage.appendChild(flow);
    stage.appendChild(locksWrap);

    // 构建控件区
    var row = el('div', 'rg-ctrl-row');
    var scenarioGroup = el('div', 'rg-scenarios');
    scenarioGroup.setAttribute('role', 'group');
    scenarioGroup.setAttribute('aria-label', '选择门禁场景');

    var scenarioButtons = {};
    SCENARIOS.forEach(function (sc) {
      var btn = el('button', 'rg-btn', sc.label);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', function () {
        state.scenarioId = sc.id;
        state.step = 4;
        render();
      });
      scenarioGroup.appendChild(btn);
      scenarioButtons[sc.id] = btn;
    });

    var actions = el('div', 'rg-actions');
    var stepBtn = el('button', 'rg-btn', '逐步演练');
    stepBtn.type = 'button';
    stepBtn.addEventListener('click', function () {
      state.step = state.step >= 4 ? 1 : state.step + 1;
      render();
    });

    var resetBtn = el('button', 'rg-btn rg-btn--ghost', '重置');
    resetBtn.type = 'button';
    resetBtn.addEventListener('click', function () {
      state.scenarioId = 'approved-notes';
      state.step = 4;
      render();
    });

    var stepNum = el('span', 'rg-step-num', 'STEP 4/4');
    actions.appendChild(stepBtn);
    actions.appendChild(resetBtn);
    actions.appendChild(stepNum);

    row.appendChild(scenarioGroup);
    row.appendChild(actions);

    var diag = el('div', 'rg-diag');
    diag.setAttribute('role', 'status');
    diag.setAttribute('aria-live', 'polite');
    var diagText = el('div', 'rg-diag-text', '');
    diag.appendChild(diagText);

    controls.textContent = '';
    controls.appendChild(row);
    controls.appendChild(diag);

    // 默认首帧即自解释：「正文藏建议」
    var state = { scenarioId: 'approved-notes', step: 4 };

    function getScenario() {
      for (var k = 0; k < SCENARIOS.length; k += 1) {
        if (SCENARIOS[k].id === state.scenarioId) return SCENARIOS[k];
      }
      return SCENARIOS[1];
    }

    function render() {
      var sc = getScenario();
      SCENARIOS.forEach(function (item) {
        scenarioButtons[item.id].setAttribute('aria-pressed', item.id === sc.id ? 'true' : 'false');
      });

      stepNum.textContent = 'STEP ' + state.step + '/4';

      for (var n = 0; n < nodeEls.length; n += 1) {
        var reached = n < state.step;
        var active = state.step < 4 && n === state.step - 1;
        var spec = sc.nodes[n];
        var effectiveState = reached ? spec.state : 'idle';
        var b = BADGES[effectiveState] || BADGES.idle;
        nodeEls[n].card.dataset.state = effectiveState;
        nodeEls[n].card.classList.toggle('is-dim', !reached);
        nodeEls[n].card.classList.toggle('is-active', active);
        nodeEls[n].badge.className = b.cls;
        nodeEls[n].badge.textContent = b.text;
        nodeEls[n].foot.textContent = reached ? spec.foot : '待演练';
      }

      for (var m = 0; m < lockEls.length; m += 1) {
        var lk = sc.locks[m];
        var showLock = state.step >= 3 || (m === 3 && state.step === 4);
        lockEls[m].card.dataset.state = showLock ? lk.state : 'idle';
        lockEls[m].name.textContent = lk.name;
        lockEls[m].val.textContent = showLock ? lk.val : '· 待判定';
      }

      diagText.textContent = state.step < 4 ? sc.steps[state.step - 1] : sc.diag;
    }

    render();
  }

  if (window.MATSURI_WIDGETS) {
    window.MATSURI_WIDGETS.register('review-gate-sim', mount);
  }
}());
