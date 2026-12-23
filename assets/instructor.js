/* ============================================================
   广告技术 101 · 教师手册：排课、教案与测评
   ============================================================ */
(function initInstructorGuide() {
  'use strict';
  var LEARNER = 'index.html';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (id) { return document.getElementById(id); };

  var UI = {
    minute: '分钟',
    goals: '学习目标',
    stage: '环节',
    time: '时间',
    teacher: '教师做什么',
    student: '学员做什么',
    discuss: '课堂讨论',
    pitfall: '常见误区',
    task: '课后任务：',
    assess: '评估：',
    open: '打开学员版'
  };

  var PLANS = {
    workshop: {
      label: '6 小时 · 体验工作坊',
      meta: '6 次 · 共 360 分钟 · 聚焦核心链路，适合单日工作坊 / 内部科普',
      note: '体验工作坊不替代系统学习：M04 账户与目标、M07 定向受众、M08 实验统计细节与 M11 / M12 术语体系建议作为课前预读和课后任务。正式课程请选 18h 或 30h 方案。',
      sessions: [
        { n: 1, min: 50, mods: '导论 · M01 · M02', focus: '生态地图 + 9 步流程；产出：用一张图说明 5 个角色与三条流。课前预读 M04 / M07。' },
        { n: 2, min: 70, mods: 'M03 · M05（上）', focus: '广告系统动画（预测—观察—解释）+ eCPM 竞价；产出：预测 2 组赢家并用 eCPM 解释。' },
        { n: 3, min: 70, mods: 'M05（下） · M06', focus: '预算节奏 + ROAS 拆解；产出：算一条保本 ROAS，并做一次 pacing 选择。' },
        { n: 4, min: 70, mods: 'M08 · M09（上）', focus: '归因模型 / 增量实验室 + 事件模型与去重；产出：解释一次对账差异，写一条事件字段。' },
        { n: 5, min: 60, mods: 'M09（下） · M10', focus: '流量鉴真台 + 同意前后对比；产出：给 4 类样本下判断，写一条 consent 检查。' },
        { n: 6, min: 40, mods: 'M12 · M13', focus: '20 形态图鉴 + 20 题测验（可布置课后）；产出：一个版位选择与错题清单。' }
      ]
    },
    standard: {
      label: '18 小时 · 标准课',
      meta: '12 次 × 90 分钟 · 覆盖全部 13 个模块与术语附录 · 适合训练营 / 学期短课',
      note: '建议将 3 道综合练习与实验设计单页作为课后作业；如需加入课程项目，请升级为 30h 方案，或把 M13 的 90 分钟扩展为项目展示。',
      sessions: [
        { n: 1, min: 90, mods: '导论 · M01 · M02', focus: '从一张生态图与 9 步流程建立全图；产出：生态角色卡 + 流程预测。' },
        { n: 2, min: 90, mods: 'M03', focus: '广告系统动画（单步回放）+ 三张网；产出：一次曝光的 6 阶段链路图。' },
        { n: 3, min: 90, mods: 'M04 · M05（上）', focus: '账户结构、目标翻译、eCPM 推导与竞价；产出：业务目标 → 优化事件配置 + 2 组竞价预测。' },
        { n: 4, min: 90, mods: 'M05（下）', focus: '预算节奏 + OpenRTB 竞价实验室；产出：赢家、成交价与一个供给链问题。' },
        { n: 5, min: 90, mods: 'M06', focus: '指标联动 + ROAS 拆解 + 保本线；产出：自己业务的保本 ROAS 卡。' },
        { n: 6, min: 90, mods: 'M07 · M08（上）', focus: '定向与人群池 + 归因模型 / 窗口 / 增量实验室；产出：模型差异解释。' },
        { n: 7, min: 90, mods: 'M08（下）', focus: '实验设计与统计 + 样本量实验室；产出：一页实验设计（H₀、MDE、样本量、α、功效）。' },
        { n: 8, min: 90, mods: 'M09（上）', focus: '事件模型、Pixel / Events API、ttclid、event_id、同意；产出：一条最小事件规范。' },
        { n: 9, min: 90, mods: 'M09（下）', focus: '流量鉴真台、反作弊治理闭环、对账桥；产出：样本判断 + 对账步骤。' },
        { n: 10, min: 90, mods: 'M10 · M11', focus: '同意前后对比 + 三步排障案例；产出：一份 5 句话排查报告。' },
        { n: 11, min: 90, mods: 'M12', focus: 'TikTok 产品与 2025 命名更新 + 20 形态图鉴；产出：2 平台 3 版位对照卡。' },
        { n: 12, min: 90, mods: 'M13', focus: '20 题结业测验、错题回顾与综合练习；产出：能力自检与下一步学习计划。' }
      ]
    },
    semester: {
      label: '30 小时 · 学期课',
      meta: '15 次 × 120 分钟 · 深挖每个专题并加入课程项目 · 适合学期课 / 系统内训',
      note: '课程项目要求见「考核与评分」；可将第 15 次扩展到 2 周项目展示，或把每周 120 分钟拆成两次 60 分钟。',
      sessions: [
        { n: 1, min: 120, mods: '导论 · M01 · M02', focus: '生态三条流、9 步流程与 RACI；产出：生态角色卡 + 用自己的业务描述一次投放。' },
        { n: 2, min: 120, mods: 'M03 · M04', focus: '召回 / 排序 / 竞价 / 反馈 + 账户结构与目标翻译；产出：链路图 + 配置表。' },
        { n: 3, min: 120, mods: 'M05（上）', focus: 'eCPM 推导、一价 / 二价 / 广义拍卖、计费与 pacing 实验室；产出：竞价解释与保本计算。' },
        { n: 4, min: 120, mods: 'M05（下）', focus: 'OpenRTB 数据模型、6 步 RTB 时序、tmax / 底价 / Deal、Header Bidding、ads.txt / schain；产出：一个竞价场景分析。' },
        { n: 5, min: 120, mods: 'M06', focus: '指标实验室 + ROAS 拆解 + 毛利率与 iROAS 的边界；产出：完整指标诊断表。' },
        { n: 6, min: 120, mods: 'M07', focus: '五层人群池、相似受众种子、排除与频次、隐私对定向的影响；产出：三层受众测试计划。' },
        { n: 7, min: 120, mods: 'M08（上）', focus: '归因触点 / 窗口 / 模型；增量实验室；平台归因 vs iROAS；产出：一段旅程的模型对比。' },
        { n: 8, min: 120, mods: 'M08（下）', focus: '实验设计与统计（假设、α / 功效、MDE、样本量、SRM 等陷阱）；产出：可执行实验单页。' },
        { n: 9, min: 120, mods: 'M09（上）', focus: '事件模型、三种上报路径、ttclid / event_id、同意与去重；产出：事件规范与验收断言。' },
        { n: 10, min: 120, mods: 'M09（下）', focus: '反作弊：GIVT / SIVT、七类手法、六层信号、流量鉴真台、治理闭环；产出：案例分析与处置建议。' },
        { n: 11, min: 120, mods: 'M10', focus: 'GDPR / CCPA / ATT / SKAN / AdAttributionKit / ITP；同意状态机与数据策略；产出：consent 验收表。' },
        { n: 12, min: 120, mods: 'M11', focus: '对账 10 项、150 vs 110 对账桥、五类故障 Runbook、排查报告；产出：完整报告与同伴评审。' },
        { n: 13, min: 120, mods: 'M12（上）', focus: 'TikTok 产品地图、四条转化路径、2025 事件与 GMV Max；产出：目标—事件—埋点映射表。' },
        { n: 14, min: 120, mods: 'M12（下）', focus: '20 形态图鉴、平台版位对照与版位选择工作坊；产出：版位选择卡与小型展示。' },
        { n: 15, min: 120, mods: 'M13 · 课程项目', focus: '20 题测验、3 道综合练习讲评、项目展示与课程回顾；产出：能力自检与结业项目。' }
      ]
    }
  };

  var LESSONS = [
    {
      id: 'm1', code: 'M01', title: '广告生态地图', time: '建议 45 分钟',
      q: '一次广告曝光背后有哪些角色？钱、内容和数据如何流动？',
      goals: ['用一张图说清广告主、平台、用户与中间商的分工', '解释 DSP / SSP / AdX / MMP / CMP / 验证方各自替谁解决什么问题', '判断一个新名词在生态中的位置'],
      flow: [
        ['导入', 5, '提问：“投一条广告需要几个公司配合？”请学员先写 2–3 个角色', '写下自己的答案，暂不讨论'],
        ['互动', 12, '投屏广告生态地图，请 2–3 位学员点角色；追问“它替谁干活？”', '点击角色，记录与预测不同的地方'],
        ['精讲', 15, '沿资金、曝光、数据三条流讲清角色；区分封闭平台与开放程序化', '在讲义上标注三条流与角色'],
        ['讨论', 8, '“广告主直接把钱交给平台不就行了？”引导说出两类摩擦', '小组给出一个具体例子'],
        ['收束', 5, '用 3 句话总结；布置出口卡：任选一个新名词放在图中', '完成出口卡，并按图解释一个角色']
      ],
      discuss: ['代理商、DSP、SSP、AdX、验证方，各自解决哪一种“摩擦”？', '为什么同一个“平台”在封闭花园与开放程序化中扮演的角色不同？'],
      pitfall: '把“平台”当成单一角色；忽略 MMP、CMP、验证方等中间服务方。',
      task: '选一个你工作中听过的广告名词，说明它在生态图里替谁解决什么问题。',
      assess: '能力自检第 1 项；课堂出口卡'
    },
    {
      id: 'm2', code: 'M02', title: '一次投放的全流程', time: '建议 45 分钟',
      q: '一次投放从目标到复盘要走哪 9 步？哪几步决定上限？',
      goals: ['复述 9 步投放流程及每步产出', '说出各角色 RACI 分工', '判断“为什么投不出去 / 投不满”该从哪几步找原因'],
      flow: [
        ['导入', 4, '给一个“预算花不出去”的情境，问最可能卡在哪一步', '写下一个猜测'],
        ['互动', 12, '播放 9 步流程；停在「目标 / 预算 / 定向 / 素材」并追问“哪 4 步定上限？”', '跟读并标记 4 个上限步骤'],
        ['精讲', 12, '讲透上线前 4 关、学习期与投放生命周期；强调“创建 ≠ 会被投”', '在流程图上写每步负责人'],
        ['讨论', 10, '发一则失败案例：预算、定向、出价、审核各有一条线索', '小组判断该先查哪一步并说明证据'],
        ['收束', 7, '回扣“前 4 步定上限，后 5 步定实际”；布置任务', '出口卡：用自己的话写出 9 步']
      ],
      discuss: ['上线前 4 关分别过滤掉什么？如果把素材换错了，9 步中的哪一步会先出症状？', '为什么不能“今天调出价、明天换素材、后天改受众”？'],
      pitfall: '以为“创建了就会投”；混淆学习期与审核期。',
      task: '把 9 步流程压缩成 6 个节点以内的手绘海报或便签，下节课带来。',
      assess: '能力自检第 2 项；流程图出口卡'
    },
    {
      id: 'm3', code: 'M03', title: '广告系统内部：一次曝光如何被选出', time: '建议 90 分钟',
      q: '一次刷新到广告出现，几百毫秒里发生了什么？',
      goals: ['说出上线前 4 关与实时链路各阶段', '用 eCPM 解释召回 / 排序 / 竞价过滤', '解释为什么真实系统需要粗排、多路召回与反馈学习'],
      flow: [
        ['导入', 6, '问“从你刷到一条广告，系统做了哪些决定？”计时 60 秒写答案', '快速写下流程步骤'],
        ['互动', 20, '先完整播放广告系统动画 → 让学员说观察；再单步回放，停在排序与竞价', '记录每个阶段的输入 / 输出，对照自己的猜测'],
        ['精讲', 20, '讲召回 → 粗排 → 精排 → 竞价过滤 → 渲染 → 反馈学习；强调预估值与校准', '在图上标出 pCTR / pCVR / eCPM'],
        ['讨论', 14, '看三张网（在线 / 近线 / 离线）；追问“反馈学习为什么会滞后？”', '分组给每个网络举一个任务'],
        ['实践', 20, '给出 3 组「预估值偏差」情境（pCTR 虚高 / pCVR 偏低 / 频控命中），让小组在流程图上标出在哪一步被拦下或重新排序', '两人一组写出「预估值 → eCPM → 排序 → 过滤」的推演'],
        ['收束', 10, '用流程图复述一次赢家为何胜出；预告 M05', '出口卡：写出 3 个挡住广告的原因']
      ],
      discuss: ['为什么 eCPM 最高的广告不一定最终曝光？', '在线、近线与离线计算各自适合什么任务？'],
      pitfall: '把广告系统当作一步排序；误以为 pCTR 是历史 CTR。',
      task: '画一张“一次曝光”的链路图，至少画出 6 个阶段及各阶段的 1 个输入输出。',
      assess: '能力自检第 3 项；出口卡；测验第 3 题'
    },
    {
      id: 'm4', code: 'M04', title: '账户结构与投放目标', time: '建议 45 分钟',
      q: '怎样把业务目标翻译成平台的优化事件？常见配错会有什么症状？',
      goals: ['区分 Campaign / Ad Group / Ad 的职责', '把“卖货 / 线索 / 安装”翻译成优化事件与计费方式', '识别常见配错与学习期陷阱'],
      flow: [
        ['导入', 4, '“想清库存 1000 双鞋，平台后台该选什么目标？”收集直觉', '写下一个平台配置'],
        ['互动', 10, '打开账户结构树，逐层点击查看可调项与命名示例', '对照自己的配置，找差异'],
        ['精讲', 14, '业务目标 → Objective → Optimization Event → 计费方式；强调 TikTok 2025 命名（Purchase / Lead）', '完成一张目标翻译表'],
        ['讨论', 10, '给 3 个错误配置案例（优化 Pageview 买货、value 缺失、目标混用）', '小组诊断症状与修正'],
        ['收束', 7, '学习期为什么不能频繁改动；回扣“创建了 ≠ 会被投”', '出口卡：翻译一个自己的业务目标']
      ],
      discuss: ['为什么“按点击计费”不等于“优化点击”？', '优化事件离“钱”太远，会有什么结果？'],
      pitfall: '把计费事件与优化事件混为一谈；忽视学习期。',
      task: '把一个真实或虚构的业务目标写成配置：目标 / 优化事件 / 出价方式 / 计费方式 / 成功指标。',
      assess: '能力自检第 4 项；目标翻译表'
    },
    {
      id: 'm5', code: 'M05', title: '竞价、计费、预算节奏与 OpenRTB', time: '建议 120 分钟（可拆两次）',
      q: 'eCPM 如何决定谁赢？为什么出价不等于实际支付？开放互联网又如何买卖？',
      goals: ['推导 CPC / CPA 出价下的 eCPM，并区分出价与计费事件', '解释第一 / 第二价格、底价与预算节奏对投放的影响', '读懂 OpenRTB 主要字段、tmax 与时延预算，理解 ads.txt / schain 的作用'],
      flow: [
        ['导入', 6, '出价 ¥2、pCTR 3%、pCVR 5%，先猜 eCPM 与谁赢', '独立计算后举手投票'],
        ['互动', 20, '用 eCPM 竞价器调 CPM / CPC / CPA 出价与 pCTR / pCVR，观察赢家', '记录 3 组参数与结果'],
        ['精讲', 18, '推导 eCPM；对比一价 / 二价 / 广义拍卖；解释“出价 ≠ 实际支付”', '修正导入时的计算'],
        ['互动', 14, '预算节奏实验室：标准 vs 加速、预算 1k / 6k / 20k；问“为何提前耗尽会伤害晚间？”', '预测耗尽时刻并验证'],
        ['讨论', 12, '案例：两平台各报不同订单，竞价的“规则差异”如何造成口径差异？', '用公式说明并提出一个验证方法'],
        ['实践', 30, 'OpenRTB 竞价实验室：调 3 个 DSP 的出价 / 时延、tmax、底价、at 1/2；验证时延 130ms 的 DSP C 为何无出价', '两人一组记录 3 组场景的赢家与成交价'],
        ['收束', 20, '串起 6 步 RTB 时序、Deal 类型、尾延迟与同意信号', '出口卡：用 4 句话解释“为什么出价不等于成交价”']
      ],
      discuss: ['为什么第一价格拍卖下 DSP 要做 bid shading？', 'tmax 与超时预算对用户体验和平台收入分别意味着什么？', '为什么程序化市场需要 ads.txt、sellers.json 与 schain？'],
      pitfall: '把 eCPM 当作实际扣费；混淆第一价格、第二价格与广义拍卖；以为晚到的出价会被“等一等”。',
      task: '给出一个 3 个 DSP、tmax 120ms 的竞价场景，写清赢家、成交价与至少一项可优化动作。',
      assess: '能力自检第 5 项；测验第 3、14–18 题；竞价实验记录'
    },
    {
      id: 'm6', code: 'M06', title: '核心指标与 ROAS', time: '建议 60 分钟',
      q: 'CTR、CVR、ROAS 各回答什么问题？ROAS 好看就赚钱吗？',
      goals: ['区分 CTR / CVR / CPM / CPC / CPA / ROAS / iROAS', '把 ROAS 拆成可操作的杠杆并计算保本 ROAS', '用漏斗定位“高点击、低转化”的问题'],
      flow: [
        ['导入', 5, '一道计算：CPM ¥12、CTR 2%、CVR 3.84% → 猜 CPA 与 ROAS', '独立计算'],
        ['互动', 15, '指标实验室：改曝光 / 点击 / 转化 / 花费 / 收入，观察 6 指标联动', '记录两条变化规律'],
        ['精讲', 15, '推导指标关系；强调 ROAS = 归因收入 ÷ 花费，不等于利润', '修正导入的计算与措辞'],
        ['互动', 12, 'ROAS 拆解实验室：调毛利率、CPM、CTR、CVR、AOV；看保本线与 ¥1,000 账本', '找出让 ROAS 从“赚”变“亏”的临界点'],
        ['讨论', 8, '“CTR 高、CVR 低”的漏斗，最先查哪一段？', '用漏斗图提出一组排查动作'],
        ['收束', 5, '小结：先看毛利率与保本 ROAS，再看 ROAS', '出口卡：给自己业务算一条保本线']
      ],
      discuss: ['ROAS 3.5 为什么可能仍然亏损？', '把收入翻倍、花费不变，ROAS 翻倍说明广告更有效吗？'],
      pitfall: '把 ROAS 当利润倍数；只看 CTR 不看 CVR；忽略退款与成本。',
      task: '选一个品类，给出 AOV、毛利率、CTR、CVR、CPM，算出保本 ROAS 与当前 CPA。',
      assess: '能力自检第 6 项；测验第 1、2、8、10 题'
    },
    {
      id: 'm7', code: 'M07', title: '定向与受众', time: '建议 45 分钟',
      q: '定向越精准越好吗？规模、成本与隐私如何取舍？',
      goals: ['区分泛投、兴趣 / 行为、相似受众、再营销与排除', '说明每种定向需要什么数据、适合什么阶段', '解释“窄受众 → CPM 贵、学习样本不足”的副作用'],
      flow: [
        ['导入', 4, '“只投 25–30 岁、女性、最近买过跑鞋、看过 3 个竞品、上海的用户，会更好吗？”', '投票并说理由'],
        ['互动', 12, '人群池互动：逐层查看 5 个人群池的规模、所需数据与适用阶段', '记录每层的输入数据与适用场景'],
        ['精讲', 12, '定向是过滤条件；规模 × 精准 × 成本权衡；隐私约束下信号的变化', '画出自己的定向漏斗'],
        ['讨论', 10, '案例：相似受众种子选“抽奖参与者”为什么效果差？', '小组给出更好的种子标准'],
        ['收束', 7, '排除与频次同样关键；回顾隐私（为 M10 铺垫）', '出口卡：写一个“先宽后窄”的测试计划']
      ],
      discuss: ['为什么“相似受众”的质量取决于种子而不是数量？', '为什么把一个广告组叠加 6 个定向条件通常是坏主意？'],
      pitfall: '把“精准”等同于“好”；忽略排除已购与频次。',
      task: '为一个冷启动产品写三层受众测试：泛投 / 兴趣行为 / 相似受众，并给每层一个观察指标。',
      assess: '能力自检第 7 项；受众测试计划'
    },
    {
      id: 'm8', code: 'M08', title: '归因、增量与实验设计', time: '建议 120 分钟（可拆两次）',
      q: '这笔订单该算给谁？平台归因的增量是真的吗？如何证明？',
      goals: ['解释触点、窗口与常见归因模型及其偏差', '区分平台归因 ROAS 与 iROAS，并用对照实验评估增量', '设计样本量、MDE 与 α / 功效，并识别 SRM、偷看等陷阱'],
      flow: [
        ['导入', 6, '“Day 0 点 TikTok、Day 2 点 Google、Day 4 看到 Meta 曝光、Day 5 买，这单算谁的？”', '写下选择与理由'],
        ['互动', 16, '归因模型动画：切换 last-click / linear / view-through 与窗口，观察功劳分配', '记录每种模型的假设与盲点'],
        ['精讲', 14, '触点 / 窗口 / 模型三要素；归因收入 ≠ 增量；何时需要 iROAS', '用一句话总结“平台归因的边界”'],
        ['互动', 14, '增量实验室：随机对照、样本量、转化率与花费；比较平台 ROAS 与 iROAS', '预测结果并验证'],
        ['讨论', 10, '为什么“广告后销量涨了”不能证明广告有效？', '小组设计一个能回答因果问题的实验'],
        ['实践', 40, '样本量与功效实验室：调 MDE、α、功效与每日流量；算每组样本与天数；问“MDE 减半为何样本 ×4？”', '完成 2 个实验设计单页'],
        ['收束', 20, 'p 值不是 H₀ 为真的概率；SRM 先查系统；偷看 / 多重比较 / 新奇效应等陷阱', '出口卡：写出一个可检验假设与样本量']
      ],
      discuss: ['平台归因 ROAS 与 iROAS 各自在什么情况下被高估 / 低估？', '实验 p = 0.03 能说明效应有多大吗？'],
      pitfall: '把归因收入当增量；把显著性当业务价值；看到显著就停实验。',
      task: '为一个投放优化想法写实验单页：H₀ / H₁、主指标、MDE、样本量、α、功效、分析计划与决策阈值。',
      assess: '能力自检第 8 项；测验第 4、11–13 题；实验设计单页'
    },
    {
      id: 'm9', code: 'M09', title: '埋点、数据链路与反作弊', time: '建议 120 分钟（可拆两次）',
      q: '广告系统怎么“看见”一次转化？假流量又如何被识别？',
      goals: ['说清 Pixel / Events API / MMP 的差异与适用场景', '解释 ttclid、event_id、哈希 PII 与同意状态在数据链路中的作用', '识别 GIVT / SIVT 信号，并设计买前、实时、买后的治理闭环'],
      flow: [
        ['导入', 6, '“TikTok 报表 150 单，自家后台 110 单——先改什么？”', '写下第一步与理由'],
        ['互动', 18, '三条数据链路动画 + 双路径去重：看同一事件从 Pixel / API 到平台；观察 event_id 一致 / 不一致的结果', '预测去重结果并记录字段'],
        ['精讲', 16, '事件模型、ttclid → cookie → callback、去重、匿名 ID 与哈希 PII、同意信号', '画出事件 payload 的最小字段'],
        ['讨论', 10, '用 150 vs 110 的对账桥把差异拆成口径、延迟、跨设备、重复计数等', '小组分配“算谁的”差异来源'],
        ['实践', 30, '流量鉴真台：正常用户 / 数据中心爬虫 / 点击农场 / 广告堆叠；逐层看 6 类信号；结合 CTIT、D7 留存、CTR', '小组给每个样本下结论并说明证据'],
        ['精讲', 14, 'GIVT / SIVT / 欺诈；点击注入与点击洪水；HMAC 签名不等于真实；治理闭环与申诉', '修正小组结论'],
        ['讨论', 14, '“高 CTR + 低留存 + 极短 CTIT”是哪种情况？签名合法的回调一定安全吗？', '给出下一步行动与证据清单'],
        ['收束', 12, '总结验收清单（12 条）与对账步骤；强调隐私同意与最小化', '出口卡：写一条事件验收断言']
      ],
      discuss: ['服务端已经报了 Purchase，为什么还要 Pixel？反过来呢？', '为什么不能只看 CTR 就判断作弊？'],
      pitfall: '把 ttclid 当去重键；以为服务端可以绕过同意；用单一信号判定作弊。',
      task: '为一次 Purchase 写一条最小事件规范：事件名、event_id、ttclid 存取、value / currency、同意状态与验收方式。',
      assess: '能力自检第 9、10 项；测验第 5–7、19、20 题'
    },
    {
      id: 'm10', code: 'M10', title: '隐私与同意', time: '建议 45 分钟',
      q: '隐私规则改变了什么？同意之前，标签该不该加载？',
      goals: ['区分 GDPR opt-in 与 CCPA / CPRA opt-out', '解释 ATT / SKAN / AdAttributionKit 与 ITP 对归因的影响', '在同意状态下正确加载标签与服务端事件'],
      flow: [
        ['导入', 4, '“用户还没点 Cookie 同意框，可以先加载 TikTok Pixel 吗？”', '投票并举一个理由'],
        ['互动', 12, '同意前后对比：切换 toggle，看加载的标签、追踪事件与允许传输的数据如何变化', '记录“未同意 vs 已同意”的差异'],
        ['精讲', 12, 'GDPR / CCPA 差异；ATT 与 SKAN / AdAttributionKit；ITP 与 Chrome Cookie', '在时间线上标出规则变化'],
        ['讨论', 10, '“服务端上报能绕过同意吗？”讨论后总结“合规先过硬”', '小组给出 2 条正确做法'],
        ['收束', 7, '同意信号要前后端一致；数据少了就用实验与建模补', '出口卡：写一条 consent 验收检查']
      ],
      discuss: ['为什么“同意”不仅是一个弹窗，而是工程需求？', '当观测变少时，如何仍判断广告有效？'],
      pitfall: '以为服务端上报可以绕过同意；把同意率当纯法务问题。',
      task: '写出三个 consent 状态（未决定 / 同意 / 拒绝）下，页面与你家服务端各应做什么。',
      assess: '能力自检第 11 项；测验第 9 题'
    },
    {
      id: 'm11', code: 'M11', title: '排障实验室：对账与根因', time: '建议 60 分钟',
      q: '对账差 40 单时，怎样按“先口径、再样本、后链路”找到根因？',
      goals: ['按 10 项口径清单对齐两个报表', '使用对账桥与 8 类差异原因定位问题', '写出一份可执行的排查报告与修复验收'],
      flow: [
        ['导入', 4, '读案情：TikTok 150 单 vs 自家 110 单；先写下第一步要问客户的问题', '写下问题与预期证据'],
        ['互动', 15, '三步排障案例：分步选择“先做什么”，接受即时反馈；允许重试并比较更优路径', '记录自己的选择与理由'],
        ['精讲', 12, '对账桥（口径 / 窗口 / 跨设备 / 时区 / 重复计数 / 事件缺失）；先口径再样本后链路', '画出自己的差异树'],
        ['讨论', 12, '角色扮演：客户说“平台数据注水”，你如何用证据回应？', '两人一组，一个客户一个工程师'],
        ['收束', 17, '给出排查报告模板（现象、口径、证据、根因、修复、监控）；说清何时升级', '用 5 句话写一份现场报告']
      ],
      discuss: ['如果平台与后台都“没错”，差异还可能来自哪里？', '什么证据能让“平台多算”这个判断站得住脚？'],
      pitfall: '一上来就改出价或重装埋点；没有保留原始证据；不区分口径差异与真实 bug。',
      task: '基于案例写一份排查报告：问题、口径对齐、证据、根因、修复与防回归监控。',
      assess: '能力自检第 12 项；排查报告'
    },
    {
      id: 'm12', code: 'M12', title: 'TikTok 产品、2025 命名与广告形态图鉴', time: '建议 90 分钟',
      q: 'TikTok 有哪些广告产品与形态？同一件商品在不同平台为何要重做素材？',
      goals: ['认识 TikTok 主要广告产品与 2025 命名更新（Purchase / Lead、GMV Max、Catalog Ads）', '说清四条转化路径与对应埋点', '比较 4 平台 20 种主流广告位的素材、CTA 与度量'],
      flow: [
        ['导入', 5, '“一支横版 16:9 产品视频，能直接投 TikTok 信息流和 IG Stories 吗？”', '回答并说理由'],
        ['互动', 16, '广告形态图鉴：浏览 TikTok 10 种形态，逐一点击关键交互（TopView 跳过、Spark 加热、LIVE、搜索、安装等）', '选一个形态，向同伴解释“它长在哪、用户能做什么”'],
        ['精讲', 15, 'TikTok 四条转化路径；Pixel / Events API / 广告产品；2025 事件更名（Purchase / Lead）；GMV Max（2025-07 起为 TikTok Shop Ads 默认且唯一支持的 campaign 类型）', '在自己的目标翻译表上补埋点'],
        ['讨论', 12, '同样目标：品牌认知 vs 直接成交，各选哪两个平台 / 版位？', '小组给出选择与原因，引用图鉴说明'],
        ['实践', 25, '分组打开图鉴，比较 Google / Meta / Amazon 主流版位；每组做一个“版位选择卡”并说明素材规格、CTA、度量', '完成 2 个版位的对比表'],
        ['讨论', 10, '为什么 TikTok In-Feed 与 YouTube 可跳过插播的“观看”不同？', '说出度量差异与素材策略'],
        ['收束', 7, '小结：版位决定素材语法；提示以官方最新文档为准', '出口卡：写下一个版位选择与理由']
      ],
      discuss: ['为什么同一条广告素材在不同版位上可能需要完全不同的开头？', '“搜索结果广告”和“信息流广告”的用户意图有什么不同？'],
      pitfall: '把不同平台版位当成“同一视频换个尺寸”；使用 2025 前的旧事件名而不了解兼容关系。',
      task: '为同一个虚构品牌选 2 个平台、3 种版位，写一页对照：素材、CTA、版位、度量与埋点。',
      assess: '能力自检第 13 项；版位选择卡；图鉴讨论'
    },
    {
      id: 'm13', code: 'M13', title: '结业测验、综合练习与课程收束', time: '建议 60 分钟',
      q: '如何把 13 个模块串成一套能自证的知识体系？',
      goals: ['用 20 题结业测验定位自己的薄弱模块', '独立完成综合练习并解释推理', '用 24 项能力自检规划下一步学习'],
      flow: [
        ['导入', 4, '“先不翻书，写出你最有把握和最没把握的各一个主题”', '写下两个主题并放到白板'],
        ['测评', 15, '学员独立完成 20 题结业测验（可开卷参考术语附录）；查看错题回顾', '做完后查看错题并点回原题'],
        ['讲评', 10, '按能力领域统计错题，重点讲评错题率最高的 1–2 题', '记录自己的错因（概念 / 计算 / 读题）'],
        ['实践', 16, '只重做错题；再从 3 道综合练习中选 1 道口头讲给同伴听', '只重做错题并解释推理'],
        ['收束', 15, '24 项能力自检 + 12 站旅程串联；写下一步计划', '勾选自检，写出一项 7 天内可验证的行动']
      ],
      discuss: ['哪一道题你选对了但仍说不清为什么？', '哪个模块你会再看一次，为什么？'],
      pitfall: '只对答案不解释；把“会背公式”当“会做判断”。',
      task: '完成 24 项能力自检并列出 3 个待补项；用 5 句话向同事解释 iROAS。',
      assess: '20 题结业测验、3 道综合练习与 24 项能力自检'
    }
  ];

  var BLUEPRINT = [
    { area: '指标与计费', qs: '1 · 2 · 3 · 10', ans: 'A C C D', note: 'CTR / CPC / eCPM / ROAS 口径' },
    { area: '归因与实验', qs: '4 · 11 · 12 · 13', ans: 'C C A D', note: '增量、MDE、p 值、SRM' },
    { area: '埋点、隐私与身份', qs: '5 · 6 · 7 · 9', ans: 'B A D B', note: 'event_id、ttclid、同意、ATT / SKAN' },
    { area: '诊断与指标应用', qs: '8', ans: 'C', note: '高 CTR、低 CVR 的漏斗诊断' },
    { area: 'OpenRTB 与供给链', qs: '14 · 15 · 16 · 17 · 18', ans: 'B B D B C', note: 'tmax、竞价清算、bidfloor、nurl / lurl / burl、ads.txt / schain' },
    { area: '反作弊与流量质量', qs: '19 · 20', ans: 'A D', note: 'SIVT 信号组合、HMAC 的边界' }
  ];

  function renderPlans() {
    var mode = el('plan-mode'); if (!mode) return;
    var body = el('plan-body'), sum = el('plan-summary'), note = el('plan-note');
    var current = 'standard';
    function render(key) {
      var p = PLANS[key]; if (!p) return;
      current = key;
      $$('button[data-plan]', mode).forEach(function (b) {
        var on = b.getAttribute('data-plan') === key;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      sum.innerHTML = '<b>' + p.label + '</b><span>' + p.meta + '</span>';
      body.innerHTML = p.sessions.map(function (s) {
        return '<tr><td><b>' + s.n + '</b></td><td>' + s.min + ' ' + UI.minute + '</td><td>' + s.mods + '</td><td>' + s.focus + '</td></tr>';
      }).join('');
      note.textContent = p.note;
    }
    mode.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-plan]') : null;
      if (b && b.getAttribute('data-plan') !== current) render(b.getAttribute('data-plan'));
    });
    render('standard');
  }

  function renderLessons() {
    var wrap = el('lesson-plans'); if (!wrap) return;
    wrap.innerHTML = LESSONS.map(function (L) {
      var goals = L.goals.map(function (g) { return '<li>' + g + '</li>'; }).join('');
      var flow = L.flow.map(function (f) {
        return '<tr><td><b>' + f[0] + '</b></td><td>' + f[1] + ' ' + UI.minute + '</td><td>' + f[2] + '</td><td>' + f[3] + '</td></tr>';
      }).join('');
      var discuss = L.discuss.map(function (d) { return '<li>' + d + '</li>'; }).join('');
      return '<article class="card ig-lesson" id="lesson-' + L.id + '" data-lesson="' + L.code + '">' +
        '<div class="ig-lesson-head"><span class="mnum">' + L.code + '</span>' +
        '<div class="ig-lesson-title"><h3>' + L.title + '</h3><p class="ig-lesson-q">' + L.q + '</p></div>' +
        '<span class="ig-time">' + L.time + '</span></div>' +
        '<div class="ig-goals"><b>' + UI.goals + '</b><ul class="clean">' + goals + '</ul></div>' +
        '<div class="table-wrap"><table class="ig-flow"><thead><tr><th>' + UI.stage + '</th><th>' + UI.time + '</th><th>' + UI.teacher + '</th><th>' + UI.student + '</th></tr></thead><tbody>' + flow + '</tbody></table></div>' +
        '<div class="grid-2 ig-lesson-notes"><div class="mini"><span class="tag">' + UI.discuss + '</span><ul class="clean">' + discuss + '</ul></div>' +
        '<div class="mini"><span class="tag">' + UI.pitfall + '</span><p>' + L.pitfall + '</p></div></div>' +
        '<div class="ig-lesson-foot"><span><b>' + UI.task + '</b>' + L.task + '</span><span><b>' + UI.assess + '</b>' + L.assess + '</span>' +
        '<a class="btn small ig-open" href="' + LEARNER + '#' + L.id + '">' + UI.open + ' ' + L.code + ' →</a></div>' +
        '</article>';
    }).join('');
  }

  function renderBlueprint() {
    var body = el('blueprint-body'); if (!body) return;
    body.innerHTML = BLUEPRINT.map(function (b) {
      return '<tr><td><b>' + b.area + '</b></td><td>' + b.qs + '</td><td><code>' + b.ans + '</code></td><td>' + b.note + '</td></tr>';
    }).join('');
  }

  function initNav() {
    var links = $$('#ig-nav .side-link');
    if (!links.length) return;
    function setActive(id) {
      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    }
    var lockUntil = 0;
    var ids = ['guide-overview', 'guide-schedule', 'guide-lessons', 'guide-assessment', 'guide-facilitation', 'guide-resources'];
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (Date.now() < lockUntil) return;
        var visible = entries.filter(function (e) { return e.isIntersecting; });
        if (visible.length) {
          visible.sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
          setActive(visible[0].target.id);
        }
      }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
      ids.forEach(function (id) { var n = el(id); if (n) io.observe(n); });
    }
    links.forEach(function (a) { a.addEventListener('click', function () { lockUntil = Date.now() + 1400; setActive(a.getAttribute('href').slice(1)); }); });
    setActive('guide-overview');
  }

  function initPrintAndTop() {
    $$('.print-trigger').forEach(function (b) {
      b.addEventListener('click', function () { window.print(); });
    });
    var top = el('toTop');
    if (top) {
      top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
      var onScroll = function () { top.classList.toggle('show', window.scrollY > 500); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  renderPlans();
  renderLessons();
  renderBlueprint();
  initNav();
  initPrintAndTop();
})();
