(function () {
  'use strict';

  var BADGES = {
    pass: { cls: 'iw-badge iw-badge--pass', text: '✓ PASS' },
    hold: { cls: 'iw-badge iw-badge--hold', text: '! HOLD' },
    block: { cls: 'iw-badge iw-badge--block', text: '✕ BLOCK' },
    idle: { cls: 'iw-badge iw-badge--idle', text: '· WAIT' },
  };

  var SCENARIOS = [
    {
      id: 'two-round-spec',
      label: '两轮审查落盘',
      role: '油门推进',
      gain: '6 字 → 73 字',
      slot: '用户消息末尾（高权重）',
      spokenParts: [
        { text: '针对这个方案，' },
        { text: '⟦两轮审查落盘⟧', chip: 'match' },
        { text: '。' },
      ],
      spokenFoot: '命中 1 个触发词',
      expandedText: '结合当前本地代码与实际运行情况，把这份改进方案审查并迭代两轮，确认能落地后落盘成 spec，再新开一个会话把 spec 和必要上下文交接过去执行。',
      expandedFoot: '真实片段 · 73 字原样展开',
      injectTitle: '末尾高权重注入',
      injectDesc: '先审查两轮再落盘交接，平时不占全局系统提示词空间。',
      injectFoot: '软引导 + 新会话隔离',
      states: ['pass', 'pass', 'pass'],
      diag: '诊断：口述仅 6 个触发字，Voxt 保护 ⟦两轮审查落盘⟧ 后原样展开 73 字工程约束，直接落在最新一轮用户消息里，避免口语衰减。',
      steps: [
        '步骤 1/3：本机 ASR 识别出预设触发词，用 ⟦两轮审查落盘⟧ 标记保护，避免被文本整理改写。',
        '步骤 2/3：整理完成后展开为 73 字真实片段原文，信息密度放大约 12 倍且无口语水词。',
        '步骤 3/3：完整指令出现在最新一条用户消息末尾，获得比全局静态手册更高的注意力权重。',
      ],
    },
    {
      id: 'minimal-diff',
      label: '锁定最小改动',
      role: '范围刹车',
      gain: '6 字 → 85 字',
      slot: '用户消息末尾（高权重）',
      spokenParts: [
        { text: '交易脚本先别重构，' },
        { text: '⟦锁定最小改动⟧', chip: 'match' },
        { text: '。' },
      ],
      spokenFoot: '命中 1 个触发词',
      expandedText: '这次只做最小手术式改动：严格限定在当前问题范围内，不要顺手重构无关代码、不要改动无关文件与命名、不要新增依赖；改完列出改动清单和影响面，跑最小相关验证确认未破坏现有行为。',
      expandedFoot: '真实片段 · 85 字原样展开',
      injectTitle: '锁死爆炸半径',
      injectDesc: '禁止顺手重构和新增依赖，配合测试验证未破坏现有行为。',
      injectFoot: '与「抽统一层」成对切换',
      states: ['pass', 'pass', 'pass'],
      diag: '诊断：在交易脚本或上游分支等高风险仓库里，6 个字即可切回保守模式，阻止模型顺手乱改无关代码。',
      steps: [
        '步骤 1/3：触发词已升级为「锁定最小改动」，明确表达指令意图，降低日常聊天误触率。',
        '步骤 2/3：展开为 85 字真实片段原文，把范围边界、禁用项和验证动作一次写全。',
        '步骤 3/3：约束紧贴当前报错与文件列表，模型更容易守住最小改动范围。',
      ],
    },
    {
      id: 'stop-rethink',
      label: '停手重想',
      role: '死循环熔断',
      gain: '4 字 → 82 字',
      slot: '中断当前补丁路径',
      spokenParts: [
        { text: '连续改崩三次了，' },
        { text: '⟦停手重想⟧', chip: 'hold' },
        { text: '。' },
      ],
      spokenFoot: '命中熔断触发词',
      expandedText: '先停手，不要再往刚才的补丁上继续叠补丁。先复盘已经试过什么、各自被什么真实证据证伪，把无效的试探性改动清干净，再从第一性原理提出 2 个不同方向的新假设并逐一验证。',
      expandedFoot: '真实片段 · 82 字原样展开',
      injectTitle: '暂停叠补丁',
      injectDesc: '要求先清掉无效改动、复盘证伪记录，再提 2 个新假设验证。',
      injectFoot: '等待人工审视新假设',
      states: ['pass', 'pass', 'hold'],
      diag: '诊断：连续修错失败后切到 ! HOLD 熔断态，先清理现场、列出被证伪的尝试，再换方向验证。',
      steps: [
        '步骤 1/3：仅喊出 4 个字「停手重想」，立刻打断模型的惯性修补循环。',
        '步骤 2/3：展开为 82 字熔断指令，强制模型回顾真实报错证据并清空无效补丁。',
        '步骤 3/3：状态转为 ! HOLD，产出 2 个新假设供核对，避免越改越脏。',
      ],
    },
    {
      id: 'no-false-trigger',
      label: '日常防误触',
      role: '零误触对照',
      gain: '0 展开（原样保留）',
      slot: '普通聊天直通',
      spokenParts: [
        { text: '聊天里随口说“今天做个' },
        { text: '最小改动', chip: 'plain' },
        { text: '就下班”。' },
      ],
      spokenFoot: '未命中任何触发词',
      expandedText: '聊天里随口说“今天做个最小改动就下班”。',
      expandedFoot: '无展开 · 文本原样输出',
      injectTitle: '正常放行',
      injectDesc: '旧词「最小改动」已升级为「锁定最小改动」，日常闲聊不会被误炸成长段约束。',
      injectFoot: '28 条触发词互不含子串',
      states: ['pass', 'idle', 'pass'],
      diag: '诊断：日常口语里的「最小改动」缺少动词前缀「锁定」，Voxt 不予展开，原文安静直通，零误触。',
      steps: [
        '步骤 1/3：ASR 转出日常句子，子串扫描「最小改动」未匹配到完整触发词。',
        '步骤 2/3：跳过宏展开阶段，不注入任何额外提示词，保持原句不变。',
        '步骤 3/3：防误触检查通过；同样规则确保 28 条触发词在日常对话中低干扰。',
      ],
    },
    {
      id: 'mutual-conflict',
      label: '互斥冲突',
      role: '边界压测',
      gain: '2 条方向相反',
      slot: '单轮指令互相打架',
      spokenParts: [
        { text: '顺便 ' },
        { text: '⟦抽统一层⟧', chip: 'conflict' },
        { text: '，同时 ' },
        { text: '⟦锁定最小改动⟧', chip: 'conflict' },
        { text: '。' },
      ],
      spokenFoot: '警告：同时命中 2 条互斥词',
      expandedText: '“值得重构的可以直接一并处理”（63 字）  ✕  “不要顺手重构无关代码、不要改动无关文件与命名”（85 字）',
      expandedFoot: '冲突摘要 · 目标直接相反',
      injectTitle: '建议拆轮次',
      injectDesc: '同一轮混用重构油门与范围刹车，模型往往会折中糊弄或忽略其中一条。',
      injectFoot: '本轮仅挂 1 个主片段',
      states: ['hold', 'block', 'block'],
      diag: '诊断：✕ BLOCK 冲突提醒。「抽统一层」允许顺手重构，「锁定最小改动」严禁改无关代码；请按阶段拆成两轮分别触发。',
      steps: [
        '步骤 1/3：同一句话里同时出现两个方向相反的触发词，开关语义冲突。',
        '步骤 2/3：展开后的两条约束彼此矛盾，一方鼓励抽取重构，一方要求冻结无关文件。',
        '步骤 3/3：应拆开执行：先用「锁定最小改动」修完并测试，另开一步再喊「抽统一层」。',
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
    var wrap = el('div', 'vm-arrow');
    wrap.setAttribute('aria-hidden', 'true');
    var ns = 'http://www.w3.org/2000/svg';
    var svgH = document.createElementNS(ns, 'svg');
    svgH.setAttribute('class', 'vm-arrow-h');
    svgH.setAttribute('viewBox', '0 0 14 14');
    var pH = document.createElementNS(ns, 'path');
    pH.setAttribute('d', 'M1 7h10M8 3.5L11.5 7 8 10.5');
    pH.setAttribute('fill', 'none');
    pH.setAttribute('stroke', 'currentColor');
    pH.setAttribute('stroke-width', '1.4');
    svgH.appendChild(pH);

    var svgV = document.createElementNS(ns, 'svg');
    svgV.setAttribute('class', 'vm-arrow-v');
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

  function createStation(idxText, titleText) {
    var card = el('div', 'vm-node');
    card.dataset.state = 'idle';
    var top = el('div', 'vm-node-top');
    var idx = el('span', 'vm-idx', idxText);
    var badge = el('span', BADGES.idle.cls, BADGES.idle.text);
    top.appendChild(idx);
    top.appendChild(badge);
    var title = el('div', 'vm-node-title', titleText);
    var body = el('div', 'vm-node-body', '');
    var foot = el('div', 'vm-node-foot', '');
    card.appendChild(top);
    card.appendChild(title);
    card.appendChild(body);
    card.appendChild(foot);
    return { card: card, badge: badge, body: body, foot: foot };
  }

  function mount(ctx) {
    var stage = ctx.stage;
    var controls = ctx.controls;
    stage.classList.add('vm-stage');
    controls.classList.add('vm-controls');

    var head = el('div', 'vm-head');
    head.appendChild(el('span', null, 'VOICE MACRO · ASR MATCH + INJECTION'));
    var legend = el('div', 'vm-legend');
    [
      ['vm-swatch--pass', 'PASS'],
      ['vm-swatch--hold', 'HOLD'],
      ['vm-swatch--block', 'BLOCK'],
    ].forEach(function (item) {
      var li = el('span', 'vm-legend-item');
      var sw = el('span', 'vm-swatch ' + item[0]);
      sw.setAttribute('aria-hidden', 'true');
      li.appendChild(sw);
      li.appendChild(el('span', null, item[1]));
      legend.appendChild(li);
    });
    head.appendChild(legend);

    var flow = el('div', 'vm-flow');
    var s1 = createStation('01', '口述原话');
    var s2 = createStation('02', '展开结果');
    var s3 = createStation('03', '注入与协同');
    s2.card.classList.add('vm-node--wide');

    flow.appendChild(s1.card);
    flow.appendChild(makeArrow());
    flow.appendChild(s2.card);
    flow.appendChild(makeArrow());
    flow.appendChild(s3.card);

    var nodeEls = [s1, s2, s3];

    var metersWrap = el('div', 'vm-meters');
    var meterDefs = ['触发角色', '展开增益', '上下文位置'];
    var meterEls = meterDefs.map(function (label) {
      var box = el('div', 'vm-meter');
      var name = el('span', 'vm-meter-name', label);
      var val = el('span', 'vm-meter-val', '');
      box.appendChild(name);
      box.appendChild(val);
      metersWrap.appendChild(box);
      return { box: box, val: val };
    });

    stage.textContent = '';
    stage.appendChild(head);
    stage.appendChild(flow);
    stage.appendChild(metersWrap);

    var row = el('div', 'vm-ctrl-row');
    var scenarioGroup = el('div', 'vm-scenarios');
    scenarioGroup.setAttribute('role', 'group');
    scenarioGroup.setAttribute('aria-label', '选择语音宏场景');

    var scenarioButtons = {};
    SCENARIOS.forEach(function (sc) {
      var btn = el('button', 'vm-btn', sc.label);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', function () {
        state.scenarioId = sc.id;
        state.step = 3;
        render();
      });
      scenarioGroup.appendChild(btn);
      scenarioButtons[sc.id] = btn;
    });

    var actions = el('div', 'vm-actions');
    var stepBtn = el('button', 'vm-btn', '逐步演练');
    stepBtn.type = 'button';
    stepBtn.addEventListener('click', function () {
      state.step = state.step >= 3 ? 1 : state.step + 1;
      render();
    });

    var resetBtn = el('button', 'vm-btn vm-btn--ghost', '重置');
    resetBtn.type = 'button';
    resetBtn.addEventListener('click', function () {
      state.scenarioId = 'two-round-spec';
      state.step = 3;
      render();
    });

    var stepNum = el('span', 'vm-step-num', 'STEP 3/3');
    actions.appendChild(stepBtn);
    actions.appendChild(resetBtn);
    actions.appendChild(stepNum);

    row.appendChild(scenarioGroup);
    row.appendChild(actions);

    var diag = el('div', 'vm-diag');
    diag.setAttribute('role', 'status');
    diag.setAttribute('aria-live', 'polite');
    var diagText = el('div', 'vm-diag-text', '');
    diag.appendChild(diagText);

    controls.textContent = '';
    controls.appendChild(row);
    controls.appendChild(diag);

    var state = { scenarioId: 'two-round-spec', step: 3 };

    function getScenario() {
      for (var i = 0; i < SCENARIOS.length; i += 1) {
        if (SCENARIOS[i].id === state.scenarioId) return SCENARIOS[i];
      }
      return SCENARIOS[0];
    }

    function fillSpoken(container, parts) {
      container.textContent = '';
      var p = el('p', 'vm-spoken-line');
      parts.forEach(function (part) {
        if (!part.chip) {
          p.appendChild(document.createTextNode(part.text));
          return;
        }
        var chip = el('span', 'vm-chip vm-chip--' + part.chip, part.text);
        p.appendChild(chip);
      });
      container.appendChild(p);
    }

    function fillInject(container, title, desc) {
      container.textContent = '';
      container.appendChild(el('p', 'vm-inject-title', title));
      container.appendChild(el('p', 'vm-inject-desc', desc));
    }

    function render() {
      var sc = getScenario();
      SCENARIOS.forEach(function (item) {
        scenarioButtons[item.id].setAttribute('aria-pressed', item.id === sc.id ? 'true' : 'false');
      });
      stepNum.textContent = 'STEP ' + state.step + '/3';

      fillSpoken(s1.body, sc.spokenParts);
      s2.body.textContent = '';
      s2.body.appendChild(el('p', 'vm-expanded-text', sc.expandedText));
      fillInject(s3.body, sc.injectTitle, sc.injectDesc);

      var foots = [sc.spokenFoot, sc.expandedFoot, sc.injectFoot];
      for (var n = 0; n < nodeEls.length; n += 1) {
        var reached = n < state.step;
        var active = state.step < 3 && n === state.step - 1;
        var effState = reached ? sc.states[n] : 'idle';
        var b = BADGES[effState] || BADGES.idle;
        nodeEls[n].card.dataset.state = effState;
        nodeEls[n].card.classList.toggle('is-dim', !reached);
        nodeEls[n].card.classList.toggle('is-active', active);
        nodeEls[n].badge.className = b.cls;
        nodeEls[n].badge.textContent = b.text;
        nodeEls[n].foot.textContent = reached ? foots[n] : '待演练';
      }

      var vals = [sc.role, sc.gain, sc.slot];
      var mState = state.step === 3 ? sc.states[2] : 'idle';
      for (var m = 0; m < meterEls.length; m += 1) {
        meterEls[m].val.textContent = vals[m];
        meterEls[m].box.dataset.state = m === 1 && state.step >= 2 ? sc.states[1] : mState;
      }

      diagText.textContent = state.step < 3 ? sc.steps[state.step - 1] : sc.diag;
    }

    render();
  }

  if (window.MATSURI_WIDGETS) {
    window.MATSURI_WIDGETS.register('voice-macro-sim', mount);
  }
}());
