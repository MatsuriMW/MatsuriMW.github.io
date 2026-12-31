(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var LANG_KEY = 'matsuri_jw_lang';

  var I18N = {
    zh: {
      caption: '愿景图解 · 一份本地文本同时驱动 AI 记忆层、个人制卡内化与任务可视化复盘',
      ariaWidget: '开放上下文层愿景闭环图：点击任意架构块可高亮关联链路并展开对应层的 4 步工作流程',
      inputsHead: '01 · 多端输入汇流',
      coreHead: '02 · 开放上下文核心',
      coreName: 'Local Markdown',
      coreChipVision: 'file over app',
      coreChipRaw: '纯文本正本',
      coreHeadTitle: '点击切换愿景抽象层与底层文件形态',
      surfacesHead: '03 · 三端记号界面平权协同',
      loopCue: '回流 ›',
      resetLabel: '↺ 返回全景',
      resetHomeLabel: '↺ 全景',
      nextBtn: '下一步 →',
      toRawBtn: '查看底层文件形态',
      toVisionBtn: '切回愿景抽象层',
      scenarioAria: '选择愿景价值切片',
      pipeAria: '当前层 4 步流程',
      stepPrefix: 'VIEW ',
      inputs: [
        { id: 'human', tag: 'HUMAN', title: '人的记录与思考', desc: '想法、问题、决策与日常工作脉络。' },
        { id: 'agents', tag: '21+ AGENTS', title: '多端 AI 会话轨迹', desc: '跨客户端本地对话与 ACP 执行流。' },
      ],
      strands: [
        {
          id: 'memory', accent: 'blue',
          vTitle: 'AI 记忆层（Context Layer）', vSub: '结论、上下文与可复用规则',
          rTitle: 'Memory/*.md', rSub: '可审阅 Markdown 长期记忆',
        },
        {
          id: 'mind', accent: 'green',
          vTitle: '认知增量循环', vSub: '旁问、盲区与待内化概念',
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
          diag: '点击上方任意架构块，可单独查看该层的 4 步工作流程。一份开放本地文本记录同时服务 AI 记忆、个人制卡、协同与复盘。',
          glyphState: 'overview',
          flow: {
            kicker: 'FLOW · 全景闭环',
            title: '多端输入 → 本地正本 → 三端消费 → 持续回流',
            tone: 'ink',
            steps: [
              { idx: '01', name: '双轨采集', desc: '汇聚人的大纲日记与 21+ Agent 本地会话。', detail: '人的思考、决策与 21+ 本地 Agent 对话轨迹并行落点，不改变原有记录习惯。' },
              { idx: '02', name: '文本归一', desc: '写入开放本地 Markdown 四条上下文脉络。', detail: '以 file over app 为原则，所有记忆、闪卡、任务索引与时间依据都留在纯文本正本中。' },
              { idx: '03', name: '三端投影', desc: 'Agent Deck、认知地图与螺旋日程平权读取。', detail: '三个记号界面分别承载记忆协同、FSRS-6 内化与 12h 螺旋时间复盘，互不锁定。' },
              { idx: '04', name: '写回闭环', desc: '决策、卡状态与真实耗时沉淀回本地文件。', detail: '核验后的结论与时间偏差持续写回 Context Layer，让下一轮 AI 协作与排程更准确。' },
            ],
          },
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
          flow: {
            kicker: 'FLOW · AI 记忆层',
            title: '捕获会话 → Dreaming 提炼 → 隐私闸门 → MCP 注入',
            tone: 'blue',
            steps: [
              { idx: '01', name: '会话捕获', desc: '扫描本地多客户端对话与项目关键决策。', detail: '从本地 JSONL、node:sqlite 与 ACP 执行流抓取高信号结论与踩坑记录。' },
              { idx: '02', name: 'Dreaming', desc: '提炼并合并为一文一条 Markdown 记忆。', detail: '参考 OKF 与 Supermemory 思路，记录来源、核验状态与有效期，避免记忆堆积。' },
              { idx: '03', name: '隐私闸门', desc: 'ContextBundle 按需审阅与脱敏筛选。', detail: '人可随时在纯文本中编辑或拒绝敏感条目，决定哪些上下文交给外部模型。' },
              { idx: '04', name: 'MCP 供给', desc: '经 FTS5 MCP 注入 9 家外部 AI 客户端。', detail: '通过 Recall Hook v3 与 Memory MCP v2 自动召回相关记忆，跨工具持续累积。' },
            ],
          },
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
          flow: {
            kicker: 'FLOW · 认知内化',
            title: '识别盲区 → 收割入箱 → FSRS-6 排期 → 2.5D 内化',
            tone: 'green',
            steps: [
              { idx: '01', name: '识别盲区', desc: '从日记旁问与 AI 对话里揪出卡壳概念。', detail: '把真正阻碍推进或反复追问的问题标记为认知增量，而非堆积泛泛摘要。' },
              { idx: '02', name: '收割入箱', desc: '送入 Card Inbox 整理为可复习闪卡。', detail: '按原子问题与通用描述符整理候选卡，经人工确认后再落入正式牌组。' },
              { idx: '03', name: 'FSRS-6', desc: '按记忆稳定度与遗忘曲线计算复习点。', detail: '依据 FSRS-6 模型追踪难度、稳定度与可提取率，精准安排下一次回忆时机。' },
              { idx: '04', name: '2.5D 深挖', desc: '借记忆宫殿柱高与苏格拉底追问巩固。', detail: '以柱高映射稳定度、虚线顶提示待复习，结合追问把知识真正写进大脑权重。' },
            ],
          },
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
          flow: {
            kicker: 'FLOW · 协同与复盘',
            title: '段落委派 → 刻度尺监控 → 螺旋执行 → 六维校准',
            tone: 'amber',
            steps: [
              { idx: '01', name: '段落委派', desc: '从日记任意节点切出 Batch 1/2/3 波次。', detail: '把拆解好的子任务绑定至本地工作树与对应 Agent，保持原始大纲完整可读。' },
              { idx: '02', name: '刻度尺控', desc: '并行活跃与阻塞状态折叠为语义标尺。', detail: '用注意力刻度尺与 ❓/✍️ 回复信箱收口所有等待拍板的请求，保护专注心流。' },
              { idx: '03', name: '螺旋执行', desc: '外圈排人的专注，内圈只读映 AI 时段。', detail: '配合外沿番茄钟多段 ⏱ 回写与此刻 1h 聚焦视图，同源呈现人机并行投入。' },
              { idx: '04', name: '六维校准', desc: '复盘预计 vs 实际偏差并回写日规划。', detail: '在日/周/月六维复盘与 400 天星流图中定位超估、顺延与协作摩擦点。' },
            ],
          },
        },
      ],
      blocks: {
        human: {
          badgeLabel: 'NODE · HUMAN',
          activeInputs: ['human'],
          activeStrands: ['memory', 'mind', 'collab', 'time'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ 意图与验收', desc: '从人类大纲接收目标、边界与拍板，驱动并行 Agent 执行。' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ 思考与追问', desc: '将真实工作中的疑问与灵感沉淀为待内化认知卡片。' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ 排程与投入', desc: '承接人的固定事件、待办填缝与外沿番茄钟实际用时。' },
          },
          loopTone: 'ink',
          loopText: '人的原始思考与最终决策始终以纯文本保留，不被任何单一 App 锁死。',
          glyphState: 'overview',
          diag: '输入层 · 人的记录与思考：你在日记里的每一条判断、旁问与任务优先级，都会成为驱动后续三端界面的主干意图。',
          flow: {
            kicker: 'LAYER 01 · 人的记录与思考',
            title: '随手记录 → 意图分流 → 保留主权 → 持续复盘',
            tone: 'ink',
            steps: [
              { idx: '01', name: '大纲落笔', desc: '在每日 Markdown 随手记想法与待办。', detail: '无需填表或切换多个工具，在纯文本大纲里直接写下目标、阻塞、问题与草稿。' },
              { idx: '02', name: '语义分流', desc: '任务、决策与疑问自然进入四条脉络。', detail: '可复用的规则流向记忆，待弄懂的概念流向认知增量，行动项进入任务与时间脉络。' },
              { idx: '03', name: '关键拍板', desc: 'AI 执行前后的分歧与验收交回人手。', detail: '通过 ❓/✍️ 回复信箱与审阅清单做最终决定，确保机器杠杆服务于你的判断。' },
              { idx: '04', name: '经验沉淀', desc: '真实感受与复盘结论写回原文件。', detail: '每一次修正都留在同一份可读档案里，成为下一次思考与规划的可靠起点。' },
            ],
          },
        },
        agents: {
          badgeLabel: 'NODE · 21+ AGENTS',
          activeInputs: ['agents'],
          activeStrands: ['memory', 'collab', 'time'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ 统一追踪', desc: '自动探测 21+ 本地客户端与自定义 ACP，统一索引会话与标题。' },
            map: { mode: 'support', badge: 'idle', bText: '· 盲区线索', desc: '从多轮追问与报错排查里提取值得内化的知识增量。' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ 内圈轨迹', desc: '将各客户端活跃时间段只读映射进 12 小时螺旋内圈。' },
          },
          loopTone: 'blue',
          loopText: '跨客户端的零散 AI 会话被统一归一化，不再散落在封闭窗口与日志里。',
          glyphState: 'ai',
          diag: '输入层 · 多端 AI 会话轨迹：21+ 本地客户端与自定义 ACP 会话统一汇入同一可观测流，不再散落在封闭窗口里。',
          flow: {
            kicker: 'LAYER 01 · 多端 AI 会话轨迹',
            title: '自动探测 → 标题同步 → 状态归一 → 跨端复用',
            tone: 'blue',
            steps: [
              { idx: '01', name: '自动探测', desc: '识别 21+ 本地客户端及自定义 ACP。', detail: '兼容主流国际与中文编程/对话 Agent，通过零依赖 node:sqlite 与本地日志发现会话。' },
              { idx: '02', name: '标题同步', desc: '拉取原生标题、工作树与活跃起止。', detail: '把分散在 11 家终端里的会话自动归属到对应项目与任务检查点，支持跨天续聊。' },
              { idx: '03', name: '状态归一', desc: '运行、等待拍板与完成态统一折叠。', detail: '消除多窗口轮询切换，让所有等待你回应的 Agent 收敛进同一个清晰入口。' },
              { idx: '04', name: '轨迹输出', desc: '向记忆、协同与螺旋内圈同步只读流。', detail: '摘要与决策供给 Dreaming，活跃时段只读喂给螺旋日程，不在日记堆积噪声。' },
            ],
          },
        },
        memory: {
          badgeLabel: 'LAYER 02 · MEMORY',
          activeInputs: ['human', 'agents'],
          activeStrands: ['memory'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ 记忆引擎', desc: 'Dreaming 提炼一文一条 Markdown 记忆，并生成双主题知识图谱。' },
            map: { mode: 'support', badge: 'idle', bText: '· 候选供给', desc: '经过核验的高信号规律可顺手转化为待复习认知卡。' },
            spiral: { mode: 'dim', badge: 'idle', bText: '· 不写噪声', desc: '保持日记轻量可读，仅引用任务状态与活跃时段。' },
          },
          loopTone: 'blue',
          loopText: 'Memory/*.md 经人工可审阅后回流 MCP，让每个新会话自带项目上下文。',
          glyphState: 'ai',
          diag: '核心脉络 · AI 记忆层（Context Layer）：把易逝的聊天记录压成带来源、核验态与有效期的 Markdown 记忆，告别跨客户端重复交代背景。',
          flow: {
            kicker: 'LAYER 02 · AI 记忆层（Context Layer）',
            title: '采集结论 → Dreaming 提炼 → 核验有效期 → MCP 召回',
            tone: 'blue',
            steps: [
              { idx: '01', name: '来源采集', desc: '提取项目约定、踩坑与架构结论。', detail: '将散落在日记与多端对话里的稳定事实聚合成候选记忆条目，保留原始出处链接。' },
              { idx: '02', name: 'Dreaming', desc: '合并重复条目，写成独立 .md 笔记。', detail: '借鉴 Supermemory 更新机制，避免新旧结论自相矛盾或越攒越臃肿。' },
              { idx: '03', name: 'OKF 核验', desc: '标记来源、核验状态与有效期字段。', detail: '参考 Open Knowledge Format 规范，人可在文本编辑器里直接修改、归档或剔除过期规则。' },
              { idx: '04', name: 'FTS5 召回', desc: '过隐私闸门后由 MCP 供 9 家客户端。', detail: '通过 ContextBundle 过滤后暴露本地检索接口，下次对话自动命中关键上下文。' },
            ],
          },
        },
        mind: {
          badgeLabel: 'LAYER 02 · MIND',
          activeInputs: ['human', 'agents'],
          activeStrands: ['mind'],
          surfaces: {
            deck: { mode: 'support', badge: 'idle', bText: '· 问题来源', desc: '保留真实任务里的追问与卡壳现场，供事后精准收割。' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ 核心消费', desc: '驱动 Card Inbox、FSRS-6 调度与 2.5D 记忆宫殿内化闭环。' },
            spiral: { mode: 'dim', badge: 'idle', bText: '· 预留时段', desc: '为每日复习腾出真实时间槽，保证长期可持续。' },
          },
          loopTone: 'green',
          loopText: 'Cards/fsrs-deck.md 记录每次回忆反馈，让知识稳稳留在人脑权重里。',
          glyphState: 'mind',
          diag: '核心脉络 · 认知增量循环：不收藏用不到的二手摘要，只把真正卡住你的盲区沉淀成可检验、可重复回忆的认知卡片。',
          flow: {
            kicker: 'LAYER 02 · 认知增量循环',
            title: '捕获盲区 → Card Inbox → FSRS-6 排期 → 实战提取',
            tone: 'green',
            steps: [
              { idx: '01', name: '增量筛查', desc: '捕捉旁问、术语盲区与反复出错点。', detail: '结合日常复盘（daily-delta）预筛高信号条目，绝不把噪音塞进正式牌组。' },
              { idx: '02', name: '候诊入箱', desc: 'Card Inbox 草稿化并补充真实语境。', detail: '将问题改写为挖空卡或通用描述符卡，经人工审校再进入长期复习队列。' },
              { idx: '03', name: '算法调度', desc: 'FSRS-6 追踪稳定度与遗忘临界点。', detail: '每次反馈实时重算间隔天数，让临近遗忘的知识刚好在最省力的时刻浮现。' },
              { idx: '04', name: '实践写回', desc: '在下次任务中验证能否真正用出来。', detail: '能迁移到实际工作才算内化完成；仍含糊的概念继续经苏格拉底追问拆透。' },
            ],
          },
        },
        collab: {
          badgeLabel: 'LAYER 02 · COLLAB',
          activeInputs: ['human', 'agents'],
          activeStrands: ['collab'],
          surfaces: {
            deck: { mode: 'hi', badge: 'hold', bText: '! 刻度尺编排', desc: '以分形看板与注意力刻度尺承接多批委派、验收与阻塞提醒。' },
            map: { mode: 'dim', badge: 'idle', bText: '· 复盘沉淀', desc: '反复发生的协作返工与误解模式，可转为个人检查清单与卡片。' },
            spiral: { mode: 'support', badge: 'idle', bText: '· 状态镜像', desc: '同步任务完成状态与镜像块，不破坏原有时间轴结构。' },
          },
          loopTone: 'amber',
          loopText: 'Journal/*.md 作为单一任务正本，同时支持大纲、表格、看板四视图切换。',
          glyphState: 'time',
          diag: '核心脉络 · 协同与任务脉络：多 Agent 并行时最容易失控的是「谁在等我」和「验收做到哪一步」，纯文本索引确保一切可溯源。',
          flow: {
            kicker: 'LAYER 02 · 协同与任务脉络',
            title: '拆分波次 → 检查点绑定 → 阻塞收口 → 验收归档',
            tone: 'amber',
            steps: [
              { idx: '01', name: '拆分波次', desc: '按依赖拆出 Batch 1/2/3 并行任务。', detail: '在日记或工作台内明确范围与完成标准，把相互独立的子任务一次派给多 Agent。' },
              { idx: '02', name: '检查点 CAS', desc: '任务状态与工作树自动绑定并校验。', detail: '通过任务检查点与四视图无损同步，确保大纲、表格、看板与分形视图永远一致。' },
              { idx: '03', name: '阻塞收口', desc: '等待确认的会话集中至刻度尺高亮。', detail: '需要决策或补充信息时进入 ❓/✍️ 回复信箱，人只需按优先级逐个拍板。' },
              { idx: '04', name: '验收归档', desc: '对照结果回写 DONE 状态与提交证据。', detail: '任务收口后同步更新螺旋日程镜像块，并将可复用经验顺手送入记忆脉络。' },
            ],
          },
        },
        time: {
          badgeLabel: 'LAYER 02 · TIME',
          activeInputs: ['human', 'agents'],
          activeStrands: ['time'],
          surfaces: {
            deck: { mode: 'support', badge: 'idle', bText: '· 会话起止', desc: '向螺旋内圈提供 21+ Agent 的只读活跃时间区间。' },
            map: { mode: 'dim', badge: 'idle', bText: '· 节奏留白', desc: '保护每日固定复习空档，防止认知内化被紧急事项挤光。' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ 螺旋消费', desc: '派生 12h 同心螺旋、1h 聚焦卷轴、六维复盘与 400 天星流图。' },
          },
          loopTone: 'ink',
          loopText: 'Spiral/timeline 属于只读派生视图：不绑架日记格式，随时可退回纯文本。',
          glyphState: 'time',
          diag: '核心脉络 · 时间与轨迹脉络：时间数据不是用来自我谴责的考勤表，而是帮你校准「预计 vs 实际」与高产节律的诚实仪表盘。',
          flow: {
            kicker: 'LAYER 02 · 时间与轨迹脉络',
            title: '计划落槽 → 双轨记录 → 偏差计算 → 长程画像',
            tone: 'ink',
            steps: [
              { idx: '01', name: '计划落槽', desc: '固定事件钉死时刻，待办自动填缝。', detail: '按作息预设与优先级排开 12 小时盘面，让一天里真正可用的专注块一眼看清。' },
              { idx: '02', name: '双轨记录', desc: '人记外沿 ⏱ 用时，AI 映内圈活跃弧。', detail: '把自己的实际投入与后台并行 Agent 的运行窗口分开绘制，不混淆人的注意力。' },
              { idx: '03', name: '偏差计算', desc: '对比预估耗时、实际用时与跨天顺延。', detail: '自动识别常低估的任务类型、打断高发窗口与反复顺延的拖延锚点。' },
              { idx: '04', name: '长程画像', desc: '汇总 7–400 天星流图与 AI 排程画像。', detail: '一键导出真实中位节奏与分类倍率，让下次让 AI 帮忙排日计划时不再拍脑袋。' },
            ],
          },
        },
        deck: {
          badgeLabel: 'SURFACE 01 · DECK',
          activeInputs: ['human', 'agents'],
          activeStrands: ['memory', 'collab'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ 正在查看', desc: '21+ 本地 Agent 总控台、注意力刻度尺、Dreaming 记忆与 MCP 供给。' },
            map: { mode: 'support', badge: 'idle', bText: '· 同源反哺', desc: '将对话中的高信号盲区送往认知地图。' },
            spiral: { mode: 'support', badge: 'idle', bText: '· 同源联动', desc: '只读输出活跃时段与任务状态给螺旋日程。' },
          },
          loopTone: 'blue',
          loopText: 'Agent Deck 把「管并发」与「攒记忆」合一，并把所有产物落回本地 Markdown。',
          glyphState: 'ai',
          diag: '记号界面 01 · Agent Deck：不做一个更大的聊天框，而是用注意力刻度尺与可审阅记忆层保护人的注意力与决策主权。',
          flow: {
            kicker: 'SURFACE 01 · Agent Deck',
            title: '多端总控 → 刻度尺协同 → Dreaming 记忆 → MCP 分发',
            tone: 'blue',
            steps: [
              { idx: '01', name: '多端总控', desc: '聚合 21+ 客户端、11 家终端与 ACP。', detail: '自动同步会话原生标题、工作树归属与状态，免去逐个窗口翻找进度。' },
              { idx: '02', name: '刻度尺控', desc: '把活跃度与阻塞点折成语义标尺。', detail: '支持等距时间轴与实时搜索投影，配合 ❓/✍️ 回复信箱集中处理关键拍板。' },
              { idx: '03', name: 'Dreaming', desc: '沉淀可审阅记忆与双主题知识图谱。', detail: '将跨天结论提炼为一文一条的 Markdown 笔记，带来源、核验态与有效期。' },
              { idx: '04', name: 'MCP 分发', desc: '经隐私闸门向 9 家客户端按需供稿。', detail: '通过 ContextBundle 与 FTS5 MCP 精准注入项目规则，让新会话开局即懂行。' },
            ],
          },
        },
        map: {
          badgeLabel: 'SURFACE 02 · MAP',
          activeInputs: ['human', 'agents'],
          activeStrands: ['mind'],
          surfaces: {
            deck: { mode: 'support', badge: 'idle', bText: '· 语境供给', desc: '提供真实工作里的追问上下文作为制卡原料。' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ 正在查看', desc: 'FSRS-6 间隔重复调度、2.5D 建筑记忆宫殿与苏格拉底深度追问。' },
            spiral: { mode: 'support', badge: 'idle', bText: '· 复习排程', desc: '在真实日程里给每日复习预留稳定空档。' },
          },
          loopTone: 'green',
          loopText: '认知地图把易遗忘的抽象知识立成可漫游空间，把 AI 协作反哺回人的大脑。',
          glyphState: 'mind',
          diag: '记号界面 02 · 认知地图：柱高严格对应纯记忆稳定度 S，待复习顶盖用虚线诚实标识，让大脑里的薄弱地基无处遁形。',
          flow: {
            kicker: 'SURFACE 02 · 认知地图',
            title: '制卡收割 → 柱高编码 → 遗忘预警 → 追问巩固',
            tone: 'green',
            steps: [
              { idx: '01', name: '制卡收割', desc: '从日常卡壳处沉淀挖空与问答卡片。', detail: '拒绝盲目堆摘要，把真正需要掌握的机制与边界整理进 FSRS-6 卡片库。' },
              { idx: '02', name: '柱高编码', desc: '2.5D 建筑高度忠实映射稳定度 S。', detail: '柱体稳固越高代表掌握越牢；地下桩基记录追问深度，视觉编码零装饰水分。' },
              { idx: '03', name: '遗忘预警', desc: '虚线顶盖标识可提取率下降节点。', detail: '温和的几何风化语义替代刺眼红闪，让你一眼扫过就能找到最值得复习的区域。' },
              { idx: '04', name: '追问巩固', desc: '结合回忆评分与苏格拉底追问刷新。', detail: '答对或深挖后即时抬升稳定度并重算下一次复习点，把外包记忆重新内化。' },
            ],
          },
        },
        spiral: {
          badgeLabel: 'SURFACE 03 · SPIRAL',
          activeInputs: ['human', 'agents'],
          activeStrands: ['time', 'collab'],
          surfaces: {
            deck: { mode: 'support', badge: 'idle', bText: '· 活跃内圈', desc: '读取 Agent 活跃时间区间画入同心螺旋内圈。' },
            map: { mode: 'support', badge: 'idle', bText: '· 事后收割', desc: '复盘发现的反复卡壳与摩擦点转回认知地图。' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ 正在查看', desc: '12h 同心时间螺旋、1h 聚焦卷轴、六维复盘与 400 天星流图。' },
          },
          loopTone: 'ink',
          loopText: '螺旋日程只读消费 Agent 轨迹并写回人的实际耗时，绝不往日记塞进冗余日志。',
          glyphState: 'time',
          diag: '记号界面 03 · 螺旋日程：把线性的焦虑待办折成 12 小时同心空间，让你同时看见当下聚焦、人机并行与 400 天长程节奏。',
          flow: {
            kicker: 'SURFACE 03 · 螺旋日程',
            title: '12h 排程 → 此刻 1h → 番茄回写 → 纵览复盘',
            tone: 'ink',
            steps: [
              { idx: '01', name: '12h 排程', desc: '外圈排人的节奏，内圈映 AI 活跃弧。', detail: '固定事件钉在时刻、待办自动填进空档，配合 2.5D 立体浮雕看清并发负荷。' },
              { idx: '02', name: '此刻 1h', desc: '展开前 15m 到后 45m 水平聚焦卷轴。', detail: '也可右键单任务展开已投入与计划片段，只留眼前最要紧的那一小段视野。' },
              { idx: '03', name: '番茄回写', desc: '外沿一键开钟，多段 ⏱ 自动写回文本。', detail: '实际投入持续沉淀进当天大纲正本，不用再靠月底回忆补填时间账。' },
              { idx: '04', name: '纵览复盘', desc: '六维日/周/月复盘与 400 天星流图。', detail: '拉远查看长期重心迁移、预计偏差与人机协作摩擦，顺手校准下一轮排程。' },
            ],
          },
        },
        loop: {
          badgeLabel: 'LAYER 04 · LOOP',
          activeInputs: ['human', 'agents'],
          activeStrands: ['memory', 'mind', 'collab', 'time'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ 记忆回写', desc: '提炼并核验后的项目规则重新回到下一次 Agent 会话。' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ 掌握回写', desc: '每次回忆评分与深度追问刷新卡片稳定度与下次排期。' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ 耗时回写', desc: '真实 ⏱ 投入与复盘偏差校准下一天的作息与 AI 排程画像。' },
          },
          loopTone: 'amber',
          loopText: '回流闭环：每一次使用都在增厚同一份本地 Context Layer，而非锁进封闭数据库。',
          glyphState: 'overview',
          diag: '底层回流带 · 持续复利：没有哪一端垄断你的历史——所有产物写回本地纯文本后，自动成为下一次人机协作的更高起点。',
          flow: {
            kicker: 'RETURN LOOP · 持续回流',
            title: '三端写回 → 差异核验 → 索引更新 → 下一轮复利',
            tone: 'amber',
            steps: [
              { idx: '01', name: '三端写回', desc: '结论、卡状态与耗时均落回纯文本。', detail: 'Agent Deck 写记忆笔记，认知地图更新牌组状态，螺旋日程回写实际 ⏱ 分段。' },
              { idx: '02', name: '差异核验', desc: '人随时用普通编辑器 diff、修改或删减。', detail: '不藏在私有二进制数据库里，任何错误记忆、无效卡片或偏差都能当场校正。' },
              { idx: '03', name: '索引刷新', desc: '本地检索、FSRS 队列与星流图自动同步。', detail: 'FTS5 索引、记忆图谱与长期复盘指标直接从最新正本派生，无双源漂移。' },
              { idx: '04', name: '复利增益', desc: '下一轮对话、复习与排程都更贴合现实。', detail: '时间越久，AI 越懂项目边界，人越巩固核心能力，排程预估也越接近真实节奏。' },
            ],
          },
        },
      },
    },
    en: {
      caption: 'Vision · One local text layer fueling AI memory, personal flashcards & visual review',
      ariaWidget: 'Open Context Layer vision loop: click any block to highlight its path and reveal that layer 4-step workflow',
      inputsHead: '01 · Inputs',
      coreHead: '02 · Context Core',
      coreName: 'Local Markdown',
      coreChipVision: 'file over app',
      coreChipRaw: 'Plain Files',
      coreHeadTitle: 'Toggle vision abstraction and plain-file primitives',
      surfacesHead: '03 · 3 Equal Notational Surfaces',
      loopCue: 'Loop ›',
      resetLabel: '↺ Overview',
      resetHomeLabel: '↺ Overview',
      nextBtn: 'Next →',
      toRawBtn: 'File Primitives',
      toVisionBtn: 'Vision Layer',
      scenarioAria: 'Choose a vision lens',
      pipeAria: 'Active layer 4-step flow',
      stepPrefix: 'VIEW ',
      inputs: [
        { id: 'human', tag: 'HUMAN', title: 'Human Notes & Thinking', desc: 'Ideas, questions, decisions & plans.' },
        { id: 'agents', tag: '21+ AGENTS', title: 'Multi-Agent Traces', desc: 'Local chats & ACP runs by client.' },
      ],
      strands: [
        {
          id: 'memory', accent: 'blue',
          vTitle: 'AI Memory (Context Layer)', vSub: 'Decisions, context & reusable rules',
          rTitle: 'Memory/*.md', rSub: 'Reviewable Markdown memory notes',
        },
        {
          id: 'mind', accent: 'green',
          vTitle: 'Cognitive Delta Loop', vSub: 'Questions, gaps & concepts to learn',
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
          diag: 'Click any block above to inspect its 4-step workflow. One open local text layer powers AI memory, flashcards, sync, and visual review.',
          glyphState: 'overview',
          flow: {
            kicker: 'FLOW · FULL LOOP',
            title: 'Inputs → Local Markdown → 3 Surfaces → Writeback',
            tone: 'ink',
            steps: [
              { idx: '01', name: 'Dual Capture', desc: 'Gather notes and 21+ local agent logs.', detail: 'Human outlines and local agent traces land side by side without changing your writing habit.' },
              { idx: '02', name: 'Plain Text', desc: 'Organize four strands in open Markdown.', detail: 'Following file over app, memory, flashcards, tasks, and timeline logs stay plain text.' },
              { idx: '03', name: '3 Projections', desc: 'Deck, Map, and Spiral read equally.', detail: 'Three notational interfaces share the same local files with zero proprietary lock-in.' },
              { idx: '04', name: 'Return Loop', desc: 'Write verified state back to disk.', detail: 'Decisions, FSRS ratings, and actual effort feed back into tomorrow’s Context Layer.' },
            ],
          },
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
          flow: {
            kicker: 'FLOW · AI MEMORY',
            title: 'Capture → Dreaming → Privacy Gate → MCP Recall',
            tone: 'blue',
            steps: [
              { idx: '01', name: 'Capture', desc: 'Scan local chats & key decisions.', detail: 'Collect high-signal conclusions from local JSONL, node:sqlite, and ACP run streams.' },
              { idx: '02', name: 'Dreaming', desc: 'Distill into one-note Markdown files.', detail: 'Inspired by OKF and Supermemory, track source, verification state, and expiry.' },
              { idx: '03', name: 'Privacy Gate', desc: 'Filter via ContextBundle review.', detail: 'Edit or exclude sensitive notes in plain text before sharing with any external model.' },
              { idx: '04', name: 'MCP Feed', desc: 'Serve 9 clients via FTS5 MCP.', detail: 'Recall Hook v3 and Memory MCP v2 inject verified context into future agent sessions.' },
            ],
          },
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
          flow: {
            kicker: 'FLOW · COGNITIVE DELTA',
            title: 'Spot Gaps → Card Inbox → FSRS-6 → 2.5D Recall',
            tone: 'green',
            steps: [
              { idx: '01', name: 'Spot Gaps', desc: 'Flag blind spots from live work.', detail: 'Mark side questions and repeated friction instead of hoarding passive summaries.' },
              { idx: '02', name: 'Card Inbox', desc: 'Draft atomic cards for review.', detail: 'Convert gaps into cloze or descriptor cards and review them before joining the deck.' },
              { idx: '03', name: 'FSRS-6', desc: 'Schedule by stability & decay.', detail: 'Compute optimal recall intervals directly from stability S and forgetting curves.' },
              { idx: '04', name: '2.5D Drills', desc: 'Reinforce with towers & inquiry.', detail: 'Tower height tracks stability; Socratic drills turn recall into working fluency.' },
            ],
          },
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
          flow: {
            kicker: 'FLOW · TASKS & REVIEW',
            title: 'Delegate → Attention Ruler → Spiral → Calibrate',
            tone: 'amber',
            steps: [
              { idx: '01', name: 'Delegate', desc: 'Split Batch 1/2/3 from outlines.', detail: 'Bind parallel subtasks to local worktrees and agents while keeping the outline intact.' },
              { idx: '02', name: 'Ruler Sync', desc: 'Fold runs & blockers to one ruler.', detail: 'Collect every waiting agent inside the Attention Ruler and reply inbox to guard focus.' },
              { idx: '03', name: 'Spiral Run', desc: 'Human outer ring, AI inner arcs.', detail: 'Track multi-segment Pomodoro timers alongside read-only agent activity intervals.' },
              { idx: '04', name: 'Calibrate', desc: 'Audit variance in 6-dim review.', detail: 'Compare planned vs actual effort across 6-dim review and the 400-day streamgraph.' },
            ],
          },
        },
      ],
      blocks: {
        human: {
          badgeLabel: 'NODE · HUMAN',
          activeInputs: ['human'],
          activeStrands: ['memory', 'mind', 'collab', 'time'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ Intent & Sign-off', desc: 'Supplies goals, constraints, and final decisions for parallel agents.' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ Open Questions', desc: 'Turns real thinking friction into spaced-repetition flashcards.' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ Plan & Effort', desc: 'Holds fixed events, auto-flow todos, and logged Pomodoro segments.' },
          },
          loopTone: 'ink',
          loopText: 'Human thinking and final judgment stay in plain local text you own.',
          glyphState: 'overview',
          diag: 'Input · Human Notes & Thinking: every priority, question, and decision written in your daily note drives all three downstream surfaces.',
          flow: {
            kicker: 'LAYER 01 · HUMAN NOTES',
            title: 'Capture → Route → Decide → Reflect',
            tone: 'ink',
            steps: [
              { idx: '01', name: 'Write Note', desc: 'Log ideas & tasks in plain outline.', detail: 'Jot priorities, blockers, and rough hypotheses right inside your daily Markdown note.' },
              { idx: '02', name: 'Route Intent', desc: 'Split naturally into four strands.', detail: 'Rules go to memory, gaps go to cards, actions and hours feed tasks and timeline.' },
              { idx: '03', name: 'Sign Off', desc: 'Keep final approval in your hands.', detail: 'Use the reply inbox and review gates so automation amplifies judgment instead of hiding it.' },
              { idx: '04', name: 'Reflect', desc: 'Save lessons back to the same file.', detail: 'Corrections live next to the original context, sharpening the next planning cycle.' },
            ],
          },
        },
        agents: {
          badgeLabel: 'NODE · 21+ AGENTS',
          activeInputs: ['agents'],
          activeStrands: ['memory', 'collab', 'time'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ Unified Deck', desc: 'Auto-detects 21+ local clients & custom ACP with native title sync.' },
            map: { mode: 'support', badge: 'idle', bText: '· Gap Signals', desc: 'Surfaces debugging hurdles worth turning into future cards.' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ Inner Arcs', desc: 'Projects active run windows read-only inside the 12-hour spiral.' },
          },
          loopTone: 'blue',
          loopText: 'Scattered client threads normalize locally instead of locking into silos.',
          glyphState: 'ai',
          diag: 'Input · Multi-Agent Traces: 21+ local clients and custom ACP runs merge into one observable stream without copying noisy logs into your note.',
          flow: {
            kicker: 'LAYER 01 · AGENT TRACES',
            title: 'Detect → Sync Titles → Normalize → Stream',
            tone: 'blue',
            steps: [
              { idx: '01', name: 'Detect', desc: 'Find 21+ clients & custom ACP.', detail: 'Discover local sessions via zero-dependency node:sqlite and native client logs.' },
              { idx: '02', name: 'Sync Titles', desc: 'Pull titles, trees & timestamps.', detail: 'Group sessions across 11 terminals by project, worktree, and resumable aliases.' },
              { idx: '03', name: 'Normalize', desc: 'Unify active, waiting & done states.', detail: 'Collapse every stalled agent waiting on you into one calm status grammar.' },
              { idx: '04', name: 'Stream Out', desc: 'Feed memory, sync & spiral rings.', detail: 'Send distilled conclusions to Dreaming and read-only time arcs to Nautilus Spiral.' },
            ],
          },
        },
        memory: {
          badgeLabel: 'LAYER 02 · MEMORY',
          activeInputs: ['human', 'agents'],
          activeStrands: ['memory'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ Memory Engine', desc: 'Dreaming writes one-note Markdown memories and dual-theme graphs.' },
            map: { mode: 'support', badge: 'idle', bText: '· Seed Cards', desc: 'Verified high-signal patterns can seed future flashcards.' },
            spiral: { mode: 'dim', badge: 'idle', bText: '· No Log Noise', desc: 'Keeps daily notes lean, consuming only active session intervals.' },
          },
          loopTone: 'blue',
          loopText: 'Reviewable Memory/*.md notes cycle back through MCP for future chats.',
          glyphState: 'ai',
          diag: 'Core Strand · AI Memory: distill ephemeral threads into sourced, reviewable Markdown notes so you stop repeating project context.',
          flow: {
            kicker: 'LAYER 02 · AI MEMORY LAYER',
            title: 'Extract → Dreaming → OKF Check → FTS5 Recall',
            tone: 'blue',
            steps: [
              { idx: '01', name: 'Extract', desc: 'Pull conventions & root causes.', detail: 'Gather stable facts from notes and client runs while keeping exact source links.' },
              { idx: '02', name: 'Dreaming', desc: 'Merge into standalone .md notes.', detail: 'Update and prune overlapping entries following Supermemory-style distillation.' },
              { idx: '03', name: 'OKF Check', desc: 'Attach source, status & expiry.', detail: 'Follow Open Knowledge Format fields so you can edit or retire rules in plain text.' },
              { idx: '04', name: 'FTS5 Recall', desc: 'Serve 9 clients past privacy gate.', detail: 'ContextBundle gates outbound context before FTS5 MCP serves it to external agents.' },
            ],
          },
        },
        mind: {
          badgeLabel: 'LAYER 02 · MIND',
          activeInputs: ['human', 'agents'],
          activeStrands: ['mind'],
          surfaces: {
            deck: { mode: 'support', badge: 'idle', bText: '· Live Context', desc: 'Preserves the real task context behind each question.' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ Primary View', desc: 'Drives Card Inbox, FSRS-6 scheduling & the 2.5D memory palace.' },
            spiral: { mode: 'dim', badge: 'idle', bText: '· Review Slot', desc: 'Carves realistic time pockets for daily spaced recall.' },
          },
          loopTone: 'green',
          loopText: 'Cards/fsrs-deck.md tracks recall history so ideas stick in your own mind.',
          glyphState: 'mind',
          diag: 'Core Strand · Cognitive Delta Loop: skip unread summary piles and convert real blind spots into durable, testable flashcards.',
          flow: {
            kicker: 'LAYER 02 · COGNITIVE DELTA LOOP',
            title: 'Triage → Card Inbox → FSRS-6 → Apply',
            tone: 'green',
            steps: [
              { idx: '01', name: 'Triage', desc: 'Screen daily friction & blind spots.', detail: 'Pre-filter high-signal deltas from daily-delta reviews before touching the main deck.' },
              { idx: '02', name: 'Card Inbox', desc: 'Draft contextual cloze cards.', detail: 'Store candidate cards with real context and confirm them before promotion.' },
              { idx: '03', name: 'FSRS-6', desc: 'Track stability & decay timing.', detail: 'Update memory stability after each review so prompts arrive right before forgetting.' },
              { idx: '04', name: 'Apply', desc: 'Verify transfer in live projects.', detail: 'Drill weak ideas with Socratic follow-ups until you apply them without prompting.' },
            ],
          },
        },
        collab: {
          badgeLabel: 'LAYER 02 · COLLAB',
          activeInputs: ['human', 'agents'],
          activeStrands: ['collab'],
          surfaces: {
            deck: { mode: 'hi', badge: 'hold', bText: '! Ruler Ops', desc: 'Uses Fractal Boards and Attention Ruler to run staged waves.' },
            map: { mode: 'dim', badge: 'idle', bText: '· Lessons', desc: 'Recurring rework patterns become checklists or cards.' },
            spiral: { mode: 'support', badge: 'idle', bText: '· Sync State', desc: 'Mirrors task statuses cleanly without altering journal syntax.' },
          },
          loopTone: 'amber',
          loopText: 'Journal/*.md acts as the single task source across four synced views.',
          glyphState: 'time',
          diag: 'Core Strand · Tasks & Delegation: plain-text checkpoints keep parallel waves traceable so you always see who is blocked on you.',
          flow: {
            kicker: 'LAYER 02 · COLLAB & TASKS',
            title: 'Stage Waves → Bind CAS → Unblock → Archive',
            tone: 'amber',
            steps: [
              { idx: '01', name: 'Stage Waves', desc: 'Split Batch 1/2/3 subtasks.', detail: 'Define scope and acceptance checks in your outline before fanning out to agents.' },
              { idx: '02', name: 'Bind CAS', desc: 'Sync checkpoints across 4 views.', detail: 'Outline, table, board, and fractal views share one verified local Markdown state.' },
              { idx: '03', name: 'Unblock', desc: 'Route waiting pings to one inbox.', detail: 'Handle approvals inside the reply inbox and Attention Ruler in priority order.' },
              { idx: '04', name: 'Archive', desc: 'Close tasks with proof & notes.', detail: 'Mirror completion to Spiral and feed reusable takeaways straight into memory.' },
            ],
          },
        },
        time: {
          badgeLabel: 'LAYER 02 · TIME',
          activeInputs: ['human', 'agents'],
          activeStrands: ['time'],
          surfaces: {
            deck: { mode: 'support', badge: 'idle', bText: '· Time Windows', desc: 'Supplies read-only run intervals for inner spiral arcs.' },
            map: { mode: 'dim', badge: 'idle', bText: '· Guard Slots', desc: 'Protects calm pockets for daily spaced-repetition recall.' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ Spiral View', desc: 'Renders 12h spiral, 1h focus, 6-dim review & 400d streamgraph.' },
          },
          loopTone: 'ink',
          loopText: 'Spiral/timeline is a read-only derived view with zero format lock-in.',
          glyphState: 'time',
          diag: 'Core Strand · Time & Trajectory: an honest instrument comparing planned intent against real effort and long-range pace.',
          flow: {
            kicker: 'LAYER 02 · TIME & RHYTHM',
            title: 'Slot Plan → Dual Track → Audit Drift → Profile',
            tone: 'ink',
            steps: [
              { idx: '01', name: 'Slot Plan', desc: 'Pin events & auto-flow todos.', detail: 'Arrange a 12-hour dial using schedule presets so real free focus blocks stand out.' },
              { idx: '02', name: 'Dual Track', desc: 'Outer human time, inner AI arcs.', detail: 'Separate your logged Pomodoro blocks from background agent runtime intervals.' },
              { idx: '03', name: 'Audit Drift', desc: 'Compare estimate vs actual log.', detail: 'Spot chronic underestimates, rollover streaks, and interruption-heavy hours.' },
              { idx: '04', name: 'Profile', desc: 'Roll up 7–400 day rhythm data.', detail: 'Export real median windows and multipliers to ground future AI daily plans.' },
            ],
          },
        },
        deck: {
          badgeLabel: 'SURFACE 01 · DECK',
          activeInputs: ['human', 'agents'],
          activeStrands: ['memory', 'collab'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ Active Layer', desc: '21+ agent control deck, Attention Ruler, Dreaming memory & MCP.' },
            map: { mode: 'support', badge: 'idle', bText: '· Shared Feed', desc: 'Passes high-signal questions to Cognitive Map.' },
            spiral: { mode: 'support', badge: 'idle', bText: '· Sync Source', desc: 'Shares read-only run intervals and task states with Spiral.' },
          },
          loopTone: 'blue',
          loopText: 'Agent Deck pairs concurrency control with reviewable local Markdown memory.',
          glyphState: 'ai',
          diag: 'Surface 01 · Agent Deck: replaces noisy chat tabs with an Attention Ruler and a reviewable memory engine built for human command.',
          flow: {
            kicker: 'SURFACE 01 · AGENT DECK',
            title: 'Control Deck → Attention Ruler → Dreaming → MCP',
            tone: 'blue',
            steps: [
              { idx: '01', name: 'Control Deck', desc: 'Track 21+ clients & 11 terminals.', detail: 'Auto-sync native titles, worktree ownership, and live run state in one place.' },
              { idx: '02', name: 'Ruler View', desc: 'Project runs onto a semantic ruler.', detail: 'Switch between equal-step timeline and live search with a unified reply inbox.' },
              { idx: '03', name: 'Dreaming', desc: 'Curate notes & dual-theme graphs.', detail: 'Distill durable facts into per-note Markdown files with source and expiry checks.' },
              { idx: '04', name: 'MCP Export', desc: 'Gate & serve 9 external clients.', detail: 'Use ContextBundle privacy checks and FTS5 MCP to share selected local context.' },
            ],
          },
        },
        map: {
          badgeLabel: 'SURFACE 02 · MAP',
          activeInputs: ['human', 'agents'],
          activeStrands: ['mind'],
          surfaces: {
            deck: { mode: 'support', badge: 'idle', bText: '· Work Context', desc: 'Receives live questions captured during agent sessions.' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ Active Layer', desc: 'FSRS-6 spaced repetition, 2.5D towers & Socratic depth drills.' },
            spiral: { mode: 'support', badge: 'idle', bText: '· Time Pocket', desc: 'Schedules calm recall slots inside your daily rhythm.' },
          },
          loopTone: 'green',
          loopText: 'Cognitive Map turns fleeting lessons into navigable 2.5D spatial memory.',
          glyphState: 'mind',
          diag: 'Surface 02 · Cognitive Map: tower height honestly encodes pure stability S, while dashed caps flag decaying nodes without red alerts.',
          flow: {
            kicker: 'SURFACE 02 · COGNITIVE MAP',
            title: 'Harvest → Encode Height → Flag Decay → Drill',
            tone: 'green',
            steps: [
              { idx: '01', name: 'Harvest', desc: 'Save live gaps as crisp flashcards.', detail: 'Capture mechanisms and edge cases from real work instead of passive highlights.' },
              { idx: '02', name: 'Encode', desc: 'Map pure stability S to height.', detail: 'Taller solid towers signal stronger retention; foundation piles reflect inquiry depth.' },
              { idx: '03', name: 'Flag Decay', desc: 'Dashed caps mark due concepts.', detail: 'Calm geometric weathering surfaces fading nodes without punishing red flashes.' },
              { idx: '04', name: 'Drill', desc: 'Review & run Socratic follow-ups.', detail: 'Every rating updates stability immediately and schedules the next optimal recall.' },
            ],
          },
        },
        spiral: {
          badgeLabel: 'SURFACE 03 · SPIRAL',
          activeInputs: ['human', 'agents'],
          activeStrands: ['time', 'collab'],
          surfaces: {
            deck: { mode: 'support', badge: 'idle', bText: '· Inner Arcs', desc: 'Reads agent run intervals straight onto inner spiral rings.' },
            map: { mode: 'support', badge: 'idle', bText: '· Post-Review', desc: 'Turns recurring friction spotted in review into new cards.' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ Active Layer', desc: '12h concentric spiral, 1h focus view, 6-dim review & streamgraph.' },
          },
          loopTone: 'ink',
          loopText: 'Nautilus Spiral reads agent runs without writing noisy logs to your journal.',
          glyphState: 'time',
          diag: 'Surface 03 · Nautilus Spiral: folds linear task stress into a 12-hour concentric dial alongside 1h focus and 400-day pace views.',
          flow: {
            kicker: 'SURFACE 03 · NAUTILUS SPIRAL',
            title: '12h Dial → 1h Focus → Timer Writeback → Overview',
            tone: 'ink',
            steps: [
              { idx: '01', name: '12h Dial', desc: 'Human rhythm out, AI runs inside.', detail: 'Pin fixed events, auto-flow todos, and inspect concurrency with 2.5D relief.' },
              { idx: '02', name: '1h Focus', desc: 'Unroll -15m to +45m strip.', detail: 'Focus on the immediate hour or isolate one task across worked and planned blocks.' },
              { idx: '03', name: 'Writeback', desc: 'Log multi-segment timers inline.', detail: 'Start outer-rail Pomodoros and save actual elapsed segments right into Markdown.' },
              { idx: '04', name: 'Overview', desc: '6-dim review & 400d streamgraph.', detail: 'Zoom out to inspect shifting focus, drift tags, and human–agent friction trends.' },
            ],
          },
        },
        loop: {
          badgeLabel: 'LAYER 04 · LOOP',
          activeInputs: ['human', 'agents'],
          activeStrands: ['memory', 'mind', 'collab', 'time'],
          surfaces: {
            deck: { mode: 'hi', badge: 'pass', bText: '✓ Memory Sync', desc: 'Verified project rules return to future agent sessions via MCP.' },
            map: { mode: 'hi', badge: 'pass', bText: '✓ State Sync', desc: 'Ratings and depth drills refresh stability & next review dates.' },
            spiral: { mode: 'hi', badge: 'pass', bText: '✓ Time Sync', desc: 'Logged timers and drift recalibrate tomorrow’s schedule profile.' },
          },
          loopTone: 'amber',
          loopText: 'Return loop: every session thickens one open Context Layer on local disk.',
          glyphState: 'overview',
          diag: 'Return Loop · Compounding Layer: no single app owns your history—plain-text writeback makes every next turn smarter and calmer.',
          flow: {
            kicker: 'RETURN LOOP · WRITEBACK',
            title: 'Writeback → Diff Check → Re-index → Compound',
            tone: 'amber',
            steps: [
              { idx: '01', name: 'Writeback', desc: 'Persist state in plain local text.', detail: 'Deck writes memories, Map updates card history, and Spiral records real elapsed time.' },
              { idx: '02', name: 'Diff Check', desc: 'Inspect & edit in any text editor.', detail: 'Zero hidden binary lock-in—prune stale rules or fix mistaken logs anytime.' },
              { idx: '03', name: 'Re-index', desc: 'Refresh FTS5, FSRS & streamgraph.', detail: 'Derived views rebuild cleanly from the latest Markdown source with zero drift.' },
              { idx: '04', name: 'Compound', desc: 'Start the next loop sharper.', detail: 'Agents learn project edges, your mind locks core concepts, plans match reality.' },
            ],
          },
        },
      },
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

  function makeStepArrow() {
    var wrap = el('div', 'hcl-step-arrow');
    wrap.setAttribute('aria-hidden', 'true');
    var svg = svgEl('svg', { viewBox: '0 0 18 16' }, wrap);
    svgEl('path', {
      d: 'M1 8 H15 M11 4 L15.5 8 L11 12',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.25',
    }, svg);
    return wrap;
  }

  function makeBridgeIn() {
    var wrap = el('div', 'hcl-bridge');
    wrap.setAttribute('aria-hidden', 'true');

    var svgH = svgEl('svg', { viewBox: '0 0 20 220', class: 'hcl-bridge-h', preserveAspectRatio: 'none' }, wrap);
    var hBranches = {};
    [
      { id: 'human', d: 'M0 58 H9 V110 H18' },
      { id: 'agents', d: 'M0 162 H9 V110 H18' },
    ].forEach(function (item) {
      var g = svgEl('g', { class: 'hcl-wire', 'data-branch': item.id }, svgH);
      svgEl('path', { class: 'hcl-wire-base', d: item.d, fill: 'none' }, g);
      svgEl('path', { class: 'hcl-wire-pulse', d: item.d, fill: 'none' }, g);
      hBranches[item.id] = g;
    });
    var hArrow = svgEl('path', { class: 'hcl-wire-head', d: 'M13.5 106 L18.5 110 L13.5 114', fill: 'none' }, svgH);

    var svgV = svgEl('svg', { viewBox: '0 0 240 16', class: 'hcl-bridge-v' }, wrap);
    var vBranches = {};
    [
      { id: 'human', d: 'M60 1 V8 H120 V14' },
      { id: 'agents', d: 'M180 1 V8 H120 V14' },
    ].forEach(function (item) {
      var g = svgEl('g', { class: 'hcl-wire', 'data-branch': item.id }, svgV);
      svgEl('path', { class: 'hcl-wire-base', d: item.d, fill: 'none' }, g);
      svgEl('path', { class: 'hcl-wire-pulse', d: item.d, fill: 'none' }, g);
      vBranches[item.id] = g;
    });
    var vArrow = svgEl('path', { class: 'hcl-wire-head', d: 'M115.5 10 L120 14.5 L124.5 10', fill: 'none' }, svgV);

    return {
      el: wrap,
      update: function (opts) {
        var active = opts.inputs || [];
        var tone = opts.tone || 'ink';
        var anyOn = active.length > 0;
        ['human', 'agents'].forEach(function (id) {
          var on = active.indexOf(id) !== -1;
          var branchTone = id === 'agents' && tone === 'ink' ? 'blue' : tone;
          [hBranches[id], vBranches[id]].forEach(function (g) {
            g.classList.toggle('is-hi', on);
            g.classList.toggle('is-dim', !on);
            g.setAttribute('data-tone', on ? branchTone : 'ink');
          });
        });
        [hArrow, vArrow].forEach(function (a) {
          a.setAttribute('data-tone', tone);
          a.classList.toggle('is-hi', anyOn);
        });
      },
    };
  }

  function makeBridgeOut() {
    var wrap = el('div', 'hcl-bridge');
    wrap.setAttribute('aria-hidden', 'true');

    var svgH = svgEl('svg', { viewBox: '0 0 24 220', class: 'hcl-bridge-h', preserveAspectRatio: 'none' }, wrap);
    var hTrunk = svgEl('path', { class: 'hcl-wire-trunk', d: 'M0 110 H10', fill: 'none' }, svgH);
    var hBranches = {};
    [
      { id: 'deck', d: 'M10 110 V38 H22', head: 'M17 34 L22.5 38 L17 42' },
      { id: 'map', d: 'M10 110 H22', head: 'M17 106 L22.5 110 L17 114' },
      { id: 'spiral', d: 'M10 110 V182 H22', head: 'M17 178 L22.5 182 L17 186' },
    ].forEach(function (item) {
      var g = svgEl('g', { class: 'hcl-wire', 'data-branch': item.id }, svgH);
      svgEl('path', { class: 'hcl-wire-base', d: item.d, fill: 'none' }, g);
      svgEl('path', { class: 'hcl-wire-pulse', d: item.d, fill: 'none' }, g);
      svgEl('path', { class: 'hcl-wire-head', d: item.head, fill: 'none' }, g);
      hBranches[item.id] = g;
    });

    var svgV = svgEl('svg', { viewBox: '0 0 240 16', class: 'hcl-bridge-v' }, wrap);
    var vTrunk = svgEl('path', { class: 'hcl-wire-trunk', d: 'M120 1 V8', fill: 'none' }, svgV);
    var vBranches = {};
    [
      { id: 'deck', d: 'M120 8 H44 V14', head: 'M39.5 10 L44 14.5 L48.5 10' },
      { id: 'map', d: 'M120 8 V14', head: 'M115.5 10 L120 14.5 L124.5 10' },
      { id: 'spiral', d: 'M120 8 H196 V14', head: 'M191.5 10 L196 14.5 L200.5 10' },
    ].forEach(function (item) {
      var g = svgEl('g', { class: 'hcl-wire', 'data-branch': item.id }, svgV);
      svgEl('path', { class: 'hcl-wire-base', d: item.d, fill: 'none' }, g);
      svgEl('path', { class: 'hcl-wire-pulse', d: item.d, fill: 'none' }, g);
      svgEl('path', { class: 'hcl-wire-head', d: item.head, fill: 'none' }, g);
      vBranches[item.id] = g;
    });

    return {
      el: wrap,
      update: function (opts) {
        var surfaces = opts.surfaces || {};
        var tone = opts.tone || 'ink';
        [hTrunk, vTrunk].forEach(function (t) {
          t.setAttribute('data-tone', tone);
        });
        ['deck', 'map', 'spiral'].forEach(function (id) {
          var mode = (surfaces[id] && surfaces[id].mode) || 'dim';
          var isHi = mode === 'hi';
          var isSupport = mode === 'support';
          [hBranches[id], vBranches[id]].forEach(function (g) {
            g.classList.toggle('is-hi', isHi);
            g.classList.toggle('is-support', isSupport);
            g.classList.toggle('is-dim', !isHi && !isSupport);
            g.setAttribute('data-tone', isHi ? tone : 'ink');
          });
        });
      },
    };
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
    var piles = svgEl('g', {}, svg);
    [22, 42, 62].forEach(function (px) {
      svgEl('rect', { x: px - 1.5, y: 36, width: 3, height: 8, fill: '#272720' }, piles);
    });
    svgEl('rect', { x: 15, y: 11, width: 14, height: 25, fill: '#d3e8fc', stroke: '#17569e', 'stroke-width': 1 }, svg);
    svgEl('rect', { x: 35, y: 20, width: 14, height: 16, fill: '#82b0e3', stroke: '#17569e', 'stroke-width': 1 }, svg);
    svgEl('rect', { x: 35, y: 13, width: 14, height: 7, fill: '#edf4ef', stroke: '#2b5b3f', 'stroke-width': 1, 'stroke-dasharray': '2.4 1.8' }, svg);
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
      activeBlock: null,
      activeStepIdx: null,
      rawMode: false,
    };

    var blockBtns = {};
    function registerBlockBtn(id, btn) {
      btn.type = 'button';
      btn.setAttribute('data-hcl-block', id);
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', function () {
        if (state.activeBlock === id) {
          state.activeBlock = null;
          state.activeStepIdx = null;
        } else {
          state.activeBlock = id;
          state.activeStepIdx = null;
        }
        render();
      });
      blockBtns[id] = btn;
      return btn;
    }

    // 宏观三栏舞台 + 可点击回流带 + 展开层 4 步流程面板
    var shell = el('div', 'hcl-shell');
    var flow = el('div', 'hcl-flow');

    // Col 1: Inputs (2 clickable blocks)
    var inCol = el('div', 'hcl-col');
    var inHead = el('div', 'hcl-pane-head', '');
    var inList = el('div', 'hcl-inputs');
    var inEls = {};
    ['human', 'agents'].forEach(function (id) {
      var card = registerBlockBtn(id, el('button', 'hcl-in-card'));
      card.dataset.src = id;
      var top = el('span', 'hcl-in-top');
      var tag = el('span', 'hcl-in-tag', '');
      var cue = el('span', 'hcl-cue', '›');
      cue.setAttribute('aria-hidden', 'true');
      top.appendChild(tag);
      top.appendChild(cue);
      var title = el('span', 'hcl-in-title', '');
      var desc = el('span', 'hcl-in-desc', '');
      card.appendChild(top);
      card.appendChild(title);
      card.appendChild(desc);
      inList.appendChild(card);
      inEls[id] = { card: card, tag: tag, title: title, desc: desc };
    });
    inCol.appendChild(inHead);
    inCol.appendChild(inList);

    // Col 2: Open Context Core (clickable header toggles rawMode + 4 clickable strand blocks)
    var coreCol = el('div', 'hcl-col');
    var corePaneHead = el('div', 'hcl-pane-head', '');
    var coreBox = el('div', 'hcl-core-box');
    var coreHead = el('button', 'hcl-core-head');
    coreHead.type = 'button';
    coreHead.setAttribute('aria-pressed', 'false');
    coreHead.addEventListener('click', function () {
      state.rawMode = !state.rawMode;
      render();
    });
    var coreName = el('span', 'hcl-core-name', '');
    var coreChip = el('span', 'hcl-core-chip', '');
    coreHead.appendChild(coreName);
    coreHead.appendChild(coreChip);
    var strandsWrap = el('div', 'hcl-strands');
    var strandEls = {};
    ['memory', 'mind', 'collab', 'time'].forEach(function (id) {
      var row = registerBlockBtn(id, el('button', 'hcl-strand'));
      var top = el('span', 'hcl-strand-top');
      var st = el('span', 'hcl-strand-title', '');
      var cue = el('span', 'hcl-cue', '›');
      cue.setAttribute('aria-hidden', 'true');
      top.appendChild(st);
      top.appendChild(cue);
      var ss = el('span', 'hcl-strand-sub', '');
      row.appendChild(top);
      row.appendChild(ss);
      strandsWrap.appendChild(row);
      strandEls[id] = { row: row, title: st, sub: ss };
    });
    coreBox.appendChild(coreHead);
    coreBox.appendChild(strandsWrap);
    coreCol.appendChild(corePaneHead);
    coreCol.appendChild(coreBox);

    // Col 3: 3 Equal Notational Surfaces (3 clickable blocks)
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
      var card = registerBlockBtn(id, el('button', 'hcl-card'));
      var body = el('span', 'hcl-card-body');
      var top = el('span', 'hcl-card-top');
      var heading = el('span', 'hcl-card-heading');
      var no = el('span', 'hcl-card-no', '');
      var title = el('span', 'hcl-card-title', '');
      heading.appendChild(no);
      heading.appendChild(title);
      var rightMeta = el('span', 'hcl-card-right');
      var badge = el('span', 'iw-badge iw-badge--pass', '');
      var cue = el('span', 'hcl-cue', '›');
      cue.setAttribute('aria-hidden', 'true');
      rightMeta.appendChild(badge);
      rightMeta.appendChild(cue);
      var desc = el('span', 'hcl-card-desc', '');
      top.appendChild(heading);
      top.appendChild(rightMeta);
      body.appendChild(top);
      body.appendChild(desc);
      card.appendChild(glyphs[id].svg);
      card.appendChild(body);
      surfList.appendChild(card);
      surfEls[id] = { card: card, no: no, title: title, badge: badge, desc: desc, glyph: glyphs[id] };
    });
    surfCol.appendChild(surfHead);
    surfCol.appendChild(surfList);

    var bridgeIn = makeBridgeIn();
    var bridgeOut = makeBridgeOut();

    flow.appendChild(inCol);
    flow.appendChild(bridgeIn.el);
    flow.appendChild(coreCol);
    flow.appendChild(bridgeOut.el);
    flow.appendChild(surfCol);

    // Row 2: Clickable Return Loop strip
    var loopStrip = registerBlockBtn('loop', el('button', 'hcl-loop'));
    var loopMark = el('span', 'hcl-loop-mark', '↻');
    loopMark.setAttribute('aria-hidden', 'true');
    var loopText = el('span', 'hcl-loop-text', '');
    var loopCue = el('span', 'hcl-loop-cue', '');
    loopStrip.appendChild(loopMark);
    loopStrip.appendChild(loopText);
    loopStrip.appendChild(loopCue);

    // Row 3: Dedicated 4-step Layer Flow Panel
    var pipeline = el('div', 'hcl-pipeline');
    pipeline.setAttribute('role', 'region');
    var pipeHead = el('div', 'hcl-pipe-head');
    var pipeMeta = el('div', 'hcl-pipe-meta');
    var pipeKicker = el('span', 'hcl-pipe-kicker', '');
    var pipeTitle = el('span', 'hcl-pipe-title', '');
    pipeMeta.appendChild(pipeKicker);
    pipeMeta.appendChild(pipeTitle);
    var pipeReset = el('button', 'hcl-pipe-reset', '');
    pipeReset.type = 'button';
    pipeReset.addEventListener('click', function () {
      state.activeBlock = null;
      state.activeStepIdx = null;
      state.scenarioIdx = 0;
      render();
    });
    pipeHead.appendChild(pipeMeta);
    pipeHead.appendChild(pipeReset);

    var pipeStepsWrap = el('div', 'hcl-pipe-steps');
    var stepEls = [];
    for (var stIdx = 0; stIdx < 4; stIdx += 1) {
      if (stIdx > 0) pipeStepsWrap.appendChild(makeStepArrow());
      (function (idx) {
        var btn = el('button', 'hcl-step');
        btn.type = 'button';
        btn.setAttribute('aria-pressed', 'false');
        btn.addEventListener('click', function () {
          state.activeStepIdx = state.activeStepIdx === idx ? null : idx;
          render();
        });
        var sHead = el('span', 'hcl-step-head');
        var sNo = el('span', 'hcl-step-idx', '');
        var sName = el('span', 'hcl-step-name', '');
        sHead.appendChild(sNo);
        sHead.appendChild(sName);
        var sDesc = el('span', 'hcl-step-desc', '');
        btn.appendChild(sHead);
        btn.appendChild(sDesc);
        pipeStepsWrap.appendChild(btn);
        stepEls.push({ btn: btn, idx: sNo, name: sName, desc: sDesc });
      }(stIdx));
    }
    pipeline.appendChild(pipeHead);
    pipeline.appendChild(pipeStepsWrap);

    shell.appendChild(flow);
    shell.appendChild(loopStrip);
    shell.appendChild(pipeline);

    stage.textContent = '';
    stage.appendChild(shell);

    // 控件区（位于舞台下方）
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
          state.activeBlock = null;
          state.activeStepIdx = null;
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
      state.activeBlock = null;
      state.activeStepIdx = null;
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
      var blk = state.activeBlock ? pack.blocks[state.activeBlock] : null;
      var active = blk || sc;
      var activeFlow = active.flow;

      root.dataset.caption = pack.caption;
      root.setAttribute('aria-label', pack.ariaWidget);
      scGroup.setAttribute('aria-label', pack.scenarioAria);
      pipeline.setAttribute('aria-label', pack.pipeAria);

      inHead.textContent = pack.inputsHead;
      corePaneHead.textContent = pack.coreHead;
      coreName.textContent = pack.coreName;
      coreChip.textContent = state.rawMode ? pack.coreChipRaw : pack.coreChipVision;
      coreHead.title = pack.coreHeadTitle;
      coreHead.setAttribute('aria-pressed', state.rawMode ? 'true' : 'false');
      coreBox.classList.toggle('is-raw', state.rawMode);
      surfHead.textContent = pack.surfacesHead;

      for (var i = 0; i < pack.inputs.length; i += 1) {
        var inp = pack.inputs[i];
        var ie = inEls[inp.id];
        var inOn = active.activeInputs.indexOf(inp.id) !== -1;
        var inSel = state.activeBlock === inp.id;
        ie.tag.textContent = inp.tag;
        ie.title.textContent = inp.title;
        ie.desc.textContent = inp.desc;
        ie.card.classList.toggle('is-hi', inOn);
        ie.card.classList.toggle('is-dim', !inOn);
        ie.card.classList.toggle('is-selected', inSel);
        ie.card.setAttribute('aria-pressed', inSel ? 'true' : 'false');
      }

      for (var k = 0; k < pack.strands.length; k += 1) {
        var st = pack.strands[k];
        var se = strandEls[st.id];
        var stOn = active.activeStrands.indexOf(st.id) !== -1;
        var stSel = state.activeBlock === st.id;
        se.row.dataset.accent = st.accent;
        se.title.textContent = state.rawMode ? st.rTitle : st.vTitle;
        se.sub.textContent = state.rawMode ? st.rSub : st.vSub;
        se.row.classList.toggle('is-hi', stOn);
        se.row.classList.toggle('is-dim', !stOn);
        se.row.classList.toggle('is-selected', stSel);
        se.row.setAttribute('aria-pressed', stSel ? 'true' : 'false');
      }

      for (var c = 0; c < pack.surfaces.length; c += 1) {
        var sf = pack.surfaces[c];
        var cs = active.surfaces[sf.id];
        var ce = surfEls[sf.id];
        var sfSel = state.activeBlock === sf.id;
        ce.no.textContent = sf.no;
        ce.title.textContent = sf.title;
        ce.badge.className = badgeClass(cs.badge);
        ce.badge.textContent = cs.bText;
        ce.desc.textContent = cs.desc;
        ce.card.classList.toggle('is-hi', cs.mode === 'hi');
        ce.card.classList.toggle('is-support', cs.mode === 'support');
        ce.card.classList.toggle('is-dim', cs.mode === 'dim');
        ce.card.classList.toggle('is-selected', sfSel);
        ce.card.setAttribute('aria-pressed', sfSel ? 'true' : 'false');
        ce.glyph.svg.setAttribute('aria-label', sf.svgAria);
        ce.glyph.update(active.glyphState);
      }

      bridgeIn.update({ inputs: active.activeInputs, tone: active.loopTone });
      bridgeOut.update({ surfaces: active.surfaces, tone: active.loopTone });

      var loopSel = state.activeBlock === 'loop';
      loopStrip.dataset.tone = active.loopTone;
      loopStrip.classList.toggle('is-selected', loopSel);
      loopStrip.setAttribute('aria-pressed', loopSel ? 'true' : 'false');
      loopText.textContent = active.loopText;
      loopCue.textContent = pack.loopCue;

      // Render Layer 4-step pipeline
      var isHome = !state.activeBlock && state.scenarioIdx === 0;
      pipeline.dataset.tone = activeFlow.tone || active.loopTone || 'ink';
      pipeKicker.textContent = activeFlow.kicker;
      pipeTitle.textContent = activeFlow.title;
      pipeReset.textContent = state.activeBlock ? pack.resetLabel : pack.resetHomeLabel;
      pipeReset.classList.toggle('is-at-home', isHome);

      for (var p = 0; p < stepEls.length; p += 1) {
        var stepData = activeFlow.steps[p];
        var seEl = stepEls[p];
        var stepOn = state.activeStepIdx === p;
        seEl.idx.textContent = stepData.idx;
        seEl.name.textContent = stepData.name;
        seEl.desc.textContent = stepData.desc;
        seEl.btn.classList.toggle('is-active', stepOn);
        seEl.btn.setAttribute('aria-pressed', stepOn ? 'true' : 'false');
      }

      // Controls sync
      for (var s = 0; s < scBtns.length; s += 1) {
        var scActive = !state.activeBlock && s === state.scenarioIdx;
        scBtns[s].textContent = pack.scenarios[s].label;
        scBtns[s].setAttribute('aria-pressed', scActive ? 'true' : 'false');
      }

      nextBtn.textContent = pack.nextBtn;
      rawBtn.textContent = state.rawMode ? pack.toVisionBtn : pack.toRawBtn;
      rawBtn.setAttribute('aria-pressed', state.rawMode ? 'true' : 'false');
      stepNum.textContent = blk ? blk.badgeLabel : (pack.stepPrefix + (state.scenarioIdx + 1) + '/4');

      if (state.activeStepIdx !== null && activeFlow.steps[state.activeStepIdx]) {
        var chosen = activeFlow.steps[state.activeStepIdx];
        diagText.textContent = chosen.idx + ' ' + chosen.name + ' · ' + chosen.detail;
      } else {
        diagText.textContent = active.diag;
      }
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
