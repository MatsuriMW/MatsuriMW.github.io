/* ==========================================================================
   MATSURI — 2026 COLLECTION
   Self-contained data & pure DOM renderer (works over both file:// and http://)
   ========================================================================== */

(() => {
  "use strict";

  const LAYOUTS = [
    { id: 1, key: "01", name: "Calligraphic Opener", short: "Calligraphic", nameZh: "笔势开篇", shortZh: "笔势" },
    { id: 2, key: "02", name: "Gallery Baseline", short: "Baseline", nameZh: "展墙基线", shortZh: "基线" },
    { id: 3, key: "03", name: "Swiss Architectural Bleed", short: "Swiss Bleed", nameZh: "瑞士出血", shortZh: "出血" },
    { id: 4, key: "04", name: "Noir Yellow Editorial", short: "Noir Yellow", nameZh: "暗夜黄字", shortZh: "暗夜黄" },
    { id: 5, key: "05", name: "Darkroom Monograph", short: "Darkroom", nameZh: "暗房专论", shortZh: "暗房" },
    { id: 6, key: "06", name: "Japanese Art Book Split", short: "Horizon Notch", nameZh: "日系留白", shortZh: "留白" },
    { id: 7, key: "07", name: "Indie Zine Collage", short: "Zine Collage", nameZh: "独立拼贴", shortZh: "拼贴" },
    { id: 8, key: "08", name: "Exhibition Horizon", short: "Quiet Stanza", nameZh: "静谧诗行", shortZh: "诗行" },
    { id: 9, key: "09", name: "Right-Bleed Swiss Grid", short: "Right Bleed", nameZh: "右翼网格", shortZh: "右翼" },
    { id: 10, key: "10", name: "Quiet Indie Photobook", short: "Photobook", nameZh: "摄影画册", shortZh: "画册" },
  ];

  const PLATES = [
    {
      id: 1,
      num: "01",
      defaultLayout: 10,
      isOpening: true,
      date: "2026.12.22",
      src: "/images/collection-2026/plate_15.jpg",
      srcEnhanced: "/images/collection-2026/plate_15_phys.jpg",
      mediumEnhanced: "35mm Studio Whiteboard · NB3",
      mediumEnhancedZh: "35mm 实拍白板 · NB3",
      title: "Opening",
      titleLines: ["Opening"],
      titleZh: "开幕语",
      titleLinesZh: ["开幕语"],
      subEnForZh: "Opening · 方法论白板手稿",
      zh: "开幕语 · 工程、认知与注意力",
      tag: "Opening",
      tagZh: "开幕语",
      medium: "Dry-Erase Marker · Studio Diagram",
      mediumZh: "白板马克笔 · 工作室手稿",
      edition: "Opening Thesis · 2026.12",
      editionZh: "年度序言 · 2026.12",
      line: "I focus on how engineering can raise human cognition and attention efficiency.",
      lineLead: "I focus on how engineering can raise",
      lineTail: "human cognition and attention efficiency.",
      triplets: ["Engineering", "for cognition and", "attention"],
      lineZh: "我关注如何用工程手段提高人的认知水平和注意力效率。",
      lineLeadZh: "我关注如何用工程手段",
      lineTailZh: "提高人的认知水平和注意力效率。",
      tripletsZh: ["工程手段", "提高认知水平", "与注意力效率"],
      descZh: "白板纵轴是人的主体性（Agency），横轴是 AI 带来的执行速度（Velocity），两者夹出的对角线才是真正的认知增益（Cognition）。后续 14 组图版全部来自围绕这条轴线自研的本地工具。",
      descEn: "Human agency on the vertical axis, AI execution velocity on the horizontal; genuine cognition sits along the diagonal between them. The 14 plates that follow come from local tools built along that line.",
    },
    {
      id: 2,
      num: "02",
      defaultLayout: 3,
      contain: true,
      containBg: "#FAF7F0",
      date: "2026.12.07",
      src: "/images/collection-2026/plate_14.jpg",
      title: "Dec 15 Spiral",
      titleLines: ["Dec 15", "Spiral"],
      titleZh: "12/15 时间环",
      titleLinesZh: ["12/15", "时间环"],
      subEnForZh: "Nautilus Spiral · 2.5D 工作负载浮雕",
      zh: "螺旋日程 · 12/15 立体时间环（矢量重构）",
      tag: "2.5D Spiral",
      tagZh: "2.5D 螺旋",
      medium: "5,760-Path SVG · 2.5D Elevation",
      mediumZh: "5,760 条路径 SVG · 2.5D 高程",
      edition: "nautilus-spiral · v2.9.0+",
      editionZh: "螺旋日程 · v2.9.0+",
      repoUrl: "https://github.com/MatsuriMW/nautilus-spiral",
      line: "Turns a daily Markdown note into a 2.5D spiral relief where concurrent human and AI effort rises as terrain.",
      lineLead: "Turns a daily Markdown note into a 2.5D spiral relief,",
      lineTail: "human and AI effort rises as terrain.",
      triplets: ["Daily note", "extruded as 2.5D", "spiral"],
      lineZh: "把当天日记转成 2.5D 螺旋时间环，人类专注与并行 AI 负载直接化作起伏高度。",
      lineLeadZh: "把当天日记转成 2.5D 螺旋时间环，",
      lineTailZh: "专注与并行 AI 化作起伏高度。",
      tripletsZh: ["当日日记", "挤出为 2.5D", "螺旋地形"],
      descZh: "螺旋日程（Nautilus Spiral）主螺旋的 2.5D 工作负载浮雕视图，取自 2026-12-15 主库真实日程。固定事件锚定在时刻刻度上，待办按估时顺流填补空档，人类专注与并行 AI 会话被挤出为起伏高度，外圈引线自动避让。",
      descEn: "Nautilus Spiral's 2.5D workload relief captured from a real Dec 15 daily note. Fixed events stay pinned to clock ticks while to-dos flow into open gaps, extruding concurrent human and AI work into collision-free outer callouts.",
    },
    {
      id: 3,
      num: "03",
      defaultLayout: 6,
      contain: true,
      containBg: "#FAF7F0",
      date: "2026.12.15",
      src: "/images/collection-2026/plate_16.jpg",
      title: "Focus Now · 1h",
      titleLines: ["Focus Now", "1h"],
      titleZh: "聚焦此刻 · 1h",
      titleLinesZh: ["聚焦此刻", "1h"],
      subEnForZh: "Nautilus Spiral · 此刻一小时 2.5D 卷轴",
      zh: "螺旋日程 · 聚焦此刻一小时（2.5D 水平卷轴）",
      tag: "Focus 1h",
      tagZh: "聚焦一小时",
      medium: "2.5D Unrolled SVG · 3K Vector",
      mediumZh: "2.5D 展开矢量 · 3K 超采样",
      edition: "nautilus-spiral · v2.13.0+",
      editionZh: "螺旋日程 · v2.13.0+",
      repoUrl: "https://github.com/MatsuriMW/nautilus-spiral",
      line: "Unrolls the spiral into a 1-hour 2.5D timeline (-15m to +45m) showing only what matters right now.",
      lineLead: "Unrolls the spiral into a 1-hour 2.5D timeline,",
      lineTail: "focusing only on -15m to +45m.",
      triplets: ["One hour", "unrolled into a", "calm scroll"],
      lineZh: "把全天螺旋展开为此刻前 15 分钟到后 45 分钟的 2.5D 水平卷轴，只留下眼前一小时。",
      lineLeadZh: "把全天螺旋展开为此刻前 15m 到后 45m 的卷轴，",
      lineTailZh: "只留下眼前一小时。",
      tripletsZh: ["此刻一小时", "2.5D 水平卷轴", "聚焦当下"],
      descZh: "螺旋日程「聚焦此刻 1h」视图的 3K 矢量重构（取自 2026-12-15 20:15 真实日程）。将全天 12 小时螺旋展开为此刻前 15 分钟至后 45 分钟的 2.5D 水平卷轴，顶部横条实时提示当前任务与剩余时间，下方只保留与眼前一小时重叠的卡片，避免被全天待办打散注意力。纵轴高程由人类专注（已完成任务、固定事件、日志与笔记脉冲）、并行 AI 会话底噪，以及每 5 分钟一格的 AI 脉冲（按真实 Token 吞吐量取 log10 缩放并叠加调用次数权重）共同叠加后经 ^0.82 幂次压缩而成。",
      descEn: "3K vector render of Nautilus Spiral's Focus Now (1h) view captured from the Dec 15 20:15 schedule. Unrolls the 12-hour spiral into a horizontal 2.5D scroll from -15m to +45m, pairing a live headline bar with only the active tasks inside the hour ahead. Vertical elevation stacks human focus (done tasks, events, logs, and note pulses), concurrent AI sessions, and 5-minute AI pulses scaled by log10(token throughput) plus call count, compressed with a ^0.82 power curve.",
    },
    {
      id: 4,
      num: "04",
      defaultLayout: 1,
      date: "2026.12.15",
      src: "/images/collection-2026/plate_01.jpg",
      title: "Nautilus Q4",
      titleLines: ["Nautilus", "Q4"],
      titleZh: "螺旋日程 · Q4",
      titleLinesZh: ["螺旋日程", "Q4"],
      subEnForZh: "Cycle Spiral · 第四季度投入环",
      zh: "螺旋日程 · 第四季度物理环",
      tag: "3D Render",
      tagZh: "三维渲染",
      medium: "Blender Cycles · Sculpted Resin",
      mediumZh: "Blender Cycles · 树脂雕塑质感",
      edition: "nautilus-spiral-film · s9",
      editionZh: "螺旋日程影像 · s9",
      repoUrl: "https://github.com/MatsuriMW/nautilus-spiral",
      line: "Quarterly Cycle Spiral rendered in Blender, compressing ninety days of daily-note effort into one turning ring.",
      lineLead: "Quarterly Cycle Spiral rendered in Blender,",
      lineTail: "ninety days in one turning ring.",
      triplets: ["Ninety", "days of effort", "in a ring"],
      lineZh: "螺旋日程季度周期环实体渲染，将九十天日记工时压进同一枚环形刻度。",
      lineLeadZh: "螺旋日程季度周期环实体渲染，",
      lineTailZh: "九十天工时压进同一环形刻度。",
      tripletsZh: ["九十日工时", "压进季度周期环", "实体渲染"],
      descZh: "螺旋日程长程纵览中的季度周期环（Cycle Spiral），以 Blender 实体化呈现第四季度九十天的投入分布。将按天记录在 Obsidian 日记里的零散工时压进同一枚环形刻度，一眼识别高密度冲刺期与空档断层。",
      descEn: "Blender physical study of Nautilus Spiral's quarterly Cycle Spiral across ninety days. Compresses scattered daily-note work logs into one ring so sprint stretches and quiet troughs read at a glance.",
    },
    {
      id: 5,
      num: "05",
      defaultLayout: 2,
      date: "2026.10.29",
      src: "/images/collection-2026/plate_02.jpg",
      title: "Attention Ruler",
      titleLines: ["Attention", "Ruler"],
      titleZh: "注意力刻度尺",
      titleLinesZh: ["注意力", "刻度尺"],
      subEnForZh: "Outline Sidebar · 三端统一侧栏",
      zh: "Outline Sidebar · 压缩拉链与刻度尺",
      tag: "Macro UI",
      tagZh: "微观界面",
      medium: "AGY / Codex / DSH · Light & Dark",
      mediumZh: "AGY / Codex / DSH · 明暗双色",
      edition: "outline-sidebar · v1.4.3",
      editionZh: "Outline Sidebar · v1.4.3",
      repoUrl: "https://github.com/MatsuriMW/outline-sidebar",
      line: "Condenses long AI threads into bottom blocks with compaction zippers and one-way click expansion.",
      lineLead: "Condenses long AI threads into bottom blocks,",
      lineTail: "one-way click expansion.",
      triplets: ["Zipper", "marks compaction", "anchors"],
      lineZh: "长对话压成底部一排色块，拉链标出压缩点，点击单块只展开不收拢。",
      lineLeadZh: "长对话压成底部一排色块，",
      lineTailZh: "拉链标出压缩点。",
      tripletsZh: ["压缩拉链", "锚定长对话脉络", "单向展开"],
      descZh: "Outline Sidebar 底部常驻的注意力刻度尺，现役维护于 Antigravity、Codex Desktop 与 DeepSeek Harness 三端。整场长对话浓缩成一排色块，拉链标出上下文压缩点并支持一键引用前序 Pin 锚点，点击单块只做单向展开，保护脑中装着问题的注意力。",
      descEn: "Persistent bottom Attention Ruler in Outline Sidebar across Antigravity, Codex Desktop, and DeepSeek Harness. Condenses long chats into scannable turn blocks with compaction zippers and one-way single-item expansion.",
    },
    {
      id: 6,
      num: "06",
      defaultLayout: 3,
      date: "2026.12.12",
      src: "/images/collection-2026/plate_03.jpg",
      srcEnhanced: "/images/collection-2026/plate_03_phys.jpg",
      mediumEnhanced: "35mm Slate Maquette · NB3",
      mediumEnhancedZh: "35mm 石材微缩模型 · NB3",
      title: "Cognitive Map",
      titleLines: ["Cognitive", "Map"],
      titleZh: "认知地图",
      titleLinesZh: ["认知", "地图"],
      subEnForZh: "Cognitive Map · FSRS-6 建筑沙盘",
      zh: "认知地图 · 3,815 张记忆建筑群",
      tag: "2.5D City",
      tagZh: "等距沙盘",
      medium: "Isometric Projection · FSRS-6 DSR",
      mediumZh: "等距投影 · FSRS-6 DSR 映射",
      edition: "cognitive-map · v1.7.0",
      editionZh: "Cognitive Map · v1.7.0",
      repoUrl: "https://github.com/MatsuriMW/cognitive-map",
      line: "3,815 FSRS-6 flashcards extruded by stability S, synced live with the 0d–180d rating elevation gauge.",
      lineLead: "3,815 FSRS-6 flashcards extruded by stability S,",
      lineTail: "synced with the 0d–180d gauge.",
      triplets: ["FSRS-6", "memory pillars", "by stability"],
      lineZh: "3,815 张 FSRS-6 闪卡按记忆稳定性拔地而起，左侧标尺实时联动评分预测。",
      lineLeadZh: "3,815 张 FSRS-6 闪卡按稳定性起高，",
      lineTailZh: "标尺联动评分预测。",
      tripletsZh: ["FSRS-6", "记忆柱按稳定性", "实时联动"],
      descZh: "Cognitive Map（原 Card Walk）的 2.5D 建筑沙盘，将 Obsidian 笔记里的 3,815 张闪卡与挖空块映射到 FSRS-6 算法。建筑总高对应记忆稳定性 S，左侧 0d–180d 标尺实时联动 1/2/3/4 评分预测，帮人把 AI 对话中的认知增量沉淀为长期记忆。",
      descEn: "2.5D city sandbox in Cognitive Map mapping 3,815 Obsidian flashcards directly onto FSRS-6 DSR geometry. Pillar height encodes stability S alongside a live 0d–180d post-rating gauge, turning AI chat deltas into durable memory.",
    },
    {
      id: 7,
      num: "07",
      defaultLayout: 5,
      contain: true,
      containBg: "#08090B",
      containBgEnhanced: "#070707",
      date: "2026.12.13",
      src: "/images/collection-2026/plate_04.jpg",
      srcEnhanced: "/images/collection-2026/plate_04_phys.jpg",
      mediumEnhanced: "35mm CRT Phosphor · NB3",
      mediumEnhancedZh: "35mm 暗房 CRT 荧光屏 · NB3",
      title: "Starlight · Projects",
      titleLines: ["Starlight", "Projects"],
      titleZh: "星流 · 项目",
      titleLinesZh: ["星流", "项目"],
      subEnForZh: "Streamgraph · AI 项目投入星流",
      zh: "螺旋日程 · AI 项目星流（主库实拍）",
      tag: "Streamgraph",
      tagZh: "星流图",
      medium: "Galaxy Streamgraph · 3K Super-Sampled",
      mediumZh: "星云流向图 · 3K 超采样",
      edition: "nautilus-spiral · v2.11.0+",
      editionZh: "螺旋日程 · v2.11.0+",
      repoUrl: "https://github.com/MatsuriMW/nautilus-spiral",
      line: "Thirty-day Galaxy streamgraph tracking how daily engineering effort migrates across parallel repositories.",
      lineLead: "Thirty-day Galaxy streamgraph tracking",
      lineTail: "parallel engineering effort.",
      triplets: ["Parallel", "repo effort over", "thirty days"],
      lineZh: "近三十天多项目并行投入的星流剖面，彩带起伏直接映出精力迁移轨迹。",
      lineLeadZh: "近三十天多项目并行投入的星流剖面，",
      lineTailZh: "映出精力迁移轨迹。",
      tripletsZh: ["三十日记录", "项目并行流带", "精力迁移"],
      descZh: "螺旋日程长程纵览的星流图（Galaxy 皮肤），实拍自主库近三十天多项目并行记录。每条彩带宽度对应 nautilus-spiral、agent-deck、outline-journal-app、card-walk 等仓库的每日投入时长，直观回看精力如何在不同项目间迁移。",
      descEn: "Nautilus Spiral Long-Range Overview Streamgraph (Galaxy skin) rendered from 30 days of live vault logs. Ribbon thickness tracks daily investment across nautilus-spiral, agent-deck, outline-journal-app, and card-walk.",
    },
    {
      id: 8,
      num: "08",
      defaultLayout: 10,
      date: "2026.12.17",
      src: "/images/collection-2026/plate_18.jpg",
      title: "Cognitive Delta Loop",
      titleLines: ["Cognitive", "Delta Loop"],
      titleZh: "认知增量循环",
      titleLinesZh: ["认知增量", "循环"],
      subEnForZh: "Cognitive Map · 对话 → 实践 → 增量 → 内化",
      zh: "认知增量循环 · 白板手绘方法论",
      tag: "Delta Loop",
      tagZh: "方法论闭环",
      medium: "Dry-Erase Marker · Studio Whiteboard",
      mediumZh: "白板马克笔 · 工作室手稿",
      edition: "cognitive-map · Delta Loop",
      editionZh: "Cognitive Map · 认知增量循环",
      repoUrl: "https://github.com/MatsuriMW/cognitive-map",
      line: "Dialogue and practice generate information delta Δ; only internalization turns market beta into your alpha.",
      lineLead: "Dialogue and practice generate delta Δ,",
      lineTail: "internalization turns it into your alpha.",
      triplets: ["Dialogue", "practice, delta", "to alpha"],
      lineZh: "交流与实践带来信息增量 Δ，内化之后，才成为你的阿尔法。",
      lineLeadZh: "交流与实践带来信息增量 Δ，",
      lineTailZh: "内化之后，才成为你的阿尔法。",
      tripletsZh: ["对话与实践", "沉淀信息增量", "内化为阿尔法"],
      descZh: "取自最新一期口播视频的「认知增量循环」手绘白板版：SOTA 模型构成市场基线 β，人和 AI 在对话与专业实践中碰撞出信息增量 Δ，再经由间隔重复（FSRS）与苏格拉底式 Tutor 内化沉淀，才真正长成属于自己的长期阿尔法能力 α。",
      descEn: "Whiteboard redraw of the Cognitive Delta Loop from the latest video essay: SOTA models set market baseline β; human–AI dialogue and domain practice produce information delta Δ, which spaced repetition (FSRS) and Socratic tutoring internalize into durable personal alpha α.",
    },
    {
      id: 9,
      num: "09",
      defaultLayout: 8,
      date: "2026.12.15",
      src: "/images/collection-2026/plate_08.jpg",
      title: "Thirty-Day Canyon",
      titleLines: ["Thirty-Day", "Canyon"],
      titleZh: "三十日峡谷",
      titleLinesZh: ["三十日", "峡谷"],
      subEnForZh: "Concentric Dial · 三十日同心盘",
      zh: "螺旋日程 · 三十日时间地形",
      tag: "3D Render",
      tagZh: "三维渲染",
      medium: "Blender Cycles · Layered Ridges",
      mediumZh: "Blender Cycles · 层叠山脊",
      edition: "nautilus-spiral-film · s8",
      editionZh: "螺旋日程影像 · s8",
      repoUrl: "https://github.com/MatsuriMW/nautilus-spiral",
      line: "Thirty-day Concentric Dial rendered in 3D, turning daily focus and AI concurrency peaks into a readable canyon.",
      lineLead: "Thirty-day Concentric Dial in 3D, turning daily focus",
      lineTail: "and AI peaks into a canyon.",
      triplets: ["Thirty", "rings of monthly", "cadence"],
      lineZh: "三十日同心盘实体渲染，每日专注与协作峰值连成可俯瞰的时间峡谷。",
      lineLeadZh: "三十日同心盘实体渲染，每日专注与协作峰值",
      lineTailZh: "连成可俯瞰的时间峡谷。",
      tripletsZh: ["三十日盘", "专注协作峰值", "连成峡谷"],
      descZh: "螺旋日程长程纵览三十日同心盘（Multi-Day Concentric Dial）的 Blender 实体渲染。每一圈对应一天、每一处隆起代表当日深度工作与 AI 并行协作峰值，连成绵延的时间峡谷，用于审视月度作息节律与高产窗口。",
      descEn: "Blender render of Nautilus Spiral's 30-day Multi-Day Concentric Dial. Each ring maps one day and extruded ridges mark deep-work and AI concurrency peaks, exposing monthly cadence and focus windows.",
    },
    {
      id: 10,
      num: "10",
      defaultLayout: 9,
      date: "2026.12.14",
      src: "/images/collection-2026/plate_09.jpg",
      title: "Signals & Strata",
      titleLines: ["Signals", "& Strata"],
      titleZh: "信号与地层",
      titleLinesZh: ["信号与", "地层"],
      subEnForZh: "Agent Deck · 刻度尺与墨迹流图",
      zh: "Agent Deck · 刻度尺与手绘流图",
      tag: "Workbench",
      tagZh: "协作看板",
      medium: "Composite Tape · Archival Stone",
      mediumZh: "复合纸带 · 档案石材底板",
      edition: "agent-deck · v1.26.0+",
      editionZh: "Agent Deck · v1.26.0+",
      repoUrl: "https://github.com/MatsuriMW/obsidian-agent-deck",
      line: "Unifies 22 local AI clients: top status bars jump straight to board cards above a 30-day ink effort stream.",
      lineLead: "Unifies 22 local AI clients with jumpable board bars,",
      lineTail: "paired with a 30-day ink stream.",
      triplets: ["22 clients", "on one calm", "workbench"],
      lineZh: "聚合 22 种本地 AI 客户端，上方色块直达看板列，下方墨迹流带回溯三十日工时。",
      lineLeadZh: "聚合 22 种本地 AI 客户端，上方色块直达看板列，",
      lineTailZh: "墨迹流带回溯三十日工时。",
      tripletsZh: ["22 种代理", "色块直达看板", "墨迹流带"],
      descZh: "Agent Deck 跨笔记项目任务看板的顶部注意力刻度尺与螺旋日程墨迹流图组合。Agent Deck 聚合本地 22 种 AI 客户端会话，上方语义色块与看板列 1:1 对应、支持置顶与一键跳转，下方墨迹流带回溯三十日项目工时。",
      descEn: "Composite plate pairing Agent Deck's cross-note task-board Attention Ruler with Nautilus Spiral's Ink streamgraph. Unifies 22 local AI clients into 1:1 Kanban status bars above a 30-day effort stream.",
    },
    {
      id: 11,
      num: "11",
      defaultLayout: 10,
      date: "2026.12.21",
      src: "/images/collection-2026/plate_10.jpg",
      title: "Bionic Prose",
      titleLines: ["Bionic", "Prose"],
      titleZh: "仿生阅读",
      titleLinesZh: ["仿生", "阅读"],
      subEnForZh: "Comprehensible Input · i+1 阅读器",
      zh: "可理解输入 · i+1 仿生阅读版式",
      tag: "Reading",
      tagZh: "阅读工程",
      medium: "Editorial Reader · Warm Parchment",
      mediumZh: "交互式 HTML 阅读器 · 暖羊皮纸面",
      edition: "comprehensible-input · v1.2",
      editionZh: "Comprehensible Input · v1.2",
      repoUrl: "https://github.com/MatsuriMW/comprehensible-input-skill",
      line: "71k-word frequency gate calibrates dense articles to 95%–98.4% coverage with adjustable bionic reading.",
      lineLead: "71k-word gate calibrates articles to 95%–98.4%",
      lineTail: "for frictionless bionic reading.",
      triplets: ["71k-word", "coverage gate for", "i+1 flow"],
      lineZh: "71k 词频双门控将外刊校准到 95%–98.4% 覆盖率，结合仿生加粗实现无痛阅读。",
      lineLeadZh: "71k 词频门控校准 95%–98.4% 覆盖率",
      lineTailZh: "仿生加粗实现无痛阅读。",
      tripletsZh: ["71k 词频表", "校准 i+1 甜点区", "仿生阅读"],
      descZh: "无痛英文阅读套件（Comprehensible Input）产出的暖纸交互式 HTML 阅读器。先用离线 71,000+ 词频表做词汇覆盖率与句法双门控体检，把超纲外刊校准到 95%–98.4% 的 i+1 甜点区，再配合可调仿生加粗与点词英英释义，让成年人无需全篇机翻即可顺畅读完英文长文。",
      descEn: "Interactive warm-paper HTML reader from the Comprehensible Input suite. Uses an offline 71k+ word-frequency gate to calibrate dense articles to 95%–98.4% known-word coverage with adjustable bionic bolding and click-to-define glosses.",
    },
    {
      id: 12,
      num: "12",
      defaultLayout: 9,
      date: "2026.12.14",
      src: "/images/collection-2026/plate_11.jpg",
      title: "Supervision Altitude",
      titleLines: ["Supervision", "Altitude"],
      titleZh: "监督海拔",
      titleLinesZh: ["监督", "海拔"],
      subEnForZh: "Agent Deck · .ad-altitude-dock",
      zh: "Agent Deck · 监督海拔浮窗",
      tag: "Micro UI",
      tagZh: "微型控件",
      medium: "Monochrome Dock · 3-Tier Density",
      mediumZh: "单色浮窗 · 三档信息密度",
      edition: "agent-deck · v1.26.0+",
      editionZh: "Agent Deck · v1.26.0+",
      repoUrl: "https://github.com/MatsuriMW/obsidian-agent-deck",
      line: "3-tier monochrome dock switching Brief, Details, and Technical density globally or per card via keys 1/2/3.",
      lineLead: "3-tier monochrome dock switching Brief, Details, and Technical",
      lineTail: "globally or per card via 1/2/3.",
      triplets: ["1 / 2 / 3", "altitude density", "per card"],
      lineZh: "三阶单色浮窗按 1/2/3 切换简洁、详情与技术视图，支持全局与单卡精准变焦。",
      lineLeadZh: "三阶单色浮窗按 1/2/3 切换简洁、详情与技术视图，",
      lineTailZh: "支持全局与单卡变焦。",
      tripletsZh: ["1/2/3 切换", "简洁详情技术", "精准变焦"],
      descZh: "Agent Deck 项目看板左下角的「监督海拔」三阶密度浮窗（.ad-altitude-dock）。按快捷键 1 / 2 / 3 在简洁、详情、技术三档间瞬时切换，可作用于全局看板、单卡或多选卡片，平时折叠为极简药丸，帮人在宏观调度与底层排障间自由升降焦距。",
      descEmZh: "帮人在宏观调度与底层排障间自由升降焦距。",
      descEn: "Agent Deck's bottom-left 3-tier Supervision Altitude dock (.ad-altitude-dock). Hotkeys 1 / 2 / 3 switch Brief, Details, and Technical density across the whole board or scoped cards, collapsing into minimal pills when idle so you can zoom freely between macro orchestration and low-level debugging.",
      descEmEn: "so you can zoom freely between macro orchestration and low-level debugging.",
    },
    {
      id: 13,
      num: "13",
      defaultLayout: 5,
      contain: true,
      date: "2026.12.13",
      src: "/images/collection-2026/plate_12.jpg",
      title: "Starlight · Models",
      titleLines: ["Starlight", "Models"],
      titleZh: "星流 · 模型",
      titleLinesZh: ["星流", "模型"],
      subEnForZh: "Streamgraph · AI 模型 Token 权重",
      zh: "螺旋日程 · AI 模型 Token 星流",
      tag: "Streamgraph",
      tagZh: "星流图",
      medium: "Galaxy Streamgraph · Token Volume",
      mediumZh: "星云流向图 · Token 消耗",
      edition: "nautilus-spiral · v2.11.0+",
      editionZh: "螺旋日程 · v2.11.0+",
      repoUrl: "https://github.com/MatsuriMW/nautilus-spiral",
      line: "Daily cross-client token volume showing how primary reasoning load shifts across model generations.",
      lineLead: "Daily cross-client token volume showing",
      lineTail: "shifts across model generations.",
      triplets: ["Token share", "across model", "generations"],
      lineZh: "按天统计跨客户端真实 Token 消耗，清晰呈现不同大模型三十日内的主力切换。",
      lineLeadZh: "按天统计跨客户端真实 Token 消耗，",
      lineTailZh: "呈现大模型主力切换。",
      tripletsZh: ["Token 权重", "跨客户端汇总", "代际切换"],
      descZh: "螺旋日程星流图的「AI 模型」维度切片。直接消费 Agent Deck 跨客户端汇总的真实 Token 数据，按天对比不同大语言模型在三十天里的消耗权重与代际切换，让脑力外包的真实算力成本清晰可见。",
      descEn: "AI Models slice of Nautilus Spiral's Streamgraph, fed directly by Agent Deck's cross-client token ledger. Tracks daily token share and generational handoffs across LLM families over thirty days.",
    },
    {
      id: 14,
      num: "14",
      defaultLayout: 8,
      contain: true,
      containBg: "#F4F2EC",
      date: "2026.10.08",
      src: "/images/collection-2026/plate_19.jpg",
      title: "Character Design",
      titleLines: ["Character", "Design"],
      titleZh: "AI 人物设计",
      titleLinesZh: ["AI 人物", "设计"],
      subEnForZh: "juese-sheji · 你没说出来的部分，模型替你做主",
      zh: "AI 人物设计 · 形容词与名词的对决",
      tag: "Design Skill",
      tagZh: "设计技能",
      medium: "Nine-Axis Spec · 122 Archetypes",
      mediumZh: "九维拆解 · 122 张原型卡",
      edition: "SkillHub · juese-sheji",
      editionZh: "SkillHub · AI 人物设计",
      repoUrl: "https://skillhub.cn/skills/user_1e879f9b/juese-sheji",
      line: "Adjectives ask the model to guess; nouns place an exact order across face, wardrobe, posture, and lived wear.",
      lineLead: "Adjectives ask the model to guess;",
      lineTail: "nouns place an exact order.",
      triplets: ["Adjectives guess", "nouns place", "the order"],
      lineZh: "形容词是请模型猜，名词是给模型下单：把模糊人设拆成可逐项拧动的造型旋钮。",
      lineLeadZh: "形容词是请模型猜，",
      lineTailZh: "名词是给模型下单。",
      tripletsZh: ["形容词请模型猜", "名词给模型下单", "九维拆解"],
      descZh: "发布于 SkillHub 的 AI 人物前期设计技能（juese-sheji）。只写「一个老年人」，模型会默认取众数给出唐装、山羊胡与瓜皮帽；本技能将模糊感觉拆成脸、发型、配饰、服装、体态、生活痕迹与微表情等九个维度，配合刚柔光谱与低强度表情谱，把褪色夹克、保温杯、编织袋与老年斑等可执行名词直接落进 prompt。",
      descEn: "Published on SkillHub, Character Design (juese-sheji) prevents models from collapsing vague prompts like 'an old Chinese man' into cliché defaults. It decomposes intuition across nine dimensions—face, hair, accessories, wardrobe, posture, lived wear, and low-intensity micro-expressions—with a soft-hard axis so every detail enters the prompt as an exact noun.",
    },
    {
      id: 15,
      num: "15",
      defaultLayout: 6,
      date: "2026.10.10",
      src: "/images/collection-2026/plate_17.jpg",
      title: "Classical Engraving",
      titleLines: ["Classical", "Engraving"],
      titleZh: "古典式制图",
      titleLinesZh: ["古典式", "制图"],
      subEnForZh: "Gudianshi Skill · 古典质感 + 现代之刺",
      zh: "古典式制图 · 希罗多德与 Tab 补全",
      tag: "Visual Skill",
      tagZh: "视觉技能",
      medium: "Engraved Collage + SVG · 3200px",
      mediumZh: "版画拼贴 + SVG · 3200px",
      edition: "SkillHub · gudianshi",
      editionZh: "SkillHub · 古典式制图",
      repoUrl: "https://skillhub.cn/skills/user_1e879f9b/gudianshi",
      line: "No diffusion models: museum busts engraved into 45° hatch SVG, pierced by one hard-edged screen-era Tab prompt.",
      lineLead: "Museum busts engraved into 45° hatch SVG,",
      lineTail: "pierced by one hard-edged Tab prompt.",
      triplets: ["Classical craft", "pierced by one", "screen spike"],
      lineZh: "不走 AI 生图，用 45° 版画排线与博物馆公有领域雕像拼出旧纸质感，再只插一根屏幕时代的刺。",
      lineLeadZh: "45° 版画排线与公有领域雕像拼出旧纸质感，",
      lineTailZh: "只插一根屏幕时代的刺。",
      tripletsZh: ["古典层负责质感", "现代层负责刺", "纯 SVG 与拼贴"],
      descZh: "发布于 SkillHub 的视觉配图技能「古典式制图」（gudianshi-skill），彻底绕开 AI 生图模型，直接输出 1600×900 矢量 SVG 或博物馆公有领域雕像版画拼贴。遵循「古典层负责质感，现代层负责刺」原则，本图将大都会艺术博物馆藏希罗多德胸像刻成 45° 版画线网，嘴里伸出的红色光标与 Tab 补全框精准刺中人机表达边界。",
      descEn: "Published on SkillHub, Classical Engraving (gudianshi-skill) bypasses diffusion models to output 1600×900 SVG diagrams and public-domain museum collages. Built on 'classical layer for texture, modern layer for the spike,' this plate engraves a Met Museum Herodotus bust into 45° hatch lines pierced by a single crimson cursor and Tab autocomplete bar.",
    },
  ];

  /* Delicate organic SVG signatures for Layouts 01 & 07 */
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

  const SVG_STAR = `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.4l2.92 6.08 6.68.93-4.86 4.68 1.18 6.64L12 17.56l-5.92 3.17 1.18-6.64-4.86-4.68 6.68-.93L12 2.4z"/>
    </svg>
  `;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getPlateSrc(plate) {
    return state.plateFinish === "editorial" && plate.srcEnhanced ? plate.srcEnhanced : plate.src;
  }

  function getPlateMedium(plate) {
    const isZh = state.lang === "zh";
    if (state.plateFinish === "editorial" && plate.srcEnhanced && plate.mediumEnhanced) {
      return isZh && plate.mediumEnhancedZh ? plate.mediumEnhancedZh : plate.mediumEnhanced;
    }
    return isZh && plate.mediumZh ? plate.mediumZh : plate.medium;
  }

  function getPlateCopy(plate) {
    const isZh = state.lang === "zh";
    return {
      title: isZh && plate.titleZh ? plate.titleZh : plate.title,
      titleLines: isZh && plate.titleLinesZh ? plate.titleLinesZh : plate.titleLines,
      sub: isZh ? (plate.subEnForZh || plate.zh) : plate.zh,
      tag: isZh && plate.tagZh ? plate.tagZh : plate.tag,
      edition: isZh && plate.editionZh ? plate.editionZh : plate.edition,
      line: isZh && plate.lineZh ? plate.lineZh : plate.line,
      lineLead: isZh && plate.lineLeadZh ? plate.lineLeadZh : plate.lineLead,
      lineTail: isZh && plate.lineTailZh ? plate.lineTailZh : plate.lineTail,
      triplets: isZh && plate.tripletsZh ? plate.tripletsZh : plate.triplets,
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

  function getLayoutLabel(layout) {
    const isZh = state.lang === "zh";
    return {
      name: isZh && layout.nameZh ? layout.nameZh : layout.name,
      short: isZh && layout.shortZh ? layout.shortZh : layout.short,
    };
  }

  function getPlateContainBg(plate) {
    if (state.plateFinish === "editorial" && plate.srcEnhanced && plate.containBgEnhanced) {
      return plate.containBgEnhanced;
    }
    return plate.containBg || "";
  }

  /**
   * Single source-of-truth renderer for all 10 Douyin Zine compositions.
   * Used identically in both ZINE SPREADS and 10-LAYOUT LAB.
   */
  function renderZineSheetHTML(plate, layoutId, opts = {}) {
    const isZh = state.lang === "zh";
    const copy = getPlateCopy(plate);
    const useContain = plate.contain && [3, 4, 5, 6, 8].includes(layoutId);
    const containBg = useContain ? getPlateContainBg(plate) : "";
    const cls = `zine-sheet layout-${String(layoutId).padStart(2, "0")}${isZh ? " is-zh" : ""}${useContain ? " is-contain" : ""}${opts.clickable ? " zine-sheet-trigger" : ""}`;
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
          ${plate.isOpening ? "" : `<h2 class="l10-title">${stackedTitle}</h2>
          <div class="l10-stars" aria-hidden="true">${SVG_STAR}${SVG_STAR}${SVG_STAR}</div>`}
          <p class="l10-lead">${esc(copy.lineLead)}</p>
          <div class="l10-photo">${img}</div>
          <span class="l10-year">${esc(plate.date)}</span>
          <span class="l10-tail">${esc(copy.lineTail)}</span>
        `;
        break;
    }

    return `<article class="${cls}" ${styleAttr} ${attr}>${inner}</article>`;
  }

  /* ========================================================================
     APP STATE
     ======================================================================== */
  const state = {
    view: "collection",
    collectionMode: "spreads",
    plateFinish: "editorial",
    lang: "zh",
    labPlateId: 1,
    labLayoutId: 1,
    autoFlipTimer: null,
    lightboxIdx: -1,
    lightboxZoom: false,
  };

  /* Mobile header drawer (runs on both page 1 and /page/2/) */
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

  /* Guard: only initialize collection interactive logic on homepage page 1 */
  const shellEl = document.getElementById("cl-shell");
  if (!shellEl) return;

  /* DOM refs */
  const views = {
    collection: document.getElementById("cl-collection"),
    lab: document.getElementById("cl-lab"),
  };

  const collectionOpenerEl = document.getElementById("collection-opener");
  const collectionOpenerBtn = document.getElementById("collection-opener-btn");
  const spreadsEl = document.getElementById("spreads-container");
  const lookbookEl = document.getElementById("lookbook-container");
  const labSpecimenListEl = document.getElementById("lab-specimen-list");
  const labLayoutGridEl = document.getElementById("lab-layout-grid");
  const labSheetMountEl = document.getElementById("lab-sheet-mount");
  const labStageLeftEl = document.getElementById("lab-stage-left");
  const labStageRightEl = document.getElementById("lab-stage-right");
  const labAutoBtn = document.getElementById("lab-auto-btn");

  const lightboxEl = document.getElementById("cl-lightbox");
  const lightboxFigure = lightboxEl.querySelector(".cl-lightbox-figure");
  const lightboxImg = document.getElementById("cl-lightbox-img");
  const lightboxFinishBtn = document.getElementById("cl-lightbox-finish-btn");
  const lightboxZoomBtn = document.getElementById("cl-lightbox-zoom-btn");
  const lightboxCounter = document.getElementById("cl-lightbox-counter");
  const lightboxTitle = document.getElementById("cl-lightbox-title");
  const lightboxColophon = document.getElementById("cl-lightbox-colophon");
  const lightboxLine = document.getElementById("cl-lightbox-line");

  /* ========================================================================
     INITIAL RENDERS
     ======================================================================== */
  function applyChromeLang() {
    const isZh = state.lang === "zh";
    document.body.classList.toggle("is-zh", isZh);
    document.documentElement.lang = isZh ? "zh-CN" : "en";
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setText("collection-eyebrow", isZh ? "2026 年度合集" : "COLLECTION — 2026");
    setText("collection-sub", isZh ? "十五幅关于注意力、认知与时间的切片研究" : "FIFTEEN MACRO STUDIES IN ATTENTION & TIME");
    setText("label-lang", isZh ? "语言:" : "LANG:");
    setText("label-finish", isZh ? "质感:" : "FINISH:");
    setText("btn-finish-editorial", isZh ? "35MM 实景" : "35MM STUDY");
    setText("btn-finish-raw", isZh ? "原图" : "RAW");
    setText("label-view", isZh ? "视图:" : "VIEW:");
    setText("btn-view-spreads", isZh ? "画册跨页" : "ZINE SPREADS");
    setText("btn-view-lookbook", isZh ? "索引网格" : "LOOKBOOK GRID");
    setText("opener-eyebrow", isZh ? "创刊号 · 2026 封面" : "ISSUE 01 · COVER");
    setText("opener-title", isZh ? "2026 年度合集" : "2026 Collection");
    setText("opener-sub", isZh ? "十五幅关于注意力、记忆与时间的微观研究。" : "Fifteen macro studies in attention, memory, and time.");
    setText("opener-cue", isZh ? "进入图板 ↓" : "ENTER PLATES ↓");
    setText("lab-eyebrow", isZh ? "版式实验" : "TYPOGRAPHIC EXPERIMENT");
    setText("lab-title", isZh ? "同一标本，十种文法" : "One Specimen, Ten Grammars");
    setText("lab-desc", isZh ? "任选一张图板，在十套编辑排版语法之间实时重排。" : "Select any plate and re-typeset it live across all ten editorial compositions.");
    setText("lab-specimen-head", isZh ? "选择标本 (01–15)" : "SELECT SPECIMEN (01–15)");
    setText("lab-grammar-head", isZh ? "版式语法 (01–10)" : "COMPOSITION GRAMMAR (01–10)");
    setText("lab-inspect-btn", isZh ? "查看原图 +" : "INSPECT RAW PLATE +");
    setText("cl-lab-back-btn", isZh ? "← 返回 2026 年度合集" : "← BACK TO 2026 COLLECTION");
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function renderSpreads() {
    const isZh = state.lang === "zh";
    spreadsEl.innerHTML = PLATES.map((plate, i) => {
      const copy = getPlateCopy(plate);
      const darkSpread = plate.defaultLayout === 5 || plate.defaultLayout === 4;
      const folioIndex = plate.isOpening
        ? (isZh ? `开幕语 ${plate.num} / ${PLATES.length}` : `OPENING ${plate.num} / ${PLATES.length}`)
        : (isZh ? `图板 ${plate.num} / ${PLATES.length}` : `PLATE ${plate.num} / ${PLATES.length}`);
      const statementHTML = plate.isOpening
        ? `<p class="folio-statement">${esc(copy.line)}</p>`
        : "";
      const descHTML = renderDescHTML(copy.desc, copy.descEm);
      const editionHTML = plate.repoUrl
        ? `<a class="folio-source-link" href="${esc(plate.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(copy.edition)}<span class="folio-source-arrow" aria-hidden="true">↗</span></a>`
        : esc(copy.edition);
      return `
        <section class="spread-row${darkSpread ? " is-dark-spread" : ""}${plate.isOpening ? " is-opening-spread" : ""}" id="plate-${plate.num}">
          <div class="spread-inner">
            <aside class="folio-margin">
              <div class="folio-index">${folioIndex}</div>
              <div class="folio-title-block">
                <h3 class="folio-title">${esc(copy.title)}</h3>
                <p class="folio-zh">${esc(copy.sub)}</p>
              </div>
              ${statementHTML}
              ${descHTML}
              <dl class="folio-colophon">
                <dt>${isZh ? "类别" : "STUDY"}</dt><dd>${esc(copy.tag)}</dd>
                <dt>${isZh ? "工艺" : "PROCESS"}</dt><dd>${esc(getPlateMedium(plate))}</dd>
                <dt>${isZh ? "来源" : "EDITION"}</dt><dd>${editionHTML}</dd>
                <dt>${isZh ? "创建日期" : "CREATED"}</dt><dd>${esc(plate.date)}</dd>
              </dl>
              <div class="folio-actions">
                <button class="text-action" data-open-lab="${plate.id}" data-layout="${plate.defaultLayout}" type="button">${isZh ? "试套全部 10 种版式 →" : "TRY ALL 10 LAYOUTS →"}</button>
                <button class="text-action" data-inspect="${plate.id}" type="button">${isZh ? "放大审阅原图 +" : "INSPECT PLATE +"}</button>
              </div>
            </aside>
            <div class="spread-sheet-wrap">
              ${renderZineSheetHTML(plate, plate.defaultLayout, { clickable: true, eager: i < 2 })}
            </div>
          </div>
        </section>
      `;
    }).join("");
  }

  function renderLookbook() {
    lookbookEl.innerHTML = PLATES.map((plate) => {
      const copy = getPlateCopy(plate);
      return `
      <button class="lookbook-item" data-inspect="${plate.id}" type="button" aria-label="Inspect ${esc(copy.title)}">
        <img src="${esc(getPlateSrc(plate))}" alt="${esc(copy.title)}" loading="lazy" decoding="async" />
        <span class="lookbook-label">${esc(copy.title)}</span>
        <span class="lookbook-num">${plate.num}</span>
      </button>
    `;
    }).join("");
  }

  function renderLabControls() {
    labSpecimenListEl.innerHTML = PLATES.map((p) => {
      const copy = getPlateCopy(p);
      return `
      <button class="specimen-item${p.id === state.labPlateId ? " is-active" : ""}" data-lab-plate="${p.id}" role="option" aria-selected="${p.id === state.labPlateId}" type="button">
        <span class="specimen-num">${p.num}</span>
        <span class="specimen-name">${esc(copy.title)}</span>
        <span class="specimen-tag">${esc(copy.tag)}</span>
      </button>
    `;
    }).join("");

    labLayoutGridEl.innerHTML = LAYOUTS.map((l) => {
      const ll = getLayoutLabel(l);
      return `
      <button class="layout-chip${l.id === state.labLayoutId ? " is-active" : ""}" data-lab-layout="${l.id}" type="button">
        <span class="layout-chip-num">${l.key}</span>
        <span class="layout-chip-name">${esc(ll.short)}</span>
      </button>
    `;
    }).join("");
  }

  function renderLabStage() {
    const isZh = state.lang === "zh";
    const plate = PLATES.find((p) => p.id === state.labPlateId) || PLATES[0];
    const layout = LAYOUTS.find((l) => l.id === state.labLayoutId) || LAYOUTS[0];
    const ll = getLayoutLabel(layout);
    labStageLeftEl.textContent = isZh ? `图板 ${plate.num} / ${PLATES.length}` : `PLATE ${plate.num} / ${PLATES.length}`;
    labStageRightEl.textContent = isZh ? `版式 ${layout.key} · ${ll.name}` : `LAYOUT ${layout.key} · ${ll.name.toUpperCase()}`;
    labSheetMountEl.innerHTML = renderZineSheetHTML(plate, layout.id, { clickable: true, eager: true });
    renderLabControls();
  }

  /* ========================================================================
     NAVIGATION & INTERACTION
     ======================================================================== */
  function stopAutoFlip() {
    if (state.autoFlipTimer) {
      clearInterval(state.autoFlipTimer);
      state.autoFlipTimer = null;
      labAutoBtn.classList.remove("is-active");
      labAutoBtn.setAttribute("aria-pressed", "false");
      labAutoBtn.textContent = "AUTO FLIP";
    }
  }

  function toggleAutoFlip() {
    if (state.autoFlipTimer) {
      stopAutoFlip();
      return;
    }
    labAutoBtn.classList.add("is-active");
    labAutoBtn.setAttribute("aria-pressed", "true");
    labAutoBtn.textContent = "PAUSE";
    state.autoFlipTimer = setInterval(() => {
      state.labLayoutId = (state.labLayoutId % 10) + 1;
      renderLabStage();
    }, 2800);
  }

  function navigate(viewName, skipHash = false) {
    if (!views[viewName]) viewName = "collection";
    if (viewName !== "lab") stopAutoFlip();
    state.view = viewName;

    Object.entries(views).forEach(([key, el]) => {
      const active = key === viewName;
      el.hidden = !active;
      el.classList.toggle("is-active", active);
    });

    document.querySelectorAll("[data-cl-nav]").forEach((btn) => {
      if (btn.classList.contains("masthead")) return;
      btn.classList.toggle("is-active", btn.dataset.clNav === viewName);
    });

    // Close mobile drawer if open
    if (mobileNavDrawer) mobileNavDrawer.hidden = true;
    if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");

    if (viewName === "lab") {
      renderLabStage();
    }

    if (!skipHash) {
      const hash = viewName === "lab" ? "#lab" : (state.collectionMode === "lookbook" ? "#collection/lookbook" : "");
      history.replaceState(null, "", hash || location.pathname);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function setCollectionMode(mode, skipHash = false) {
    state.collectionMode = mode === "lookbook" ? "lookbook" : "spreads";
    if (collectionOpenerEl) collectionOpenerEl.hidden = state.collectionMode !== "spreads";
    spreadsEl.hidden = state.collectionMode !== "spreads";
    lookbookEl.hidden = state.collectionMode !== "lookbook";
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      const active = btn.dataset.mode === state.collectionMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    if (!skipHash && state.view === "collection") {
      history.replaceState(null, "", `#collection/${state.collectionMode}`);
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
    renderLookbook();
    if (state.view === "lab") renderLabStage();
    if (!lightboxEl.hidden && state.lightboxIdx >= 0) updateLightbox();
  }

  function setLang(lang) {
    state.lang = lang === "en" ? "en" : "zh";
    applyChromeLang();
    renderSpreads();
    renderLookbook();
    renderLabControls();
    if (state.view === "lab") renderLabStage();
    if (!lightboxEl.hidden && state.lightboxIdx >= 0) updateLightbox();
  }

  function openLab(plateId, layoutId) {
    state.labPlateId = Number(plateId) || 1;
    state.labLayoutId = Number(layoutId) || state.labPlateId;
    navigate("lab");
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
    lightboxCounter.textContent = `${plate.num} / ${PLATES.length}`;
    lightboxTitle.textContent = copy.title;
    const mediumEsc = esc(getPlateMedium(plate));
    const editionEsc = esc(copy.edition);
    lightboxColophon.innerHTML = plate.repoUrl
      ? `${mediumEsc}  ·  <a class="cl-lightbox-repo-link" href="${esc(plate.repoUrl)}" target="_blank" rel="noopener noreferrer">${editionEsc} ↗</a>`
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

  /* Delegated click handler */
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-cl-nav]");
    if (navBtn) {
      navigate(navBtn.dataset.clNav);
      return;
    }

    const modeBtn = e.target.closest("[data-mode]");
    if (modeBtn) {
      setCollectionMode(modeBtn.dataset.mode);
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

    const labTrigger = e.target.closest("[data-open-lab]");
    if (labTrigger) {
      openLab(labTrigger.dataset.openLab, labTrigger.dataset.layout);
      return;
    }

    const plateBtn = e.target.closest("[data-lab-plate]");
    if (plateBtn) {
      stopAutoFlip();
      state.labPlateId = Number(plateBtn.dataset.labPlate);
      renderLabStage();
      return;
    }

    const layoutBtn = e.target.closest("[data-lab-layout]");
    if (layoutBtn) {
      stopAutoFlip();
      state.labLayoutId = Number(layoutBtn.dataset.labLayout);
      renderLabStage();
      return;
    }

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

  document.getElementById("lab-prev-btn").addEventListener("click", () => {
    stopAutoFlip();
    state.labLayoutId = ((state.labLayoutId - 2 + 10) % 10) + 1;
    renderLabStage();
  });

  document.getElementById("lab-next-btn").addEventListener("click", () => {
    stopAutoFlip();
    state.labLayoutId = (state.labLayoutId % 10) + 1;
    renderLabStage();
  });

  labAutoBtn.addEventListener("click", toggleAutoFlip);

  document.getElementById("cl-lab-back-btn")?.addEventListener("click", () => navigate("collection"));

  document.getElementById("lab-inspect-btn").addEventListener("click", () => {
    openLightbox(state.labPlateId);
  });

  document.getElementById("cl-lightbox-close-btn").addEventListener("click", closeLightbox);
  document.getElementById("cl-lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("cl-lightbox-next").addEventListener("click", () => stepLightbox(1));
  lightboxFinishBtn.addEventListener("click", () => {
    setPlateFinish(state.plateFinish === "editorial" ? "raw" : "editorial");
  });
  lightboxZoomBtn.addEventListener("click", () => setLightboxZoom(!state.lightboxZoom));
  lightboxImg.addEventListener("click", () => setLightboxZoom(!state.lightboxZoom));
  document.getElementById("cl-lightbox-lab-btn").addEventListener("click", () => {
    const plate = PLATES[state.lightboxIdx];
    closeLightbox();
    if (plate) openLab(plate.id, plate.defaultLayout);
  });

  lightboxEl.addEventListener("click", (e) => {
    if (e.target === lightboxEl || e.target.classList.contains("cl-lightbox-stage")) {
      closeLightbox();
    }
  });

  /* Keyboard shortcuts */
  document.addEventListener("keydown", (e) => {
    if (!lightboxEl.hidden) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
      return;
    }

    if (e.key === "Enter" && document.activeElement?.matches("[data-inspect]")) {
      openLightbox(document.activeElement.dataset.inspect);
      return;
    }

    if (state.view === "lab") {
      if (e.key === "ArrowRight") {
        stopAutoFlip();
        state.labLayoutId = (state.labLayoutId % 10) + 1;
        renderLabStage();
      } else if (e.key === "ArrowLeft") {
        stopAutoFlip();
        state.labLayoutId = ((state.labLayoutId - 2 + 10) % 10) + 1;
        renderLabStage();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        stopAutoFlip();
        state.labPlateId = (state.labPlateId % PLATES.length) + 1;
        renderLabStage();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        stopAutoFlip();
        state.labPlateId = ((state.labPlateId - 2 + PLATES.length) % PLATES.length) + 1;
        renderLabStage();
      }
    }
  });

  /* Boot from hash (supports direct linking while staying file:// safe) */
  function initFromHash() {
    const raw = (location.hash || "").replace(/^#/, "");
    if (raw === "lab") {
      navigate("lab", true);
    } else if (raw === "collection/lookbook" || raw === "lookbook") {
      setCollectionMode("lookbook", true);
      navigate("collection", true);
    } else if (raw === "home-articles") {
      setCollectionMode("spreads", true);
      views.collection.hidden = false;
      views.collection.classList.add("is-active");
      views.lab.hidden = true;
      views.lab.classList.remove("is-active");
      state.view = "collection";
      requestAnimationFrame(() => document.getElementById("home-articles")?.scrollIntoView({ behavior: "instant" }));
    } else {
      setCollectionMode("spreads", true);
      views.collection.hidden = false;
      views.collection.classList.add("is-active");
      views.lab.hidden = true;
      views.lab.classList.remove("is-active");
      state.view = "collection";
    }
  }

  window.addEventListener("hashchange", initFromHash);

  applyChromeLang();
  renderSpreads();
  renderLookbook();
  renderLabControls();
  initFromHash();
})();
