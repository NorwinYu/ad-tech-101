/* ============================================================
   广告技术 101 · 课堂讲解卡 / Teaching Deck
   13 套 × 4 张 = 52 张投影卡：问题 → 机制 → 互动 → 收束
   ============================================================ */
(function initTeachingDeck() {
  'use strict';

  var LEARNER = 'index.html';
  var INSTRUCTOR = 'instructor.html';
  var STORAGE_KEY = 'ad-tech-101-deck-v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (id) { return document.getElementById(id); };

  var UI = {
    predictLabel: '先预测',
    exitLabel: '出口卡：',
    deliverableLabel: '课后任务：',
    labLabel: '配合互动',
    noteLabel: '讲稿：',
    openLab: '打开互动实验室',
    lesson: '看完整教案',
    selfcheck: '打开学员版模块',
    restore: '已恢复上次看到的卡片。'
  };

  var DECKS = [
    {
      id: 'm1', code: 'M01', short: '广告生态地图', tab: '广告生态',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '2 分钟', title: '一次广告曝光背后，到底有哪些角色？',
          lead: '先不背缩写：每个中间商，都在替某一方解决一种“摩擦”。',
          prompt: '30 秒：写下你听过的 3 个广告角色，再一起对照生态图。',
          note: '不要先给答案。让学员先暴露已有认知，再点开生态图逐一核对。' },
        { type: 'concept', kicker: '机制 · 三条流', time: '3 分钟', title: '用三条流看懂一张生态图',
          formula: '资金流 → 曝光流 → 数据流：每个角色站在哪条流上？',
          points: ['广告主买注意力，媒体卖库存，用户交出部分注意力与数据。', '代理商、DSP、SSP、AdX、MMP、CMP、验证方各自填补信息、交易、度量与信任的缺口。', '封闭平台自己完成全链路；开放程序化把买卖拆给多个专业方。'],
          example: '例：同一个“平台”，在 TikTok 封闭花园里是规则制定者，在开放 Web 里则是 SSP / AdX 的一环。',
          note: '让学员每说一个缩写，都先回答：“它替谁解决哪一种摩擦？”' },
        { type: 'lab', kicker: '互动 · 生态地图', time: '6 分钟', title: '点开角色：它到底替谁干活？',
          predict: '验证方是在替广告主、平台，还是用户干活？',
          steps: ['点击生态图里任意 2–3 个角色，读出职责。', '对照你刚才写下的预测，记下不一致。', '只改一个角色：如果去掉它，哪条流会出问题？'],
          lab: '广告生态地图',
          note: '不要逐一点完所有角色。挑“验证方”和“MMP”两类容易混淆的角色，追问“没有它会发生什么”。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '2 分钟', title: '带走这张图：先问“它替谁干活”',
          takeaways: ['三条流：钱、曝光、数据。', '两类平台：封闭花园 vs 开放程序化。', '一个新名词，先放回生态图，再记定义。'],
          exit: '任选一个新名词，用一句话说明它替谁解决什么问题。',
          deliverable: '用生态图解释你工作中最相关的一个角色。',
          note: '检查出口卡是否能同时说出“角色”和“摩擦”。如果只背定义，回到精讲 01。' }
      ]
    },
    {
      id: 'm2', code: 'M02', short: '一次投放的全流程', tab: '投放全流程',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '2 分钟', title: '从目标到复盘，一次投放要走哪 9 步？',
          lead: '创建了不等于会被投。用一条完整流程，记住每一步的产出。',
          prompt: '30 秒：按顺序写下你能想到的投放步骤，不求完整。',
          note: '收集几位学员的顺序，先不要纠正；到机制卡再对照 9 步。' },
        { type: 'concept', kicker: '机制 · 9 步流程', time: '4 分钟', title: '前 4 步定上限，后 5 步定实际',
          formula: '定目标 → 设预算 → 选定向 → 做素材 → 抢竞价 → 获点击 → 促转化 → 算归因 → 做复盘',
          points: ['前 4 步（目标 / 预算 / 定向 / 素材）决定天花板；素材与落地页共同决定 CTR × CVR。', '竞价用 eCPM 决定这次曝光给谁；点击 URL 带着 ttclid，把点击与后续转化串起来。', '复盘每次只改一个变量，等够样本再判断；不要一天同时调价格、定向和素材。'],
          example: '例：CTR 只有 0.8%，先换前 3 秒钩子；加购多但付款少，先查价格、运费与结账体验。',
          note: '强调“前 4 步定上限，后 5 步定实际”。这一步把后面的 M03–M12 全部挂到流程上。' },
        { type: 'lab', kicker: '互动 · 9 步流程', time: '7 分钟', title: '走一遍 9 步：最容易漏的是哪一步？',
          predict: '预算 ¥1,000 却一直投不出去：最可能卡在哪一步？',
          steps: ['打开 9 步流程，从目标一路点到最后复盘。', '在「上线前 4 关」停一下：这一关过滤掉什么？', '选一则失败案例，指出先查哪一步，并说出证据。'],
          lab: '一次投放的全流程',
          note: '准备一则“预算花不出去”的案例，让学员把症状对应回步骤，而不是直接猜。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '2 分钟', title: '把 9 步压成 6 个节点',
          takeaways: ['前 4 步定上限：目标、预算、定向、素材。', '后 5 步定实际：竞价、点击、转化、归因、复盘。', '一次只改一个变量，等够样本再复盘。'],
          exit: '把 9 步压成 6 个节点，并标出你业务最弱的一步。',
          deliverable: '画一张自己的 6 节点投放流程图，下节课带来。',
          note: '课后检查是否能说出“哪一步最弱”和“什么证据支持”。' }
      ]
    },
    {
      id: 'm3', code: 'M03', short: '广告系统内部：一次曝光如何被选出', tab: '曝光链路',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '2 分钟', title: '刷新一下，几百毫秒里发生了什么？',
          lead: '一次曝光不是“广告库随机抽一条”，而是一条被预算、模型和目标共同约束的实时流水线。',
          prompt: '60 秒：写下从刷新到广告出现的步骤，再对照动画。',
          note: '给学员 60 秒写猜测再播放动画；不要一上来就放动画。' },
        { type: 'concept', kicker: '机制 · 实时流水线', time: '5 分钟', title: '上线前 4 关 + 实时 7 阶段',
          formula: '召回 Retrieval → 排序 Ranking → 竞价过滤 → 渲染 → 反馈学习',
          points: ['上线前先过 4 关：目标、预算 / 出价、定向、审核；没通过就不会进入候选池。', '实时先召回海量广告，再用 pCTR、pCVR 与出价算 eCPM 排序；预算、频控、质量与底价是最后过滤。', '在线（毫秒）、近线（秒～分钟）、离线（小时～天）三类计算各司其职，持续生产更准的预估值。'],
          example: '例：eCPM 很高的广告也可能被频控或预算挡住；所以“分数最高”不等于“一定曝光”。',
          note: '用“分数最高却不一定曝光”纠正单一排序直觉。三张网只在需要时展开讲。' },
        { type: 'lab', kicker: '互动 · 广告系统动画', time: '10 分钟', title: '先预测再播放：这次赢家会是谁？',
          predict: '如果某条广告的 pCTR 突然翻倍，它的 eCPM 与赢率会怎样变化？',
          steps: ['先看 5 条候选广告，预测谁拿这次曝光。', '完整播放一次动画；再单步回放，停在排序与竞价过滤。', '只改一个变量（如 pCTR），说出哪一步把它拦下或重排。'],
          lab: '广告系统全流程动画 + 三张网',
          note: '按“预测 → 播放 → 解释 → 变式”四步走。错误预测留到白板上，收束时回看。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '2 分钟', title: '一次曝光，两道关口',
          takeaways: ['赢家 = 预估价值最高且通过过滤的广告。', 'eCPM 是排序信号，不是实际扣费。', '在线 / 近线 / 离线共同驱动反馈学习。'],
          exit: '写出 3 个让广告被拦下的原因，并对应到流水线的哪一步。',
          deliverable: '画一张 6 阶段链路图（每阶段 1 个输入、1 个输出）。',
          note: '检查学员能否把“预算、频控、审核、相关性”放到正确的步骤。' }
      ]
    },
    {
      id: 'm4', code: 'M04', short: '账户结构与投放目标', tab: '账户与目标',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '2 分钟', title: '怎样把业务目标翻译成平台听得懂的事件？',
          lead: '账户结构不是文件夹，而是预算、受众、出价与机器学习的边界。',
          prompt: '30 秒：想清库存 1,000 双鞋，后台该选什么目标？先写下答案。',
          note: '让学员先写答案，再讨论“为什么不是越靠近页面点击越容易起量”。' },
        { type: 'concept', kicker: '机制 · 三层与事件', time: '4 分钟', title: 'Account Tree 与一次目标翻译',
          formula: '业务目标 → Objective → Optimization Event → 计费方式',
          points: ['Campaign 定目标与预算；Ad Group 定受众、版位、出价与优化事件；Ad 承载素材与落地页。', '优化事件决定平台学什么，计费事件决定何时扣钱——两者可以不同。', '学习期样本不足时频繁改配置，会让模型反复重新学习。'],
          example: '例：卖新客首单就选“成交 / Purchase”，不要选 Pageview 这类离钱太远的代理事件。',
          note: '拿一个具体业务，让全班一起填 Objective / 优化事件 / 计费 / 成功指标。' },
        { type: 'lab', kicker: '互动 · 账户配置', time: '7 分钟', title: '拆开账户树，找出配错的 3 个地方',
          predict: '“按点击计费”是否等于“优化点击”？先投票并说理由。',
          steps: ['点开账户三层结构，说出每层能改什么、不能改什么。', '看 3 个错误配置的症状，小组诊断：目标、优化事件还是计费配错？', '把一个真实业务目标写成：Objective / 优化事件 / 计费 / 成功指标。'],
          lab: '账户结构与投放目标',
          note: '重点区分“优化事件”和“计费方式”，以及学习期为什么怕频繁改动。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '2 分钟', title: '先把目标翻译对',
          takeaways: ['三层：Campaign → Ad Group → Ad。', '优化事件决定模型学什么；计费事件决定何时扣钱。', '先把目标翻译对，再谈素材与出价。'],
          exit: '写出你业务的一个目标翻译配置：Objective / 优化事件 / 计费 / 成功指标。',
          deliverable: '翻译一个真实或虚构的业务目标，下节课互评。',
          note: '选 1–2 份出口卡展示，让同伴只检查“优化事件和计费事件是否分开”。' }
      ]
    },
    {
      id: 'm5', code: 'M05', short: '竞价、计费、预算节奏与 OpenRTB', tab: '竞价与 OpenRTB',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '3 分钟', title: '出价 ¥2，为什么成交价不是 ¥2？',
          lead: '从 eCPM 到预算节奏，再走进开放互联网的 OpenRTB：计费与竞价是广告系统的经济学。',
          prompt: '1 分钟：按点击出价 ¥2、pCTR 3%、pCVR 5%，先猜 eCPM 与赢家。',
          note: '让学员先写数字，不需要全对；用错误答案引出“出价方式不同，eCPM 折算不同”。追问：按点击出价时，pCVR 5% 用得上吗？' },
        { type: 'concept', kicker: '机制 · 计费与竞价', time: '6 分钟', title: '三种出价，一个 eCPM；出价不等于支付',
          formula: 'eCPM(CPC) = Bid × pCTR × 1000　｜　eCPM(CPA) = Bid × pCTR × pCVR × 1000',
          points: ['CPM 直接比曝光；CPC 用点击概率折算；CPA / oCPM 用点击 × 转化概率折算。', '第一价格：赢家按自己的出价付；第二价格：按下一名加价付；广义拍卖用于多版位，规则更复杂。', '预算节奏：日预算 × 加速投放可能上午耗尽，错过晚间高峰；标准投放拉平 24 小时。'],
          example: '例：OpenRTB 里 tmax = 120ms，DSP 130ms 才回，平台按 no-bid 处理；晚到不等人。',
          note: '公式只推一遍：解释每个因子，再问“CPC 公式里为什么没有 pCVR”。' },
        { type: 'lab', kicker: '互动 · 预算 + OpenRTB', time: '12 分钟', title: '两手实验：预算节奏 + 开放市场竞价',
          predict: '加速投放会把 ¥6,000 的日预算提前耗尽——你猜几点？晚高峰还买得到吗？',
          steps: ['预算节奏：切标准 / 加速，读出耗尽时刻与晚间高峰覆盖。', 'OpenRTB：调 3 家 DSP 的出价、时延、tmax 与底价；先预测赢家与成交价，再验证。', '换第一 / 第二价格，解释成交价为何不同。'],
          lab: '预算节奏实验室 + OpenRTB 竞价实验室',
          note: '分两组做实验：一组先做 paced delivery，一组先做 OpenRTB，最后互相汇报一个反直觉发现。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '3 分钟', title: '把竞价讲成 4 句话',
          takeaways: ['eCPM 是排序的通用货币；出价方式只是折算路径。', '计费事件 ≠ 优化目标；第一 / 第二价格决定成交价。', '预算节奏影响你买到哪些时段；OpenRTB 用 tmax 约束延迟。', 'ads.txt / sellers.json / schain 用来验证：谁有权卖、链路如何。'],
          exit: '用 4 句话向同事解释“为什么出价不等于成交价”。',
          deliverable: '设计一个 3 家 DSP、tmax 120ms 的竞价场景，写清赢家与成交价。',
          note: '如果时间不够，保留前两句；供给链治理放到课后阅读，并在下次课前用 2 分钟回顾。' }
      ]
    },
    {
      id: 'm6', code: 'M06', short: '核心指标与 ROAS', tab: '指标与 ROAS',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '3 分钟', title: 'ROAS = 3.5，为什么还可能在亏钱？',
          lead: '指标不是名词表，而是一套会互相牵动的杠杆。',
          prompt: '1 分钟：CPM ¥15、CTR 2%、CVR 4%、AOV ¥100，每 1,000 次曝光带来多少收入？ROAS 多少？',
          note: '让学员自己写公式再按计算器。答案：20 次点击、0.8 单、80 元收入、花费 15 元，ROAS≈5.33。' },
        { type: 'concept', kicker: '机制 · 指标链', time: '4 分钟', title: '从 CPM 到 ROAS，再到保本线',
          formula: 'ROAS = 归因收入 ÷ 花费　　保本 ROAS = 1 ÷ 毛利率',
          points: ['CTR 衡量点击意愿，CVR 衡量落地页与承接；两者相乘才是每次点击的转化效率。', 'ROAS 是归因收入 ÷ 花费，不是利润；毛利率 40% 意味着保本 ROAS = 2.5。', 'iROAS 用增量收入 ÷ 广告花费；平台归因 ROAS 会把本来也会发生的订单算进来。'],
          example: '例：毛利率 40% → 保本 ROAS = 2.5；若 ROAS 只有 2.0，每 1 元花费约亏 0.2 元。',
          note: '“ROAS 高就是赚钱”是本模块最需要纠正的直觉；把保本线写在白板上。' },
        { type: 'lab', kicker: '互动 · 指标实验室', time: '9 分钟', title: '拧动 5 个杠杆，找出保本临界点',
          predict: '只把毛利率从 40% 降到 25%，保本 ROAS 会变高还是变低？',
          steps: ['指标实验室：改曝光、点击、转化、花费、收入，观察 6 指标联动。', 'ROAS 拆解：调 CTR、CVR、AOV、CPM、毛利率，看保本线与每 ¥1,000 账本。', '写出一条：让 ROAS 从“赚”变“亏”的临界条件。'],
          lab: '核心指标实验室 + ROAS 拆解实验室',
          note: '先让学员预测毛利率变化的方向，再拖动滑块；最后每人写一句临界条件。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '2 分钟', title: '先看保本线，再看 ROAS',
          takeaways: ['ROAS 不是利润；先看毛利率与保本 ROAS。', '高 CTR、低 CVR → 先查承诺、受众与落地页；低 CTR → 先查素材前 3 秒与版位。', '平台 ROAS ≠ 增量；iROAS 要对照实验。'],
          exit: '给你业务算一条保本 ROAS，并写出现在最该查的一个指标。',
          deliverable: '用 5 个输入算出一个品类的保本 ROAS 与当前 CPA。',
          note: '用出口卡检查是否把“保本 ROAS = 1 / 毛利率”和“ROAS 不是利润”说清楚。' }
      ]
    },
    {
      id: 'm7', code: 'M07', short: '定向与受众', tab: '定向与受众',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '2 分钟', title: '定向越精准，效果一定越好吗？',
          lead: '定向是过滤条件；它同时过滤规模、成本与模型可学的样本。',
          prompt: '30 秒：只投「25–30 岁、女性、最近买过跑鞋、看过 3 个竞品、上海」，会更好吗？举手投票。',
          note: '不急着判对错。让两边各说一个理由，机制卡再回收。' },
        { type: 'concept', kicker: '机制 · 人群池', time: '4 分钟', title: '人群池与三种定向思路',
          formula: '规模 × 精准 × 成本：三者很难同时拉满',
          points: ['平台数据（兴趣 / 行为）、第一方数据（CRM / 再营销）、第三方数据（合作与补充）来源不同、可用性不同。', '泛投适合探索与放量；兴趣 / 行为适合冷启动验证；相似受众的质量取决于种子质量。', '排除已购、频次控制与受众重叠，往往比“多加一个定向条件”更有效。'],
          example: '例：相似受众的种子若是“抽奖参与者”，模型会给你找更多“薅羊毛的人”，而不是买家。',
          note: '把“规模 × 精准 × 成本”当作每次定向决策的三问。' },
        { type: 'lab', kicker: '互动 · 人群池', time: '7 分钟', title: '逐层点开 5 个人群池，做一次取舍',
          predict: '把 6 个定向条件叠加在一个广告组，最可能先出现什么副作用？',
          steps: ['逐层查看 5 个人群池：规模、所需数据与适用阶段。', '为冷启动产品写三层测试：泛投 → 兴趣 / 行为 → 相似受众，每层一个观察指标。', '检查排除与频次：是否把已经买过的人又追了一遍？'],
          lab: '定向与受众：5 个人群池',
          note: '让学员把“每层一个指标”写出来，这会把定向假设变成可验证的测试。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '2 分钟', title: '先宽后窄，给每层一个指标',
          takeaways: ['定向是过滤，不是魔法；窄受众 → CPM 更贵、样本更少。', '相似受众看种子质量；再营销与排除管理更能提升效率。', '隐私限制下，平台可用信号在变少，要回到实验与一方数据。'],
          exit: '写一个“先宽后窄”的受众测试计划，每层只设一个指标。',
          deliverable: '为你的业务列出 3 个定向假设，标明所需数据来源。',
          note: '收集 1 份测试计划，用“样本够不够、指标能不能验证”两问点评。' }
      ]
    },
    {
      id: 'm8', code: 'M08', short: '归因、增量与实验设计', tab: '归因与实验',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '3 分钟', title: '同一笔订单，三家平台都说算自己的？',
          lead: '归因回答“记在谁头上”；增量实验回答“没有它，还会不会发生”。',
          prompt: '30 秒：Day 0 点 TikTok、Day 2 点 Google、Day 4 看 Meta 曝光、Day 5 买。这单算谁的？写下规则与理由。',
          note: '先记录不同答案：last-click、first-click、linear。先不评价，机制卡用三要素拆开。' },
        { type: 'concept', kicker: '机制 · 归因与实验', time: '6 分钟', title: '归因看规则，增量看对照；显著不等于赚钱',
          formula: 'iROAS = 增量收入 ÷ 广告花费　｜　样本量 ∝ 1 / MDE²',
          points: ['归因三要素：触点、窗口、模型；last-click 会低估上漏斗，view-through 会抢占自然转化。', '平台归因 ROAS 不是增量；用随机对照 / Holdout / Geo / Switchback 等设计估因果。', '实验先定 H₀ / H₁ 与 MDE；MDE 减半，所需样本约 ×4。看 p 值，也要防 SRM、偷看与多重比较。'],
          example: '例：p = 0.03 的准确含义是“若 H₀ 为真，看到当前或更极端数据的概率约 3%”，不是“H₀ 只有 3% 为真”。',
          note: '别把整张卡一次讲完：先讲归因三要素，再说增量与样本量；中间用一次提问停顿。' },
        { type: 'lab', kicker: '互动 · 归因 + 增量 + 样本量', time: '12 分钟', title: '换一种归因模型，再跑一次增量实验',
          predict: '把归因窗口从 1 天扩大到 7 天，平台 ROAS 会变高还是变低？真实增量会变吗？',
          steps: ['归因模型：同一段旅程切换 last-click / linear / view-through 与窗口，看功劳如何搬家。', '增量实验室：随机分组，调转化率、样本量与花费，对照平台 ROAS 与真实 iROAS。', '样本量与功效：调 MDE、α、功效与每日流量；观察每组样本、天数与「MDE 减半 → 样本 ×4」。'],
          lab: '归因动画 + 增量实验室 + 样本量与功效实验室',
          note: '时间有限时，优先做增量实验室与样本量实验室；归因模型动画可留作课后。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '2 分钟', title: '会设计实验，才敢说“广告有效”',
          takeaways: ['归因收入 ≠ 增量收入；平台 ROAS 要和 iROAS 对照。', '实验 = 假设 + MDE + 样本量 + 随机化 + 预注册分析；p 值不是效应大小。', '先查 SRM / 偷看 / 新奇效应，再决定放量或停实验。'],
          exit: '写出一个可检验假设、主指标与 MDE（不用算出完整样本量）。',
          deliverable: '一页实验设计单：H₀ / H₁、MDE、样本量、α、功效与决策阈值。',
          note: '出口卡若写不出“可证伪的 H₁”，回到 M08 的 7 步实验清单重做。' }
      ]
    },
    {
      id: 'm9', code: 'M09', short: '埋点、数据链路与反作弊', tab: '埋点与反作弊',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '3 分钟', title: '平台报表 150 单，自家后台只有 110 单——差在哪？',
          lead: '埋点是“让广告系统看见转化”的工程链路；反作弊是保证看见的是真信号。',
          prompt: '1 分钟：先别改出价。写出你第一步会问客户的 3 个问题。',
          note: '把学员的问题写在白板上，M11 会接着用“先口径再样本后链路”回答。' },
        { type: 'concept', kicker: '机制 · 事件与流量', time: '6 分钟', title: '一条事件的旅程：从浏览器到回调',
          formula: '事件 → 验证 → 去重 → 归因 / 计费 → 优化模型',
          points: ['Pixel 在浏览器 / App SDK 采集，Events API 从服务端上报，MMP 负责移动归因；同一事件双报要用 event_id 去重。', 'ttclid 放在落地页 URL 上，经 cookie 接力到转化；它不是去重键，也不保证 100% 命中。', '反作弊：GIVT 是明显非人（如数据中心爬虫）；SIVT 伪装得更像真实用户，要结合多层信号与流量鉴真台。'],
          example: '例：一笔 Purchase 同时被 Pixel 与 Events API 上报 → 平台以 event_id 识别为同一事件；缺参数、跨域丢 cookie、同意拒绝都会造成漏记。',
          note: '讲清 ttclid 与 event_id 的不同角色：一个串点击与转化，一个去重。' },
        { type: 'lab', kicker: '互动 · 去重与流量鉴真', time: '12 分钟', title: '双路径去重 + 鉴真：哪些单值得信？',
          predict: '高 CTR、D7 留存暴跌到 3%、CTIT 只在点击后 30–45 秒——你优先怀疑什么？',
          steps: ['打开三条数据链路与双路径去重：观察 event_id 一致与不一致的结果。', '流量鉴真台：扫正常用户 / 数据中心爬虫 / 点击农场 / 广告堆叠；读 6 层信号与风险分，再下判断。', '只改一个证据（如关掉点击农场信号），说明结论还站得住吗。'],
          lab: '三条数据链路 + 流量鉴真台',
          note: '强调“单一信号不判死刑”：让小组说出至少 3 层证据，再给处置建议。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '2 分钟', title: '让每次转化可验证',
          takeaways: ['埋点验收：event_id、ttclid、value / currency、同意状态与去重。', '先口径、再样本、后链路；不要一上来改出价或重装埋点。', '反作弊看证据组合：CTIT、留存、CTR、设备 / IP / 行为，多信号交叉。'],
          exit: '写一条 Purchase 的最小事件规范与一条验收断言。',
          deliverable: '为你的转化事件写 1 条验收清单（不少于 6 个字段）。',
          note: '验收清单应至少覆盖事件名、event_id、ttclid 存取、value / currency、同意状态与去重。' }
      ]
    },
    {
      id: 'm10', code: 'M10', short: '隐私与同意', tab: '隐私与同意',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '2 分钟', title: '隐私规则改的，不只是弹窗文字',
          lead: '同意状态决定标签能不能加载；数据变少后，测量要靠实验与建模补。',
          prompt: '30 秒：用户还没点 Cookie 同意框，可以先加载 TikTok Pixel 吗？先投票并说理由。',
          note: '不要只讲法务；让工程师说出“页面与服务端各自该检查什么”。' },
        { type: 'concept', kicker: '机制 · 规则与状态', time: '4 分钟', title: '四种规则 / 机制，一个原则：先同意，再加载',
          formula: 'consent 状态 → 是否允许加载标签 → 是否可传输数据 → 是否能用于归因 / 优化',
          points: ['GDPR 以 opt-in 为主；CCPA / CPRA 提供 opt-out 与“不出售 / 分享”权利。', 'ATT 让 iOS App 追踪需授权；SKAN / AdAttributionKit 提供隐私保护的聚合归因；ITP 限制第三方 Cookie 寿命。', '同意不是纯法务：未同意就加载标签会违规；服务端上报也不能绕过后端同意校验。'],
          example: '例：用户拒绝 Cookie 时，页面不加载 Pixel，服务端也应停止发送可关联事件；报表低估不是“平台吞单”。',
          note: '强调“未同意不加载”是前端和服务端共同的工程约束。' },
        { type: 'lab', kicker: '互动 · 同意前后', time: '6 分钟', title: '切换同意状态，看标签加载与数据流如何变化',
          predict: '用户点“同意”前后，你的转化报表会有什么差异？历史数据能补回来吗？',
          steps: ['切换同意 / 不同意 / 未决定，观察哪些标签加载、哪些事件被允许上报。', '标出一个违规点：页面已加载但后端没有 consent 检查。', '写出三个状态下，前端与服务端各应该做什么。'],
          lab: '隐私与同意：同意前后对比',
          note: '把三个状态的行为写成对照表，比只讲 GDPR 条文更有工程价值。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '2 分钟', title: '数据变少，判断不能变差',
          takeaways: ['先同意再加载；服务端同样要执行同意校验。', 'ATT / SKAN / AdAttributionKit / ITP 限制追踪，但不是“没数据”；用聚合与实验补。', '同意率是产品体验问题，也是数据质量问题；要监控。'],
          exit: '写一条 consent 验收检查（前端 + 服务端）。',
          deliverable: '画 consent 状态机（未决定 / 同意 / 拒绝）及三态行为。',
          note: '检查出口卡是否同时覆盖“标签加载”和“服务端传输”两个层面。' }
      ]
    },
    {
      id: 'm11', code: 'M11', short: '排障实验室：对账与根因', tab: '排障对账',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '2 分钟', title: '对账差 40 单：先改出价，还是先对齐口径？',
          lead: '排查不是猜原因，而是按顺序排除：先口径、再样本、后链路。',
          prompt: '1 分钟：TikTok 报 150 单、后台报 110 单。先写下你问客户的第一个问题。',
          note: '收集问题并分类：多数人会上来就怀疑归因或埋点；留到案例结束后回看。' },
        { type: 'concept', kicker: '机制 · 对账桥', time: '4 分钟', title: '把“差 40 单”拆成可验证的假设',
          formula: '口径对齐 → 样本核对 → 链路 / 回调 → 根因与防回归',
          points: ['口径 10 项：转化事件、归因窗口、时区、币种、跨设备、退款、去重、数据延迟、点击 / 曝光口径、权限与过滤条件。', '先对齐口径，再抽 5–10 单逐个核对，最后沿 ttclid / event_id / callback 查链路。', '12 条验收断言与 5 类 Runbook 让排查可复用；结论写成可复现的报告。'],
          example: '例：150 vs 110 可能不是“丢单”，而是平台按 7 天归因窗口（含跨设备）而自家只算站内当天支付；先对齐口径。',
          note: '用白板列口径 10 项，让学员标出本案例最可能的 3 项。' },
        { type: 'lab', kicker: '互动 · 三步排障', time: '9 分钟', title: '三步决策案例：你会先做什么？',
          predict: '如果平台与后台都“没错”，差异最可能来自哪里？',
          steps: ['先做 3 步决策案例；每次先写假设与证据，再看反馈。', '用对账桥把 150 与 110 拆成 4–6 个差异来源，给每项一个验证动作。', '角色扮演：客户说“平台注水”，你用证据回应，不说空话。'],
          lab: '排障实验室：对账与根因',
          note: '案例支持重试：第一次选错没关系，关键是说出为什么当前证据不足以下结论。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '2 分钟', title: '用证据回应，而不是用猜测',
          takeaways: ['顺序：口径 → 样本 → 链路；先别改配置。', '保留证据（event_id、ttclid、callback 日志、报表截图）再下结论。', '报告结构：现象 / 口径 / 证据 / 根因 / 修复 / 防回归监控。'],
          exit: '写出你排查的第一步和要收集的 3 个证据。',
          deliverable: '写一份 5 句话排查报告：现象、口径、证据、根因、修复与监控。',
          note: '收束时回收开场的问题：现在你会先问客户什么？对比开头的答案。' }
      ]
    },
    {
      id: 'm12', code: 'M12', short: 'TikTok 产品与 20 种广告形态图鉴', tab: '产品与版位',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '2 分钟', title: '同一件商品，为什么在 4 个平台要拍 4 套素材？',
          lead: '版位决定素材语法、用户动作与度量；先看版位，再谈创意。',
          prompt: '30 秒：一条 16:9 横版产品视频，能直接投 TikTok 信息流和 IG Stories 吗？为什么？',
          note: '让学员先说一个版位差异，再进入图鉴；强调图鉴是教学示意，不是官方截图。' },
        { type: 'concept', kicker: '机制 · 产品地图 + 版位', time: '6 分钟', title: 'TikTok 产品地图 + 20 种版位图鉴',
          formula: '版位 → 素材规格 → 用户动作 → 度量事件',
          points: ['TikTok 产品与 2025 更新：Purchase / Lead 替代部分旧事件名；GMV Max 自 2025-07 为 TikTok Shop Ads 默认且唯一 campaign 类型；Catalog Ads / Video Shopping Ads 合并。', '四条转化路径：站内成交、线索、App 安装、加购 / 商品页；每条路径查对应事件与优化目标。', '图鉴共 20 种：TikTok 10、Google 4（含 YouTube）、Meta 4、Amazon 2；版位不同 → 素材、CTA 与度量不同。'],
          example: '例：TikTok In-Feed 靠声音 + 前 3 秒钩子；YouTube 可跳过插播要前 5 秒留住人；Amazon 商品页是购买意图，更该讲价格与评价。',
          note: '版本更新要点到为止；重点让学员形成“先看版位规则，再定素材”的习惯。' },
        { type: 'lab', kicker: '互动 · 20 形态图鉴', time: '10 分钟', title: '打开图鉴：选版位，做一张选择卡',
          predict: '品牌认知 vs 直接成交，你会各选哪两个平台 / 版位？先写选择与原因，再打开图鉴对照。',
          steps: ['浏览 TikTok 10 种形态的素材规格、CTA 与交互（跳过、轮播、直播、安装等）。', '对比 Google / Meta / Amazon 主流版位，每组选 2 个平台 × 3 个版位。', '写一张版位选择卡：目标 / 版位 / 素材 / 度量 / 埋点。'],
          lab: '广告形态图鉴（20 种）',
          note: '分组做，不要全班一起点完。每组只汇报一个版位和一句“为什么不是另一个”。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '2 分钟', title: '版位决定素材语法',
          takeaways: ['版位决定素材语法：同一视频不能换个尺寸就直接复用。', '先选平台再选版位：看用户意图、素材规格、用户动作与度量。', 'TikTok 命名与产品会变，以官方最新文档为准；课程示例为教学简化。'],
          exit: '为一个虚构品牌选 2 个平台、3 个版位，并写一句理由。',
          deliverable: '做一页版位选择卡（目标 / 素材 / CTA / 度量 / 埋点）。',
          note: '收束时提醒：做得好不好，不看素材炫不炫，而看是否匹配版位与目标。' }
      ]
    },
    {
      id: 'm13', code: 'M13', short: '结业测验、综合练习与课程收束', tab: '结业与收束',
      slides: [
        { type: 'cover', kicker: '开场 · 核心问题', time: '2 分钟', title: '13 个模块怎么串成一套能自证的知识体系？',
          lead: '最后不是“再背一遍”，而是用测验定位漏洞，用出口卡证明你能判断。',
          prompt: '1 分钟：不翻书，写下你最有把握和最没把握的各一个主题。',
          note: '让两位学员分享最有把握 / 最没把握的主题，最后收束时回看。' },
        { type: 'concept', kicker: '机制 · 三条链收束', time: '4 分钟', title: '指标链、归因链、数据链：三条线收回 13 个模块',
          formula: '指标链：曝光 → 点击 → 转化 → ROAS / iROAS　｜　归因链：触点 → 窗口 → 模型 → 增量　｜　数据链：触发 → 事件 → 去重 → 对账',
          points: ['先能解释口径，再能算对数字，最后能落到工程 / 业务动作——三层都过才算掌握。', '20 题结业测验用于定位薄弱能力领域；错题要回到模块，而不是只记选项。', '24 项能力自检 + 3 道综合练习 + 12 站一笔订单旅程，是把 13 个模块缝成整体的线。'],
          example: '例：做错样本量题，不要只背答案；回到 M08 做一次「MDE 减半 → 样本约 4 倍」的实验室。',
          note: '在白板上画三条链，把每个模块放回去。这是课程的“压缩包”，可让学员课后自己复述。' },
        { type: 'lab', kicker: '互动 · 结业测验', time: '12 分钟', title: '用测验 + 错题回顾，定位下一步',
          predict: '先猜：你最薄弱的两个能力领域会是什么？做完测验后对照。',
          steps: ['独立完成 20 题结业测验（可参考术语附录），查看错题回顾。', '只重做错题；从 3 道综合练习中选 1 道，口头讲给同伴听。', '回到能力自检，选出 3 个待补项与 7 天内可验证的行动。'],
          lab: '20 题结业测验 + 错题回顾',
          note: '20 题可开卷；要求学员对错题说“错因是概念、计算还是读题”。' },
        { type: 'exit', kicker: '收束 · 出口卡', time: '2 分钟', title: '下一步，只定一个可验证行动',
          takeaways: ['会背公式 ≠ 会判断；能解释、能计算、能落地才是掌握。', '错题是导航：回模块做实验室，再回来只重做错题。', '下一步只定 1–3 个可验证行动，不要列 13 个愿望。'],
          exit: '写下本周要补的 1 个模块 + 1 个验证动作。',
          deliverable: '完成 24 项能力自检与 3 道综合练习；课程项目见教师手册。',
          note: '最后回到开场“最有把握 / 最没把握”，请学员说出哪一项发生了变化。' }
      ]
    }
  ];

  var flat = [];
  DECKS.forEach(function (deck) {
    deck.slides.forEach(function (slide, si) { flat.push({ deck: deck, slide: slide, si: si }); });
  });

  var pos = 0, notesOn = true;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function persist() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ pos: pos, notes: notesOn })); } catch (e) {}
  }
  function restoreState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY); if (!raw) return null;
      var v = JSON.parse(raw);
      if (v && typeof v.pos === 'number' && v.pos >= 0 && v.pos < flat.length) {
        pos = v.pos; notesOn = v.notes !== false; return v;
      }
    } catch (e) {}
    return null;
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function slideHtml(deck, slide, si, print) {
    var meta = '<div class="dk-meta"><span class="dk-code">' + deck.code + '</span><span class="dk-kicker">' + esc(slide.kicker) + '</span><span class="dk-time">' + esc(slide.time) + '</span></div>';
    var title = '<h2 class="dk-title">' + esc(slide.title) + '</h2>';
    var note = '<p class="dk-slide-note"><b>' + esc(UI.noteLabel) + '</b>' + esc(slide.note) + '</p>';
    if (slide.type === 'cover') {
      return meta + title + '<p class="dk-lead">' + esc(slide.lead) + '</p><div class="dk-prompt"><b>' + esc(UI.predictLabel) + '</b>' + esc(slide.prompt) + '</div>' + note;
    }
    if (slide.type === 'concept') {
      var points = '<ul class="dk-points">' + slide.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
      return meta + title + (slide.formula ? '<div class="dk-formula">' + esc(slide.formula) + '</div>' : '') + points + (slide.example ? '<div class="dk-example">' + esc(slide.example) + '</div>' : '') + note;
    }
    if (slide.type === 'lab') {
      var steps = '<ul class="dk-points">' + slide.steps.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
      var links = '<div class="dk-links"><span class="dk-lab-name">' + esc(UI.labLabel) + ' · ' + esc(slide.lab) + '</span>' +
        '<a class="dk-link primary" href="' + LEARNER + '#' + deck.id + '" target="_blank" rel="noopener">' + esc(UI.openLab) + ' →</a>' +
        '<a class="dk-link ghost" href="' + INSTRUCTOR + '#lesson-' + deck.id + '" target="_blank" rel="noopener">' + esc(UI.lesson) + ' ↗</a></div>';
      return meta + title + '<div class="dk-predict"><b>' + esc(UI.predictLabel) + '</b>' + esc(slide.predict) + '</div>' + steps + links + note;
    }
    var exitPoints = '<ul class="dk-points">' + slide.takeaways.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
    var exitBox = '<div class="dk-exit"><b>' + esc(UI.exitLabel) + '</b>' + esc(slide.exit) + '</div>';
    var taskBox = '<div class="dk-deliverable"><b>' + esc(UI.deliverableLabel) + '</b>' + esc(slide.deliverable) + '</div>';
    var selfLink = '<div class="dk-links"><a class="dk-link ghost" href="' + LEARNER + '#' + deck.id + '" target="_blank" rel="noopener">' + esc(UI.selfcheck) + ' →</a></div>';
    return meta + title + exitPoints + exitBox + taskBox + selfLink + note;
  }

  function slideClass(slide) { return 'deck-slide dk-' + slide.type; }

  function renderTabs() {
    var tabs = el('deck-tabs'); if (!tabs) return;
    tabs.innerHTML = DECKS.map(function (d) {
      return '<button type="button" class="deck-tab" role="tab" id="dk-tab-' + d.id + '" aria-selected="false" aria-controls="deck-slide" data-mod="' + d.id + '"><b>' + d.code + '</b><span>' + esc(d.tab) + '</span></button>';
    }).join('');
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-mod]') : null; if (b) goModule(b.getAttribute('data-mod'), true);
    });
  }

  function renderOutline() {
    var box = el('deck-outline'); if (!box) return;
    box.innerHTML = DECKS.map(function (d) {
      return '<button type="button" class="deck-ocard" data-mod="' + d.id + '"><span class="dk-ocard-top"><b>' + d.code + '</b><span>4 张卡 →</span></span><h3>' + esc(d.short) + '</h3><p>' + esc(d.slides[0].title) + '</p></button>';
    }).join('');
    box.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-mod]') : null; if (b) goModule(b.getAttribute('data-mod'), true);
    });
  }

  function renderPrint() {
    var box = el('deck-print'); if (!box) return;
    box.innerHTML = flat.map(function (it) {
      return '<article class="' + slideClass(it.slide) + ' dk-print-slide" data-mod="' + it.deck.id + '" data-slide="' + it.si + '">' + slideHtml(it.deck, it.slide, it.si, true) + '</article>';
    }).join('');
  }

  function render() {
    var it = flat[pos]; if (!it) return;
    var stage = el('deck-slide'); if (!stage) return;
    stage.className = slideClass(it.slide);
    stage.innerHTML = slideHtml(it.deck, it.slide, it.si, false);
    var posEl = el('dk-pos'); if (posEl) posEl.textContent = (pos + 1) + ' / ' + flat.length;
    var bar = el('dk-bar'); if (bar) bar.style.width = ((pos + 1) / flat.length * 100).toFixed(2) + '%';
    var label = el('dk-module-label'); if (label) label.textContent = it.deck.code + ' · ' + it.deck.short;
    var prev = el('dk-prev'), next = el('dk-next');
    if (prev) prev.disabled = pos === 0;
    if (next) next.disabled = pos === flat.length - 1;
    $$('#deck-tabs .deck-tab').forEach(function (b) {
      var on = b.getAttribute('data-mod') === it.deck.id;
      b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('.deck-ocard').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mod') === it.deck.id); });
    var noteEl = el('deck-note-text'); if (noteEl) noteEl.textContent = it.slide.note;
    var notes = el('deck-notes'); if (notes) notes.hidden = !notesOn;
    var nbtn = el('dk-notes-toggle');
    if (nbtn) {
      nbtn.setAttribute('aria-pressed', notesOn ? 'true' : 'false');
      nbtn.textContent = notesOn ? nbtn.getAttribute('data-on') : nbtn.getAttribute('data-off');
    }
    persist();
  }

  function go(delta) {
    var n = Math.min(flat.length - 1, Math.max(0, pos + delta));
    if (n !== pos) { pos = n; render(); }
  }
  function goModule(id, scroll) {
    var i = flat.findIndex(function (it) { return it.deck.id === id; });
    if (i === -1) return;
    pos = i; render();
    if (scroll) {
      var stage = el('deck-stage');
      if (stage) stage.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }
  function toggleNotes() { notesOn = !notesOn; render(); }
  function isFullscreen() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function toggleFullscreen() {
    var root = document.documentElement;
    if (!isFullscreen()) {
      var req = root.requestFullscreen || root.webkitRequestFullscreen;
      if (req) { try { var p = req.call(root); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
    } else {
      var exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) { try { exit.call(document); } catch (e) {} }
    }
  }
  function syncFullscreen() {
    var on = isFullscreen();
    document.body.classList.toggle('is-presenting', on);
    var btn = el('dk-full');
    if (btn) {
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.textContent = on ? btn.getAttribute('data-off') : btn.getAttribute('data-on');
    }
  }

  function init() {
    var stage = el('deck-slide'); if (!stage) return;
    renderTabs(); renderOutline(); renderPrint();
    restoreState();
    render();
    var prev = el('dk-prev'), next = el('dk-next');
    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });
    var notesBtn = el('dk-notes-toggle'); if (notesBtn) notesBtn.addEventListener('click', toggleNotes);
    var fullBtn = el('dk-full'); if (fullBtn) fullBtn.addEventListener('click', toggleFullscreen);
    var printBtn = el('dk-print-btn'); if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    syncFullscreen();
    document.addEventListener('keydown', function (e) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      var t = e.target || {};
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
      else if (e.key === 'Home') { e.preventDefault(); pos = 0; render(); }
      else if (e.key === 'End') { e.preventDefault(); pos = flat.length - 1; render(); }
      else if (e.key === 'n' || e.key === 'N') { e.preventDefault(); toggleNotes(); }
      else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFullscreen(); }
    });
  }

  init();
})();
