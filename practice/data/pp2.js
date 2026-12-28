/* PP2 十科题库数据（从 Mac 版原样合并，供通用刷题台作为内置示例 Pack 使用） */
window.PP2_DATA = (function(){
  var window = {};

  /* ===== syllabus.js ===== */
// 考点清单：来自《G9 PP2 十科专项复习手册》
window.SYLLABUS = [
  {
    key: 'english', zh: '英语', en: 'English', code: '0500 阅读 + 0475 文学', color: '#1565C0',
    exam: { zh: '一份卷 90 分 / 120 分钟：阅读 40 分（57 分钟）+ 文学作文 50 分（50 分钟）', en: 'One paper, 90 marks / 120 min: Reading 40 (57 min) + Literature essay 50 (50 min)' },
    points: [
      { zh: 'Q1（Text A）9 小题：显式信息、词义/短语义、原因、写作效果、隐含意义，每题 1–3 分', en: 'Q1 (Text A), 9 sub-questions: explicit detail, word/phrase meaning, reasons, effect of language, implicit meaning, 1–3 marks each' },
      { zh: 'Q2（Text B）：总结三处差异并评估作者态度；命名+解释态度，配 3 个准确细节', en: 'Q2 (Text B): summarise three differences and evaluate the writer’s attitude; name + explain the attitude with 3 precise details' },
      { zh: '遵守段落指向：题目说 reread paragraph 3，答案只能来自第 3 段', en: 'Follow the paragraph reference: if told to reread paragraph 3, the answer must come from paragraph 3' },
      { zh: '字数上限是天花板不是目标；用连续写作和自己的话，大段照抄不给分', en: 'The word limit is a ceiling, not a target; write continuous prose in your own words — lifted sections score nothing' },
      { zh: '文学（0475）：人物、主题、写作手法、文本间联系，四个 AO 均衡', en: 'Literature (0475): character, theme, technique, links between texts — balance all four AOs' },
      { zh: '高分结构 PEE：Point + Evidence（短引用）+ Explanation（如何支撑）', en: 'Top-band structure PEE: Point + Evidence (short quote) + Explanation of how it supports' },
      { zh: '指定文本 When We Were Birds：Yejide 与 Darwin 双线；Granny Catherine 代表传统权威', en: 'Set text When We Were Birds: alternating Yejide/Darwin narratives; Granny Catherine guards the old stories' },
      { zh: '限时节奏：阅读每篇约 33 分钟，文学全文 40 分钟，Plan 10 分钟', en: 'Timing: about 33 min per reading text, 40 min for the literature essay, 10 min planning' }
    ]
  },
  {
    key: 'maths', zh: '数学·扩展', en: 'Extended Maths', code: '9A4–9A6 / 9B4–9B6', color: '#7B1FA2',
    exam: { zh: '一份卷 75 分 / 90 分钟，需科学计算器、尺、铅笔，可用描图纸', en: 'One paper, 75 marks / 90 min; scientific calculator, ruler, pencil, tracing paper allowed' },
    points: [
      { zh: '坐标与直线：求与 y 轴交点、两线交点', en: 'Coordinates and lines: y-intercept, intersection of two lines' },
      { zh: '变换：反射（y 轴、y=k、x=k）、平移（向量）、求圆心（直径中点、半圆角 90°）', en: 'Transformations: reflections, translations by vector, finding the centre (midpoint of diameter, angle in semicircle)' },
      { zh: '代数：代数分数、不等式（数轴表示）、配方法、微分配方求梯度', en: 'Algebra: algebraic fractions, inequalities on a number line, completing the square, differentiation for gradient' },
      { zh: '数列、单利/复利、百分比变化', en: 'Sequences, simple and compound interest, percentage change' },
      { zh: '三角：勾股、任意角 sin/cos/tan、3D、方位角', en: 'Trigonometry: Pythagoras, sin/cos/tan of any angle, 3D, bearings' },
      { zh: '向量：位置向量', en: 'Vectors: position vectors' },
      { zh: '统计：箱线图、四分位、累积频率', en: 'Statistics: box plots, quartiles, cumulative frequency' },
      { zh: '概率：树状图、条件概率、独立/互斥、期望值', en: 'Probability: tree diagrams, conditional probability, independent/mutually exclusive, expected value' },
      { zh: '评分规则：OWTTE 意思对即可、ECF 前错后按错值给分；分值提示步骤数', en: 'Marking: OWTTE, ECF, and the mark value hints at the number of steps' }
    ]
  },
  {
    key: 'physics', zh: '物理', en: 'Physics', code: '0625', color: '#1976D2',
    exam: { zh: 'P2 选择 30 分/35 分钟（30%）+ P4 理论 40 分/45 分钟（50%）+ P6 实验替代 15 分/25 分钟（20%）', en: 'P2 MCQ 30 marks/35 min (30%) + P4 theory 40/45 (50%) + P6 practical 15/25 (20%)' },
    points: [
      { zh: '测量：仪器读数（千分尺、量筒）、单位与换算', en: 'Measurement: reading instruments (micrometer, measuring cylinder), units and conversions' },
      { zh: '运动：速度/加速度、s-t 与 v-t 图像、匀加速公式', en: 'Motion: speed/acceleration, s-t and v-t graphs, equations of uniform acceleration' },
      { zh: '质量与重量：W = mg，g 取 10 N/kg', en: 'Mass and weight: W = mg with g = 10 N/kg' },
      { zh: '力：牛顿三定律、摩擦、合力、弹性、力矩 moment = F × d', en: 'Forces: Newton’s laws, friction, resultant force, elasticity, moment = F × d' },
      { zh: '动量：p = mv、动量守恒、冲量', en: 'Momentum: p = mv, conservation, impulse' },
      { zh: '能量：动能/势能公式、能量守恒、功率、效率', en: 'Energy: KE/PE equations, conservation, power, efficiency' },
      { zh: 'P6 常考：折射率（插针法，n 无单位）、读数带单位、表头含单位、误差与改进', en: 'P6 favourites: refractive index by pins (n has no unit), readings with units, table headers with units, errors and improvements' },
      { zh: '答题必须写过程与单位，评分标准常见 must include unit', en: 'Always show working and units — mark schemes often say “must include unit”' }
    ]
  },
  {
    key: 'chemistry', zh: '化学', en: 'Chemistry', code: '0620', color: '#00838F',
    exam: { zh: '一份卷 50 分 / 60 分钟：Section A 15 道 MCQ（15 分）+ Section B 4–6 道结构题（35 分）', en: 'One paper, 50 marks / 60 min: Section A 15 MCQs (15) + Section B 4–6 structured questions (35)' },
    points: [
      { zh: 'Unit 1：实验设计、物质状态、扩散、物理/化学变化、元素化合物混合物', en: 'Unit 1: experimental design, states of matter, diffusion, physical/chemical change, elements/compounds/mixtures' },
      { zh: 'Unit 1：原子结构、同位素、周期表排列、第 1 族与第 7 族性质、过渡元素与稀有气体', en: 'Unit 1: atomic structure, isotopes, periodic table arrangement, Group 1 and Group 7 trends, transition elements and noble gases' },
      { zh: 'Unit 2：离子键、共价键、巨型共价结构、金属键', en: 'Unit 2: ionic, covalent, giant covalent and metallic bonding' },
      { zh: 'Unit 2：化学式书写与相对分子质量计算', en: 'Unit 2: writing formulae and calculating relative molecular mass' },
      { zh: '结构题：把化学键类型与熔点、导电性、溶解性联系起来', en: 'Structured questions: link bonding type to melting point, conductivity and solubility' },
      { zh: 'MCQ 节奏每题约 1.5 分钟，Section B 每分约 1 分钟', en: 'Pace: about 1.5 min per MCQ, about 1 min per mark in Section B' }
    ]
  },
  {
    key: 'biology', zh: '生物', en: 'Biology', code: '0610', color: '#2E7D32',
    exam: { zh: '100 分钟：P2 MCQ 25 分 + P4 拓展题 45 分 + P6 实验替代 16 分', en: '100 minutes: P2 MCQ 25 + P4 extended 45 + P6 practical 16' },
    points: [
      { zh: 'Chapter 1 特征与分类：生物特征、分类系统（五界、双名法）', en: 'Chapter 1 characteristics and classification: features, classification systems, binomial naming' },
      { zh: 'Chapter 2 生物体组织：细胞结构、标本大小与放大倍数', en: 'Chapter 2 organisation: cell structure, specimen size and magnification' },
      { zh: 'Chapter 3 物质进出细胞：扩散、渗透、主动运输', en: 'Chapter 3 movement in and out of cells: diffusion, osmosis, active transport' },
      { zh: 'Chapter 4 生物分子：碳水化合物、蛋白质、脂肪、DNA', en: 'Chapter 4 biological molecules: carbohydrates, proteins, lipids, DNA' },
      { zh: 'Chapter 5 酶：蛋白质本质、温度与 pH 影响、变性', en: 'Chapter 5 enzymes: protein nature, effect of temperature and pH, denaturation' },
      { zh: 'Chapter 7 动物营养：饮食、消化系统、化学消化、吸收', en: 'Chapter 7 animal nutrition: diet, digestive system, chemical digestion, absorption' },
      { zh: '指令词：State/Name 简短事实、Define 准确、Describe 是什么、Explain 为什么、Compare 两边都写', en: 'Command words: State/Name short facts, Define precisely, Describe what, Explain why, Compare both sides' },
      { zh: '背准定义：diffusion / osmosis / enzyme / catalyst / chemical digestion', en: 'Learn definitions exactly: diffusion, osmosis, enzyme, catalyst, chemical digestion' },
      { zh: '评分符号：下划线词必须有、/ 可选、; 分隔得分点、AVP、OWTTE、ECF', en: 'Mark scheme symbols: underlined words required, / alternative, ; separates points, AVP, OWTTE, ECF' }
    ]
  },
  {
    key: 'economics', zh: '经济', en: 'Economics', code: 'Ch1–Ch11', color: '#EF6C00',
    exam: { zh: 'Section 1 MCQ 20 题（20 分）+ 长答题 20 分（含画图与 6 分讨论）', en: 'Section 1: 20 MCQs (20 marks) + one long-answer question (20 marks) including a diagram and a 6-mark discussion' },
    points: [
      { zh: '基本经济问题：稀缺性 scarcity、选择 choice、机会成本 opportunity cost、PPC', en: 'Basic economic problem: scarcity, choice, opportunity cost, PPC' },
      { zh: '需求与供给：曲线移动、市场均衡 equilibrium、超额供给/需求', en: 'Demand and supply: shifts, equilibrium, excess supply and demand' },
      { zh: '弹性：PED、PES、YED 的计算与含义', en: 'Elasticity: calculating and interpreting PED, PES, YED' },
      { zh: '弹性与总收入：富有弹性降价增收，缺乏弹性涨价增收', en: 'Elasticity and total revenue: elastic demand — cut price to raise revenue; inelastic — raise price' },
      { zh: '正常品收入上升 → 需求右移 → 均衡价量同升', en: 'Normal good, income rises: demand shifts right, both equilibrium price and quantity rise' },
      { zh: '画图题 3 分：标 P/Q 轴、原 D/S 曲线、移动后的 S2、新均衡', en: 'Diagram question (3 marks): label axes, original curve, shifted curve, new equilibrium' },
      { zh: '6 分讨论：两面论证 + 数据 + 明确结论；5–6 分才需要评估', en: '6-mark discussion: both sides + data + clear conclusion; evaluation is needed for 5–6 marks' }
    ]
  },
  {
    key: 'history', zh: '历史', en: 'History', code: 'Medicine 1848–1948', color: '#AD1457',
    exam: { zh: '45 分钟 / 30 分：(a) 6 分 + (b) 8 分 + (c) 16 分论述', en: '45 min / 30 marks: (a) 6 + (b) 8 + (c) 16-mark essay' },
    points: [
      { zh: 'Unit 1 十九世纪中叶：Nightingale、Chadwick、John Snow（移除水泵把手）、Simpson', en: 'Unit 1 mid-19th century: Nightingale, Chadwick, John Snow (the Broad Street pump), Simpson' },
      { zh: 'Unit 2 发现与发展 1860–1875：Lister 外科消毒、Pasteur 细菌理论', en: 'Unit 2 discovery and development 1860–1875: Lister’s antiseptics, Pasteur’s germ theory' },
      { zh: 'Unit 3 加速变革 1875–1905：Ehrlich、Koch 与化学疗法', en: 'Unit 3 accelerating change 1875–1905: Ehrlich, Koch and chemotherapy' },
      { zh: 'Unit 4 政府与战争 1905–1920：自由党改革 1906–1911 扩大政府介入', en: 'Unit 4 government and war 1905–1920: the Liberal reforms of 1906–1911 widened government involvement' },
      { zh: 'Unit 5 1920–1948：NHS、战时需求、战后福利改革', en: 'Unit 5 1920–1948: the NHS, wartime demand, post-war welfare reform' },
      { zh: '(a)(b) 每问「指出 + 解释」两层，只列事实通常 1 分', en: 'For (a) and (b) give two layers per point — identify then explain; bare facts usually earn 1 mark' },
      { zh: '(c) extended judgement：有论点、有证据、有评价，不是罗列史实', en: '(c) extended judgement: a thesis, evidence and an evaluation — not a list of facts' }
    ]
  },
  {
    key: 'chumanities', zh: '中文人文', en: 'Chinese Humanities', code: '开卷 60 分钟', color: '#C62828',
    exam: { zh: '开卷 60 分钟 / 100 分 / 4 道综合题：地理 50 + 历史 50', en: 'Open book, 60 min / 100 marks / 4 questions: Geography 50 + History 50' },
    points: [
      { zh: '范围：历史第 1–15 课；地理主题 1–11（主题 3、7、9 不考）', en: 'Scope: History lessons 1–15; Geography topics 1–11 (3, 7 and 9 excluded)' },
      { zh: '海洋能源：潮汐能、海水温差能、波浪能、可燃冰', en: 'Ocean energy: tidal, ocean thermal, wave energy, combustible ice' },
      { zh: '洋流与污染扩散：日本核污水最先影响美国西部沿海', en: 'Currents and pollution: Japan’s wastewater reaches the US west coast first' },
      { zh: '风暴潮：喇叭口海岸、台风多发、地势低平加剧；与地震无关', en: 'Storm surges: funnel coasts, frequent typhoons and low flat land worsen them; earthquakes are unrelated' },
      { zh: '河流地貌：河谷剖面、凹岸凸岸、喀斯特溶洞与石钟乳（CaCO₃）', en: 'River landforms: valley profiles, concave/convex banks, karst caves and stalactites (CaCO₃)' },
      { zh: '古代文明成果配对：《荷马史诗》古希腊、楔形文字两河流域、四羊方尊黄河流域', en: 'Civilisation pairs: Homer’s epics–Greece, cuneiform–Mesopotamia, Four-Sheep Vessel–Yellow River' },
      { zh: '文艺复兴：意大利起源、人文主义、但丁《神曲》、莎士比亚', en: 'Renaissance: began in Italy, humanism, Dante’s Divine Comedy, Shakespeare' },
      { zh: '新航路开辟：物种交流 + 商品流通/世界市场 + 人口迁徙与三角贸易', en: 'New sea routes: species exchange + trade/world market + migration and triangular trade' },
      { zh: '阐述题：观点 2 分 + 阐述 6 分，须结合三个维度、史论结合', en: 'Explanation question: 2 marks for the view + 6 for explanation across three dimensions' }
    ]
  },
  {
    key: 'theatre', zh: '戏剧', en: 'Theatre', code: 'The Sunshine Boys', color: '#6A1B9A',
    exam: { zh: 'Section A 30 分：[5] 分题约 250 字 / 8–10 行，[10] 分题约 500 字 / 20–25 行，best-fit 等级评分', en: 'Section A 30 marks: [5]-mark answers about 250 words / 8–10 lines, [10]-mark about 500 words / 20–25 lines, best-fit bands' },
    points: [
      { zh: '表演术语：Articulation 吐字（Willie 含糊 vs Al 字正腔圆）、Gesture 手势', en: 'Performance terms: articulation (Willie mumbles vs Al’s crisp delivery), gesture' },
      { zh: '高分句式：What I would do + when it happens + what the audience gets', en: 'High-scoring pattern: what I would do + when + what the audience gets' },
      { zh: '声音三分类：先掌握考试委员会列出的三种声音类型，再用精确词汇描述', en: 'Three categories of voice: master the board’s three voice types, then describe with precise vocabulary' },
      { zh: '分析维度：角色、主题、手法、文本间联系', en: 'Analysis dimensions: character, theme, technique, links between texts' },
      { zh: '[10] 分题要写舞台调度，不只分析人物；每个动作连到观众效果', en: 'A [10]-mark answer needs staging decisions, each linked to audience effect' },
      { zh: '用 articulation / gesture / pace / tone 替代笼统的 “he acts well”', en: 'Replace vague “he acts well” with articulation, gesture, pace, tone' }
    ]
  },
  {
    key: 'chinese1', zh: '中文一语', en: 'Chinese First Language', code: '0509', color: '#4527A0',
    exam: { zh: '卷一 2 小时 / 60 分：语言运用 23 + 指导式写作 25 + 文言文 12，不得使用字典', en: 'Paper 1, 2 hours / 60 marks: language 23 + guided writing 25 + classical Chinese 12; no dictionary' },
    points: [
      { zh: '第 1 部分：小说阅读 14 分理解 + 9 分语言与结构效果（R1/R2/R3）', en: 'Part 1: fiction reading — 14 marks comprehension + 9 marks on language and structure' },
      { zh: '第 2 部分：读两篇非小说文章，写 250–350 字论述性邮件/信/文章，内容 15 分 + 写作 10 分', en: 'Part 2: read two non-fiction texts, write 250–350 characters of argumentative email/letter/article, content 15 + writing 10' },
      { zh: '第 3 部分：明代短文约 200 字，简答与选择，只考语言理解', en: 'Part 3: a Ming-dynasty passage of about 200 characters, short answers and MCQs, comprehension only' },
      { zh: '非文写作四种体裁：专栏文章（标题必写）、日记（首行日期天气地点）、演讲稿（开头结尾套话）、邮件/信件（公开信要正式）', en: 'Four non-fiction genres: column (title needed), diary (date, weather, place first), speech (set opening and closing), email/letter (formal for public letters)' },
      { zh: '固定句式·疑问：安所、何所、何以、如何/若何/奈何、如……何、何如', en: 'Fixed interrogative patterns: 安所, 何所, 何以, 如何/若何/奈何, 如……何, 何如' },
      { zh: '固定句式·反问：不亦……乎、何为……、何有于……、庸……乎、如之何', en: 'Rhetorical patterns: 不亦……乎, 何为……, 何有于……, 庸……乎, 如之何' },
      { zh: '特殊句式：判断、被动、省略（主/谓/宾/介词）、倒装', en: 'Special patterns: judgement, passive, ellipsis (subject, verb, object, preposition), inversion' },
      { zh: '时间分配：第 1 部分 45 分钟、第 2 部分 50 分钟、第 3 部分 20 分钟、检查 5 分钟', en: 'Timing: 45 min Part 1, 50 min Part 2, 20 min Part 3, 5 min checking' }
    ]
  }
];

  /* ===== questions.js ===== */
// 题库：依据《G9 PP2 十科专项复习手册》考点编写的同类型原创练习（非官方真题）
// 如需加入真题，按同样格式追加到 BANK 即可

window.PASSAGES = {
  pA: {
    en: {
      title: 'Text A — The Last Train',
      body: [
        'By seven o’clock the station had almost emptied. Maya sat on the cold metal bench, her suitcase pressed against her ankles, and watched a cleaner push a grey mop across the tiles in slow, patient circles. The departure board above her flickered, rearranged itself, and settled on a single word: DELAYED.',
        'The crowd around the ticket office was beginning to thin. A man in a raincoat folded his newspaper, glanced at the board and walked out into the dark. Two students argued quietly about whether to wait or to call their parents. The coffee machine hummed, then stopped.',
        'Maya checked her phone for the sixth time. The screen said 19:12. She had told her mother she would be home by eight; she had not told her why she had stayed so long after the last rehearsal, or why her hands would not stop shaking.',
        'A voice crackled over the speakers. The train would leave from platform four, twenty minutes late. Nobody moved. Then, one by one, the waiting passengers picked up their bags, and Maya found herself walking beside the man in the raincoat, who said nothing but held the door.',
        'On the platform the air smelled of rain and diesel. Maya looked down at the rails and understood, at last, that she was not going home to explain herself. She was going home to begin.'
      ]
    },
    zh: {
      title: 'Text A — 末班车（英文原文见英文模式）',
      body: ['导读：一篇约 230 词的记叙文。五段分别写车站空荡、人群散去、主角看手机、广播通知、上站台的心理转折。题目对应 Q1 的显式细节、词义、语言效果、隐含意义与原因五个高频小题。']
    }
  },
  pB: {
    en: {
      title: 'Text B — Two letters about school start times',
      body: [
        'LETTER 1 — from the Principal. Our school day begins at 07:40. Research on teenage sleep suggests that starting later would improve concentration, attendance and results. Students who begin at 09:00 gain, on average, an extra hour of sleep. We should put students first and move the start of the day to 08:45 from next September.',
        'LETTER 2 — from a parent. A later start sounds kind, but it ignores how families actually live. Most parents leave for work before eight; a 08:45 start means paying for supervision. Bus companies will not run extra routes, and after-school sport will finish in the dark. Kindness that breaks the timetable is not kindness at all.'
      ]
    },
    zh: {
      title: 'Text B — 关于上学时间的两封信',
      body: ['导读：两篇观点相反的非小说短文，一封来自校长、一封来自家长，围绕「上学时间是否推迟到 8:45」。对应 Q2 的「总结差异 + 评价作者态度」任务。']
    }
  },
  pC: {
    en: {
      title: 'Text A — The Harbour Market',
      body: [
        'By six in the morning the harbour market is already awake. Fishermen unload crates still slick with seawater, and the gulls wheel above them, screaming for scraps. Stalls appear as if by magic: tarpaulins snapped taut, boxes stacked, handwritten signs propped against lemons. For a visitor the place is a riot of colour: red peppers, silver fish, yellow mangoes, the blue paint peeling from the boats, but for the regulars it is simply where the day begins.',
        'I come here every Saturday because nothing is disguised. The fishmonger will tell you exactly how long a fish has been out of the water, and the woman who sells spices will let you taste before you buy. Prices are argued over cheerfully, in voices that carry across the yard. There is no queue and no ceremony; you step forward, you ask, you are answered. It is the opposite of the supermarket, where everything is wrapped in plastic and silence.',
        'The fishmonger’s hands are the most remarkable thing in the market. They are broad and cracked, stained permanently grey at the knuckles, yet they move with startling delicacy. He lifts a fish, turns it, and points out the clearness of its eye with one blunt finger. When he wraps it in newspaper he folds the paper into a neat parcel, as if the fish were something precious rather than ordinary. Watching him, you understand that care is a kind of skill.',
        'The tide keeps its own time. When the water turns, the boats shift against their ropes and the market begins to thin. By nine the tarpaulins are folded, the signs collected, the last crates carried away. The gulls lose interest and drift toward the warehouses. The harbour was holding its breath all morning; now it exhales, and the streets behind it fill with the ordinary noise of traffic.',
        'What I take home is not only fish. It is the feeling that the morning has been spent among people who know what they are doing and are willing to show you. In a city that often feels hurried and anonymous, the market offers something rare: a small, public proof that attention can be given freely, and that it matters.'
      ]
    },
    zh: {
      title: 'Text A — 港口市场（英文原文，中文导读）',
      body: ['导读：五段。第 1 段写清晨开市的场面（颜色、物件），第 2 段与超市对比（不遮掩、讲价、无排队），第 3 段特写鱼贩的手，第 4 段以潮水写收市，第 5 段点出「注意力可以被免费给予」。题目全部来自校内 Pack 第 6 页的 Q1(a)–(f)。']
    }
  },
  pD: {
    en: {
      title: 'Text B — Why We Should Protect the Dark Sky',
      body: [
        'Most people now live under a sky that never truly goes dark. Street lamps, office towers and advertising boards throw a permanent orange glow over the horizon, and in many towns the Milky Way has become a thing that only appears in photographs. This is usually treated as a minor loss, a matter of nostalgia. It is not.',
        'The first cost is to wildlife. Migrating birds navigate by the stars; when the sky is washed out, they veer off course and exhaust themselves against lit buildings. Nocturnal animals hunt and mate in darkness, and artificial light interrupts those rhythms. Insects are drawn to lamps in such numbers that local food chains are disrupted. A lit sky is not empty space: it is a habitat that has been quietly altered.',
        'The second cost is human. Sleep is regulated by darkness, and exposure to bright light late at night delays it. For shift workers and teenagers in particular, a bright bedroom or a lit street outside a window can mean less rest and poorer concentration the next day. Researchers have begun to describe light pollution as a public-health issue rather than an aesthetic one.',
        'There is also something harder to measure. A dark sky connects a place to its landscape and its history. Villages that keep their night dark still hold festivals built around it; children there learn the names of constellations without being taught. Once the view is lost, it cannot be bought back by installing a brighter lamp.',
        'None of this requires living in darkness. Shielded fittings, warmer bulbs and sensible curfews reduce the glow without making streets unsafe. The point is not to turn off the world, but to remember that night is part of it. We would not accept a countryside stripped of its trees; we should not accept a sky stripped of its stars.'
      ]
    },
    zh: {
      title: 'Text B — 为什么要保护暗夜星空（英文原文，中文导读）',
      body: ['导读：五段。先否定「光污染只是怀旧情绪」，再从野生动物、人类健康、地方历史三个层次论证，最后给出可行做法（遮光灯罩、暖色灯泡、合理熄灯）。题目是校内 Pack 第 7 页的 Task A 总结（≤120 词）与 Task B 作者态度。']
    }
  }
};

window.BANK = [
  /* ================= 英语 0500 ================= */
  {
    id: 'eng1', s: 'english', p: 'pA', type: 'mcq', a: 1,
    zh: {
      q: '（Q1 显式信息）根据第一段，关于七点的车站，以下哪两项是正确的？',
      o: ['车站十分拥挤，广播不断播报', '车站几乎空了，清洁工在拖地，显示屏最终显示 DELAYED', 'Maya 已经上车，正看着窗外', '咖啡馆里坐满了等车的人'],
      e: '第一段明确写了 almost emptied、cleaner push a grey mop、board settled on DELAYED。显式细节题只找文中写到的内容，不要推断。'
    },
    en: {
      q: '(Q1 explicit detail) According to paragraph 1, which two details about the station at seven o’clock are correct?',
      o: ['It was crowded and the announcements kept repeating', 'It had almost emptied, a cleaner was mopping, and the board finally read DELAYED', 'Maya was already on the train looking out of the window', 'The café was full of waiting passengers'],
      e: 'Paragraph 1 states “almost emptied”, “a cleaner push a grey mop” and the board settling on DELAYED. Explicit-detail questions want only what is written.'
    }
  },
  {
    id: 'eng2', s: 'english', p: 'pA', type: 'mcq', a: 2,
    zh: {
      q: '（词义题）第二段 "the crowd around the ticket office was beginning to thin" 中 thin 的意思是？',
      o: ['变得吵闹', '变得拥挤', '逐渐变少、散去', '变得焦虑'],
      e: '这里的 thin 是「（人群）变稀疏」，后文「有人折起报纸离开」正印证人越来越少。词义题要靠上下文，不要按字面理解为「瘦」。'
    },
    en: {
      q: '(Word meaning) In paragraph 2, “the crowd around the ticket office was beginning to thin” suggests the crowd was:',
      o: ['getting noisier', 'getting more crowded', 'gradually becoming smaller and dispersing', 'becoming anxious'],
      e: '“Thin” here means to become less dense, supported by the man folding his newspaper and leaving. Use context, not the literal meaning “not fat”.'
    }
  },
  {
    id: 'eng3', s: 'english', p: 'pA', type: 'mcq', a: 0,
    zh: {
      q: '（语言效果）第三段用「第六次看手机」「19:12」「手停不下来地抖」，主要产生了什么效果？',
      o: ['通过重复的动作和细节，让读者感到她的焦虑与不安', '说明她手机坏了', '交代了故事发生的地点', '表现出她对母亲的愤怒'],
      e: '语言效果题要指出手法（重复、具体细节）再解释效果（读者感到紧张）。仅复述内容不给分。'
    },
    en: {
      q: '(Effect of language) In paragraph 3, “checked her phone for the sixth time”, “19:12” and “her hands would not stop shaking” mainly:',
      o: ['use repetition and precise detail to make the reader feel her anxiety', 'show that her phone is broken', 'establish where the story takes place', 'reveal that she is angry with her mother'],
      e: 'Name the technique (repetition, precise detail) then explain the effect (the reader feels her tension). Retelling the content earns nothing.'
    }
  },
  {
    id: 'eng4', s: 'english', p: 'pA', type: 'mcq', a: 3,
    zh: {
      q: '（隐含意义）第四段 "Nobody moved." 这句话暗示了什么？',
      o: ['乘客们没有听见广播', '站台已经关闭', '乘客都在睡觉', '大家一时都没反应过来，处于迟疑和疲惫中'],
      e: '紧接着一句是 Then, one by one…，说明「没人动」是短暂的停顿与迟疑，属隐含意义题，要读出言外之意。'
    },
    en: {
      q: '(Implicit meaning) In paragraph 4, what does “Nobody moved.” suggest?',
      o: ['The passengers had not heard the announcement', 'The platform was closed', 'The passengers were asleep', 'They were momentarily stunned and reluctant, before moving one by one'],
      e: 'The next sentence is “Then, one by one…”, so “Nobody moved” marks a pause of hesitation — read between the lines.'
    }
  },
  {
    id: 'eng5', s: 'english', p: 'pA', type: 'mcq', a: 1,
    zh: {
      q: '（结尾推断）最后一句 "She was going home to begin." 最可能暗示？',
      o: ['她要回家开始做作业', '她做出了某个决定，准备面对接下来的改变', '她要搬家', '她要再坐一次末班车'],
      e: '与前半句 not going home to explain herself 对照，「to begin」意味着她已下定决心，不再解释而是开始行动。'
    },
    en: {
      q: '(Inference from the ending) The final sentence “She was going home to begin.” most likely suggests that:',
      o: ['she is going home to start her homework', 'she has made a decision and is ready to face what comes next', 'she is moving house', 'she wants to take the last train again'],
      e: 'Set against “not going home to explain herself”, “to begin” signals resolve — she will act rather than justify.'
    }
  },
  {
    id: 'eng6', s: 'english', p: 'pB', type: 'write', min: 150, max: 250,
    zh: {
      q: '（Q2 总结题）用你自己的话，连续写作总结两封信在「态度」上的三处不同，并说明你判断哪一封更有说服力、为什么。150–250 词。',
      e: '参考要点：\n1. 立场：校长以学生利益/研究数据为据，主张推迟；家长以家庭实际运作与成本为据，反对。\n2. 论据类型：校长用「研究表明、平均多睡一小时」这类概括性证据；家长用「父母八点前出门、校车不加线路、放学天已黑」这类具体生活细节。\n3. 语气：校长用 we should、put students first，理性劝导；家长用 kindness that breaks the timetable is not kindness at all，带反问与讽刺。\n4. 评价需给出理由，如：家长的具体性更可信，但未回应研究证据；校长未考虑执行成本。',
      rubric: ['三处差异都写了，且用自己的话', '有明确的态度判断', '判断后有理由或证据', '连续写作、段落清楚']
    },
    en: {
      q: '(Q2 summary) In your own words and in continuous writing, summarise three differences in attitude between the two letters, then say which you find more convincing and why. 150–250 words.',
      e: 'Model points:\n1. Position: the Principal argues for a later start on grounds of student wellbeing and research; the parent argues against it on grounds of how families actually function and what it costs.\n2. Type of evidence: the Principal uses general claims (“research suggests”, “an extra hour of sleep”); the parent uses concrete details (parents leaving before eight, no extra bus routes, sport finishing in the dark).\n3. Tone: the Principal is measured and persuasive (“we should put students first”); the parent is blunt and ironic (“kindness that breaks the timetable is not kindness at all”).\n4. Judge with reasons, e.g. the parent’s specifics are persuasive but never answer the sleep research; the Principal never addresses cost.',
      rubric: ['Three differences, in your own words', 'A clear judgement of attitude', 'Reasons or evidence for the judgement', 'Continuous prose with clear paragraphs']
    }
  },
  {
    id: 'eng7', s: 'english', type: 'write', min: 350, max: 450,
    zh: {
      q: '（Paper 2 Section B 描写文）描述一个收摊时分的热闹市场。350–450 词。',
      e: '评分看 W1–W5：切题、结构、词汇与句式多样、语域、准确性。建议：以一个感官细节开篇（声音或气味），三段推进（人流→摊主收摊→灯光熄灭），结尾回到某个具体意象。少用形容词堆砌，多用动词和具体名词。',
      rubric: ['有清晰的场景与感官细节', '段落有推进（不是罗列）', '句式有长短变化', '拼写标点准确']
    },
    en: {
      q: '(Paper 2 Section B — descriptive) Describe a busy market at closing time. 350–450 words.',
      e: 'Marked on content, organisation, vocabulary and sentence variety, register and accuracy. Open with one sensory detail, move through three movements (the crowd, the stallholders packing up, the lights going out), and end on a single concrete image. Prefer precise verbs and nouns to piles of adjectives.',
      rubric: ['A clear scene with sensory detail', 'Paragraphs that move, not a list', 'Varied sentence lengths', 'Accurate spelling and punctuation']
    }
  },
  {
    id: 'eng8', s: 'english', type: 'write', min: 350, max: 450,
    zh: {
      q: '（Paper 2 Section B 记叙文）写一个以「门已经开着」开头的故事。350–450 词。',
      e: '叙事要有一个转折与一个明确的结局。开头直接进入场景，不要交代背景；中间用对话或动作推进；结尾回到开头那个意象，形成呼应。',
      rubric: ['开头即进入场景', '有冲突或转折', '结尾收束完整', '语言准确、句式有变化']
    },
    en: {
      q: '(Paper 2 Section B — narrative) Write a story that begins: “The door was already open.” 350–450 words.',
      e: 'A narrative needs a turn and a resolved ending. Enter the scene at once rather than explaining background; drive it with action or dialogue; return to the opening image at the end.',
      rubric: ['Enters the scene immediately', 'Has a conflict or turn', 'Ends with closure', 'Accurate language with varied sentences']
    }
  },
  {
    id: 'eng9', s: 'english', type: 'write', min: 400, max: 500,
    zh: {
      q: '（0475 文学作文）《When We Were Birds》：分析作者如何把 Yejide 的「天赋」同时呈现为负担与力量。',
      e: '结构建议（PEE 四段）：\n1. 论点：这份天赋既是家族传承也是无法卸下的重量。\n2. 证据一：她听见亡者的声音——引用一处简短原文，分析动词/意象如何制造压迫感。\n3. 证据二：Granny Catherine 作为「旧故事」的守护者，代表传统与权威，把天赋变成义务。\n4. 证据三：与 Darwin 的线交叉，衬托她在现实关系中的孤立。\n5. 结论：作者让「负担」与「力量」互为条件，个人回应要具体。\n注意 AO1 知识、AO2 意义、AO3 语言、AO4 个人回应要均衡；短引用优于长复述。',
      rubric: ['有可论证的论点', '每段有短引用或精确指向', '分析了语言（AO3）', '有个人回应（AO4）']
    },
    en: {
      q: '(0475 Literature) When We Were Birds: analyse how the writer presents Yejide’s gift as both a burden and a source of strength.',
      e: 'Suggested shape (four PEE paragraphs):\n1. Thesis: the gift is an inheritance and an unshakable weight at once.\n2. Evidence 1: she hears the dead — quote briefly, analyse how verbs/imagery create pressure.\n3. Evidence 2: Granny Catherine guards the “old stories”, turning the gift into an obligation.\n4. Evidence 3: the alternating Darwin narrative exposes her isolation in ordinary relationships.\n5. Conclusion: burden and strength depend on each other; make your personal response specific.\nBalance AO1 knowledge, AO2 meaning, AO3 language and AO4 response; short quotations beat long retelling.',
      rubric: ['An arguable thesis', 'A short quotation or precise reference per paragraph', 'Analysis of language (AO3)', 'A personal response (AO4)']
    }
  },

  /* ================= 数学·扩展 ================= */
  {
    id: 'mat1', s: 'maths', type: 'input', ans: ['-6'],
    zh: { q: '直线 y = 3x − 6 与 y 轴交点的纵坐标是多少？', e: '令 x = 0，得 y = −6，交点为 (0, −6)。' },
    en: { q: 'What is the y-coordinate of the point where y = 3x − 6 crosses the y-axis?', e: 'Set x = 0: y = −6, so the intercept is (0, −6).' }
  },
  {
    id: 'mat2', s: 'maths', type: 'input', ans: ['x+2'],
    zh: { q: '化简 (x² − 4)/(x − 2)（x ≠ 2）。', e: 'x² − 4 = (x − 2)(x + 2)，约去 (x − 2) 得 x + 2。' },
    en: { q: 'Simplify (x² − 4)/(x − 2) for x ≠ 2.', e: 'x² − 4 = (x − 2)(x + 2); cancelling gives x + 2.' }
  },
  {
    id: 'mat3', s: 'maths', type: 'mcq', a: 0,
    zh: {
      q: '把 x² + 8x + 7 配方，结果是？',
      o: ['(x + 4)² − 9', '(x + 4)² + 9', '(x + 8)² − 57', '(x + 4)² − 23'],
      e: 'x² + 8x + 7 = (x + 4)² − 16 + 7 = (x + 4)² − 9。'
    },
    en: {
      q: 'Complete the square for x² + 8x + 7.',
      o: ['(x + 4)² − 9', '(x + 4)² + 9', '(x + 8)² − 57', '(x + 4)² − 23'],
      e: 'x² + 8x + 7 = (x + 4)² − 16 + 7 = (x + 4)² − 9.'
    }
  },
  {
    id: 'mat4', s: 'maths', type: 'input', ans: ['49'],
    zh: { q: '等差数列 5, 9, 13, … 的第 12 项是多少？', e: 'a = 5，d = 4，第 n 项 = 5 + (n − 1)×4，第 12 项 = 5 + 44 = 49。' },
    en: { q: 'What is the 12th term of the arithmetic sequence 5, 9, 13, …?', e: 'a = 5, d = 4; nth term = 5 + (n − 1)×4, so the 12th is 5 + 44 = 49.' }
  },
  {
    id: 'mat5', s: 'maths', type: 'input', ans: ['6'],
    zh: { q: '曲线 y = x² 在 x = 3 处的梯度是多少？', e: 'dy/dx = 2x，代入 x = 3 得 6。' },
    en: { q: 'What is the gradient of the curve y = x² at x = 3?', e: 'dy/dx = 2x; at x = 3 the gradient is 6.' }
  },
  {
    id: 'mat6', s: 'maths', type: 'mcq', a: 2,
    zh: {
      q: '从 A 看 B 的方位角是 070°，那么从 B 看 A 的方位角是？',
      o: ['070°', '110°', '250°', '290°'],
      e: '反方位角 = 正方位角 + 180°，070° + 180° = 250°。'
    },
    en: {
      q: 'The bearing of B from A is 070°. What is the bearing of A from B?',
      o: ['070°', '110°', '250°', '290°'],
      e: 'Back bearing = bearing + 180°: 070° + 180° = 250°.'
    }
  },
  {
    id: 'mat7', s: 'maths', type: 'input', ans: ['0.15'],
    zh: { q: '事件 A、B 相互独立，P(A) = 0.3，P(B) = 0.5，求 P(A∩B)。', e: '独立事件相乘：0.3 × 0.5 = 0.15。' },
    en: { q: 'A and B are independent with P(A) = 0.3 and P(B) = 0.5. Find P(A∩B).', e: 'For independent events multiply: 0.3 × 0.5 = 0.15.' }
  },
  {
    id: 'mat8', s: 'maths', type: 'input', ans: ['2205'],
    zh: { q: '$2000 以 5% 复利存 2 年，到期总额是多少（保留整数）？', e: '2000 × 1.05² = 2205。复利用乘方，单利才是 2000 × (1 + 0.05×2)。' },
    en: { q: '$2000 is invested at 5% compound interest for 2 years. What is the final amount?', e: '2000 × 1.05² = 2205. Compound interest uses powers; simple interest would be 2000 × (1 + 0.05×2).' }
  },

  /* ================= 物理 ================= */
  {
    id: 'phy1', s: 'physics', type: 'input', ans: ['500', '500n'],
    zh: { q: '质量 50 kg 的物体重量是多少？（g = 10 N/kg，写出单位）', e: 'W = mg = 50 × 10 = 500 N。质量单位 kg，重量（力）单位 N，漏单位常扣分。' },
    en: { q: 'What is the weight of an object of mass 50 kg? (g = 10 N/kg; include the unit)', e: 'W = mg = 50 × 10 = 500 N. Mass is in kg, weight (a force) in N — missing units lose marks.' }
  },
  {
    id: 'phy2', s: 'physics', type: 'input', ans: ['16', '16j'],
    zh: { q: '质量 2 kg、速度 4 m/s 的物体动能是多少？（写出单位）', e: 'Eₖ = ½mv² = ½ × 2 × 4² = 16 J。' },
    en: { q: 'What is the kinetic energy of a 2 kg object moving at 4 m/s? (include the unit)', e: 'Eₖ = ½mv² = ½ × 2 × 4² = 16 J.' }
  },
  {
    id: 'phy3', s: 'physics', type: 'mcq', a: 1,
    zh: {
      q: '速度—时间（v-t）图像的斜率表示什么？',
      o: ['位移', '加速度', '路程', '力'],
      e: 'v-t 图斜率 = 加速度；s-t 图斜率 = 速度；v-t 图下方面积 = 位移。'
    },
    en: {
      q: 'What does the gradient of a velocity–time graph represent?',
      o: ['displacement', 'acceleration', 'distance', 'force'],
      e: 'Gradient of v–t = acceleration; gradient of s–t = speed; area under v–t = displacement.'
    }
  },
  {
    id: 'phy4', s: 'physics', type: 'input', ans: ['12', '12kgm/s'],
    zh: { q: '质量 3 kg、速度 4 m/s 的物体动量是多少？（写出单位）', e: 'p = mv = 3 × 4 = 12 kg m/s。' },
    en: { q: 'What is the momentum of a 3 kg object moving at 4 m/s? (include the unit)', e: 'p = mv = 3 × 4 = 12 kg m/s.' }
  },
  {
    id: 'phy5', s: 'physics', type: 'mcq', a: 0,
    zh: {
      q: '机械效率的正确表达式是？',
      o: ['有用输出能量 ÷ 总输入能量 × 100%', '总输入能量 ÷ 有用输出能量 × 100%', '有用输出功率 × 输入功率', '损耗能量 ÷ 输入能量'],
      e: '效率 = 有用输出 ÷ 总输入 × 100%，因有耗散，永远小于 100%。'
    },
    en: {
      q: 'Which expression gives the efficiency of a machine?',
      o: ['useful output energy ÷ total input energy × 100%', 'total input energy ÷ useful output energy × 100%', 'useful output power × input power', 'energy wasted ÷ input energy'],
      e: 'Efficiency = useful output ÷ total input × 100%; always below 100% because energy is dissipated.'
    }
  },
  {
    id: 'phy6', s: 'physics', type: 'input', ans: ['10', '10nm'],
    zh: { q: '力 20 N 作用在距支点 0.5 m 处，垂直于力臂，求力矩（写出单位）。', e: 'moment = F × d = 20 × 0.5 = 10 N m。力矩单位是 N m，不是 N。' },
    en: { q: 'A force of 20 N acts 0.5 m from a pivot, perpendicular to the moment arm. Find the moment (include the unit).', e: 'moment = F × d = 20 × 0.5 = 10 N m. The unit is N m, not N.' }
  },
  {
    id: 'phy7', s: 'physics', type: 'mcq', a: 2,
    zh: {
      q: '用千分尺（micrometer screw gauge）测直径，读数应读到多少？',
      o: ['1 mm', '0.1 mm', '0.01 mm', '0.001 mm'],
      e: '千分尺精度 0.01 mm（0.001 cm），读数必须估读到 0.01 mm，并带单位。'
    },
    en: {
      q: 'A micrometer screw gauge is used to measure a diameter. To what precision should you read it?',
      o: ['1 mm', '0.1 mm', '0.01 mm', '0.001 mm'],
      e: 'A micrometer reads to 0.01 mm (0.001 cm); give the reading with a unit.'
    }
  },

  /* ================= 化学 ================= */
  {
    id: 'che1', s: 'chemistry', type: 'mcq', a: 1,
    zh: {
      q: '催化剂的正确含义是？',
      o: ['加快反应，反应后本身发生改变', '加快反应，反应结束时本身不变', '减慢反应速率', '参与反应并被消耗'],
      e: '催化剂加快反应速率，反应结束时本身质量和化学性质都不变。这是生物与化学共用的定义题。'
    },
    en: {
      q: 'Which is the correct definition of a catalyst?',
      o: ['speeds up a reaction and is changed at the end', 'speeds up a reaction and is unchanged at the end', 'slows a reaction down', 'is used up during the reaction'],
      e: 'A catalyst speeds up a reaction and is unchanged in mass and chemical nature at the end.'
    }
  },
  {
    id: 'che2', s: 'chemistry', type: 'mcq', a: 0,
    zh: {
      q: '第 1 族（碱金属）自上而下，反应活性如何变化？',
      o: ['增强', '减弱', '不变', '先增后减'],
      e: '自上而下最外层电子离核更远、更易失去，活性增强；第 7 族（卤素）相反，活性减弱。'
    },
    en: {
      q: 'Going down Group 1 (the alkali metals), how does reactivity change?',
      o: ['it increases', 'it decreases', 'it stays the same', 'it increases then decreases'],
      e: 'Down the group the outer electron is further from the nucleus and lost more easily, so reactivity increases; Group 7 behaves in the opposite way.'
    }
  },
  {
    id: 'che3', s: 'chemistry', type: 'mcq', a: 1,
    zh: {
      q: '离子键通常形成于哪两类元素之间？',
      o: ['两个非金属', '金属与非金属', '两个金属', '稀有气体之间'],
      e: '金属失电子成阳离子、非金属得电子成阴离子，静电吸引成离子键；共价键在非金属之间。'
    },
    en: {
      q: 'An ionic bond usually forms between:',
      o: ['two non-metals', 'a metal and a non-metal', 'two metals', 'noble gases'],
      e: 'A metal loses electrons to form a cation, a non-metal gains them to form an anion; the electrostatic attraction is the ionic bond. Covalent bonds form between non-metals.'
    }
  },
  {
    id: 'che4', s: 'chemistry', type: 'mcq', a: 2,
    zh: {
      q: '下列哪一项是混合物？',
      o: ['水 H₂O', '氯化钠 NaCl', '空气', '氧气 O₂'],
      e: '空气由氮气、氧气等组成，各成分保持自身性质，可用物理方法分离，是混合物。'
    },
    en: {
      q: 'Which of these is a mixture?',
      o: ['water, H₂O', 'sodium chloride, NaCl', 'air', 'oxygen, O₂'],
      e: 'Air contains nitrogen, oxygen and other gases; each keeps its own properties and they can be separated physically.'
    }
  },
  {
    id: 'che5', s: 'chemistry', type: 'mcq', a: 2,
    zh: {
      q: '固体直接变为气体的过程叫什么？',
      o: ['熔化', '凝固', '升华', '汽化'],
      e: '固→气是升华（sublimation），气→固是凝华；固→液熔化，液→气汽化。'
    },
    en: {
      q: 'The change from solid directly to gas is called:',
      o: ['melting', 'freezing', 'sublimation', 'vaporisation'],
      e: 'Solid → gas is sublimation; gas → solid is deposition; solid → liquid is melting and liquid → gas is vaporisation.'
    }
  },
  {
    id: 'che6', s: 'chemistry', type: 'mcq', a: 1,
    zh: {
      q: '同位素的原子具有相同的什么？',
      o: ['中子数', '质子数', '质量数', '电子数与中子数之和'],
      e: '同位素质子数相同、中子数不同，故质量数不同，化学性质几乎相同。'
    },
    en: {
      q: 'Isotopes of an element have the same number of:',
      o: ['neutrons', 'protons', 'nucleons', 'electrons plus neutrons'],
      e: 'Isotopes share the proton number but differ in neutrons, so their mass numbers differ while chemical properties are almost identical.'
    }
  },
  {
    id: 'che7', s: 'chemistry', type: 'input', ans: ['102'],
    zh: { q: '计算氧化铝 Al₂O₃ 的相对分子质量（Ar: Al = 27, O = 16）。', e: '27 × 2 + 16 × 3 = 54 + 48 = 102。' },
    en: { q: 'Calculate the relative molecular mass of aluminium oxide, Al₂O₃ (Ar: Al = 27, O = 16).', e: '27 × 2 + 16 × 3 = 54 + 48 = 102.' }
  },

  /* ================= 生物 ================= */
  {
    id: 'bio1', s: 'biology', type: 'mcq', a: 2,
    zh: {
      q: '渗透（osmosis）的正确表述是？',
      o: ['溶质由高浓度向低浓度移动', '水由浓溶液移向稀溶液', '水分子经部分透膜，由稀溶液移向浓溶液', '一种主动运输'],
      e: '渗透：水经部分透膜，从水势高（稀）移向水势低（浓）。注意主语是水，方向是稀→浓。'
    },
    en: {
      q: 'Which statement correctly describes osmosis?',
      o: ['solute moves from high to low concentration', 'water moves from a concentrated to a dilute solution', 'water moves through a partially permeable membrane from a dilute to a concentrated solution', 'it is a form of active transport'],
      e: 'Osmosis is the movement of water through a partially permeable membrane from higher to lower water potential (dilute → concentrated).'
    }
  },
  {
    id: 'bio2', s: 'biology', type: 'mcq', a: 2,
    zh: {
      q: '酶（enzyme）的化学本质主要是？',
      o: ['糖类', '脂质', '蛋白质', '核酸'],
      e: '酶大多是蛋白质，作生物催化剂；高温会使其变性（denature），活性不可逆丧失。'
    },
    en: {
      q: 'Enzymes are mainly:',
      o: ['carbohydrates', 'lipids', 'proteins', 'nucleic acids'],
      e: 'Most enzymes are proteins acting as biological catalysts; high temperature denatures them irreversibly.'
    }
  },
  {
    id: 'bio3', s: 'biology', type: 'mcq', a: 1,
    zh: {
      q: '主动运输（active transport）与扩散的关键区别是？',
      o: ['不需要膜', '需要能量（ATP），可逆浓度梯度', '顺浓度梯度', '只运输水'],
      e: '主动运输逆浓度梯度、需呼吸作用供能、依赖载体蛋白；扩散与渗透是被动的。'
    },
    en: {
      q: 'The key difference between active transport and diffusion is that active transport:',
      o: ['does not need a membrane', 'requires energy (ATP) and can move against the gradient', 'moves down the concentration gradient', 'transports only water'],
      e: 'Active transport moves substances against the gradient, needs energy from respiration and uses carrier proteins; diffusion and osmosis are passive.'
    }
  },
  {
    id: 'bio4', s: 'biology', type: 'mcq', a: 1,
    zh: {
      q: '控制物质进出细胞的结构是？',
      o: ['细胞核', '细胞膜', '细胞壁', '细胞质'],
      e: '细胞膜控制物质进出；细胞核含遗传物质；植物细胞壁提供支持与保护，不控制选择透过。'
    },
    en: {
      q: 'Which structure controls what enters and leaves a cell?',
      o: ['nucleus', 'cell membrane', 'cell wall', 'cytoplasm'],
      e: 'The cell membrane controls entry and exit; the nucleus holds genetic material; the plant cell wall gives support and protection.'
    }
  },
  {
    id: 'bio5', s: 'biology', type: 'mcq', a: 1,
    zh: {
      q: '化学性消化（chemical digestion）指什么？',
      o: ['牙齿咀嚼', '大分子被酶分解为可吸收的小分子', '胃的搅拌', '营养被吸收'],
      e: '化学消化靠酶把淀粉、蛋白质等大分子分解为小分子；咀嚼与搅拌属机械消化。'
    },
    en: {
      q: 'Chemical digestion means:',
      o: ['chewing with the teeth', 'enzymes breaking large molecules into absorbable small ones', 'churning food in the stomach', 'nutrients being absorbed'],
      e: 'Chemical digestion uses enzymes to break large molecules such as starch and protein into small ones; chewing and churning are mechanical.'
    }
  },
  {
    id: 'bio6', s: 'biology', type: 'mcq', a: 1,
    zh: {
      q: 'CIE 指令词 "Describe" 要求你？',
      o: ['解释原因', '说「是什么」与数据趋势，不说原因', '提出新观点', '计算数值'],
      e: 'Describe = 说是什么 + 数据趋势；Explain = 说为什么，用 because。混用是常见失分点。'
    },
    en: {
      q: 'The CIE command word “Describe” asks you to:',
      o: ['explain the reasons', 'say what happens and the trend in the data, without reasons', 'suggest a new idea', 'calculate a value'],
      e: 'Describe = what + trend; Explain = why, using “because”. Confusing the two is a common lost-mark error.'
    }
  },
  {
    id: 'bio7', s: 'biology', type: 'input', ans: ['400', '400x'],
    zh: { q: '显微镜目镜 ×10、物镜 ×40，总放大倍数是？', e: '总放大倍数 = 目镜 × 物镜 = 10 × 40 = 400 倍。' },
    en: { q: 'An eyepiece of ×10 is used with an objective of ×40. What is the total magnification?', e: 'Total magnification = eyepiece × objective = 10 × 40 = 400×.' }
  },

  /* ================= 经济 ================= */
  {
    id: 'eco1', s: 'economics', type: 'mcq', a: 1,
    zh: {
      q: '学生周六选择学经济而不是和朋友踢球，机会成本是？',
      o: ['学习经济', '踢球', '两者之和', '没有机会成本'],
      e: '机会成本是被放弃的次优选择，即踢球。「建 5 所医院而非 10 所学校」则机会成本是 10 所学校。'
    },
    en: {
      q: 'A student studies Economics on Saturday instead of playing football. The opportunity cost is:',
      o: ['studying Economics', 'playing football', 'both together', 'there is none'],
      e: 'Opportunity cost is the next-best alternative forgone — football. Likewise, building 5 hospitals instead of 10 schools costs the 10 schools.'
    }
  },
  {
    id: 'eco2', s: 'economics', type: 'input', ans: ['-0.5', '−0.5'],
    zh: { q: '价格由 $10 升到 $12，销量由 1000 降到 900，求 PED（保留一位小数）。', e: '%ΔQ = −10%，%ΔP = +20%，PED = −0.5，绝对值 < 1 为缺乏弹性。' },
    en: { q: 'Price rises from $10 to $12 and quantity demanded falls from 1000 to 900. Calculate PED.', e: '%ΔQ = −10%, %ΔP = +20%, so PED = −0.5; |PED| < 1 means price-inelastic.' }
  },
  {
    id: 'eco3', s: 'economics', type: 'input', ans: ['0.8'],
    zh: { q: '价格由 $400 升到 $500，供给量由 10000 升到 12000，求 PES。', e: '%ΔQs = 20%，%ΔP = 25%，PES = 0.8，缺乏弹性；短期供给通常比长期更缺乏弹性。' },
    en: { q: 'Price rises from $400 to $500 and quantity supplied rises from 10,000 to 12,000. Calculate PES.', e: '%ΔQs = 20%, %ΔP = 25%, so PES = 0.8 (inelastic); short-run supply is usually less elastic than long-run.' }
  },
  {
    id: 'eco4', s: 'economics', type: 'input', ans: ['10', '10%'],
    zh: { q: '某商品 YED = +2.0，消费者收入上升 5%，需求量变化百分之几？', e: '%ΔQ = YED × %Δ收入 = 2.0 × 5% = +10%，属奢侈品。' },
    en: { q: 'A good has YED = +2.0 and income rises by 5%. By what percentage does demand change?', e: '%ΔQ = YED × %Δincome = 2.0 × 5% = +10%; YED > 1 indicates a luxury good.' }
  },
  {
    id: 'eco5', s: 'economics', type: 'mcq', a: 1,
    zh: {
      q: '生产可能性曲线（PPC）上的点表示？',
      o: ['资源未充分利用', '资源充分利用且有效率', '当前不可达到的产出', '经济衰退'],
      e: '曲线上 = 充分利用；曲线内 = 资源闲置；曲线外 = 当前不可达；曲线外移 = 经济增长。'
    },
    en: {
      q: 'A point on a production possibility curve represents:',
      o: ['resources not fully used', 'resources fully and efficiently used', 'output that is unattainable', 'an economic recession'],
      e: 'On the curve = full efficient use; inside = idle resources; outside = unattainable; an outward shift = growth.'
    }
  },
  {
    id: 'eco6', s: 'economics', type: 'mcq', a: 0,
    zh: {
      q: '需求富有弹性（PED > 1）时，降价会使总收入？',
      o: ['增加', '减少', '不变', '无法判断'],
      e: '弹性需求下降价，销量的百分比增幅大于价格的百分比降幅，总收入增加。例：$10×1000 = $10000 降到 $8×1400 = $11200。'  
    },
    en: {
      q: 'When demand is price-elastic (PED > 1), a price cut will make total revenue:',
      o: ['rise', 'fall', 'stay the same', 'indeterminate'],
      e: 'With elastic demand, the percentage rise in quantity exceeds the percentage fall in price, so total revenue rises; the reverse holds for inelastic demand.'
    }
  },
  {
    id: 'eco7', s: 'economics', type: 'mcq', a: 2,
    zh: {
      q: '市场出现超额供给（excess supply）时，价格通常如何调整？',
      o: ['上升，直到需求等于零', '不变，由政府定价', '下降，直到回到均衡', '先升后降，最终高于原均衡'],
      e: '超额供给 → 卖方降价 → 价格下降 → 需求量增、供给量减，回到均衡。'
    },
    en: {
      q: 'When there is excess supply in a market, the price normally:',
      o: ['rises until demand is zero', 'stays fixed by government', 'falls until equilibrium is restored', 'rises then falls to above the original equilibrium'],
      e: 'Excess supply pushes sellers to cut prices; as price falls, demand rises and supply falls until equilibrium returns.'
    }
  },

  /* ================= 历史 ================= */
  {
    id: 'his1', s: 'history', type: 'mcq', a: 2,
    zh: {
      q: '「移除 Broad Street 水泵把手」这一疾病防治经典案例与谁有关？',
      o: ['Nightingale', 'Chadwick', 'John Snow', 'Simpson'],
      e: 'John Snow 通过移除水泵把手控制霍乱，是 Unit 1 的经典案例。'
    },
    en: {
      q: 'Who is associated with removing the handle of the Broad Street pump to control disease?',
      o: ['Nightingale', 'Chadwick', 'John Snow', 'Simpson'],
      e: 'John Snow removed the Broad Street pump handle to control cholera — a classic Unit 1 case.'
    }
  },
  {
    id: 'his2', s: 'history', type: 'mcq', a: 1,
    zh: {
      q: 'Lister 与 Pasteur 活跃于哪个时期？',
      o: ['1848 年以前', '1860–1875', '1905–1920', '1920–1948'],
      e: 'Unit 2 发现与发展（1860–1875）：Lister 外科消毒、Pasteur 细菌理论。'
    },
    en: {
      q: 'In which period were Lister and Pasteur active?',
      o: ['before 1848', '1860–1875', '1905–1920', '1920–1948'],
      e: 'Unit 2, discovery and development (1860–1875): Lister’s antiseptic surgery, Pasteur’s germ theory.'
    }
  },
  {
    id: 'his3', s: 'history', type: 'mcq', a: 3,
    zh: {
      q: 'NHS（国民保健署）建立属于哪个单元？',
      o: ['Unit 1', 'Unit 2', 'Unit 4', 'Unit 5'],
      e: 'Unit 5（1920–1948）：战时需求扩大就业，战后工党政府推行福利改革，1948 年建立 NHS。'
    },
    en: {
      q: 'The founding of the NHS belongs to which unit?',
      o: ['Unit 1', 'Unit 2', 'Unit 4', 'Unit 5'],
      e: 'Unit 5 (1920–1948): wartime demand, then post-war Labour welfare reform and the NHS in 1948.'
    }
  },
  {
    id: 'his4', s: 'history', type: 'mcq', a: 1,
    zh: {
      q: '1906–1911 年自由党改革的主要影响是？',
      o: ['减少政府介入', '扩大政府介入，并使女性获得展示专业能力的机会', '废除 NHS', '停止医学研究'],
      e: 'Unit 4：自由党改革扩大政府介入（覆盖面仍有限），也给了女性展示专业能力的机会。'
    },
    en: {
      q: 'The main impact of the Liberal reforms of 1906–1911 was:',
      o: ['less government involvement', 'greater government involvement and new chances for women to show professional ability', 'the abolition of the NHS', 'an end to medical research'],
      e: 'Unit 4: the reforms widened government involvement (though limited) and let women demonstrate professional ability.'
    }
  },
  {
    id: 'his5', s: 'history', type: 'mcq', a: 2,
    zh: {
      q: 'Ehrlich、Koch 与化学疗法属于哪个单元？',
      o: ['Unit 1', 'Unit 2', 'Unit 3', 'Unit 5'],
      e: 'Unit 3（1875–1905）加速变革：Ehrlich、Koch 与化学疗法。'
    },
    en: {
      q: 'Ehrlich, Koch and chemotherapy belong to:',
      o: ['Unit 1', 'Unit 2', 'Unit 3', 'Unit 5'],
      e: 'Unit 3, accelerating change (1875–1905): Ehrlich, Koch and chemotherapy.'
    }
  },
  {
    id: 'his6', s: 'history', type: 'mcq', a: 1,
    zh: {
      q: '(a)「Explain TWO differences」拿满 6 分的做法是？',
      o: ['只列出两处不同', '每处「指出 + 解释」两层', '写成一篇作文', '抄题干'],
      e: '每处不同要指出并解释，只列事实通常每点 1 分；两处各两层才是 6 分。'
    },
    en: {
      q: 'To gain all 6 marks on “Explain TWO differences”, you should:',
      o: ['list two differences only', 'give two layers for each: identify, then explain', 'write an essay', 'copy the question'],
      e: 'For each difference, identify it and explain it; bare facts usually earn 1 mark per point.'
    }
  },
  {
    id: 'his7', s: 'history', type: 'mcq', a: 2,
    zh: {
      q: '(c) extended judgement 作文的核心要求是？',
      o: ['尽可能罗列史实', '只写一个角度', '有论点、有证据、有评价', '按时间顺序叙述'],
      e: 'extended judgement 要求提出可论证的判断，用证据支撑，并作出评价，而不是堆砌史实。'
    },
    en: {
      q: 'The core requirement of an “extended judgement” essay is:',
      o: ['listing as many facts as possible', 'arguing one side only', 'a thesis, evidence and an evaluation', 'narrating events in order'],
      e: 'Extended judgement means an arguable thesis supported by evidence and an evaluation — not a pile of facts.'
    }
  },

  /* ================= 中文人文 ================= */
  {
    id: 'chu1', s: 'chumanities', type: 'mcq', a: 1,
    zh: {
      q: '楔形文字属于哪个区域文明？',
      o: ['古希腊', '两河流域', '黄河流域', '阿拉伯半岛'],
      e: '文明成果配对：楔形文字—两河流域，《荷马史诗》—古希腊，四羊方尊—黄河流域，《天方夜谭》—阿拉伯半岛。'
    },
    en: {
      q: 'Cuneiform belongs to which regional civilisation?',
      o: ['Ancient Greece', 'Mesopotamia', 'the Yellow River valley', 'the Arabian Peninsula'],
      e: 'Pairs: cuneiform–Mesopotamia, Homer’s epics–Greece, Four-Sheep Square Vessel–Yellow River, One Thousand and One Nights–Arabia.'
    }
  },
  {
    id: 'chu2', s: 'chumanities', type: 'mcq', a: 2,
    zh: {
      q: '文艺复兴最先兴起于哪个国家？',
      o: ['英国', '法国', '意大利', '德国'],
      e: '文艺复兴兴起于意大利，核心是人文主义，代表人物但丁（《神曲》）、莎士比亚。'
    },
    en: {
      q: 'The Renaissance first arose in:',
      o: ['England', 'France', 'Italy', 'Germany'],
      e: 'It began in Italy with humanism at its core; key figures include Dante (Divine Comedy) and Shakespeare.'
    }
  },
  {
    id: 'chu3', s: 'chumanities', type: 'mcq', a: 1,
    zh: {
      q: '亚历山大东征的历史作用主要是？',
      o: ['统一了中国', '建立地跨欧亚非的帝国，促进东西方交流', '建立了罗马帝国', '开辟了新航路'],
      e: '亚历山大东征建立地跨欧亚非的帝国，推动东西方文化交流；起点是马其顿王国。'
    },
    en: {
      q: 'The main historical significance of Alexander’s campaigns was:',
      o: ['unifying China', 'building an empire across Europe, Asia and Africa and promoting East–West exchange', 'founding the Roman Empire', 'opening new sea routes'],
      e: 'Alexander created an empire spanning three continents and promoted cultural exchange, starting from Macedon.'
    }
  },
  {
    id: 'chu4', s: 'chumanities', type: 'mcq', a: 1,
    zh: {
      q: '日本核污水排放后，洋流最先可能影响哪个地区？',
      o: ['欧洲西部', '美国西部沿海', '南美洲东岸', '北极'],
      e: '北太平洋洋流（日本暖流→北太平洋暖流）把污染物带向北美西海岸。'
    },
    en: {
      q: 'After Japan released treated wastewater, which area would currents affect first?',
      o: ['western Europe', 'the west coast of the USA', 'the east coast of South America', 'the Arctic'],
      e: 'North Pacific currents (Japan Current → North Pacific Current) carry pollutants towards the west coast of North America.'
    }
  },
  {
    id: 'chu5', s: 'chumanities', type: 'mcq', a: 3,
    zh: {
      q: '下列哪一项与风暴潮的形成无关？',
      o: ['喇叭口海岸', '台风多发', '地势低平', '地震'],
      e: '风暴潮由强风与低气压引起，喇叭口海岸与低平地势会加剧；地震引发的是海啸。'
    },
    en: {
      q: 'Which is NOT related to the formation of a storm surge?',
      o: ['a funnel-shaped coast', 'frequent typhoons', 'low flat land', 'earthquakes'],
      e: 'Storm surges come from strong winds and low pressure, worsened by funnel coasts and low land; earthquakes cause tsunamis.'
    }
  },
  {
    id: 'chu6', s: 'chumanities', type: 'mcq', a: 1,
    zh: {
      q: '喀斯特溶洞与石钟乳的形成，主要与哪种岩石和过程有关？',
      o: ['花岗岩、风化', '石灰岩 CaCO₃、流水溶蚀', '砂岩、沉积', '玄武岩、火山'],
      e: '石灰岩被含 CO₂ 的水溶蚀成溶洞；Ca(HCO₃)₂ 分解沉积形成石钟乳与石笋。'
    },
    en: {
      q: 'Karst caves and stalactites form mainly through which rock and process?',
      o: ['granite and weathering', 'limestone (CaCO₃) and dissolution by water', 'sandstone and deposition', 'basalt and volcanism'],
      e: 'Water containing CO₂ dissolves limestone to form caves; depositing Ca(HCO₃)₂ builds stalactites and stalagmites.'
    }
  },
  {
    id: 'chu7', s: 'chumanities', type: 'mcq', a: 1,
    zh: {
      q: '中文人文 PP2 的考试形式是？',
      o: ['闭卷 60 分钟 100 分', '开卷 60 分钟 100 分', '闭卷 90 分钟', '开卷 120 分钟'],
      e: '开卷、60 分钟、100 分、4 道综合题；地理 50 分 + 历史 50 分。'
    },
    en: {
      q: 'What is the format of the Chinese Humanities PP2 exam?',
      o: ['closed book, 60 min, 100 marks', 'open book, 60 min, 100 marks', 'closed book, 90 min', 'open book, 120 min'],
      e: 'Open book, 60 minutes, 100 marks, four integrated questions; Geography 50 + History 50.'
    }
  },

  /* ================= 戏剧 ================= */
  {
    id: 'the1', s: 'theatre', type: 'mcq', a: 1,
    zh: {
      q: 'Articulation（吐字）指什么？',
      o: ['手势动作', '咬字与发音的清晰度', '舞台走位', '灯光效果'],
      e: 'Articulation = 吐字清晰度。《The Sunshine Boys》中 Willie 含糊不清与 Al 字正腔圆是典型对比。'
    },
    en: {
      q: 'What does articulation mean in performance?',
      o: ['hand gestures', 'clarity of speech and pronunciation', 'stage blocking', 'lighting effects'],
      e: 'Articulation is clarity of speech; Willie’s mumbling versus Al’s crisp delivery is the standard contrast in The Sunshine Boys.'
    }
  },
  {
    id: 'the2', s: 'theatre', type: 'mcq', a: 2,
    zh: {
      q: '高分句式「What I would do + when + what the audience gets」中最后一部分强调？',
      o: ['我要做什么', '何时发生', '观众获得什么效果', '剧本原文'],
      e: '每个舞台动作都要连到观众效果；只写「我要做什么」而不写效果，通常上不了高档。'
    },
    en: {
      q: 'In “what I would do + when + what the audience gets”, the last element stresses:',
      o: ['what I would do', 'when it happens', 'the effect on the audience', 'the original script'],
      e: 'Every staging choice must be linked to audience effect; describing actions without effect rarely reaches the top band.'
    }
  },
  {
    id: 'the3', s: 'theatre', type: 'mcq', a: 1,
    zh: {
      q: '戏剧 Section A 的 [5] 与 [10] 分题按什么方式评分？',
      o: ['逐点给分', 'best-fit 等级（最佳匹配）', '只判对错', '按字数'],
      e: '两档题都用 best-fit level descriptors，不是逐点累计；因此论证的完整度比点数量更重要。'
    },
    en: {
      q: 'How are [5]- and [10]-mark questions in Theatre Section A marked?',
      o: ['point by point', 'best-fit levels', 'right or wrong only', 'by word count'],
      e: 'Both use best-fit level descriptors rather than accumulating points, so the coherence of the argument matters more than the number of points.'
    }
  },
  {
    id: 'the4', s: 'theatre', type: 'mcq', a: 1,
    zh: {
      q: 'Gesture（手势）属于哪一类舞台手段？',
      o: ['声音手段', '身体/动作手段', '布景', '灯光音效'],
      e: '手势属身体/动作手段；Willie 用纸戳电视与 Al 竖起一根手指是典型例子。'
    },
    en: {
      q: 'Gesture belongs to which category of stage means?',
      o: ['vocal means', 'bodily / movement means', 'set design', 'lighting and sound'],
      e: 'Gesture is a bodily means; Willie poking the TV with paper versus Al raising one finger is the usual example.'
    }
  },
  {
    id: 'the5', s: 'theatre', type: 'mcq', a: 1,
    zh: {
      q: '下列哪种表述最可能拿低分？',
      o: ['用到 pace / tone 等精确术语', '「他演得很好」', '引用具体选段', '描述观众效果'],
      e: '笼统评价没有分析价值，要用 articulation / gesture / pace / tone 这类可验证的术语。'
    },
    en: {
      q: 'Which comment is most likely to score low?',
      o: ['using precise terms such as pace and tone', '“he acts well”', 'referring to a specific extract', 'describing the audience effect'],
      e: 'Vague praise carries no analysis; use verifiable terms such as articulation, gesture, pace and tone.'
    }
  },
  {
    id: 'the6', s: 'theatre', type: 'mcq', a: 1,
    zh: {
      q: '考试委员会要求学生先掌握几种声音分类？',
      o: ['两种', '三种', '四种', '五种'],
      e: '委员会列出三种声音类型，先掌握分类，再用精确词汇描述角色声音特点。'
    },
    en: {
      q: 'How many categories of voice does the exam board ask students to master first?',
      o: ['two', 'three', 'four', 'five'],
      e: 'The board lists three voice types; master the categories first, then describe a character’s voice precisely.'
    }
  },

  /* ================= 中文一语 ================= */
  {
    id: 'chi1', s: 'chinese1', type: 'mcq', a: 1,
    zh: {
      q: '中文一语（0509）卷一的时长与总分是？',
      o: ['90 分钟 / 50 分', '120 分钟 / 60 分', '120 分钟 / 100 分', '150 分钟 / 60 分'],
      e: '卷一 2 小时 / 60 分：语言运用 23 + 指导式写作 25 + 文言文 12，不得使用字典。'
    },
    en: {
      q: 'What are the duration and total marks of Chinese First Language (0509) Paper 1?',
      o: ['90 min / 50 marks', '120 min / 60 marks', '120 min / 100 marks', '150 min / 60 marks'],
      e: 'Paper 1: 2 hours / 60 marks — language 23 + guided writing 25 + classical Chinese 12; no dictionary.'
    }
  },
  {
    id: 'chi2', s: 'chinese1', type: 'mcq', a: 1,
    zh: {
      q: '指导式写作的字数要求是？',
      o: ['150–200 字', '250–350 字', '400–500 字', '600 字以上'],
      e: '基于两篇主题相关的非小说文章，写 250–350 字论述性邮件/信/文章；内容 15 分 + 写作质量 10 分，两篇信息都要用。'
    },
    en: {
      q: 'What is the word limit for guided writing?',
      o: ['150–200 characters', '250–350 characters', '400–500 characters', 'over 600 characters'],
      e: 'Write 250–350 characters of argumentative email/letter/article based on two related non-fiction texts; content 15 + writing quality 10, using both texts.'
    }
  },
  {
    id: 'chi3', s: 'chinese1', type: 'mcq', a: 1,
    zh: {
      q: '日记的第一行应写什么？',
      o: ['标题', '日期、星期、天气、地点', '称呼', '落款'],
      e: '日记首行：XXXX 年 X 月 X 日 星期 X 天气 X 地点；另起一行写正文，按事情或空间顺序。'
    },
    en: {
      q: 'What should the first line of a diary entry contain?',
      o: ['a title', 'date, weekday, weather and place', 'a salutation', 'a sign-off'],
      e: 'First line: year, month, day, weekday, weather, place; start the body on a new line.'
    }
  },
  {
    id: 'chi4', s: 'chinese1', type: 'mcq', a: 1,
    zh: {
      q: '关于演讲稿格式，正确的是？',
      o: ['必须写标题', '标题可有可无，但开头结尾套话必须有', '不需要结尾', '不需要称呼'],
      e: '演讲稿标题可有可无，但开头（尊敬的各位……今天想和大家谈谈……）与结尾（感谢各位的到来……）套话必须有。'
    },
    en: {
      q: 'Which statement about the format of a speech is correct?',
      o: ['a title is compulsory', 'the title is optional, but the set opening and closing are essential', 'no ending is needed', 'no salutation is needed'],
      e: 'The title is optional, but the standard opening and closing are essential to signal the genre.'
    }
  },
  {
    id: 'chi5', s: 'chinese1', type: 'mcq', a: 1,
    zh: {
      q: '文言文固定句式「安所」的意思是？',
      o: ['为什么', '什么地方', '怎么办', '难道'],
      e: '「安」为疑问代词，「安所」表处所，译为「什么地方」。例：将军当安所归乎？'
    },
    en: {
      q: 'In classical Chinese, the fixed pattern 安所 means:',
      o: ['why', 'what place / where', 'what to do', 'could it be that'],
      e: '安 is an interrogative pronoun and 安所 asks about place — “where”. Example: 将军当安所归乎？'
    }
  },
  {
    id: 'chi6', s: 'chinese1', type: 'mcq', a: 1,
    zh: {
      q: '「不亦……乎」这一固定句式表示？',
      o: ['疑问', '反问，译为「不是……吗」', '感叹', '比较'],
      e: '「不亦……乎」表反问，译「不是……吗」。例：有朋自远方来，不亦乐乎？'
    },
    en: {
      q: 'The pattern 不亦……乎 expresses:',
      o: ['a plain question', 'a rhetorical question, “is it not …?”', 'an exclamation', 'a comparison'],
      e: 'It is rhetorical: “is it not …?”. Example: 有朋自远方来，不亦乐乎？'
    }
  },
  {
    id: 'chi7', s: 'chinese1', type: 'mcq', a: 1,
    zh: {
      q: '「一鼓作气，再而衰，三而竭」中省略的主要成分是？',
      o: ['主语', '谓语「鼓」', '宾语', '介词'],
      e: '「再而衰」「三而竭」省略谓语「鼓」：第二次击鼓士气衰弱，第三次击鼓士气枯竭。'
    },
    en: {
      q: 'In 一鼓作气，再而衰，三而竭, which element is mainly omitted?',
      o: ['the subject', 'the verb 鼓 (to drum)', 'the object', 'a preposition'],
      e: '再而衰 and 三而竭 omit the verb 鼓: at the second drumbeat morale weakens, at the third it is spent.'
    }
  }
];

  /* ===== pack-questions.js ===== */
// 校内 Revision Pack 抽取的真题/真题型练习（来源：G9 English / Economics PP2 Revision Pack）
// 与 questions.js 里的原创题分开存放，便于单独更新
window.BANK = window.BANK.concat([

  /* ========== 英语 0500：The Harbour Market（Pack p.6 原文 + Q1 原题） ========== */
  {
    id: 'pkg_eng_a', s: 'english', p: 'pC', type: 'write', min: 10, max: 30, src: '校内 Pack · 英语 p.6',
    zh: {
      q: 'Q1(a) 根据第 1 段，给出两个说明这个市场「很早就开始」的细节。[2]',
      e: '参考答案（任两点）：\n1. 早上六点时市场「已经醒了」（is already awake）。\n2. 渔民已经在卸还带着海水的箱子。\n3. 摊位已经摆好——绷紧的防水布、堆起的箱子、靠在柠檬旁的手写招牌。\n注意 [2] 表示两个不同的要点，写两个、别重复同一个意思。',
      rubric: ['两个要点各不同', '都来自第 1 段', '不必解释，只需指出']
    },
    en: {
      q: 'Q1(a) According to paragraph 1, give two details that show the market starts early. [2]',
      e: 'Accept any two:\n1. At six in the morning it is “already awake”.\n2. Fishermen are already unloading crates still slick with seawater.\n3. Stalls are already up — tarpaulins snapped taut, boxes stacked, handwritten signs propped against lemons.\n[2] means two separate ideas; write two, do not repeat one.',
      rubric: ['Two distinct points', 'Both from paragraph 1', 'Identify only, no explanation needed']
    }
  },
  {
    id: 'pkg_eng_b', s: 'english', p: 'pC', type: 'write', min: 10, max: 30, src: '校内 Pack · 英语 p.6',
    zh: {
      q: 'Q1(b)(i) 用你自己的话解释「a riot of colour」在这里的意思。[2]',
      e: '参考答案：\nriot 本义是「喧闹、失控」，这里指颜色多得杂乱、扑面而来，几乎让人招架不住——红椒、银鱼、黄芒果、剥落的蓝漆挤在一起。\n写「很多颜色」只能得 1 分；要带出「多到失控/炫目」这一层才是 2 分。\n答题公式：字面义 → 语境义（多而杂、抢眼）→ 读者的感受（热闹、鲜活）。',
      rubric: ['抓住了「多」+「杂乱/炫目」两层', '用自己的话，不是抄原文', '没有写成字典释义']
    },
    en: {
      q: 'Q1(b)(i) Use your own words to explain what the text means by “a riot of colour”. [2]',
      e: '“Riot” literally means disorder or a violent disturbance; here it means colour so abundant and uncontrolled that it almost overwhelms the eye — red peppers, silver fish, yellow mangoes and peeling blue paint crowding together.\n“Lots of colours” earns 1; you need the sense of excess and visual assault for 2.\nFrame: literal → in context (crowded, glaring) → effect on the reader (vital, alive).',
      rubric: ['Captures “many” and “uncontrolled / glaring”', 'In your own words', 'Not a dictionary definition']
    }
  },
  {
    id: 'pkg_eng_c', s: 'english', p: 'pC', type: 'write', min: 10, max: 30, src: '校内 Pack · 英语 p.6',
    zh: {
      q: 'Q1(b)(ii) 解释「the market begins to thin」的意思。[2]',
      e: '参考答案：thin 指人慢慢变少、摊位一个个收掉，市场由拥挤变得空荡。\n两层：①人/摊位数量减少；②原因是潮水转向、市场自然收市。\n不要译成「变瘦」。',
      rubric: ['写出「人/摊位减少」', '点出是逐渐、自然发生的', '不是字面「变瘦」']
    },
    en: {
      q: 'Q1(b)(ii) Explain what “the market begins to thin” means. [2]',
      e: '“Thin” means the crowd and the stalls gradually become fewer, so the market empties. Two layers: ① the number of people and stalls falls; ② it happens because the tide turns and the market closes naturally.\nDo not translate it as “becomes thin / skinny”.',
      rubric: ['Says people and stalls decrease', 'Conveys “gradually, naturally”', 'Not the literal “skinny”']
    }
  },
  {
    id: 'pkg_eng_d', s: 'english', p: 'pC', type: 'write', min: 15, max: 40, src: '校内 Pack · 英语 p.6',
    zh: {
      q: 'Q1(c) 重读第 2 段。给出这个市场与超市不同的两个地方。[2]',
      e: '参考答案（任两点）：\n1. 什么都不遮掩——鱼贩会直说鱼离水多久，卖香料的让你先尝再买；超市里东西都包在塑料里。\n2. 没有排队、没有客套，直接上前问、直接得到回答；超市安静、按流程走。\n3. 价格可以被高高兴兴地讨价还价；超市价格是固定的。',
      rubric: ['两个不同点', '都出自第 2 段', '最好点出与超市的对比']
    },
    en: {
      q: 'Q1(c) Reread paragraph 2. Give two ways in which the market differs from a supermarket. [2]',
      e: 'Accept any two:\n1. Nothing is disguised — the fishmonger says how long the fish has been out of the water and you can taste spices before buying; in a supermarket everything is wrapped in plastic.\n2. There is no queue and no ceremony; you step forward, ask and are answered, whereas the supermarket is silent and procedural.\n3. Prices are argued over cheerfully, unlike fixed supermarket prices.',
      rubric: ['Two distinct differences', 'Both from paragraph 2', 'Ideally framed as a contrast with the supermarket']
    }
  },
  {
    id: 'pkg_eng_e', s: 'english', p: 'pC', type: 'write', min: 20, max: 50, src: '校内 Pack · 英语 p.6',
    zh: {
      q: 'Q1(d) 重读第 3 段。作者为什么要细写鱼贩的双手？[3]',
      e: '参考答案：\n1. 用反差造效果：手又宽又裂、指节永远灰着，动作却「惊人地轻巧」——外表的粗糙与手法的精细对照，显出技艺。\n2. 他把鱼用报纸包成整齐的一小包，「仿佛这鱼是什么珍贵的东西」——一个动作写出他对平常物的郑重。\n3. 由此落到本段结论「care is a kind of skill」：作者想让读者看到，认真本身就是一种本领，而不只是态度。\n[3] 分通常要「细节 + 效果 + 与主旨的关系」三层。',
      rubric: ['引用了具体细节（手的样子/包鱼的动作）', '解释了效果（反差、珍视）', '连到「care is a kind of skill」']
    },
    en: {
      q: 'Q1(d) Reread paragraph 3. Why does the writer describe the fishmonger’s hands in detail? [3]',
      e: '1. Contrast: the hands are broad, cracked and permanently grey at the knuckles, yet they move “with startling delicacy” — roughness of appearance against precision of touch reveals skill.\n2. He folds the newspaper into a neat parcel “as if the fish were something precious rather than ordinary” — one action shows respect for an ordinary thing.\n3. This builds to the paragraph’s conclusion, “care is a kind of skill”: the writer wants us to see attentiveness as a competence, not just an attitude.\n[3] usually needs detail + effect + link to the idea.',
      rubric: ['Quotes a specific detail (the hands / the wrapping)', 'Explains the effect (contrast, preciousness)', 'Links to “care is a kind of skill”']
    }
  },
  {
    id: 'pkg_eng_f', s: 'english', p: 'pC', type: 'write', min: 15, max: 40, src: '校内 Pack · 英语 p.6',
    zh: {
      q: 'Q1(e)(i) 解释「the tide keeps its own time」暗示了这个港口什么。[2]',
      e: '参考答案：市场的作息由潮水决定，而不是钟表——开市收市跟着自然节奏走。\n暗示：这里的生活与自然同步，人对时间是顺从的，不是支配的。',
      rubric: ['写出「由潮水而非钟表决定」', '点出与自然同步/人顺从而非支配']
    },
    en: {
      q: 'Q1(e)(i) Explain what “the tide keeps its own time” suggests about the harbour. [2]',
      e: 'The market’s rhythm is set by the tide, not by the clock: it opens and empties with the water. It suggests life here runs in step with nature, and people follow time rather than controlling it.',
      rubric: ['Says the tide, not the clock, sets the rhythm', 'Suggests harmony with nature / people following rather than controlling']
    }
  },
  {
    id: 'pkg_eng_g', s: 'english', p: 'pC', type: 'write', min: 15, max: 40, src: '校内 Pack · 英语 p.6',
    zh: {
      q: 'Q1(e)(ii) 解释「the harbour was holding its breath」暗示了什么。[2]',
      e: '参考答案：把港口拟人化——整个上午市场绷着一股紧张的活力，像屏住呼吸；收市时「呼出一口气」，紧张释放，城市恢复日常的噪音。\n效果：让收市这个平淡的动作有了身体感，也强化了市场与城市两种节奏的对照。',
      rubric: ['点出拟人手法', '解释「屏息—呼气」对应的紧张与释放', '可加分：与城市日常噪音的对照']
    },
    en: {
      q: 'Q1(e)(ii) Explain what “the harbour was holding its breath” suggests. [2]',
      e: 'The harbour is personified: all morning the market holds a tense, alert energy, like held breath. When it closes it “exhales”, the tension is released and the ordinary noise of traffic returns.\nEffect: it gives a plain event a bodily feel and sharpens the contrast between the market’s rhythm and the city’s.',
      rubric: ['Names personification', 'Explains held breath = tension, exhale = release', 'Bonus: contrast with the city’s ordinary noise']
    }
  },
  {
    id: 'pkg_eng_h', s: 'english', p: 'pC', type: 'write', min: 20, max: 50, src: '校内 Pack · 英语 p.6',
    zh: {
      q: 'Q1(f) 重读第 5 段。解释最后一句暗示了作者对市场的什么看法。[3]',
      e: '参考答案：\n1. 他认为市场给的是「稀有的东西」——在一个匆忙、匿名的城市里，有人愿意免费把注意力给你。\n2. 「attention can be given freely, and that it matters」把注意力说成可以被给予、而且值得给予的东西，等于把它当作一种礼物。\n3. 态度是欣赏且带一点珍惜/庆幸，而不是怀旧伤感：他强调的是「仍然存在」，不是「已经消失」。',
      rubric: ['引用或指向最后一句', '解释「注意力=可自由给予的礼物」', '判断出欣赏/珍惜的态度，而非怀念']
    },
    en: {
      q: 'Q1(f) Reread paragraph 5. Explain what the final sentence suggests about the writer’s view of the market. [3]',
      e: '1. The market offers “something rare”: in a hurried, anonymous city, people give you their attention for nothing.\n2. Calling attention something that “can be given freely, and that it matters” treats it as a gift, not a transaction.\n3. The attitude is admiring and slightly grateful rather than nostalgic — he stresses that this still exists, not that it has been lost.',
      rubric: ['Points to the final sentence', 'Explains attention as a freely given gift', 'Judges the attitude as admiring/grateful, not nostalgic']
    }
  },
  {
    id: 'pkg_eng_i', s: 'english', p: 'pD', type: 'write', min: 90, max: 120, src: '校内 Pack · 英语 p.7',
    zh: {
      q: 'Q2(a) 根据 Text B，减少光污染的理由有哪些？用连续写作、尽量用自己的话，不超过 120 词。[15]',
      e: '参考答案要点（分组写，别逐条罗列）：\n1. 野生动物：候鸟靠星导航，天空被照亮后偏航、撞上亮着灯的建筑；夜行动物的捕猎与繁殖节律被打乱；昆虫被灯吸引，食物链受扰。\n2. 人类健康：睡眠由黑暗调节，夜间强光推迟入睡，倒班者和青少年尤其受影响，第二天注意力更差；研究者已把它当公共卫生问题。\n3. 地方与历史：暗夜把地方与地貌、历史连在一起——保留黑夜的村庄仍有相关节庆，孩子自然而然学会星座名；一旦失去就买不回来。\n4. 可行：遮光灯罩、暖色灯泡、合理熄灯即可减少光晕而不牺牲安全。\n评分：内容（覆盖三到四组）＋ 自己的话 ＋ 连续成段 ＋ 不超 120 词。开头第一句直接回答，不要写「有很多理由」。',
      rubric: ['开头直接回答，不是铺垫', '覆盖野生动物/健康/历史三组', '自己的话，无 4 词以上连续照抄', '连续成段且 ≤120 词']
    },
    en: {
      q: 'Q2(a) According to the text, what are the arguments for reducing light pollution? Use continuous writing and your own words as far as possible. No more than 120 words. [15]',
      e: 'Group the points, do not list:\n1. Wildlife — migrating birds navigate by stars, veer off course and exhaust themselves against lit buildings; nocturnal animals’ hunting and mating rhythms are interrupted; insects are drawn to lamps until food chains break.\n2. Human health — sleep is regulated by darkness, and bright light delays it; shift workers and teenagers are worst affected, with poorer concentration the next day. Researchers now call it a public-health issue.\n3. Place and history — a dark sky ties a place to its landscape and past: villages keep festivals built around night, and children learn constellations without being taught. Once lost it cannot be bought back.\n4. It is achievable — shielded fittings, warmer bulbs and curfews cut the glow without making streets unsafe.\nMarking: content (three or four groups) + own words + continuous prose + under 120 words. Open with the answer, not “there are many arguments”.',
      rubric: ['Opens with a direct answer', 'Covers wildlife / health / history', 'Own words, no 4-word copied runs', 'Continuous prose, ≤120 words']
    }
  },
  {
    id: 'pkg_eng_j', s: 'english', p: 'pD', type: 'write', min: 80, max: 150, src: '校内 Pack · 英语 p.7',
    zh: {
      q: 'Q2(b) 评价作者对人工光的态度，并用文中三处细节支持你的判断。[5]',
      e: '参考答案：态度是「担忧而坚决，略带紧迫」，不是怀旧伤感。\n三处细节（要来自不同段落）：\n1. 开头把「minor loss / nostalgia」直接否掉——「It is not.」三个词，短句即判决。\n2. 结尾用类比施压：「我们不会接受一片被砍光树的乡野；我们也不该接受一片被摘掉星星的天空。」——把审美问题抬成道德问题。\n3. 用词的选择：wildlife 的「exhaust themselves」、健康段的「public-health issue rather than an aesthetic one」，都是判断性词汇，不是中性描述。\n写法：先给带程度的态度短语 → 每条「引用→解释→连回态度」→ 末句总括。',
      rubric: ['态度是短语且带程度（不是只写 positive/negative）', '三处细节来自不同段落', '每处都解释而非罗列', '末句有一句总括']
    },
    en: {
      q: 'Q2(b) Assess the writer’s attitude towards artificial light. Use three details from the text to support your answer. [5]',
      e: 'The attitude is concerned and quietly insistent — urgent rather than nostalgic.\nThree details from different paragraphs:\n1. The opening dismisses “a minor loss, a matter of nostalgia” with three words: “It is not.” A short sentence delivers the verdict.\n2. The closing analogy presses the point: “We would not accept a countryside stripped of its trees; we should not accept a sky stripped of its stars.” An aesthetic issue is raised to a moral one.\n3. Diction: birds “exhaust themselves”; light pollution is “a public-health issue rather than an aesthetic one” — evaluative words, not neutral description.\nMethod: name the stance with a degree → quote, explain, link back → one closing sentence.',
      rubric: ['Stance is a phrase with a degree, not just “positive/negative”', 'Three details from different paragraphs', 'Each explained, not listed', 'One closing sentence on the overall stance']
    }
  },

  /* ========== 经济：MCQ Practice 1（Pack p.2–5 原题，答案见官方 mark scheme） ========== */
  {
    id: 'pkg_eco1', s: 'economics', type: 'mcq', a: 2, src: '校内 Pack · 经济 p.2',
    zh: {
      q: '基本经济问题是什么？',
      o: ['如何在全体公民之间平均分配收入', '如何消除发展中国家的贫困', '欲望无限而资源有限', '如何提高所有行业的产量'],
      e: '基本经济问题＝稀缺性：欲望无限、资源有限，因而必须选择。其余三项都是具体政策目标，不是「基本问题」。'
    },
    en: {
      q: 'What is the basic economic problem?',
      o: ['How to distribute income equally among all citizens', 'How to eliminate poverty in developing countries', 'Unlimited wants but limited resources to satisfy them', 'How to increase production in all industries'],
      e: 'The basic economic problem is scarcity: unlimited wants against limited resources, which forces choice. The others are policy aims, not the fundamental problem.'
    }
  },
  {
    id: 'pkg_eco2', s: 'economics', type: 'mcq', a: 3, src: '校内 Pack · 经济 p.2',
    zh: {
      q: '哪一种生产要素的报酬是「租金」（rent）？',
      o: ['资本', '企业家才能', '劳动', '土地'],
      e: '四要素报酬：土地→rent，劳动→wages，资本→interest，企业家才能→profit。'
    },
    en: {
      q: 'Which factor of production is rewarded with rent?',
      o: ['Capital', 'Enterprise', 'Labour', 'Land'],
      e: 'Land earns rent, labour earns wages, capital earns interest, enterprise earns profit.'
    }
  },
  {
    id: 'pkg_eco3', s: 'economics', type: 'mcq', a: 1, src: '校内 Pack · 经济 p.2',
    zh: {
      q: '学生选择周六学经济而不和朋友踢球。这个机会成本是？',
      o: ['学到的经济知识', '和朋友踢球的乐趣', '学习用的教材', '学习所花的时间'],
      e: '机会成本＝被放弃的次优选择带来的收益，即踢球的乐趣。学到的知识是收益，不是成本。'
    },
    en: {
      q: 'A student decides to spend Saturday studying economics instead of playing football with friends. What is the opportunity cost?',
      o: ['The economics knowledge gained', 'The enjoyment of playing football with friends', 'The textbook used for studying', 'The time spent studying'],
      e: 'Opportunity cost is the benefit of the next-best alternative forgone — the enjoyment of football. The knowledge is the benefit gained, not a cost.'
    }
  },
  {
    id: 'pkg_eco4', s: 'economics', type: 'mcq', a: 2, src: '校内 Pack · 经济 p.2',
    zh: {
      q: '图显示某经济体生产汽车与电脑的生产可能性曲线（PPC），点 X 位于曲线内部。点 X 代表？',
      o: ['所有资源都得到有效利用', '已经发生经济增长', '资源未被充分利用或存在失业', '可能的最大产量'],
      e: '曲线内＝资源闲置/低效；曲线上＝充分有效利用；曲线外＝当前不可达；曲线外移＝增长。'
    },
    en: {
      q: 'A PPC for an economy producing cars and computers is shown; point X lies inside the curve. What does X represent?',
      o: ['An efficient use of all resources', 'Economic growth has occurred', 'Resources are underutilised or unemployed', 'The maximum possible production'],
      e: 'Inside = idle or inefficiently used resources; on = full efficient use; outside = unattainable; an outward shift = growth.'
    }
  },
  {
    id: 'pkg_eco5', s: 'economics', type: 'mcq', a: 2, src: '校内 Pack · 经济 p.2',
    zh: {
      q: '价格在配置资源上的关键功能是？',
      o: ['确保所有消费者支付相同金额', '保证所有企业都盈利', '传递稀缺信号并给生产者提供激励', '立刻消除所有市场短缺'],
      e: '价格承担信号（哪里稀缺）、激励（涨价→多生产）和配给（谁买得起）三重功能。'
    },
    en: {
      q: 'What is a key function of prices in allocating resources?',
      o: ['To ensure all consumers pay the same amount', 'To guarantee profits for all businesses', 'To signal scarcity and provide incentives to producers', 'To eliminate all market shortages immediately'],
      e: 'Prices signal scarcity, incentivise producers (higher price → more output) and ration goods.'
    }
  },
  {
    id: 'pkg_eco6', s: 'economics', type: 'mcq', a: 2, src: '校内 Pack · 经济 p.3',
    zh: {
      q: '什么会导致自行车需求增加？',
      o: ['自行车生产成本下降', '自行车价格下降', '汽车汽油价格上涨', '自行车制造商数量增加'],
      e: '汽油涨价使开车变贵，自行车（替代品）需求右移。A 影响供给；B 是沿需求曲线移动（需求量增加），不是需求增加；D 影响供给。'
    },
    en: {
      q: 'What would cause an increase in the demand for bicycles?',
      o: ['A decrease in the cost of producing bicycles', 'A fall in the price of bicycles', 'A rise in the price of petrol for cars', 'An increase in the number of bicycle manufacturers'],
      e: 'Dearer petrol makes driving costlier, so demand for bicycles (a substitute) shifts right. A and D affect supply; B is a movement along the demand curve, not an increase in demand.'
    }
  },
  {
    id: 'pkg_eco7', s: 'economics', type: 'mcq', a: 2, src: '校内 Pack · 经济 p.3',
    zh: {
      q: '什么会使小麦的供给曲线右移？',
      o: ['化肥价格上涨', '恶劣天气导致减产', '引入更高效的新农机', '小麦价格下降'],
      e: '技术改进降低成本→任一价格下供给更多→曲线右移。A、B 使供给减少（左移）；D 是沿曲线的移动。'
    },
    en: {
      q: 'Which factor would cause the supply curve for wheat to shift to the right?',
      o: ['An increase in the price of fertilizer', 'Bad weather reducing crop yields', 'Introduction of new, more efficient farming machinery', 'A decrease in the price of wheat'],
      e: 'Better machinery lowers costs, so more is supplied at every price — a rightward shift. A and B cut supply; D is a movement along the curve.'
    }
  },
  {
    id: 'pkg_eco8', s: 'economics', type: 'mcq', a: 3, src: '校内 Pack · 经济 p.3',
    zh: {
      q: '产品 Y 市场处于均衡。若消费者收入上升且 Y 是正常品，会发生什么？',
      o: ['均衡价格与数量都下降', '价格下降、数量上升', '价格上升、数量下降', '均衡价格与数量都上升'],
      e: '正常品收入上升→需求右移→沿供给曲线上移→价格与数量同升。'
    },
    en: {
      q: 'The market for Product Y is in equilibrium. What will happen if consumer incomes increase and Y is a normal good?',
      o: ['Both equilibrium price and quantity will fall', 'Price will fall and quantity will rise', 'Price will rise and quantity will fall', 'Both equilibrium price and quantity will rise'],
      e: 'Higher income raises demand for a normal good; the demand curve shifts right and both price and quantity rise.'
    }
  },
  {
    id: 'pkg_eco9', s: 'economics', type: 'mcq', a: 2, src: '校内 Pack · 经济 p.3',
    zh: {
      q: '牛奶市场原处均衡，政府把最高限价定在均衡价格之下。结果会是？',
      o: ['牛奶过剩', '均衡价格与数量不变', '牛奶出现超额需求', '牛奶供给增加'],
      e: '最高限价低于均衡价→价格被人为压低→需求量 > 供给量→短缺（超额需求）。注意「最高限价」才会短缺，最低限价才过剩。'
    },
    en: {
      q: 'The government sets a maximum price below the equilibrium price for milk. What will be the result?',
      o: ['A surplus of milk', 'Equilibrium price and quantity remain unchanged', 'Excess demand for milk', 'Supply of milk increases'],
      e: 'A price ceiling below equilibrium holds the price down, so quantity demanded exceeds quantity supplied — a shortage. Surpluses follow minimum prices, not maximum ones.'
    }
  },
  {
    id: 'pkg_eco10', s: 'economics', type: 'mcq', a: 0, src: '校内 Pack · 经济 p.3',
    zh: {
      q: '咖啡价格从 $3 涨到 $4，需求量从每周 500 kg 降到 400 kg。PED 是多少？',
      o: ['0.6', '0.75', '1.2', '1.67'],
      e: '%ΔQ = −100/500 = −20%；%ΔP = +1/3 ≈ +33.3%；PED = 20 ÷ 33.3 ≈ 0.6（取绝对值）。缺乏弹性。'
    },
    en: {
      q: 'The price of coffee rises from $3 to $4 per kg and quantity demanded falls from 500 kg to 400 kg per week. What is the PED?',
      o: ['0.6', '0.75', '1.2', '1.67'],
      e: '%ΔQ = −100/500 = −20%; %ΔP = +1/3 ≈ +33.3%; PED = 20 ÷ 33.3 ≈ 0.6 in absolute terms — inelastic.'
    }
  },
  {
    id: 'pkg_eco11', s: 'economics', type: 'mcq', a: 1, src: '校内 Pack · 经济 p.3',
    zh: {
      q: '某产品 PED = 2.5，说明什么？',
      o: ['需求完全无弹性', '需求富有价格弹性', '需求缺乏价格弹性', '需求为单位弹性'],
      e: '|PED| > 1 即富有弹性：价格变动 1%，需求量变动超过 1%。'
    },
    en: {
      q: 'A product has a PED of 2.5. What does this indicate?',
      o: ['Demand is perfectly inelastic', 'Demand is price elastic', 'Demand is price inelastic', 'Demand is unit elastic'],
      e: '|PED| > 1 means elastic: quantity changes proportionally more than price.'
    }
  },
  {
    id: 'pkg_eco12', s: 'economics', type: 'mcq', a: 3, src: '校内 Pack · 经济 p.4',
    zh: {
      q: '哪种产品的需求最可能是缺乏价格弹性的？',
      o: ['设计师服装', '海外豪华度假', '餐厅用餐', '糖尿病患者的胰岛素'],
      e: '必需品、无替代品、占收入比例小→缺乏弹性。胰岛素三者全占。'
    },
    en: {
      q: 'Which product is most likely to have price-inelastic demand?',
      o: ['Designer clothing', 'Luxury holidays abroad', 'Restaurant meals', 'Insulin for diabetic patients'],
      e: 'Necessities with few substitutes and a small share of income are inelastic — insulin satisfies all three.'
    }
  },
  {
    id: 'pkg_eco13', s: 'economics', type: 'mcq', a: 2, src: '校内 Pack · 经济 p.4',
    zh: {
      q: '某产品售价 $10、月销 1000 件；涨价到 $12 后销量降到 900 件。总收入如何变化？',
      o: ['从 $10,000 降到 $9,000', '从 $10,000 降到 $10,800', '从 $10,000 升到 $10,800', '保持 $10,000 不变'],
      e: '10×1000 = 10,000；12×900 = 10,800，总收入上升。价格涨 20%、数量只降 10%→缺乏弹性→涨价增收。'
    },
    en: {
      q: 'A business sells at $10 and 1,000 units per month; it raises the price to $12 and sales fall to 900 units. What happens to total revenue?',
      o: ['Falls from $10,000 to $9,000', 'Falls from $10,000 to $10,800', 'Rises from $10,000 to $10,800', 'Stays the same at $10,000'],
      e: '10 × 1,000 = 10,000; 12 × 900 = 10,800, so revenue rises. Price +20% against quantity −10% means inelastic demand, so a price rise raises revenue.'
    }
  },
  {
    id: 'pkg_eco14', s: 'economics', type: 'mcq', a: 2, src: '校内 Pack · 经济 p.4',
    zh: {
      q: '商品 A 涨价时，商品 B 的需求也上升。A 与 B 是什么关系？',
      o: ['互补品', '低档品', '替代品', '无关商品'],
      e: '替代品：A 贵了，人们转买 B。互补品则是 A 涨价、B 需求下降（如打印机与墨盒）。'
    },
    en: {
      q: 'When the price of good A rises, demand for good B also rises. What is the relationship between A and B?',
      o: ['Complementary goods', 'Inferior goods', 'Substitute goods', 'Unrelated goods'],
      e: 'Substitutes: as A becomes dearer, buyers switch to B. For complements, a rise in A’s price would reduce demand for B (printers and ink).'
    }
  },
  {
    id: 'pkg_eco15', s: 'economics', type: 'mcq', a: 2, src: '校内 Pack · 经济 p.4',
    zh: {
      q: '供给价格弹性（PES）指什么？',
      o: ['需求对价格变化的反应程度', '需求量对收入变化的反应程度', '供给量对价格变化的反应程度', '供给对消费者口味变化的反应程度'],
      e: 'PES = %Δ供给量 ÷ %Δ价格。A 是 PED，B 是 YED。'
    },
    en: {
      q: 'What is meant by price elasticity of supply (PES)?',
      o: ['The responsiveness of demand to a change in price', 'The responsiveness of quantity demanded to a change in income', 'The responsiveness of quantity supplied to a change in price', 'The responsiveness of supply to a change in consumer tastes'],
      e: 'PES = %Δ quantity supplied ÷ %Δ price. A is PED; B is YED.'
    }
  },
  {
    id: 'pkg_eco16', s: 'economics', type: 'mcq', a: 0, src: '校内 Pack · 经济 p.4',
    zh: {
      q: '农民能在价格上涨时很快增加蔬菜产量（种子发芽快、几周即可收成）。这说明蔬菜的 PES？',
      o: ['很可能富有弹性', '很可能缺乏弹性', '为零', '完全无弹性'],
      e: '生产周期短、可迅速扩产→供给对价格反应大→PES 富有弹性。果树（3–4 年才结果）则相反。'
    },
    en: {
      q: 'A farmer can quickly increase vegetable output when prices rise, because seeds germinate fast and crops mature in weeks. What does this suggest about PES for vegetables?',
      o: ['PES is likely to be elastic', 'PES is likely to be inelastic', 'PES is zero', 'PES is perfectly inelastic'],
      e: 'A short production lag allows rapid expansion, so supply responds strongly — elastic. Fruit trees taking 3–4 years would be the opposite.'
    }
  },
  {
    id: 'pkg_eco17', s: 'economics', type: 'mcq', a: 1, src: '校内 Pack · 经济 p.4',
    zh: {
      q: '智能手机价格从 $400 涨到 $500，月供给量从 10,000 增到 12,000。PES 是多少？',
      o: ['0.5', '0.8', '1.2', '1.6'],
      e: '%ΔQs = 2000/10000 = 20%；%ΔP = 100/400 = 25%；PES = 0.8，缺乏弹性。'
    },
    en: {
      q: 'The price of smartphones rises from $400 to $500 and monthly supply rises from 10,000 to 12,000 units. What is the PES?',
      o: ['0.5', '0.8', '1.2', '1.6'],
      e: '%ΔQs = 2000/10,000 = 20%; %ΔP = 100/400 = 25%; PES = 0.8 — inelastic.'
    }
  },
  {
    id: 'pkg_eco18', s: 'economics', type: 'mcq', a: 1, src: '校内 Pack · 经济 p.5',
    zh: {
      q: '下表是只生产食物与衣物两种产品的生产可能性表：\n食物(吨) 100 / 80 / 60 / 40 / 0\n衣物(单位) 0 / 50 / 90 / 120 / 140\n若经济从生产 80 吨食物转为 60 吨食物，机会成本是？',
      o: ['20 吨食物', '40 单位衣物', '60 吨食物', '90 单位衣物'],
      e: '食物 80→60 时，衣物从 50→90，多生产 40 单位衣物，代价就是这 40 单位衣物（不是减少的食物本身）。'
    },
    en: {
      q: 'A production possibility schedule for an economy producing only food and clothing:\nFood (tons) 100 / 80 / 60 / 40 / 0\nClothing (units) 0 / 50 / 90 / 120 / 140\nIf the economy moves from 80 tons of food to 60 tons, what is the opportunity cost?',
      o: ['20 tons of food', '40 units of clothing', '60 tons of food', '90 units of clothing'],
      e: 'Moving from 80 to 60 tons of food lets clothing rise from 50 to 90 — 40 extra units, which is the opportunity cost.'
    }
  },
  {
    id: 'pkg_eco19', s: 'economics', type: 'mcq', a: 1, src: '校内 Pack · 经济 p.5',
    zh: {
      q: '某经济体的 PPC 向外移动，可能的原因是？',
      o: ['失业增加', '发现新的自然资源', '劳动力减少', '资源被低效使用'],
      e: '只有产能本身增加（新资源、技术进步、劳动力增加）才使 PPC 外移；失业与低效是「曲线内」的问题。'
    },
    en: {
      q: 'An economy’s PPC shifts outward. What could explain this?',
      o: ['An increase in unemployment', 'Discovery of new natural resources', 'A decrease in the labour force', 'Resources being used inefficiently'],
      e: 'Only a rise in productive capacity shifts the PPC out; unemployment and inefficiency are points inside the curve.'
    }
  },
  {
    id: 'pkg_eco20', s: 'economics', type: 'mcq', a: 3, src: '校内 Pack · 经济 p.5',
    zh: {
      q: '某产品 YED = +2.0。消费者收入上升 5%，需求会怎样？',
      o: ['下降 10%', '上升 2.5%', '上升 7%', '上升 10%'],
      e: '%ΔQ = YED × %Δ收入 = 2.0 × 5% = +10%，且为正→正常品（YED>1 为奢侈品）。'
    },
    en: {
      q: 'A product has a YED of +2.0. If consumer incomes rise by 5%, what happens to demand?',
      o: ['Decreases by 10%', 'Increases by 2.5%', 'Increases by 7%', 'Increases by 10%'],
      e: '%ΔQ = YED × %Δincome = 2.0 × 5% = +10%; positive means a normal good, and YED > 1 means a luxury.'
    }
  }
]);

  /* ===== pack2-questions.js ===== */
// 校内 Pack 第二批：数学（Extended 9A4–9B6）与物理（0625）
// 题目按 PDF 原文重新排录，答案依原卷 mark scheme / 题目计算核对
window.BANK = window.BANK.concat([

  /* ================= 数学·扩展（Pack pp.7–14 练习卷） ================= */
  {
    id: 'pkg_mat1', s: 'maths', type: 'input', ans: ['7h18', '7h18min', '7h18m', '7小时18分', '7:18'], src: '校内 Pack · 数学 p.7',
    zh: { q: '一段行程从某日 21:15 开始，次日 04:33 结束。用小时和分钟表示共用了多久。', e: '21:15 → 24:00 是 2 小时 45 分；0:00 → 4:33 是 4 小时 33 分；合计 7 小时 18 分。跨零点要分两段算，这是最常见的失分点。' },
    en: { q: 'A journey starts at 21:15 one day and ends at 04:33 the next day. Calculate the time taken, in hours and minutes.', e: '21:15 → midnight is 2 h 45 min; 00:00 → 04:33 is 4 h 33 min; total 7 h 18 min. Split the crossing of midnight into two parts.' }
  },
  {
    id: 'pkg_mat2', s: 'maths', type: 'input', ans: ['166', '166cm2'], src: '校内 Pack · 数学 p.7',
    zh: { q: '长方体三条棱分别为 7 cm、4 cm、5 cm。求它的总表面积（cm²）。', e: '总表面积 = 2(7×4 + 4×5 + 5×7) = 2(28 + 20 + 35) = 2 × 83 = 166 cm²。三组面各出现两次，漏乘 2 是最常见的错。' },
    en: { q: 'A cuboid has edges 7 cm, 4 cm and 5 cm. Calculate its total surface area in cm².', e: 'Total surface area = 2(7×4 + 4×5 + 5×7) = 2(28 + 20 + 35) = 166 cm². Each pair of faces appears twice — forgetting the factor 2 is the usual slip.' }
  },
  {
    id: 'pkg_mat3', s: 'maths', type: 'input', ans: ['5'], src: '校内 Pack · 数学 p.8',
    zh: { q: '直线 y = 5x + 7 的梯度是多少？', e: '形如 y = mx + c 时，x 的系数就是梯度，m = 5。' },
    en: { q: 'Write down the gradient of the line y = 5x + 7.', e: 'In y = mx + c the coefficient of x is the gradient, so m = 5.' }
  },
  {
    id: 'pkg_mat4', s: 'maths', type: 'input', ans: ['(0,7)', '0,7', '(0,7'], src: '校内 Pack · 数学 p.8',
    zh: { q: '直线 y = 5x + 7 与 y 轴交点的坐标是什么？', e: '令 x = 0，得 y = 7，交点为 (0, 7)。与 y 轴交点看常数项 c。' },
    en: { q: 'Find the coordinates of the point where the line y = 5x + 7 crosses the y-axis.', e: 'Set x = 0: y = 7, so (0, 7). The y-intercept is the constant term c.' }
  },
  {
    id: 'pkg_mat5', s: 'maths', type: 'input', ans: ['8,11,16', '81116', '8;11;16'], src: '校内 Pack · 数学 p.10',
    zh: { q: '数列的第 n 项为 n² + 7。写出它的前三项（用逗号分隔）。', e: 'n = 1, 2, 3 → 1 + 7 = 8，4 + 7 = 11，9 + 7 = 16。注意 n² 是 n 的平方，不是 2n。' },
    en: { q: 'The nth term of a sequence is n² + 7. Write down the first three terms (separated by commas).', e: 'n = 1, 2, 3 gives 1+7 = 8, 4+7 = 11, 9+7 = 16. n² is n squared, not 2n.' }
  },
  {
    id: 'pkg_mat6', s: 'maths', type: 'input', ans: ['-8n+23', '23-8n'], src: '校内 Pack · 数学 p.10',
    zh: { q: '数列的前四项是 15, 7, −1, −9。求它的第 n 项。', e: '相邻项差恒为 −8，故含 −8n；n = 1 时应为 15，−8×1 + 23 = 15，所以第 n 项 = 23 − 8n。' },
    en: { q: 'The first four terms of a sequence are 15, 7, −1, −9. Find the nth term.', e: 'The common difference is −8, so the term contains −8n; at n = 1 we need 15, and −8 + 23 = 15, so the nth term is 23 − 8n.' }
  },
  {
    id: 'pkg_mat7', s: 'maths', type: 'mcq', a: 1, src: '校内 Pack · 数学 p.10',
    zh: {
      q: '“气温升高时，人们吃更多冰淇淋。”这句话描述的是哪种相关关系？',
      o: ['负相关', '正相关', '无相关', '零相关'],
      e: '一个变量增大、另一个也随之增大 → 正相关。注意相关不等于因果，答题时说 positive correlation 即可。'
    },
    en: {
      q: '“As the temperature increases, people eat more ice cream.” What type of correlation does this describe?',
      o: ['negative correlation', 'positive correlation', 'no correlation', 'zero correlation'],
      e: 'Both variables increase together, so the correlation is positive. Correlation is not causation.'
    }
  },
  {
    id: 'pkg_mat8', s: 'maths', type: 'input', ans: ['805'], src: '校内 Pack · 数学 p.10',
    zh: { q: 'Sanjay 存入 $700，单利年利率 2.5%，存 6 年。到期时账户价值是多少（美元）？', e: '单利：700 × (1 + 0.025 × 6) = 700 × 1.15 = 805。单利只对本金计息，不要用乘方。' },
    en: { q: 'Sanjay invests $700 at simple interest of 2.5% per year for 6 years. Calculate the value of his investment at the end of 6 years.', e: 'Simple interest: 700 × (1 + 0.025 × 6) = 700 × 1.15 = 805. Interest is paid on the principal only — do not use powers.' }
  },
  {
    id: 'pkg_mat9', s: 'maths', type: 'input', ans: ['2.3', '2.30'], src: '校内 Pack · 数学 p.10',
    zh: { q: 'Meera 存入 $700，年利率 r% 复利，17 年后价值 $1030.35。求 r（保留 1 位小数）。', e: '700(1 + r/100)^17 = 1030.35 → (1 + r/100)^17 = 1.4720… → 两边开 17 次方：1 + r/100 = 1.0231 → r ≈ 2.3。' },
    en: { q: 'Meera invests $700 at r% compound interest per year. After 17 years the investment is worth $1030.35. Find r to 1 decimal place.', e: '700(1 + r/100)^17 = 1030.35 → (1 + r/100)^17 = 1.4720… → take the 17th root: 1 + r/100 = 1.0231 → r ≈ 2.3.' }
  },
  {
    id: 'pkg_mat10', s: 'maths', type: 'input', ans: ['h7', 'h^7'], src: '校内 Pack · 数学 p.11',
    zh: { q: '化简 h² × h⁵（写成单个幂）。', e: '同底数相乘，指数相加：2 + 5 = 7，得 h⁷。' },
    en: { q: 'Simplify h² × h⁵, giving a single power.', e: 'Multiply powers of the same base by adding indices: 2 + 5 = 7, so h⁷.' }
  },
  {
    id: 'pkg_mat11', s: 'maths', type: 'input', ans: ['x3/343', 'x^3/343', '(x/7)^3', '(x/7)3'], src: '校内 Pack · 数学 p.11',
    zh: { q: '化简 (7/x)⁻³。', e: '负指数先取倒数：(7/x)⁻³ = (x/7)³ = x³/7³ = x³/343。注意是把括号里整个分式取倒数再立方，不是只翻 x。' },
    en: { q: 'Simplify (7/x)⁻³.', e: 'A negative index takes the reciprocal: (7/x)⁻³ = (x/7)³ = x³/343. The whole fraction is inverted and cubed, not just x.' }
  },
  {
    id: 'pkg_mat12', s: 'maths', type: 'input', ans: ['6'], src: '校内 Pack · 数学 p.11',
    zh: { q: '已知 a⁸ ÷ aᵖ = a²，求 p。', e: '同底数相除，指数相减：8 − p = 2，p = 6。' },
    en: { q: 'Given a⁸ ÷ aᵖ = a², find the value of p.', e: 'Divide by subtracting indices: 8 − p = 2, so p = 6.' }
  },
  {
    id: 'pkg_mat13', s: 'maths', type: 'input', ans: ['29.5', '29.53'], src: '校内 Pack · 数学 p.11',
    zh: { q: '半径 4.7 cm 的圆，周长是多少（cm，保留 3 位有效数字）？', e: 'C = 2πr = 2 × π × 4.7 = 29.53 cm ≈ 29.5 cm。注意题目给的是半径，不是直径。' },
    en: { q: 'Calculate the circumference of a circle with radius 4.7 cm (3 significant figures).', e: 'C = 2πr = 2 × π × 4.7 = 29.53 ≈ 29.5 cm. The question gives the radius, not the diameter.' }
  },
  {
    id: 'pkg_mat14', s: 'maths', type: 'input', ans: ['y=-2x-7'], src: '校内 Pack · 数学 p.12',
    zh: { q: 'A(−6, 5)、B(−2, −3)。求过 A、B 的直线方程，写成 y = mx + c 的形式。', e: 'm = (−3 − 5)/(−2 + 6) = −8/4 = −2；代入 A：5 = −2×(−6) + c → c = −7；故 y = −2x − 7。' },
    en: { q: 'A is (−6, 5) and B is (−2, −3). Find the equation of the straight line through A and B in the form y = mx + c.', e: 'm = (−3 − 5)/(−2 + 6) = −8/4 = −2; substituting A: 5 = 12 + c → c = −7, so y = −2x − 7.' }
  },
  {
    id: 'pkg_mat15', s: 'maths', type: 'input', ans: ['y=0.5x', 'y=x/2', 'y=1/2x', 'y=0.5x+0'], src: '校内 Pack · 数学 p.12',
    zh: { q: '求与上面那条直线垂直、且过原点的直线方程。', e: '垂直则斜率之积为 −1，故新斜率 = 1/2；过原点 c = 0，得 y = ½x。' },
    en: { q: 'Find the equation of the line perpendicular to that line and passing through the origin.', e: 'Perpendicular gradients multiply to −1, so the new gradient is 1/2; through the origin c = 0, giving y = ½x.' }
  },

  /* ================= 物理 0625（Pack pp.6–11 MCQ） ================= */
  {
    id: 'pkg_phy1', s: 'physics', type: 'mcq', a: 3, src: '校内 Pack · 物理 p.6',
    zh: {
      q: '氦气球系在天平上，天平上放 100 g 金属块，读数为 91 g。可以得出哪个结论？',
      o: ['气球对天平施加 0.09 N 的向下力', '氦的质量为 −9 g', '氦的质量为 +9 g', '天平受到的合力向下，为 0.91 N'],
      e: '金属块重 1.0 N，气球向上拉 0.09 N，天平感受到的合力向下 = 0.91 N（g 取 10 N/kg）。质量不可能为负，「−9 g」是常见的误选。'
    },
    en: {
      q: 'A helium balloon is tied to a top-pan balance carrying a 100 g metal block; the reading is 91 g. Which statement can be deduced?',
      o: ['The balloon exerts a downward force of 0.09 N on the balance', 'The helium has a mass of −9 g', 'The helium has a mass of +9 g', 'The resultant downward force on the balance is 0.91 N'],
      e: 'The block weighs 1.0 N and the balloon pulls up 0.09 N, so the resultant downward force on the balance is 0.91 N (g = 10 N/kg). Mass cannot be negative.'
    }
  },
  {
    id: 'pkg_phy2', s: 'physics', type: 'mcq', a: 2, src: '校内 Pack · 物理 p.6',
    zh: {
      q: '某液体体积 0.040 m³、质量 30 000 g。密度是多少？',
      o: ['0.075 kg/m³', '7.5 kg/m³', '750 kg/m³', '7500 kg/m³'],
      e: '先统一单位：30 000 g = 30 kg；ρ = m/V = 30/0.040 = 750 kg/m³。'
    },
    en: {
      q: 'A liquid has volume 0.040 m³ and mass 30 000 g. What is its density?',
      o: ['0.075 kg/m³', '7.5 kg/m³', '750 kg/m³', '7500 kg/m³'],
      e: 'Convert first: 30 000 g = 30 kg; ρ = m/V = 30/0.040 = 750 kg/m³.'
    }
  },
  {
    id: 'pkg_phy3', s: 'physics', type: 'mcq', a: 3, src: '校内 Pack · 物理 p.6',
    zh: {
      q: '4.0 N 的合力作用在 0.50 kg 的物体上，持续 3.0 秒。速度改变多少？',
      o: ['4.0 m/s', '6.0 m/s', '12 m/s', '24 m/s'],
      e: 'a = F/m = 4.0/0.50 = 8 m/s²；Δv = at = 8 × 3.0 = 24 m/s。'
    },
    en: {
      q: 'A resultant force of 4.0 N acts on a 0.50 kg object for 3.0 s. What is the change in velocity?',
      o: ['4.0 m/s', '6.0 m/s', '12 m/s', '24 m/s'],
      e: 'a = F/m = 4.0/0.50 = 8 m/s²; Δv = at = 8 × 3.0 = 24 m/s.'
    }
  },
  {
    id: 'pkg_phy4', s: 'physics', type: 'mcq', a: 0, src: '校内 Pack · 物理 p.6',
    zh: {
      q: '下列哪两个量都是矢量？',
      o: ['加速度和力', '加速度和压强', '密度和力', '密度和压强'],
      e: '矢量有大小也有方向：力、加速度、速度、动量。密度与压强只有大小，是标量。'
    },
    en: {
      q: 'Which quantities are both vectors?',
      o: ['acceleration and force', 'acceleration and pressure', 'density and force', 'density and pressure'],
      e: 'Vectors have magnitude and direction: force, acceleration, velocity, momentum. Density and pressure are scalars.'
    }
  },
  {
    id: 'pkg_phy5', s: 'physics', type: 'mcq', a: 3, src: '校内 Pack · 物理 p.7',
    zh: {
      q: '动量 25 kg m/s 的球正撞墙面，以相同速率反弹，碰撞时间 50 ms。球对墙的平均力是多少？',
      o: ['0.50 N', '1.00 N', '500 N', '1000 N'],
      e: '动量变化 = 25 − (−25) = 50 kg m/s；F = Δp/t = 50/0.050 = 1000 N。反弹方向相反，别漏掉负号。'
    },
    en: {
      q: 'A ball with momentum 25 kg m/s strikes a wall head-on and rebounds at the same speed. The collision lasts 50 ms. What is the average force on the wall?',
      o: ['0.50 N', '1.00 N', '500 N', '1000 N'],
      e: 'Change in momentum = 25 − (−25) = 50 kg m/s; F = Δp/t = 50/0.050 = 1000 N. Reversing direction is what doubles Δp.'
    }
  },
  {
    id: 'pkg_phy6', s: 'physics', type: 'mcq', a: 2, src: '校内 Pack · 物理 p.7',
    zh: {
      q: '哪种装置是把化学能转化为动能的？',
      o: ['交流发电机', '电池手电筒', '汽车发动机', '发条机械钟'],
      e: '汽车发动机燃烧燃料（化学能）→ 推动活塞运动（动能）。电池手电筒是化学能→电能→光能。'
    },
    en: {
      q: 'Which device converts chemical energy into kinetic energy?',
      o: ['an a.c. generator', 'a battery-powered torch', 'a car engine', 'a wind-up mechanical clock'],
      e: 'A car engine burns fuel (chemical) to move the pistons (kinetic). A torch goes chemical → electrical → light.'
    }
  },
  {
    id: 'pkg_phy7', s: 'physics', type: 'mcq', a: 1, src: '校内 Pack · 物理 p.7',
    zh: {
      q: '物体从静止自 12.0 m 高处落下，落到地面时重力势能减少 565 J，忽略摩擦。落地速度为？',
      o: ['4.71 m/s', '15.5 m/s', '47.1 m/s', '240 m/s'],
      e: '由 565 = mg h 得 m ≈ 4.71 kg；再由 565 = ½mv² 得 v = √(2×565/4.71) ≈ 15.5 m/s。也可直接用 v = √(2gh)。'
    },
    en: {
      q: 'An object falls from rest through 12.0 m; its loss of gravitational potential energy is 565 J and friction is negligible. What is its speed on landing?',
      o: ['4.71 m/s', '15.5 m/s', '47.1 m/s', '240 m/s'],
      e: 'From 565 = mgh, m ≈ 4.71 kg; then 565 = ½mv² gives v = √(2 × 565/4.71) ≈ 15.5 m/s.'
    }
  },
  {
    id: 'pkg_phy8', s: 'physics', type: 'mcq', a: 2, src: '校内 Pack · 物理 p.7',
    zh: {
      q: '一个人爬梯子。计算他「有用功率」需要哪两个量？',
      o: ['人的重量和时间', '人的重量和竖直上升距离', '人所做的功和时间', '人所做的功和竖直上升距离'],
      e: 'P = W/t。功率必须涉及时间；重量与距离只能算出功，不能算功率。'
    },
    en: {
      q: 'A man climbs a ladder. Which two quantities are needed to calculate his useful power?',
      o: ['his weight and the time taken only', 'his weight and the vertical distance moved only', 'the work done and the time taken only', 'the work done and the vertical distance moved only'],
      e: 'P = W/t, so time must be involved. Weight and distance give work, not power.'
    }
  },
  {
    id: 'pkg_phy9', s: 'physics', type: 'mcq', a: 0, src: '校内 Pack · 物理 p.8',
    zh: {
      q: '用压力计测气体压强，哪种改变会使液柱高度差 h 变大？',
      o: ['换用密度更小的液体', '换用密度更大的液体', '换用更细的管', '换用更粗的管'],
      e: 'p = ρgh，h = p/(ρg)。压强一定时，液体密度越小，h 越大；管径不影响 h。'
    },
    en: {
      q: 'A manometer measures gas pressure. Which change gives a greater height h?',
      o: ['using a less dense liquid', 'using a more dense liquid', 'using a narrower tube', 'using a wider tube'],
      e: 'p = ρgh, so h = p/(ρg): the less dense the liquid, the greater h. Tube width has no effect.'
    }
  },
  {
    id: 'pkg_phy10', s: 'physics', type: 'mcq', a: 0, src: '校内 Pack · 物理 p.8',
    zh: {
      q: '洗手池出水口用面积 12 cm² 的塞子堵住，水深 0.080 m，水密度 1000 kg/m³。水对塞子的作用力是多少？',
      o: ['0.96 N', '800 N', '9600 N', '80 000 N'],
      e: 'p = ρgh = 1000 × 10 × 0.080 = 800 Pa；F = pA = 800 × 12×10⁻⁴ = 0.96 N。面积必须换算成 m²。'
    },
    en: {
      q: 'A plug of area 12 cm² seals a basin with water 0.080 m deep (density 1000 kg/m³). What is the force of the water on the plug?',
      o: ['0.96 N', '800 N', '9600 N', '80 000 N'],
      e: 'p = ρgh = 1000 × 10 × 0.080 = 800 Pa; F = pA = 800 × 12×10⁻⁴ = 0.96 N. Convert cm² to m².'
    }
  },
  {
    id: 'pkg_phy11', s: 'physics', type: 'mcq', a: 0, src: '校内 Pack · 物理 p.9',
    zh: {
      q: '显微镜下观察到的烟粒做无规则运动，原因是什么？',
      o: ['被空气分子撞击', '密度比空气小', '被对流推动', '从光中获得能量'],
      e: '这是布朗运动：肉眼可见的烟粒被大量不可见的空气分子从各方向不均匀撞击，因而随机移动。'
    },
    en: {
      q: 'Why do smoke particles seen through a microscope move randomly?',
      o: ['They are hit by air molecules', 'They are less dense than air', 'They are moved by convection currents', 'They gain energy from the light'],
      e: 'Brownian motion: the visible particles are struck unevenly by countless invisible air molecules, so their path is random.'
    }
  },
  {
    id: 'pkg_phy12', s: 'physics', type: 'mcq', a: 0, src: '校内 Pack · 物理 p.10',
    zh: {
      q: '两座电塔相距 60 m，工程师却架了 62 m 长的电缆。为什么？',
      o: ['为寒冷天气时的收缩留余量', '让电缆形成斜坡，电子好往下流', '为了降低电流、提高电压', '为了减少电缆周围的磁场'],
      e: '金属遇冷收缩，电缆夏天拉得过紧，冬天会绷断。'
    },
    en: {
      q: 'Two pylons are 60 m apart but the engineer fits a 62 m cable. Why?',
      o: ['to allow for contraction in cold weather', 'to create a slope so electrons flow down', 'to keep the current low and the voltage high', 'to reduce the magnetic field around the cable'],
      e: 'Metals contract when cold; a cable fitted tight in summer would snap in winter.'
    }
  },
  {
    id: 'pkg_phy13', s: 'physics', type: 'mcq', a: 0, src: '校内 Pack · 物理 p.10',
    zh: {
      q: '哪种改变会提高液体温度计的灵敏度？',
      o: ['更细的毛细管', '更粗的毛细管', '球泡外壁更厚', '球泡外壁更薄'],
      e: '同样温升下液体膨胀量固定，管子越细液柱上升越多，读数越灵敏。厚玻璃会减慢响应（那是响应速度，不是灵敏度）。'
    },
    en: {
      q: 'Which change increases the sensitivity of a liquid-in-glass thermometer?',
      o: ['a narrower capillary tube', 'a wider capillary tube', 'thicker glass around the bulb', 'thinner glass around the bulb'],
      e: 'For the same expansion, a narrower tube makes the thread rise further, so small changes are easier to read. Thin glass improves response time, not sensitivity.'
    }
  },
  {
    id: 'pkg_phy14', s: 'physics', type: 'mcq', a: 2, src: '校内 Pack · 物理 p.10',
    zh: {
      q: '质量 800 g、比热容 250 J/(kg °C) 的物体吸收 5300 J 能量。温度升高多少？',
      o: ['0.027 °C', '17 °C', '27 °C', '17 000 °C'],
      e: 'Δθ = E/(mc) = 5300/(0.8 × 250) = 5300/200 = 26.5 ≈ 27 °C。质量要换成 kg。'
    },
    en: {
      q: 'An 800 g object of specific heat capacity 250 J/(kg °C) absorbs 5300 J. What is its temperature rise?',
      o: ['0.027 °C', '17 °C', '27 °C', '17 000 °C'],
      e: 'Δθ = E/(mc) = 5300/(0.8 × 250) = 26.5 ≈ 27 °C. Convert grams to kilograms.'
    }
  },
  {
    id: 'pkg_phy15', s: 'physics', type: 'mcq', a: 1, src: '校内 Pack · 物理 p.10',
    zh: {
      q: '冷天里，发亮的金属棒摸起来比黑色塑料棒更冷。原因是什么？',
      o: ['金属比塑料更善于吸收红外辐射', '金属是比塑料更好的导热体', '金属比塑料更不善于吸收红外辐射', '金属是比塑料更差的导热体'],
      e: '手的热量被迅速导走，所以感觉更冷——关键是导热，不是辐射。两者温度其实相同。'
    },
    en: {
      q: 'On a cold day a shiny metal rod feels colder than a black plastic rod. Why?',
      o: ['metal absorbs infra-red better than plastic', 'metal is a better thermal conductor than plastic', 'metal absorbs infra-red worse than plastic', 'metal is a worse thermal conductor than plastic'],
      e: 'Heat leaves your hand quickly through the metal, so it feels colder. Conduction, not radiation — both are at the same temperature.'
    }
  },
  {
    id: 'pkg_mat16', s: 'maths', type: 'input', ans: ['80.50', '80.5'], src: '校内 Pack · 数学 p.7',
    zh: { q: '计算 √5 × 6²，答案保留 2 位小数。', e: '先算两个因子：√5 ≈ 2.2361，6² = 36；相乘 ≈ 80.4984 → 80.50。保留 2 位小数时末尾的 0 要写出来。' },
    en: { q: 'Work out √5 × 6², giving your answer correct to 2 decimal places.', e: '√5 ≈ 2.2361 and 6² = 36, so the product is ≈ 80.4984 → 80.50. Keep the trailing zero for 2 d.p.' }
  },
  {
    id: 'pkg_mat17', s: 'maths', type: 'input', ans: ['3a(4a2-7)', '3a(4a^2-7)', '3a(4a²-7)'], src: '校内 Pack · 数学 p.9',
    zh: { q: '因式分解：12a³ − 21a。', e: '两项的公因式是 3a：12a³ ÷ 3a = 4a²，21a ÷ 3a = 7，所以结果是 3a(4a² − 7)。「completely」要求把系数和字母的公因式都提出来。' },
    en: { q: 'Factorise completely: 12a³ − 21a.', e: 'The common factor is 3a: 12a³ ÷ 3a = 4a² and 21a ÷ 3a = 7, giving 3a(4a² − 7). “Completely” means taking out the numerical factor as well.' }
  },
  {
    id: 'pkg_mat18', s: 'maths', type: 'input', ans: ['1 5/6', '11/6', '1又5/6', '15/6'], src: '校内 Pack · 数学 p.11',
    zh: { q: '不使用计算器，计算 2⅓ × 11/14，答案写成最简带分数。', e: '带分数先化假分数：2⅓ = 7/3；7/3 × 11/14，14 与 7 约去 7 → 1/3 × 11/2 = 11/6 = 1⅚。答案写成 11/6 也等价，但题目要求带分数。' },
    en: { q: 'Without using a calculator, work out 2⅓ × 11/14, giving your answer as a mixed number in its simplest form.', e: 'Change to an improper fraction: 2⅓ = 7/3. Then 7/3 × 11/14: cancel 7 into 14 to get 1/3 × 11/2 = 11/6 = 1⅚.' }
  },
  {
    id: 'pkg_phy16', s: 'physics', type: 'mcq', a: 3, src: '校内 Pack · 物理 p.9',
    zh: {
      q: '密闭容器中的气体在恒温下被压缩。哪幅图表示压强随体积的变化？（A 过原点的上升直线；B 水平直线；C 随体积增大而上升的曲线；D 随体积增大而下降的曲线）',
      o: ['压强随体积线性增大，过原点', '压强不随体积变化', '压强随体积增大而上升的曲线', '压强随体积增大而下降的曲线'],
      e: '恒温下 pV = 常数，所以 p 与 V 成反比：体积变小，压强变大，图像是向下的曲线（双曲线）。A 是 p ∝ V（升温膨胀的情形），C 是 p 随 V 增大而增大，都不符合。'
    },
    en: {
      q: 'The gas in a sealed container is compressed at constant temperature. Which graph shows how pressure changes with volume? (A: straight line through the origin; B: horizontal line; C: curve rising with volume; D: curve falling with volume)',
      o: ['pressure rises linearly with volume from the origin', 'pressure stays constant', 'pressure rises as volume increases', 'pressure falls as volume increases'],
      e: 'At constant temperature pV = constant, so p is inversely proportional to V: smaller volume, higher pressure — a falling curve. A would mean p ∝ V (expansion while heating) and C rises with volume.'
    }
  },
  {
    id: 'pkg_phy17', s: 'physics', type: 'mcq', a: 1, src: '校内 Pack · 物理 p.11',
    zh: {
      q: '铜棒一端被加热到高温。哪种机制把热能从一端传到另一端？',
      o: ['只有铜离子的晶格振动', '铜离子的晶格振动 + 高能电子沿棒移动', '高能铜离子沿棒移动', '只有高能电子沿棒移动'],
      e: '金属导热靠两者：自由电子快速把能量传走（金属导热快于非金属的主要原因），同时晶格振动逐点传递能量。离子本身固定在晶格上不会宏观移动，所以 C 错。'
    },
    en: {
      q: 'One end of a copper bar is heated to a high temperature. Which mechanism transfers thermal energy to the other end?',
      o: ['the lattice vibrations of copper ions only', 'the lattice vibrations of copper ions and the movement of high energy electrons along the bar', 'the movement of high energy copper ions along the bar', 'the movement of high energy electrons along the bar only'],
      e: 'Conduction in metals uses both: free electrons carry energy quickly (why metals beat non-metals) and lattice vibrations pass energy on. Ions stay fixed in the lattice, so C is impossible.'
    }
  }
]);



  /* ===== revision.js ===== */
// 复习资料：按《G9 PP2 十科专项复习手册》的考纲整理，中英对照
// 结构：REVISION[key] = [ { h:{zh,en}, items:[{zh,en}, ...] }, ... ]
window.REVISION = {

  /* ================= 英语 ================= */
  english: [
    {
      h: { zh: '卷面结构与时间分配', en: 'Paper structure and timing' },
      items: [
        { zh: '一份卷 90 分 / 120 分钟：阅读 40 分约 57 分钟，文学作文 50 分约 50 分钟，留 10 分钟检查。', en: 'One paper, 90 marks / 120 min: reading 40 marks in about 57 min, literature essay 50 in about 50, keep 10 min to check.' },
        { zh: '阅读两篇文本：Q1 读 Text A 做 9 小题，Q2 读 Text B 做总结与态度题。', en: 'Two texts: Q1 on Text A (nine sub-questions), Q2 on Text B (summary and attitude).' },
        { zh: '先读题再读文：题目会指名段落，答案只能来自该段。', en: 'Read the questions first: they name a paragraph, and the answer must come from that paragraph only.' }
      ]
    },
    {
      h: { zh: 'Q1 六类小题的答法', en: 'Six question types in Q1' },
      items: [
        { zh: '找信息（1 分）：抄原句关键词即可，不要整句照搬。', en: 'Finding information (1 mark): quote the key words, not a whole sentence.' },
        { zh: '词义/短语义（1–2 分）：用自己的话解释，答案要能替换原词而不改变句意。', en: 'Word/phrase meaning (1–2 marks): explain in your own words so the replacement keeps the sentence meaning.' },
        { zh: '原因题（2 分）：用 because 引出，通常需要两层——直接原因 + 进一步结果。', en: 'Reasons (2 marks): use “because” and give two layers — the direct cause and its consequence.' },
        { zh: '写作效果题（3 分）：指出手法（比喻/拟人/短句/反复）+ 引用 + 说明给读者的感受。', en: 'Effect of language (3 marks): name the technique, quote it, then say what the reader feels.' },
        { zh: '隐含意义题：从措辞推断作者没说出口的态度，用 “suggests / implies / hints”。', en: 'Implicit meaning: infer unstated attitude from wording, using “suggests / implies / hints”.' },
        { zh: '概括题：一句话回答，不超过题目给的行数，多写不加分还可能扣分。', en: 'Summary lines: one sentence, within the lines given — extra writing earns nothing and can lose marks.' }
      ]
    },
    {
      h: { zh: 'Q2 总结与态度', en: 'Q2 summary and attitude' },
      items: [
        { zh: '总结三处差异：每处一个 bullet，只写差异本身，不写例子。', en: 'Summarise three differences: one bullet each, state the difference only, no examples.' },
        { zh: '评估态度要「命名 + 解释 + 3 个准确细节」，只说 positive/negative 只能拿低分。', en: 'Evaluate attitude by naming it, explaining it and giving three precise details; “positive/negative” alone is low band.' },
        { zh: '态度词进阶：admiring、nostalgic、ambivalent、critical、wry。', en: 'Better attitude words: admiring, nostalgic, ambivalent, critical, wry.' },
        { zh: '字数上限是天花板，不是目标；连续成文，大段照抄零分。', en: 'The word limit is a ceiling, not a target; write continuous prose — copied chunks score zero.' }
      ]
    },
    {
      h: { zh: '文学作文（0475）', en: 'Literature essay (0475)' },
      items: [
        { zh: '四个 AO 要均衡：人物、主题、写作手法、文本间联系，缺一项就掉档。', en: 'Balance all four AOs: character, theme, technique, links between texts — miss one and you drop a band.' },
        { zh: 'PEE 结构：Point → Evidence（不超过一行的短引用）→ Explanation（如何支撑观点）。', en: 'PEE: Point, Evidence (a short quote under a line), Explanation of how it supports the point.' },
        { zh: '指定文本 When We Were Birds：Yejide 与 Darwin 双线交替，Granny Catherine 代表传统权威。', en: 'Set text When We Were Birds: alternating Yejide/Darwin narratives; Granny Catherine guards traditional authority.' },
        { zh: '开头 3 句要给出明确论点，不要复述题目；结尾回到论点并留一句评价。', en: 'Open with a clear thesis in three sentences — don’t restate the question; close by returning to it with a judgement.' }
      ]
    },
    {
      h: { zh: '写作提分清单', en: 'Writing checklist' },
      items: [
        { zh: '描写文：五感至少写三种，加一处比喻；不要只写“很漂亮”。', en: 'Descriptive: use at least three senses and one simile; avoid “it was beautiful”.' },
        { zh: '记叙文：开头直接进入场景，结尾留一个变化（人物或情绪），避免“然后……然后……”。', en: 'Narrative: start inside the scene, end on a change in character or mood; avoid “then… then…”.' },
        { zh: '句式要变化：一句短句单独成段，效果最强。', en: 'Vary sentence length: a one-line short sentence hits hardest.' },
        { zh: '写前 3 分钟列 5 个要点，写完留 2 分钟专查动词时态与拼写。', en: 'Spend 3 min planning five points and 2 min checking tenses and spelling.' }
      ]
    }
  ],

  /* ================= 数学·扩展 ================= */
  maths: [
    {
      h: { zh: '必须背下来的公式', en: 'Formulas you must know' },
      items: [
        { zh: '二次方程求根：x = [−b ± √(b² − 4ac)] / 2a；判别式 b² − 4ac 决定解的个数。', en: 'Quadratic formula: x = [−b ± √(b² − 4ac)] / 2a; the discriminant decides how many roots.' },
        { zh: '勾股定理：a² + b² = c²；三角比 sin = 对/斜，cos = 邻/斜，tan = 对/邻。', en: 'Pythagoras a² + b² = c²; sin = opp/hyp, cos = adj/hyp, tan = opp/adj.' },
        { zh: '正弦定理 a/sinA = b/sinB；余弦定理 a² = b² + c² − 2bc·cosA。', en: 'Sine rule a/sinA = b/sinB; cosine rule a² = b² + c² − 2bc·cosA.' },
        { zh: '圆：周长 2πr，面积 πr²；扇形弧长 = (θ/360)×2πr，面积 = (θ/360)×πr²。', en: 'Circle: C = 2πr, A = πr²; arc = (θ/360)×2πr, sector = (θ/360)×πr².' },
        { zh: '立体：圆柱 V = πr²h；圆锥 V = ⅓πr²h；球 V = 4/3πr³、表面积 4πr²。', en: 'Solids: cylinder V = πr²h; cone V = ⅓πr²h; sphere V = 4/3πr³, surface 4πr².' },
        { zh: '棱锥/圆锥体积 = ⅓ × 底面积 × 高；相似体体积比 = 长度比的立方。', en: 'Pyramid/cone V = ⅓ × base area × height; volume ratio = (length ratio)³.' }
      ]
    },
    {
      h: { zh: '代数与指数', en: 'Algebra and indices' },
      items: [
        { zh: '指数律：aᵐ×aⁿ = aᵐ⁺ⁿ，aᵐ÷aⁿ = aᵐ⁻ⁿ，(aᵐ)ⁿ = aᵐⁿ，a⁰ = 1，a⁻ⁿ = 1/aⁿ。', en: 'Index laws: aᵐ×aⁿ = aᵐ⁺ⁿ, aᵐ÷aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1, a⁻ⁿ = 1/aⁿ.' },
        { zh: '展开 (a ± b)² = a² ± 2ab + b²；平方差 a² − b² = (a + b)(a − b)。', en: '(a ± b)² = a² ± 2ab + b²; difference of squares a² − b² = (a + b)(a − b).' },
        { zh: '配方法：x² + bx = (x + b/2)² − b²/4，用来求顶点或最值。', en: 'Completing the square: x² + bx = (x + b/2)² − b²/4, used for the vertex or extreme value.' },
        { zh: '不等式：两边乘除负数要变号；数轴上空心圈不含端点，实心圈含端点。', en: 'Inequalities: flip the sign when multiplying or dividing by a negative; open circle excludes the end point.' },
        { zh: '代数分数：先因式分解再约分，加减先通分。', en: 'Algebraic fractions: factorise before cancelling; find a common denominator before adding.' }
      ]
    },
    {
      h: { zh: '直线与坐标', en: 'Lines and coordinates' },
      items: [
        { zh: 'y = mx + c：m 是梯度，c 是与 y 轴交点。', en: 'y = mx + c: m is the gradient, c the y-intercept.' },
        { zh: '梯度 m = (y₂ − y₁)/(x₂ − x₁)；垂直两线 m₁×m₂ = −1。', en: 'Gradient m = (y₂ − y₁)/(x₂ − x₁); perpendicular lines satisfy m₁×m₂ = −1.' },
        { zh: '中点 = 两点坐标的平均；两点距离用勾股。', en: 'Midpoint = average of the coordinates; distance comes from Pythagoras.' },
        { zh: '求两线交点：解联立方程；答案带分数时保留分数。', en: 'Intersection: solve simultaneously; keep fractional answers as fractions.' }
      ]
    },
    {
      h: { zh: '数列、利息与百分比', en: 'Sequences, interest and percentages' },
      items: [
        { zh: '等差：第 n 项 = a + (n − 1)d；等比：第 n 项 = a·rⁿ⁻¹。', en: 'Arithmetic: nth term = a + (n − 1)d; geometric: a·rⁿ⁻¹.' },
        { zh: '单利总额 = P(1 + r×t)；复利总额 = P(1 + r)ᵗ。求利率时开 t 次方。', en: 'Simple interest total = P(1 + rt); compound = P(1 + r)ᵗ; take the t-th root to find r.' },
        { zh: '百分比变化 = 变化量/原值 × 100%；先涨 20% 再跌 20% 不等于回到原价。', en: 'Percentage change = change/original × 100%; +20% then −20% does not return to the start.' },
        { zh: '反向百分比：已知涨价后的价格求原价，用除法不是减百分比。', en: 'Reverse percentages: divide by the multiplier — do not subtract the percentage.' }
      ]
    },
    {
      h: { zh: '几何、向量与角', en: 'Geometry, vectors and angles' },
      items: [
        { zh: '多边形内角和 = (n − 2)×180°；外角和恒为 360°。', en: 'Interior angle sum = (n − 2)×180°; exterior angles always total 360°.' },
        { zh: '圆定理：半圆上的角是 90°；圆心角是同弧圆周角的两倍；圆内接四边形对角互补。', en: 'Circle theorems: angle in a semicircle is 90°; centre angle is twice the circumference angle; cyclic quadrilateral opposite angles sum to 180°.' },
        { zh: '相似：对应边成比例，面积比 = 长度比的平方。', en: 'Similar shapes: sides in proportion, area ratio = (length ratio)².' },
        { zh: '向量：位置向量 = 终点 − 起点；向量写法要带箭头或粗体。', en: 'Vectors: position vector = end − start; write with an arrow or bold.' },
        { zh: '反射：关于 y 轴 (x,y)→(−x,y)；关于 y = k 时纵坐标变为 2k − y。', en: 'Reflections: in the y-axis (x,y)→(−x,y); in y = k the y-coordinate becomes 2k − y.' }
      ]
    },
    {
      h: { zh: '统计与概率', en: 'Statistics and probability' },
      items: [
        { zh: '平均数受极端值影响，中位数不受；箱线图看中位数与四分位距 IQR。', en: 'The mean is affected by outliers, the median is not; box plots show median and IQR.' },
        { zh: '累积频率图：中位数取 50%，四分位取 25% 和 75%，读出后写区间。', en: 'Cumulative frequency: read 50% for the median, 25% and 75% for quartiles, then state the interval.' },
        { zh: '概率：互斥相加（P(A 或 B) = P(A) + P(B)），独立相乘。', en: 'Probability: mutually exclusive adds, independent multiplies.' },
        { zh: '条件概率用树状图，第二层分母是剩余总数。', en: 'Conditional probability: use a tree diagram, the second branch divides by what remains.' }
      ]
    },
    {
      h: { zh: '评分规则与答题规范', en: 'Marking rules and exam technique' },
      items: [
        { zh: 'OWTTE：意思对即可，不必与标准答案字字相同。', en: 'OWTTE: any wording with the same meaning is accepted.' },
        { zh: 'ECF：前面算错，后面按错误结果继续给分——所以每步都要写出来。', en: 'ECF: an earlier slip still earns later marks — so show every step.' },
        { zh: '分值提示步骤：3 分题通常要 3 个可见步骤。', en: 'The mark value hints at the steps: a 3-mark question usually needs three visible steps.' },
        { zh: '几何题不写单位、不写「cm²」常丢 1 分；有效数字按题目要求。', en: 'Missing units can cost a mark; give answers to the required significant figures.' }
      ]
    }
  ],

  /* ================= 物理 ================= */
  physics: [
    {
      h: { zh: '卷面结构', en: 'Paper structure' },
      items: [
        { zh: 'P2 选择 30 分 / 35 分钟（占 30%）；P4 理论 40 分 / 45 分钟（占 50%）；P6 实验替代 15 分 / 25 分钟（占 20%）。', en: 'P2 MCQ 30 marks/35 min (30%); P4 theory 40/45 (50%); P6 practical alternative 15/25 (20%).' },
        { zh: 'P4 每题都要写公式、代入、结果、单位，四步齐全才给满分。', en: 'In P4 write formula, substitution, answer and unit — all four for full marks.' }
      ]
    },
    {
      h: { zh: '运动学', en: 'Motion' },
      items: [
        { zh: 'v = s/t；a = (v − u)/t；匀加速 s = ut + ½at²；v² = u² + 2as。', en: 'v = s/t; a = (v − u)/t; s = ut + ½at²; v² = u² + 2as.' },
        { zh: 's–t 图斜率是速度；v–t 图斜率是加速度、面积是位移。', en: 's–t gradient is speed; v–t gradient is acceleration, area is displacement.' },
        { zh: '自由落体 g = 10 N/kg = 10 m/s²；忽略空气阻力时轻重物体同时落地。', en: 'Free fall g = 10 N/kg = 10 m/s²; without air resistance heavy and light land together.' }
      ]
    },
    {
      h: { zh: '力、质量与重量', en: 'Forces, mass and weight' },
      items: [
        { zh: 'W = mg（g = 10 N/kg）；质量单位 kg 不变，重量随重力变化。', en: 'W = mg with g = 10 N/kg; mass in kg stays the same, weight changes with gravity.' },
        { zh: 'F = ma；合力为零则速度不变（可能静止，也可能匀速）。', en: 'F = ma; zero resultant force means constant velocity — at rest or moving steadily.' },
        { zh: '牛顿第三定律：作用力与反作用力等大反向、作用在不同物体上。', en: 'Newton’s third law: equal and opposite forces on two different bodies.' },
        { zh: '力矩 = F × 垂直距离；杠杆平衡：顺时针力矩和 = 逆时针力矩和。', en: 'Moment = F × perpendicular distance; a lever balances when clockwise moments equal anticlockwise.' },
        { zh: '重心越低、底面越宽越稳定。', en: 'Lower centre of mass and wider base give greater stability.' },
        { zh: '弹簧 F = kx，超出弹性限度后不再成正比。', en: 'Spring F = kx up to the limit of proportionality.' }
      ]
    },
    {
      h: { zh: '压强、浮力与密度', en: 'Pressure, upthrust and density' },
      items: [
        { zh: 'p = F/A，单位 Pa；面积越小压强越大（图钉、刀刃）。', en: 'p = F/A in pascals; smaller area means greater pressure (pins, blades).' },
        { zh: '液体压强 p = ρgh，只与深度和密度有关，与容器形状无关。', en: 'Liquid pressure p = ρgh depends only on depth and density, not container shape.' },
        { zh: 'ρ = m/V，1 g/cm³ = 1000 kg/m³。', en: 'ρ = m/V; 1 g/cm³ = 1000 kg/m³.' },
        { zh: '浮力 = 排开液体的重量；漂浮时浮力 = 物重。', en: 'Upthrust equals the weight of fluid displaced; floating means upthrust = weight.' },
        { zh: '压力计 h = p/(ρg)：液体密度越小，同样压强下 h 越大。', en: 'Manometer h = p/(ρg): the less dense the liquid, the greater h for the same pressure.' }
      ]
    },
    {
      h: { zh: '功、能与功率', en: 'Work, energy and power' },
      items: [
        { zh: 'W = Fs（力与位移同向）；P = W/t = Fv。', en: 'W = Fs in the direction of motion; P = W/t = Fv.' },
        { zh: '动能 KE = ½mv²；重力势能 GPE = mgh；总能量守恒。', en: 'KE = ½mv²; GPE = mgh; total energy is conserved.' },
        { zh: '效率 = 有用输出/总输入 × 100%，不可能大于 100%。', en: 'Efficiency = useful output/total input × 100%, never above 100%.' },
        { zh: '能量转化链要写成完整链条：化学能 → 内能 → 动能。', en: 'Write energy chains completely: chemical → internal → kinetic.' }
      ]
    },
    {
      h: { zh: '动量与碰撞', en: 'Momentum and collisions' },
      items: [
        { zh: 'p = mv，单位 kg m/s，是矢量。', en: 'p = mv in kg m/s; it is a vector.' },
        { zh: '碰撞前后总动量守恒；反弹时速度取负号。', en: 'Total momentum is conserved; a rebound reverses the sign of velocity.' },
        { zh: '冲量 F = Δp/t；增加碰撞时间可减小作用力（安全带、气垫）。', en: 'F = Δp/t; lengthening the collision time reduces the force (seat belts, air bags).' }
      ]
    },
    {
      h: { zh: '热学', en: 'Thermal physics' },
      items: [
        { zh: 'Q = mcΔθ：m 用 kg，c 单位 J/(kg °C)。', en: 'Q = mcΔθ with m in kg and c in J/(kg °C).' },
        { zh: '热传递三方式：传导（固体，靠粒子碰撞）、对流（液体气体，靠密度差）、辐射（不需介质）。', en: 'Conduction (solids, particle collisions), convection (fluids, density difference), radiation (no medium needed).' },
        { zh: '金属导热好所以摸着更冷；黑色粗糙面吸收和辐射更强，银白面反射强。', en: 'Metals feel colder because they conduct better; black matt surfaces absorb and emit best, shiny surfaces reflect.' },
        { zh: '液体温度计灵敏度靠更细的毛细管，响应速度靠更薄的玻璃。', en: 'A narrower capillary raises sensitivity; thinner glass improves response time.' }
      ]
    },
    {
      h: { zh: '波、光与声', en: 'Waves, light and sound' },
      items: [
        { zh: 'v = fλ；横波振动方向垂直传播方向，纵波平行（声波是纵波）。', en: 'v = fλ; transverse waves vibrate perpendicular to travel, longitudinal parallel (sound is longitudinal).' },
        { zh: '反射定律：入射角 = 反射角，都从法线量起。', en: 'Reflection: angle of incidence equals angle of reflection, measured from the normal.' },
        { zh: '折射率 n = sin i / sin r，无单位；光从密到疏可能发生全反射。', en: 'Refractive index n = sin i / sin r, unitless; dense-to-rare can give total internal reflection.' },
        { zh: '凸透镜：物距 > 2f 成倒立缩小实像；物在 f 内成正立放大虚像（放大镜）。', en: 'Convex lens: object beyond 2f gives a diminished inverted real image; inside f gives a magnified virtual image.' },
        { zh: '声速在固体最快，空气中约 340 m/s；频率决定音调，振幅决定响度。', en: 'Sound travels fastest in solids, about 340 m/s in air; frequency gives pitch, amplitude gives loudness.' }
      ]
    },
    {
      h: { zh: '电与磁', en: 'Electricity and magnetism' },
      items: [
        { zh: 'V = IR；串联电流相同、电压分配；并联电压相同、电流分配。', en: 'V = IR; series shares current, parallel shares voltage.' },
        { zh: 'P = VI = I²R = V²/R；电能 E = Pt，1 kWh = 3.6×10⁶ J。', en: 'P = VI = I²R = V²/R; E = Pt, 1 kWh = 3.6×10⁶ J.' },
        { zh: '保险丝串联在火线上，额定电流略大于正常工作电流。', en: 'A fuse sits in the live wire with a rating just above the normal current.' },
        { zh: '电磁铁：电流越大、匝数越多、加铁芯磁性越强。', en: 'Electromagnet strength rises with current, turns and an iron core.' },
        { zh: '发电机靠电磁感应（线圈切割磁感线），电动机靠通电线圈在磁场中受力。', en: 'A generator uses electromagnetic induction; a motor uses the force on a current-carrying coil.' }
      ]
    },
    {
      h: { zh: 'P6 实验卷要点', en: 'P6 practical paper' },
      items: [
        { zh: '所有读数必须带单位；表格表头写成「量 / 单位」。', en: 'Every reading needs a unit; table headers take the form “quantity / unit”.' },
        { zh: '插针法测折射率 n 无单位；画线要细、标注要全。', en: 'Refractive index by pins has no unit; draw thin lines and label everything.' },
        { zh: '误差与改进要分开写：误差说明原因，改进说明怎么改。', en: 'Separate errors from improvements: an error explains the cause, an improvement the fix.' }
      ]
    }
  ],

  /* ================= 化学 ================= */
  chemistry: [
    {
      h: { zh: '卷面结构与节奏', en: 'Paper structure and pace' },
      items: [
        { zh: '一份卷 50 分 / 60 分钟：Section A 15 道选择（15 分）+ Section B 4–6 道结构题（35 分）。', en: 'One paper, 50 marks / 60 min: Section A 15 MCQs (15) + Section B 4–6 structured (35).' },
        { zh: '选择每题约 1.5 分钟，Section B 每分约 1 分钟。', en: 'About 1.5 min per MCQ and about 1 min per mark in Section B.' }
      ]
    },
    {
      h: { zh: '物质状态与分离', en: 'States of matter and separation' },
      items: [
        { zh: '固液气三态粒子模型：间距、运动、形状、可压缩性四条对比着背。', en: 'Particle models of solid/liquid/gas: spacing, motion, shape, compressibility — learn as four contrasts.' },
        { zh: '扩散：温度越高、分子质量越小，扩散越快（溴气、氨气实验）。', en: 'Diffusion is faster at higher temperature and for lighter molecules (bromine, ammonia experiments).' },
        { zh: '分离：过滤（不溶固体）、蒸发结晶（溶质）、蒸馏（沸点差）、分液漏斗（不互溶液体）、色谱（色素）。', en: 'Separation: filtration, crystallisation, distillation, separating funnel, chromatography.' },
        { zh: '物理变化不生成新物质；化学变化有新物质、常伴随能量变化。', en: 'Physical change makes no new substance; chemical change does and usually transfers energy.' }
      ]
    },
    {
      h: { zh: '原子结构与周期表', en: 'Atomic structure and the Periodic Table' },
      items: [
        { zh: '质子数 = 原子序数 = 电子数；中子数 = 质量数 − 质子数。', en: 'Protons = atomic number = electrons; neutrons = mass number − protons.' },
        { zh: '同位素：质子数相同、中子数不同，化学性质相同、物理性质不同。', en: 'Isotopes: same protons, different neutrons — same chemistry, different physical properties.' },
        { zh: '电子排布 2,8,8…；最外层电子数决定族，电子层数决定周期。', en: 'Electron shells 2,8,8…; outer electrons give the group, shells give the period.' },
        { zh: '第 1 族向下反应性增强（电子更容易失去）；第 7 族向下反应性减弱。', en: 'Group 1 reactivity increases down (electrons lost more easily); Group 7 decreases down.' },
        { zh: '稀有气体最外层满，稳定；过渡元素形成有色化合物、常作催化剂。', en: 'Noble gases have full outer shells; transition metals form coloured compounds and often catalyse.' }
      ]
    },
    {
      h: { zh: '化学键与性质', en: 'Bonding and properties' },
      items: [
        { zh: '离子键（金属+非金属）：高熔点、熔融或溶解后导电。', en: 'Ionic (metal + non-metal): high melting point, conducts when molten or dissolved.' },
        { zh: '简单共价键（分子）：熔点低、不导电（除酸与氨溶水）。', en: 'Simple covalent: low melting point, does not conduct.' },
        { zh: '巨型共价：金刚石极硬不导电，石墨层状且导电，二氧化硅高熔点。', en: 'Giant covalent: diamond hard and non-conducting, graphite layered and conducting, silica high melting.' },
        { zh: '金属键：自由电子解释导电、导热、延展性。', en: 'Metallic bonding: delocalised electrons explain conduction, heat transfer and malleability.' }
      ]
    },
    {
      h: { zh: '化学式与摩尔', en: 'Formulae and the mole' },
      items: [
        { zh: '相对分子质量 Mr = 各原子相对原子质量之和。', en: 'Relative molecular mass Mr = sum of relative atomic masses.' },
        { zh: 'n = m/Mr；气体摩尔体积 24 dm³/mol（室温常压）。', en: 'n = m/Mr; molar gas volume 24 dm³/mol at room conditions.' },
        { zh: '浓度 c = n/V（mol/dm³），V 要换算成 dm³。', en: 'Concentration c = n/V in mol/dm³; convert V to dm³.' },
        { zh: '配平后按系数比计算，先算物质的量再换算质量。', en: 'Use the balanced equation ratios: moles first, mass second.' }
      ]
    },
    {
      h: { zh: '反应、速率与能量', en: 'Reactions, rates and energy' },
      items: [
        { zh: '提高速率：升温、加浓度、增大表面积、加催化剂（催化剂自身不变）。', en: 'Faster rates: heat, higher concentration, larger surface area, catalyst (unchanged itself).' },
        { zh: '放热反应 ΔH 为负（燃烧、中和）；吸热为正（热分解）。', en: 'Exothermic has negative ΔH (combustion, neutralisation); endothermic positive (thermal decomposition).' },
        { zh: '氧化 = 失电子/得氧；还原 = 得电子/失氧，两者同时发生。', en: 'Oxidation loses electrons or gains oxygen; reduction is the reverse and both happen together.' },
        { zh: '电解：阴极得电子（还原），阳极失电子（氧化）；活泼金属用熔融电解。', en: 'Electrolysis: cathode reduces, anode oxidises; reactive metals need molten electrolysis.' }
      ]
    },
    {
      h: { zh: '酸碱与检验', en: 'Acids, bases and tests' },
      items: [
        { zh: 'pH < 7 酸性，7 中性，> 7 碱性；酸 + 碱 → 盐 + 水。', en: 'pH below 7 acidic, 7 neutral, above 7 alkaline; acid + base gives salt + water.' },
        { zh: '酸 + 金属 → 盐 + 氢气；酸 + 碳酸盐 → 盐 + 水 + 二氧化碳。', en: 'Acid + metal gives salt + hydrogen; acid + carbonate gives salt + water + carbon dioxide.' },
        { zh: '气体检验：氢气「爆鸣声」，氧气「复燃」，二氧化碳「石灰水变浑浊」，氯气「漂白湿润石蕊」。', en: 'Gas tests: hydrogen pops, oxygen relights a splint, carbon dioxide turns limewater milky, chlorine bleaches damp litmus.' },
        { zh: '焰色：锂红、钠黄、钾紫（隔蓝色钴玻璃）、钙砖红、铜蓝绿。', en: 'Flame colours: lithium red, sodium yellow, potassium lilac, calcium brick red, copper blue-green.' },
        { zh: '水检验：无水硫酸铜变蓝；二氧化碳用石灰水。', en: 'Test for water: anhydrous copper sulfate turns blue.' }
      ]
    },
    {
      h: { zh: '答题规范', en: 'Answering technique' },
      items: [
        { zh: '结构题按「现象 + 原因 + 结论」三段写，只写现象不给解释分。', en: 'Write observation, reason, conclusion — an observation alone earns no explanation mark.' },
        { zh: '方程式必须配平并写状态符号 (s)(l)(g)(aq)。', en: 'Balance equations and add state symbols.' },
        { zh: '问「为什么」一定要提到粒子层面，如「离子自由移动」。', en: 'For “why” questions go to particle level, e.g. “ions are free to move”.' }
      ]
    }
  ],

  /* ================= 生物 ================= */
  biology: [
    {
      h: { zh: '卷面与指令词', en: 'Papers and command words' },
      items: [
        { zh: '100 分钟三张卷：P2 选择 25 分、P4 拓展 45 分、P6 实验替代 16 分。', en: '100 min, three papers: P2 MCQ 25, P4 extended 45, P6 practical 16.' },
        { zh: 'State/Name 只要简短事实；Describe 写「是什么」；Explain 必须写「为什么」；Compare 两边都要写。', en: 'State/Name: short facts; Describe: what; Explain: why; Compare: both sides.' },
        { zh: '评分符号：下划线词必须有、/ 表示可选、; 分隔得分点、AVP 其他合理答案、OWTTE 意思对即可、ECF 承前错。', en: 'Mark symbols: underlined words required, / alternative, ; separates points, AVP, OWTTE, ECF.' }
      ]
    },
    {
      h: { zh: '分类与生物特征', en: 'Classification and characteristics' },
      items: [
        { zh: '七大生命特征：营养、呼吸、排泄、感应、运动、繁殖、生长。', en: 'Seven life processes: nutrition, respiration, excretion, sensitivity, movement, reproduction, growth.' },
        { zh: '五界：动物、植物、真菌、原核生物、原生生物。', en: 'Five kingdoms: animals, plants, fungi, prokaryotes, protoctists.' },
        { zh: '双名法：属名首字母大写 + 种名小写，斜体或加下划线。', en: 'Binomial naming: Genus capitalised, species lower case, italic or underlined.' },
        { zh: '脊椎动物五类：鱼、两栖、爬行、鸟、哺乳——按体表、呼吸、繁殖区分。', en: 'Five vertebrate groups: fish, amphibians, reptiles, birds, mammals — compare skin, breathing, reproduction.' }
      ]
    },
    {
      h: { zh: '细胞与放大倍数', en: 'Cells and magnification' },
      items: [
        { zh: '动植物细胞共有：细胞膜、细胞质、细胞核、核糖体、线粒体。', en: 'Shared: membrane, cytoplasm, nucleus, ribosomes, mitochondria.' },
        { zh: '植物特有：细胞壁、叶绿体、大液泡。', en: 'Plant-only: cell wall, chloroplast, large vacuole.' },
        { zh: '放大倍数 = 图像大小 / 实际大小；单位统一成 μm 或 mm。', en: 'Magnification = image size / actual size; use the same units.' },
        { zh: '细胞→组织→器官→系统→生物体，是组织的层级顺序。', en: 'Cell → tissue → organ → system → organism.' }
      ]
    },
    {
      h: { zh: '物质进出细胞', en: 'Movement in and out of cells' },
      items: [
        { zh: '扩散：高浓度到低浓度，不需能量，如氧气进入细胞。', en: 'Diffusion: high to low concentration, no energy, e.g. oxygen into cells.' },
        { zh: '渗透：水分子通过半透膜从低浓度溶液到高浓度溶液。', en: 'Osmosis: water crosses a partially permeable membrane towards the more concentrated solution.' },
        { zh: '主动运输：低浓度到高浓度，需能量与载体蛋白，如根毛吸收矿物质。', en: 'Active transport: low to high concentration, needs energy and carrier proteins, e.g. root hair minerals.' },
        { zh: '植物细胞失水变软（质壁分离），动物细胞失水皱缩、吸水胀破。', en: 'Plant cells lose turgor when water leaves; animal cells shrink or burst.' }
      ]
    },
    {
      h: { zh: '生物分子与酶', en: 'Biological molecules and enzymes' },
      items: [
        { zh: '碳水（淀粉→葡萄糖）、蛋白质（→氨基酸）、脂肪（→甘油+脂肪酸）。', en: 'Carbohydrates (starch → glucose), proteins (→ amino acids), lipids (→ glycerol + fatty acids).' },
        { zh: '检验：淀粉碘液变蓝黑，还原糖本尼迪特砖红，蛋白质双缩脲紫，脂肪乙醇乳化白。', en: 'Tests: starch iodine blue-black, reducing sugar Benedict’s brick red, protein Biuret purple, lipid emulsion white.' },
        { zh: '酶是生物催化剂，本质为蛋白质，降低活化能，可重复使用。', en: 'Enzymes are protein catalysts that lower activation energy and are reused.' },
        { zh: '温度过高或 pH 不当使酶变性（活性中心变形），且不可逆。', en: 'High temperature or wrong pH denatures the enzyme irreversibly.' },
        { zh: '酶活性曲线：最适温度/pH 处最高，两侧下降但不完全对称。', en: 'Enzyme curves peak at the optimum temperature or pH.' }
      ]
    },
    {
      h: { zh: '营养、运输与气体交换', en: 'Nutrition, transport and gas exchange' },
      items: [
        { zh: '消化酶：淀粉酶（口腔、胰）、蛋白酶（胃、胰）、脂肪酶（胰、小肠）。', en: 'Digestive enzymes: amylase (mouth, pancreas), protease (stomach, pancreas), lipase (pancreas, small intestine).' },
        { zh: '小肠绒毛：长、薄、血流丰富、微绒毛，增大吸收面积。', en: 'Villi: long, thin, well supplied with blood, with microvilli, maximising absorption.' },
        { zh: '光合：6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂（需光与叶绿素）。', en: 'Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (light and chlorophyll).' },
        { zh: '呼吸：C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 能量。', en: 'Respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy.' },
        { zh: '木质部运水与矿物质（蒸腾拉力），韧皮部运有机物（双向）。', en: 'Xylem carries water and minerals up; phloem carries sugars both ways.' },
        { zh: '肺泡与叶片的气体交换靠薄壁 + 大面积 + 浓度梯度。', en: 'Gas exchange in alveoli and leaves relies on thin surfaces, large area and steep gradients.' }
      ]
    },
    {
      h: { zh: '协调、生态与遗传', en: 'Coordination, ecology and inheritance' },
      items: [
        { zh: '反射弧：感受器 → 感觉神经 → 中枢 → 运动神经 → 效应器。', en: 'Reflex arc: receptor → sensory neurone → CNS → motor neurone → effector.' },
        { zh: '胰岛素降血糖（胰脏），肾上腺素升高血糖与心率，ADH 调节水分。', en: 'Insulin lowers blood glucose, adrenaline raises it, ADH controls water balance.' },
        { zh: '生态：食物链起点是生产者，能量每级传递约 10%。', en: 'Ecology: food chains start with producers; about 10% of energy passes to the next level.' },
        { zh: '碳循环：光合固定、呼吸与燃烧释放、分解者归还。', en: 'Carbon cycle: photosynthesis fixes, respiration and combustion release, decomposers return.' },
        { zh: '遗传：基因型决定表型，显性用大写；测交判断纯合或杂合。', en: 'Genetics: genotype gives phenotype, dominant is capital; a test cross reveals homozygous or heterozygous.' }
      ]
    }
  ],

  /* ================= 经济 ================= */
  economics: [
    {
      h: { zh: '卷面结构', en: 'Paper structure' },
      items: [
        { zh: 'Section 1：20 道 MCQ 共 20 分；Section 2：一道长答题 20 分（含画图与 6 分讨论）。', en: 'Section 1: 20 MCQs (20 marks); Section 2: one long answer (20), with a diagram and a 6-mark discussion.' }
      ]
    },
    {
      h: { zh: '基本经济问题（Ch1–2）', en: 'The basic economic problem (Ch1–2)' },
      items: [
        { zh: '资源有限而欲望无限 → 稀缺性 → 必须选择 → 产生机会成本。', en: 'Limited resources, unlimited wants → scarcity → choice → opportunity cost.' },
        { zh: '机会成本 = 放弃的次优选择的价值，不是花掉的钱。', en: 'Opportunity cost is the value of the next best option given up, not the money spent.' },
        { zh: 'PPC 上点 = 充分就业；内部点 = 资源闲置；外移 = 经济增长。', en: 'On the PPC: full employment; inside: unemployed resources; outward shift: growth.' },
        { zh: '生产要素：土地、劳动、资本、企业家才能，对应租金、工资、利息、利润。', en: 'Factors of production: land, labour, capital, enterprise — rewarded by rent, wages, interest, profit.' }
      ]
    },
    {
      h: { zh: '需求、供给与均衡（Ch3–5）', en: 'Demand, supply and equilibrium (Ch3–5)' },
      items: [
        { zh: '价格上升 → 需求量下降（沿曲线移动）；非价格因素变化 → 整条曲线移动。', en: 'A price change moves along the curve; non-price factors shift the whole curve.' },
        { zh: '需求右移原因：收入升、偏好升、替代品涨价、人口增。', en: 'Demand shifts right with higher income, fashion, a rise in the substitute’s price, population growth.' },
        { zh: '供给右移原因：成本降、技术进、补贴、厂商增多。', en: 'Supply shifts right with lower costs, better technology, subsidies, more firms.' },
        { zh: '均衡：需求 = 供给；价格高于均衡出现超额供给，低于则超额需求。', en: 'Equilibrium: demand equals supply; above it there is excess supply, below it excess demand.' }
      ]
    },
    {
      h: { zh: '弹性（Ch6）', en: 'Elasticity (Ch6)' },
      items: [
        { zh: 'PED = 需求量变化% / 价格变化%，取绝对值；大于 1 富有弹性。', en: 'PED = % change in quantity / % change in price; above 1 is elastic.' },
        { zh: '富有弹性降价增收，缺乏弹性涨价增收，单位弹性收入不变。', en: 'Elastic: cut price to raise revenue; inelastic: raise price; unit elastic: revenue unchanged.' },
        { zh: '生活必需品、无替代品、占收入比例小 → 缺乏弹性。', en: 'Necessities, few substitutes, small share of income → inelastic.' },
        { zh: 'YED 为正 = 正常品，为负 = 低档品；PES 受生产周期与库存影响。', en: 'Positive YED is a normal good, negative inferior; PES depends on production time and stocks.' }
      ]
    },
    {
      h: { zh: '市场失灵与政府（Ch7–8）', en: 'Market failure and government (Ch7–8)' },
      items: [
        { zh: '外部性：负外部性（污染）导致过度生产，正外部性（教育）导致生产不足。', en: 'Externalities: negative (pollution) means over-production, positive (education) under-production.' },
        { zh: '公共品：非排他、非竞争，市场不提供，只能政府提供。', en: 'Public goods are non-excludable and non-rival, so markets fail to provide them.' },
        { zh: '政府工具：税、补贴、法规、价格上限/下限、国有化。', en: 'Government tools: taxes, subsidies, regulation, price ceilings and floors, state ownership.' },
        { zh: '价格上限低于均衡 → 短缺；价格下限高于均衡 → 过剩。', en: 'A ceiling below equilibrium creates shortage; a floor above creates surplus.' }
      ]
    },
    {
      h: { zh: '厂商、成本与市场结构（Ch9–10）', en: 'Firms, costs and market structure (Ch9–10)' },
      items: [
        { zh: '固定成本不随产量变，可变成本随产量变；总成本 = 两者之和。', en: 'Fixed costs do not vary with output; variable costs do; total = fixed + variable.' },
        { zh: '规模经济使平均成本下降（专业化、批量采购），规模不经济则上升（管理低效）。', en: 'Economies of scale lower average cost; diseconomies raise it through poor management.' },
        { zh: '完全竞争：厂商多、同质产品、自由进出、价格接受者。', en: 'Perfect competition: many firms, identical products, free entry, price takers.' },
        { zh: '垄断：单一厂商、价格制定者，可能效率低但可用规模经济降价。', en: 'Monopoly: one firm, price maker — may be inefficient but can exploit scale.' },
        { zh: '利润最大化在 MR = MC；停产点在价格低于平均可变成本时。', en: 'Profit is maximised where MR = MC; shut down when price falls below average variable cost.' }
      ]
    },
    {
      h: { zh: '宏观目标与政策（Ch11）', en: 'Macro objectives and policy (Ch11)' },
      items: [
        { zh: '四大目标：经济增长、充分就业、物价稳定、国际收支平衡。', en: 'Four objectives: growth, full employment, price stability, balance of payments.' },
        { zh: '通胀类型：需求拉动、成本推动；通胀伤害储蓄者与固定收入者。', en: 'Inflation: demand-pull and cost-push; it hurts savers and those on fixed incomes.' },
        { zh: '失业类型：摩擦性、结构性、周期性；结构性最难靠需求政策解决。', en: 'Unemployment: frictional, structural, cyclical; structural is hardest to fix with demand policy.' },
        { zh: '财政政策动政府支出与税收；货币政策动利率与货币供给。', en: 'Fiscal policy changes spending and taxes; monetary policy changes interest rates and money supply.' },
        { zh: '政策冲突：降失业可能推高通胀，赤字扩大影响未来税收。', en: 'Policy conflicts: cutting unemployment may raise inflation; deficits mean future taxes.' }
      ]
    },
    {
      h: { zh: '国际贸易与全球化', en: 'International trade and globalisation' },
      items: [
        { zh: '贸易好处：比较优势、规模经济、更多选择；坏处：依赖、冲击本国产业。', en: 'Trade brings comparative advantage and choice, but also dependence and pressure on domestic firms.' },
        { zh: '关税减少进口、保护本国厂商，但推高国内价格。', en: 'Tariffs cut imports and protect producers but raise domestic prices.' },
        { zh: '汇率升值使出口变贵、进口变便宜，可能恶化贸易收支。', en: 'Appreciation makes exports dearer and imports cheaper, possibly worsening the trade balance.' },
        { zh: '跨国公司带来投资与就业，也带来利润外流与环境污染。', en: 'Multinationals bring investment and jobs but also profit outflow and pollution.' }
      ]
    },
    {
      h: { zh: '答题技巧', en: 'Exam technique' },
      items: [
        { zh: '画图 3 分：标 P/Q 轴、画原曲线、画移动后的曲线、标新均衡（P₁Q₁）。', en: 'Diagram (3 marks): label axes, draw the original curve, the shifted one, and the new equilibrium.' },
        { zh: '6 分讨论：两面论证 + 数据/例子 + 明确结论；5–6 分必须有评估。', en: '6-mark discussion: both sides, evidence, clear conclusion; evaluation is required for 5–6.' },
        { zh: '题目问「讨论」不要只写好处，至少一段代价与一个限制条件。', en: 'For “discuss”, include costs and a limitation — not just benefits.' }
      ]
    }
  ],

  /* ================= 历史 ================= */
  history: [
    {
      h: { zh: '卷面结构', en: 'Paper structure' },
      items: [
        { zh: '45 分钟 / 30 分：(a) 6 分 + (b) 8 分 + (c) 16 分论述题。', en: '45 min / 30 marks: (a) 6, (b) 8, (c) 16-mark essay.' },
        { zh: '(a)(b) 要「指出 + 解释」两层，只列事实通常只有 1 分。', en: 'For (a) and (b) identify then explain; bare facts usually earn 1 mark.' }
      ]
    },
    {
      h: { zh: 'Unit 1 十九世纪中叶', en: 'Unit 1: the mid-nineteenth century' },
      items: [
        { zh: 'Nightingale：克里米亚战争后改革护理，强调卫生与统计，建立护士学校。', en: 'Nightingale reformed nursing after the Crimea, stressing hygiene and statistics, and founded a nursing school.' },
        { zh: 'Chadwick：《1842 英国劳动人口卫生状况报告》推动下水道与清洁供水。', en: 'Chadwick’s 1842 sanitary report pushed for sewers and clean water.' },
        { zh: 'John Snow：1854 年宽街霍乱，移除水泵把手，证明水传播。', en: 'John Snow removed the Broad Street pump handle in 1854, proving water-borne cholera.' },
        { zh: 'Simpson：1847 年用氯仿作麻醉，遭教会反对但被维多利亚女王使用后普及。', en: 'Simpson used chloroform in 1847; opposition faded after Queen Victoria used it.' },
        { zh: '1848 公共卫生法：首个全国卫生立法，但非强制，执行有限。', en: 'The 1848 Public Health Act was the first national law, but it was permissive and weakly enforced.' }
      ]
    },
    {
      h: { zh: 'Unit 2 发现与发展 1860–1875', en: 'Unit 2: discovery and development 1860–1875' },
      items: [
        { zh: 'Pasteur：证明细菌来自空气，驳斥自然发生说，创立细菌理论，并发明巴氏消毒。', en: 'Pasteur disproved spontaneous generation, established germ theory and developed pasteurisation.' },
        { zh: 'Koch：分离培养细菌、确定特定病菌致病（炭疽、结核）。', en: 'Koch isolated and cultured bacteria, linking specific germs to diseases.' },
        { zh: 'Lister：1865 年用石炭酸消毒手术器械与伤口，术后死亡率大降。', en: 'Lister used carbolic acid from 1865, cutting post-operative deaths.' },
        { zh: '1875 公共卫生法：强制地方政府提供清洁水与排污，是真正转折点。', en: 'The 1875 Public Health Act made clean water and drainage compulsory — the real turning point.' },
        { zh: '1858「大恶臭」推动伦敦排污工程，说明政治与舆论的作用。', en: 'The 1858 Great Stink pushed London’s sewer scheme, showing the power of public opinion.' }
      ]
    },
    {
      h: { zh: 'Unit 3 加速变革 1875–1905', en: 'Unit 3: accelerating change 1875–1905' },
      items: [
        { zh: 'Ehrlich：化学疗法，研制洒尔佛散治梅毒（606）。', en: 'Ehrlich pioneered chemotherapy with Salvarsan (606) against syphilis.' },
        { zh: 'Koch 与细菌学：培养皿、染色技术让病菌可视化。', en: 'Koch’s plates and staining made bacteria visible.' },
        { zh: 'X 射线（1895 Röntgen）使诊断不必开刀。', en: 'X-rays (Röntgen, 1895) allowed diagnosis without surgery.' },
        { zh: '此期关键变化：从「个人努力」转向「科学方法 + 政府介入」。', en: 'The shift: from individual effort to scientific method plus government action.' }
      ]
    },
    {
      h: { zh: 'Unit 4 政府与战争 1905–1920', en: 'Unit 4: government and war 1905–1920' },
      items: [
        { zh: '1906–1911 自由党改革：养老金、国民保险，扩大政府责任。', en: 'Liberal reforms 1906–1911 brought pensions and national insurance, widening government duty.' },
        { zh: '一战：战壕卫生、输血、战地手术、心理创伤推动医学与组织改革。', en: 'WWI drove advances in transfusion, battlefield surgery and mental health care.' },
        { zh: '战争打破「政府不干预」的传统观念。', en: 'War broke the belief that the state should not intervene.' }
      ]
    },
    {
      h: { zh: 'Unit 5 1920–1948', en: 'Unit 5: 1920–1948' },
      items: [
        { zh: 'Fleming 1928 发现青霉素；Florey 与 Chain 1940 年代实现量产。', en: 'Fleming found penicillin in 1928; Florey and Chain mass-produced it in the 1940s.' },
        { zh: 'Beveridge 报告 1942 提出战后福利国家蓝图。', en: 'The 1942 Beveridge Report set out the welfare state.' },
        { zh: '1948 NHS 成立：医疗免费、按需而非按付。', en: 'The NHS began in 1948: free care at the point of need.' },
        { zh: '因果链答题：科学发现 → 技术应用 → 政府立法 → 全民受益。', en: 'Causal chain: discovery → application → legislation → public benefit.' }
      ]
    },
    {
      h: { zh: '16 分论述怎么写', en: 'Writing the 16-mark essay' },
      items: [
        { zh: '开头明确判断（如「战争是最重要的因素，但不是唯一」），不要中立。', en: 'State a judgement in the first lines — do not stay neutral.' },
        { zh: '主体 3–4 段，每段一个因素 + 具体年份/人名/事件 + 与问题的关系。', en: 'Three or four paragraphs, each with one factor, a date or name, and its link to the question.' },
        { zh: '至少一句评价：哪个因素最关键、为什么其他因素不如它。', en: 'Include an evaluation: which factor matters most and why the others matter less.' },
        { zh: '不要写「很久以前」「人们认为」这类无证据的泛论。', en: 'Avoid unevidenced generalisations.' }
      ]
    }
  ],

  /* ================= 中文人文 ================= */
  chumanities: [
    {
      h: { zh: '卷面与范围', en: 'Paper and scope' },
      items: [
        { zh: '开卷 60 分钟 / 100 分 / 4 道综合题：地理 50 分 + 历史 50 分。', en: 'Open book, 60 min / 100 marks / 4 questions: Geography 50 + History 50.' },
        { zh: '范围：历史第 1–15 课；地理主题 1–11（主题 3、7、9 不考）。', en: 'Scope: History lessons 1–15; Geography topics 1–11 (3, 7, 9 excluded).' },
        { zh: '开卷不等于翻书：提前在资料上贴标签，考场上只查关键词。', en: 'Open book is not “look everything up”: pre-tab your notes and search by key word.' }
      ]
    },
    {
      h: { zh: '地理：海洋与海岸', en: 'Geography: oceans and coasts' },
      items: [
        { zh: '海洋能源：潮汐能（潮差大处）、波浪能、海水温差能、可燃冰。', en: 'Ocean energy: tidal (big tidal range), wave, ocean thermal, combustible ice.' },
        { zh: '洋流：日本核污水随北太平洋暖流向东，最先影响美国西部沿海。', en: 'Currents: Japan’s wastewater travels east with the North Pacific Current, reaching the US west coast first.' },
        { zh: '风暴潮成因：台风多、喇叭口海岸、地势低平；与地震无关。', en: 'Storm surges: typhoons, funnel-shaped coast, low flat land; earthquakes are irrelevant.' },
        { zh: '河流地貌：上游 V 形谷、中游曲流（凹岸侵蚀、凸岸堆积）、下游三角洲。', en: 'Rivers: V-shaped valleys upstream, meanders with erosion on the outer bank, deltas downstream.' },
        { zh: '喀斯特：石灰岩（CaCO₃）被含 CO₂ 的水溶蚀，形成溶洞、石钟乳、石笋。', en: 'Karst: limestone dissolved by CO₂-rich water forms caves, stalactites and stalagmites.' }
      ]
    },
    {
      h: { zh: '历史：古代文明与交流', en: 'History: ancient civilisations and exchange' },
      items: [
        { zh: '文明配对：《荷马史诗》古希腊、楔形文字两河流域、四羊方尊黄河流域、金字塔古埃及。', en: 'Pairs: Homer’s epics–Greece, cuneiform–Mesopotamia, Four-Sheep Vessel–Yellow River, pyramids–Egypt.' },
        { zh: '文艺复兴：14 世纪起于意大利，核心是人文主义，代表但丁《神曲》、达·芬奇、莎士比亚。', en: 'Renaissance: began in 14th-century Italy, humanist, with Dante, da Vinci and Shakespeare.' },
        { zh: '新航路开辟三重影响：物种交流、世界市场与商品流通、人口迁徙与三角贸易。', en: 'New sea routes brought species exchange, a world market, migration and the triangular trade.' },
        { zh: '工业革命：蒸汽机 → 工厂制 → 城市化 → 社会问题与立法。', en: 'Industrial Revolution: steam power → factories → urbanisation → social problems and legislation.' }
      ]
    },
    {
      h: { zh: '开卷答题技巧', en: 'Open-book technique' },
      items: [
        { zh: '看分答题：4 分写 4 点，6 分写 3 点各带解释。', en: 'Match points to marks: four points for 4 marks, three explained points for 6.' },
        { zh: '阐述题：观点 2 分 + 阐述 6 分，须结合三个维度、史论结合。', en: 'Explanation question: 2 marks for the view, 6 for explanation across three dimensions, with evidence.' },
        { zh: '先做会的题，把资料页码写在草稿上，最后统一抄写。', en: 'Answer what you know first, note page numbers on rough paper, then write up.' }
      ]
    }
  ],

  /* ================= 戏剧 ================= */
  theatre: [
    {
      h: { zh: '卷面结构', en: 'Paper structure' },
      items: [
        { zh: 'Section A 30 分：[5] 分题约 250 字 / 8–10 行，[10] 分题约 500 字 / 20–25 行，按 best-fit 等级评分。', en: 'Section A 30 marks: [5]-mark answers about 250 words, [10]-mark about 500, marked by best fit.' },
        { zh: '考的是「作为演员/导演你会怎么做」，不是剧情复述。', en: 'The paper asks what you would do as an actor or director — not a plot summary.' }
      ]
    },
    {
      h: { zh: '文本要点：The Sunshine Boys', en: 'The text: The Sunshine Boys' },
      items: [
        { zh: 'Willie Clark 与 Al Lewis 曾是成功的喜剧搭档，十一年前散伙，如今被侄子 Ben 拉去重聚拍电视。', en: 'Willie Clark and Al Lewis were a famous comedy duo who split eleven years ago and are reunited by Willie’s nephew Ben for a TV special.' },
        { zh: '核心冲突：旧怨（谁更重要、谁偷了笑点）+ 现实需要（钱与机会）。', en: 'Core conflict: old grudges over who mattered versus present need for money and work.' },
        { zh: '医生桥段（"A man goes to a doctor"）是两人默契的证明，也是争吵的导火索。', en: 'The doctor sketch proves their timing and triggers their quarrel.' },
        { zh: '结尾：排练成功但重聚失败，讽刺中带温情——喜剧的代价是彼此的磨损。', en: 'The rehearsal succeeds while the partnership fails — comedy costs them each other.' }
      ]
    },
    {
      h: { zh: '表演术语（必须会用）', en: 'Performance vocabulary' },
      items: [
        { zh: 'Articulation 吐字：Willie 含糊、Al 字正腔圆，对比本身就是笑点。', en: 'Articulation: Willie mumbles, Al is crisp — the contrast is the joke.' },
        { zh: 'Gesture 手势 / Facial expression 表情 / Pace 节奏 / Tone 语气 / Pause 停顿。', en: 'Gesture, facial expression, pace, tone, pause.' },
        { zh: 'Proxemics 空间距离：两人靠近又退开的距离变化表现关系。', en: 'Proxemics: how close they stand shows the state of the relationship.' },
        { zh: 'Staging 舞台调度：走位、道具（剧本、椅子、门）都要服务人物关系。', en: 'Staging: blocking and props should serve the relationship.' }
      ]
    },
    {
      h: { zh: '高分答题句式', en: 'High-scoring sentence pattern' },
      items: [
        { zh: '公式：When [具体时刻] I would [动作/语气] so that the audience [感受]。', en: 'Formula: When [moment] I would [action or tone] so that the audience [effect].' },
        { zh: '[10] 分题必须有舞台调度，每个动作都要连到观众效果。', en: 'A [10]-mark answer needs staging decisions, each linked to audience effect.' },
        { zh: '避免「he acts well」「it is funny」，改为具体的节奏、音量、眼神。', en: 'Avoid “he acts well” and “it is funny” — specify pace, volume, eye contact.' },
        { zh: '引用台词时只需 3–5 个词，重点在你怎么演。', en: 'Quote only three to five words; the marks are for your choices.' }
      ]
    }
  ],

  /* ================= 中文一语 ================= */
  chinese1: [
    {
      h: { zh: '卷面结构与时间', en: 'Paper structure and timing' },
      items: [
        { zh: '卷一 2 小时 / 60 分：语言运用 23 + 指导式写作 25 + 文言文 12，不得使用字典。', en: 'Paper 1, 2 hours / 60 marks: language 23 + guided writing 25 + classical Chinese 12; no dictionary.' },
        { zh: '时间：第 1 部分 45 分钟、第 2 部分 50 分钟、第 3 部分 20 分钟、检查 5 分钟。', en: 'Timing: 45 min Part 1, 50 min Part 2, 20 min Part 3, 5 min to check.' }
      ]
    },
    {
      h: { zh: '第 1 部分：小说阅读', en: 'Part 1: fiction reading' },
      items: [
        { zh: '14 分理解题：按行号找依据，答案要「引原文 + 说含义」。', en: '14 marks comprehension: locate the evidence by line and quote then explain.' },
        { zh: '9 分语言与结构题（R1/R2/R3）：分析用词、句式、修辞、叙述视角与节奏。', en: '9 marks on language and structure: diction, syntax, figures of speech, narrative voice and pace.' },
        { zh: '答题术语：比喻/拟人/夸张/反复/设问/反问；短句加快节奏，长句铺陈气氛。', en: 'Terms: simile, personification, hyperbole, repetition, rhetorical question; short sentences speed up, long ones build atmosphere.' },
        { zh: '结构分析要落到「作用」：制造悬念、形成对比、前后呼应。', en: 'Structural analysis must state the effect: suspense, contrast, echo.' }
      ]
    },
    {
      h: { zh: '第 2 部分：250–350 字非文学写作', en: 'Part 2: 250–350 character non-fiction writing' },
      items: [
        { zh: '体裁决定格式：专栏文章（标题必写）、日记（首行日期天气地点）、演讲稿（开头结尾套话）、邮件/信件（公开信要正式）。', en: 'Genre sets the format: column (needs a title), diary (date, weather, place first), speech (set opening and closing), email or letter (formal if public).' },
        { zh: '评分：内容 15 分（观点 + 依据 + 针对性）+ 写作 10 分（结构、语言、格式）。', en: 'Marks: content 15 (view, evidence, relevance) + writing 10 (structure, language, format).' },
        { zh: '两篇文章要「引用 + 比较」：至少两处引用，一处指出差异。', en: 'Use both source texts: at least two quotations and one point of contrast.' },
        { zh: '开头直接亮观点，结尾重申并给出行动建议，不要「总之我觉得」空转。', en: 'State your view at once and close with a concrete recommendation.' }
      ]
    },
    {
      h: { zh: '第 3 部分：文言固定句式', en: 'Part 3: classical Chinese patterns' },
      items: [
        { zh: '疑问：安所、何所、何以、如何/若何/奈何、如……何、何如。', en: 'Interrogatives: 安所, 何所, 何以, 如何/若何/奈何, 如……何, 何如.' },
        { zh: '反问：不亦……乎、何为……、何有于……、庸……乎、如之何。', en: 'Rhetorical: 不亦……乎, 何为……, 何有于……, 庸……乎, 如之何.' },
        { zh: '特殊句式：判断（……者，……也）、被动（为……所）、省略（主语/谓语/宾语/介词）、倒装（宾语前置、状语后置）。', en: 'Special patterns: judgement, passive, ellipsis, inversion.' },
        { zh: '只考语言理解，不考翻译成现代文的文采；答案要短、准、落在原句。', en: 'Only comprehension is tested — short, precise answers tied to the original line.' }
      ]
    }
  ]
};
  return { syllabus: window.SYLLABUS, passages: window.PASSAGES, bank: window.BANK, revision: window.REVISION };
})();