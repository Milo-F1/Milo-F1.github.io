/* 职场/办公版内置示例题库 · 与学习版共用同一套刷题台引擎 */
window.WORK_DATA = {
  id: "work-starter",
  title: "职场基础 · 工作版示例",
  description: "项目管理、沟通协作、数据汇报与合规安全 4 个模块，含工作要点、操作笔记与 16 道情景练习；也可上传自己的 SOP / 培训资料 AI 生成专属题库。",
  examMins: 30,
  source: "内置示例",
  builtin: true,
  subjects: [
    {
      key: "pm", zh: "项目管理与交付", en: "Project Management & Delivery", code: "PM · 交付",
      color: "#FF6F9C",
      exam: {
        zh: "把目标、范围、里程碑与风险讲清楚，是交付不跑偏的关键。本模块围绕立项、进度跟踪、变更控制与复盘展开。",
        en: "Clear goals, scope, milestones and risk tracking keep delivery on track. Covers kickoff, progress, change control and retro."
      },
      points: [
        { zh: "立项时先确认目标、验收标准与责任人（Owner），避免“做完才发现不是要的”", en: "Confirm goal, acceptance criteria and owner at kickoff" },
        { zh: "用里程碑 + 周节奏同步进度，风险提前暴露，不要等到截止日", en: "Track milestones weekly and surface risks early" },
        { zh: "任何范围变更都要留下书面记录，并同步评估时间、成本与质量影响", en: "Log every scope change and assess time, cost and quality impact" },
        { zh: "交付后做复盘：哪些做法保留、哪些改成检查清单", en: "Run a retro and turn lessons into a checklist" }
      ]
    },
    {
      key: "com", zh: "沟通与协作", en: "Communication & Collaboration", code: "COM · 协作",
      color: "#FFC93C",
      exam: {
        zh: "跨部门协作的核心是结论先行、对象明确、动作可追踪。本模块覆盖邮件/消息写法、会议效率与冲突处理。",
        en: "Cross-team work needs bottom-line-first messages, clear owners and trackable actions. Covers writing, meetings and conflict."
      },
      points: [
        { zh: "结论先行：第一句给结果或请求，背景和细节放后面", en: "Lead with the conclusion or request, then context" },
        { zh: "消息里写清「谁、在什么时间前、交付什么」，避免模糊的“尽快”", en: "Specify who, by when, and what — avoid vague 'ASAP'" },
        { zh: "会议前发议程，会后发纪要与待办（含负责人和截止时间）", en: "Send agenda before, decisions and action items after" },
        { zh: "有分歧时先对齐共同目标与事实，再讨论方案，不对人下结论", en: "Align on shared goals and facts before debating options" }
      ]
    },
    {
      key: "data", zh: "数据与汇报", en: "Data & Reporting", code: "DATA · 汇报",
      color: "#5BC8BE",
      exam: {
        zh: "汇报不是堆数据，而是让对方快速看懂现状、原因与下一步。本模块覆盖指标口径、图表选择与管理层汇报结构。",
        en: "Reporting is about insight, not raw numbers. Covers metric definitions, chart choice and executive summary structure."
      },
      points: [
        { zh: "先定义口径：统计周期、分母、去重规则写清楚，否则数字无法比较", en: "Define period, denominator and dedup rules before comparing numbers" },
        { zh: "一图一结论：标题直接写发现，而不是“XX 趋势图”", en: "One chart, one takeaway — title the insight, not the chart type" },
        { zh: "用「现状 → 原因 → 建议与需要决策」三段式向上汇报", en: "Structure updates as status → cause → recommendation / decision needed" },
        { zh: "异常值先核对数据源与埋点，再下业务结论", en: "Verify data source and tracking before interpreting anomalies" }
      ]
    },
    {
      key: "comp", zh: "合规与信息安全", en: "Compliance & Security", code: "SEC · 合规",
      color: "#A78BFA",
      exam: {
        zh: "日常办公里最容易踩的坑往往来自账号、文件与客户信息。本模块覆盖权限最小化、敏感数据外发与钓鱼识别。",
        en: "Everyday risks usually involve accounts, files and customer data. Covers least privilege, sensitive sharing and phishing."
      },
      points: [
        { zh: "最小权限：只给完成工作所必需的访问范围，离岗或转岗及时回收", en: "Least privilege: grant only what's needed, revoke on role change" },
        { zh: "客户个人信息、合同与未公开财报不得发到个人网盘、私人邮箱或公开群", en: "Never put PII, contracts or unpublished financials in personal drives or public chats" },
        { zh: "收到索要密码、验证码或要求紧急转账的消息，先通过已知渠道二次核实", en: "Verify via a known channel before sharing credentials or approving urgent transfers" },
        { zh: "对外分享链接设置有效期与访问范围，并定期清理", en: "Set expiry and scope on external links, and review them regularly" }
      ]
    }
  ],
  revision: {
    pm: [
      {
        h: { zh: "启动会检查清单", en: "Kickoff checklist" },
        items: [
          { zh: "业务目标与成功标准（怎么算做成了）", en: "Business goal and definition of done" },
          { zh: "范围边界：明确不做什么", en: "Scope boundaries: what is explicitly out" },
          { zh: "里程碑、依赖方与单点责任人", en: "Milestones, dependencies and single owner" },
          { zh: "风险登记册与升级路径（卡住找谁）", en: "Risk register and escalation path" }
        ]
      },
      {
        h: { zh: "变更请求四问", en: "Four questions for a change request" },
        items: [
          { zh: "为什么改？谁提出、谁审批？", en: "Why change? Who asks, who approves?" },
          { zh: "影响哪些交付物、时间和成本？", en: "Impact on deliverables, timeline and cost?" },
          { zh: "需要替换掉什么（不做会怎样）？", en: "What gets swapped out?" },
          { zh: "更新后的计划同步给了谁？", en: "Who was informed of the revised plan?" }
        ]
      }
    ],
    com: [
      {
        h: { zh: "高效消息模板", en: "High-signal message template" },
        items: [
          { zh: "结论：需要对方做什么 / 决定什么", en: "Conclusion: what you need from them" },
          { zh: "背景：一两句必要事实，附关键链接", en: "Context: 1–2 facts plus key links" },
          { zh: "截止：明确时间点，并说明逾期影响", en: "Deadline and consequence of delay" },
          { zh: "确认：请对方回复“收到 / 确认”", en: "Ask for explicit acknowledgement" }
        ]
      }
    ],
    data: [
      {
        h: { zh: "汇报页结构", en: "Executive update structure" },
        items: [
          { zh: "一句话结论 + 关键指标变化", en: "One-line takeaway + metric delta" },
          { zh: "支撑证据（对比基线与趋势）", en: "Evidence with baseline and trend" },
          { zh: "原因拆解与不确定性说明", en: "Root cause and caveats" },
          { zh: "下一步动作、负责人与需要的决策", en: "Next steps, owners and decisions needed" }
        ]
      }
    ],
    comp: [
      {
        h: { zh: "外发前 30 秒自查", en: "30-second pre-share check" },
        items: [
          { zh: "有没有客户姓名、电话、身份证、账号等个人信息？", en: "Any PII, account numbers or personal data?" },
          { zh: "链接是否设了有效期和指定访问人？", en: "Is the link expiry and audience restricted?" },
          { zh: "收件人是否都在授权范围内？", en: "Are all recipients authorized?" },
          { zh: "对方是否通过官方渠道确认过身份？", en: "Was identity confirmed through an official channel?" }
        ]
      }
    ]
  },
  passages: {},
  questions: [
    {
      id: "wk_pm_1", s: "pm", type: "mcq", src: "内置示例",
      zh: {
        q: "项目启动会最应该先确认的是哪一项？",
        o: ["界面配色方案", "目标、验收标准与责任人", "团建时间", "所有细节的实现代码"],
        e: "目标、验收标准和责任人决定了“做成了算什么”以及出了问题找谁，是后续所有排期与协作的基础。"
      },
      en: {
        q: "What should be confirmed first at a project kickoff?",
        o: ["UI color palette", "Goal, acceptance criteria and owner", "Team-building date", "Implementation code for every detail"],
        e: "Goal, acceptance criteria and owner define success and accountability, and underpin all later planning."
      },
      a: 1
    },
    {
      id: "wk_pm_2", s: "pm", type: "mcq", src: "内置示例",
      zh: {
        q: "客户在开发中途要求新增一个功能，正确的处理方式是？",
        o: ["直接加，先做完再说", "口头答应并压缩测试时间", "记录变更请求，评估对进度/成本/质量的影响并同步确认", "拒绝一切变更"],
        e: "范围变更需要留痕并做影响评估，让相关方在信息充分的前提下决定是否调整排期或替换原有需求。"
      },
      en: {
        q: "A stakeholder requests a new feature midway through delivery. What is the right move?",
        o: ["Just add it silently", "Agree verbally and cut testing", "Log the change, assess schedule/cost/quality impact and confirm", "Reject all changes"],
        e: "Scope changes should be documented and assessed so stakeholders can consciously trade off time, cost or scope."
      },
      a: 2
    },
    {
      id: "wk_pm_3", s: "pm", type: "input", src: "内置示例",
      zh: { q: "用来提前暴露进度风险、按固定节奏同步的两种常见管理手段是「里程碑」和「____同步」。", e: "周 / 每周" },
      en: { q: "Alongside milestones, what regular cadence is commonly used to surface schedule risks early? (one word)", e: "weekly" },
      ans: ["周", "每周", "weekly", "周会"]
    },
    {
      id: "wk_pm_4", s: "pm", type: "write", src: "内置示例",
      zh: { q: "一次交付延期了 3 天，请写出复盘时至少应包含的 3 项内容。", e: "应包含：延期事实与影响范围、根本原因（而非归因到人）、可执行的改进与检查清单、责任人与跟进时间。", rubric: ["事实与影响", "根本原因", "改进动作与责任人"] },
      en: { q: "A delivery slipped by 3 days. List at least 3 things a good retrospective should cover.", e: "Cover: facts and impact, root cause (not blame), concrete prevention actions, owner and follow-up date.", rubric: ["Facts and impact", "Root cause", "Actions and owner"] },
      min: 30, max: 160
    },
    {
      id: "wk_com_1", s: "com", type: "mcq", src: "内置示例",
      zh: {
        q: "给跨部门同事发协作消息，最合适的开头是？",
        o: ["先铺垫半小时背景", "“在吗？”", "“需要你在周五 17:00 前确认验收口径，原因如下…”", "“这个事你看着办”"],
        e: "结论先行并写清动作与时限，对方一眼就知道要不要做、什么时候做。"
      },
      en: {
        q: "Which opening works best for a cross-team request?",
        o: ["Half a page of background first", "'Are you there?'", "'Please confirm the acceptance criteria by Fri 17:00, because…'", "'Up to you'"],
        e: "Lead with the action and deadline so the recipient knows exactly what is needed and when."
      },
      a: 2
    },
    {
      id: "wk_com_2", s: "com", type: "mcq", src: "内置示例",
      zh: {
        q: "会议结束后，最应该补齐的是？",
        o: ["会议照片", "结论、待办事项、负责人与截止时间", "参会人员名单", "会议室预订记录"],
        e: "没有责任人和截止时间的纪要无法推动执行，会议容易变成重复讨论。"
      },
      en: {
        q: "What must follow a meeting to make it effective?",
        o: ["Photos", "Decisions, action items, owners and deadlines", "Attendee list", "Room booking record"],
        e: "Without owners and deadlines, decisions rarely turn into execution."
      },
      a: 1
    },
    {
      id: "wk_com_3", s: "com", type: "input", src: "内置示例",
      zh: { q: "派活时不要写模糊的「尽快」，而应写清「谁、在什么____前、交付什么」。", e: "时间 / 截止时间" },
      en: { q: "Instead of 'ASAP', specify who, by what ____, and deliver what.", e: "deadline / time" },
      ans: ["时间", "截止时间", "日期", "deadline", "time"]
    },
    {
      id: "wk_com_4", s: "com", type: "write", src: "内置示例",
      zh: { q: "两个部门对方案争执不下，你会如何推动对齐？请写出具体步骤。", e: "先回到共同目标与客观事实，列出各方案的约束和代价，明确决策人与决策标准，必要时小范围试点验证。", rubric: ["共同目标", "事实与数据", "决策机制"] },
      en: { q: "Two teams disagree on an approach. How would you move them to alignment?", e: "Re-anchor on shared goals and facts, compare trade-offs, clarify the decision-maker and criteria, and pilot if needed.", rubric: ["Shared goal", "Facts and trade-offs", "Decision mechanism"] },
      min: 30, max: 160
    },
    {
      id: "wk_data_1", s: "data", type: "mcq", src: "内置示例",
      zh: {
        q: "两张周报里的「活跃用户」数字对不上，第一步应该做什么？",
        o: ["直接取较大的那个汇报", "核对统计周期、分母与去重口径", "改成图表让它看起来一致", "删掉其中一张"],
        e: "口径不一致是数字冲突最常见的原因，先对齐定义再谈业务解释。"
      },
      en: {
        q: "Two weekly reports show different 'active users'. What should you do first?",
        o: ["Report the larger number", "Check period, denominator and dedup definitions", "Chart it to look consistent", "Delete one report"],
        e: "Mismatched definitions are the most common cause — align metrics before interpreting."
      },
      a: 1
    },
    {
      id: "wk_data_2", s: "data", type: "mcq", src: "内置示例",
      zh: {
        q: "给管理层的一页汇报，标题最好写成？",
        o: ["本周销售数据", "转化率下降 3pt，主因是新客首单流程卡顿，建议本周修复", "各类图表汇总", "数据明细表"],
        e: "标题即结论，让管理层在 5 秒内拿到发现、原因与建议，细节放在正文或附录。"
      },
      en: {
        q: "Which title works best for a one-page executive update?",
        o: ["Weekly sales data", "Conversion down 3pt due to new-user checkout friction; fix proposed", "Charts collection", "Raw data table"],
        e: "Put the insight in the title so the reader gets the finding and recommendation in seconds."
      },
      a: 1
    },
    {
      id: "wk_data_3", s: "data", type: "input", src: "内置示例",
      zh: { q: "向上汇报的三段式结构是「现状 → 原因 → ____」。", e: "建议与需要决策的事项" },
      en: { q: "The three-part executive update is status → cause → ____.", e: "recommendation / decision needed" },
      ans: ["建议", "建议与需要决策", "下一步", "recommendation", "decision"]
    },
    {
      id: "wk_data_4", s: "data", type: "write", src: "内置示例",
      zh: { q: "某指标突然上涨 40%，写出你在下结论前需要核查的至少 3 件事。", e: "核查数据源与埋点是否变更、统计口径/周期是否变化、是否由单一渠道或异常批量数据拉动、是否与外部活动相关。", rubric: ["埋点与数据源", "口径与周期", "异常样本 / 外部因素"] },
      en: { q: "A metric jumped 40% overnight. List at least 3 checks before claiming success.", e: "Check tracking/data-source changes, definition or period shifts, single-channel anomalies, and external campaigns.", rubric: ["Tracking", "Definitions", "Outliers / external factors"] },
      min: 30, max: 160
    },
    {
      id: "wk_comp_1", s: "comp", type: "mcq", src: "内置示例",
      zh: {
        q: "收到「财务紧急要求」的消息，让你立刻提供登录验证码，正确做法是？",
        o: ["马上发过去避免耽误", "先通过公司通讯录里的已知电话/邮件二次核实，并报告安全团队", "转发给同事帮忙确认", "把密码和验证码一起发"],
        e: "验证码等于身份凭证，任何索要验证码的紧急请求都应视为高风险，先走独立渠道核实。"
      },
      en: {
        q: "An urgent message asks for your login verification code. What should you do?",
        o: ["Send it immediately", "Verify through a known internal channel and report to security", "Forward to a colleague", "Send password and code together"],
        e: "A verification code is an identity credential — treat any urgent request for it as high risk and verify independently."
      },
      a: 1
    },
    {
      id: "wk_comp_2", s: "comp", type: "mcq", src: "内置示例",
      zh: {
        q: "要把一份含客户手机号的表格发给外部合作方，正确做法是？",
        o: ["直接发到微信群方便", "传到个人网盘生成公开链接", "按授权范围脱敏/最小化字段，用带有效期和指定访问人的方式发送", "改个文件名就能发"],
        e: "个人信息处理需遵循最小必要原则，并通过受控渠道、限定访问范围与有效期。"
      },
      en: {
        q: "You must share a sheet containing customer phone numbers with a partner. What is correct?",
        o: ["Post it in a group chat", "Use a public personal-drive link", "Minimize/anonymize fields and share via controlled link with expiry and named access", "Just rename the file"],
        e: "Personal data requires data minimization and controlled sharing with restricted audience and expiry."
      },
      a: 2
    },
    {
      id: "wk_comp_3", s: "comp", type: "input", src: "内置示例",
      zh: { q: "账号权限分配的基本原则是「____权限」：只给完成工作所必需的范围。", e: "最小" },
      en: { q: "The principle of granting only the access needed for a job is called least ____.", e: "privilege" },
      ans: ["最小", "least privilege", "privilege"]
    },
    {
      id: "wk_comp_4", s: "comp", type: "write", src: "内置示例",
      zh: { q: "对外分享一份内部资料前，请列出至少 3 项自查内容。", e: "检查是否含个人信息/商业机密、链接有效期与访问范围、收件人授权、对方身份是否已通过官方渠道确认。", rubric: ["敏感信息", "链接权限与有效期", "收件人与身份核实"] },
      en: { q: "List at least 3 checks before sharing an internal document externally.", e: "PII/confidential content, link expiry and audience, recipient authorization, and identity verified via official channel.", rubric: ["Sensitive data", "Link scope", "Recipient verification"] },
      min: 30, max: 160
    }
  ]
};
