/* ==========================================================================
   Portfolio Data (ZH / EN) — 栗润腾 (Runteng Li)
   Includes curated real Waynex production screenshots, voyage-v3 micro-videos,
   01:40 full walkthrough, and Human-in-the-Loop auth-gate captures.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  zh: {
    pageTitle: '栗润腾 • AI 产品经理 & 全栈 Builder',
    creditDefault: 'Built by 栗润腾',
    creditHover: 'Runteng Li · AI PM',
    navHome: '首页',
    navWork: '作品',
    navAbout: '履历',
    navContact: '联系',
    navMenu: '菜单',
    navResume: '下载简历 PDF ↓',
    navResumeShort: '简历 PDF',
    menuLabel: 'NAVIGATION',
    socialsLabel: 'LINKS',
    versionLabel: 'VERSION',
    localTimeLabel: 'SHENZHEN TIME',
    viewBadge: '查看',
    hangerHTML: '坐标<br/>中国 · 深圳',
    heroRoleKicker: '0 → 1 · FULL-STACK',
    heroRoleHTML: 'AI 产品经理<br/>全栈 AI Builder',
    footerStatusText: '深圳 · 开放 AI PM 机会交流',
    marqueeHTML: 'Runteng Li <span class="spacer">—</span> 栗润腾 <span class="spacer">—</span>',

    introStatementLead: '把 AI 产品从 0 写到上线，让 Agent 在真实业务里跑出增长。',
    introStatementSub: '不画空洞静态原型，用真实代码、真实用户与商业闭环定义下一代产品。',
    introStatement: '把 AI 产品从 0 写到上线，让 Agent 在真实业务里跑出增长。不画空洞静态原型，用真实代码、真实用户与商业闭环定义下一代产品。',
    introBody: '控制工程硕士（清华大学联合培养），兼具算法研发、全栈交付与商业化增长经验。主导打造 1.26 万+ 用户 AI 求职平台与开源跨端 Agent 生态。',
    aboutBtn: '关于我',

    recentWorkLabel: 'RECENT WORK',
    recentWorkHint: '2024 — 2026',
    ctaWaynexPill: '体验 Waynex 线上产品',
    ctaBridgePill: 'Linco Bridge 开源仓库',
    ctaResumePill: '完整简历',
    caseMetaRole: '职责',
    caseMetaScope: '范围',
    caseMetaLocation: '地点',
    watchDemo: '观看演示',
    zoomImage: '查看高清图片',
    decisionsKicker: 'PRODUCT DECISIONS · 关键产品思考',
    decisionsTitle: '从 0 到 1 背后的三个核心取舍',
    liveSiteBtn: '访问线上',
    openRepoBtn: '开源仓库',
    downloadResume: '下载简历',
    nextCaseLabel: 'Next case · 下一个作品',
    nextCaseCursor: '下一个',
    allWorkBtn: '查看全部作品',
    workPageHeadline: '以真实上线代码与增长，<br/>定义下一代 AI 产品',
    workFilterAll: '全部作品',
    workFilterProduct: 'AI 产品与平台',
    workFilterOss: '开源与科研',
    workColProject: '项目',
    workColLocation: '城市',
    workColScope: '职责范围',
    workColYear: '年份',
    contactPageHeadline: '<span class="cta-line">一起开启</span><span class="cta-line">下一次 AI 合作</span>',
    contactDetailsLabel: '联系方式',
    contactLocationLabel: '所在城市与时区',
    contactLocationVal: '中国 · 深圳（开放全国 AI PM 机会）',
    contactSendBtn: '发送消息',
    contactSentToast: '已为您唤起邮件客户端并复制留言内容',
    contactFields: [
      { id: 'name', num: '01', label: '你的称呼', placeholder: '例如：张明 · 产品总监', required: true },
      { id: 'email', num: '02', label: '你的邮箱', placeholder: 'name@company.com', type: 'email', required: true },
      { id: 'org', num: '03', label: '公司或团队名称', placeholder: '例如：某某科技 / AI 产品部' },
      { id: 'topic', num: '04', label: '交流方向（岗位 / 合作）', placeholder: 'AI 产品经理岗位交流、Agent 项目合作或技术探讨' },
      { id: 'message', num: '05', label: '补充说明', placeholder: '你好润腾，想聊聊...', textarea: true }
    ],
    aboutPageHeadline: '以全栈工程落地 AI 产品，用真实增长定义下一代交互。',
    aboutPillarsTitle: '我能为团队带来的核心能力',
    aboutPillars: [
      { num: '01', title: '0 → 1 AI Native 产品与商业闭环', desc: '从需求洞察、信息架构到会员分层、额度池与 Token 成本定价，主导 Waynex 跑通 12,673 用户与 30 万+ 投递的完整闭环。' },
      { num: '02', title: 'Personal Agent 架构与 Eval 体系', desc: '深耕长期记忆、工具授权门控、主备降级与自动化模型评测平台（15+ 模型、+83.3% 提效），严守真实生产环境的安全边界。' },
      { num: '03', title: 'AI Builder 全栈交付与增长飞轮', desc: '以可运行系统替代静态原型（两个月 204 次提交、占团队源码变更 50.7%），配合自研 AI Skill 内容流跑通自然增长与商单变现。' }
    ],

    footerCtaHTML: '<span class="cta-line"><span class="cta-avatar"><img src="assets/hero-original.jpg" alt="栗润腾"/></span>一起打造</span><span class="cta-line">下一款 AI 产品</span>',
    getInTouchBtn: '联系我',
    previewResumePill: '在线预览简历 PDF ↗',
    resumeShort: '简历 PDF',
    profileLink: '完整履历',
    copiedPrefix: '已复制到剪贴板：',

    works: [
      {
        id: 'waynex',
        category: 'AI 求职平台',
        title: 'Waynex',
        workLabel: 'AI 求职平台 · 0-1 & 全栈',
        role: 'AI Native 求职平台 · 0-1 主导 & 全栈交付',
        scope: 'Web · Mobile KMP · Agent · Admin',
        year: '2026',
        bg: '#E2E5EC',
        fg: '#1C1D20',
        previewTag: 'WAYNEX · LIVE PRODUCTION',
        previewStat: '12,673',
        previewSub: '注册用户 · 30万+ 投递 · 50.7% 代码',
        screenshot: 'assets/waynex/hero-home.png',
        url: 'https://waynex.lincolab.com/',
        urlLabel: '访问 Waynex 线上产品',
        summary: '以 Personal Agent 重构高校求职全链路，用真实代码跑通 0 到 1 的增长与商业闭环。',
        metrics: ['12,673 注册用户', '30万+ 投递（人均 23+）', '204 次提交 / 50.7% 源码占比', '6 体系 29 入口运营后台'],
        kpis: [
          { value: '12,673', label: '累计注册用户' },
          { value: '30W+', label: '累计投递 · 人均 23+' },
          { value: '50.7%', label: '团队核心源码变更占比' },
          { value: '29', label: '全栈运营与成本中台入口' }
        ],
        mediaShowcase: {
          fullDemoKicker: 'WALKTHROUGH · 01:40',
          fullDemoTitle: 'Personal Agent：从四维职业诊断到投递闭环',
          fullDemoCaption: '自然语言多轮对话、四维能力与岗位定策报告，联动站内查岗与简历精修。',
          fullDemoVideo: 'assets/waynex/demo-full.mp4',
          fullDemoPoster: 'assets/waynex/demo-full.webp',
          toursKicker: 'PRODUCT TOUR',
          toursTitle: '六大核心业务闭环',
          tours: [
            {
              id: 'ai',
              tab: '求职助手',
              title: '多轮推理 + 长期记忆，帮求职者做决策而不只是聊天',
              desc: '结合用户的实习、调研与到岗时间偏好，在对话中直接拉取站内岗位表、对比截止日期并给出优先投递建议。',
              video: 'assets/waynex/ai.mp4',
              poster: 'assets/waynex/ai.webp'
            },
            {
              id: 'resume',
              tab: '简历工作台',
              title: '三栏结构化编辑 + 原文核对 + AI 按岗精修与 PDF 导出',
              desc: '左侧模块管理、中间所见即所得排版预览、右侧分段编辑与一键 AI 精修，支持多版本沉淀与高保真 PDF 导出。',
              video: 'assets/waynex/resume.mp4',
              poster: 'assets/waynex/resume.webp'
            },
            {
              id: 'mail',
              tab: '邮箱投递',
              title: '批量个性化求职信生成 + 投递前二次显式确认',
              desc: '自动匹配简历附件与目标岗位要求生成定制求职信，支持逐封修改或重生成，最终由用户点击「确认投递」才执行外发。',
              video: 'assets/waynex/mail.mp4',
              poster: 'assets/waynex/mail.webp'
            },
            {
              id: 'apply',
              tab: '网申助手',
              title: '浏览器侧边栏联动简历库，一次点击填好整页网申表',
              desc: '自动识别招聘表单字段映射结构化简历内容，同时保留「撤销填写」与人工复核提示，保证零误填。',
              video: 'assets/waynex/apply.mp4',
              poster: 'assets/waynex/apply.webp'
            },
            {
              id: 'jobs',
              tab: '校招机会',
              title: '多维企业/岗位库聚合与个性化筛选推荐',
              desc: '覆盖城市、行业、届次、企业性质与学历多维筛选，联动一键邮箱投递与个人投递进度同步。',
              video: 'assets/waynex/jobs.mp4',
              poster: 'assets/waynex/jobs.webp'
            },
            {
              id: 'progress',
              tab: '投递管理',
              title: '待投递 → 已投递 → 笔/面试 → 已 Offer 全周期看板',
              desc: '支持看板、列表、日历三视图切换，自动解析企业笔面试来信写入日程与智能跟进提醒。',
              video: 'assets/waynex/progress.mp4',
              poster: 'assets/waynex/progress.webp'
            }
          ],
          panorama: {
            kicker: 'CAMPUS PANORAMA',
            img: 'assets/waynex/campus-panorama-ui.png',
            caption: 'Waynex 6 城校招全景入口（成都 · 北京 · 上海 · 杭州 · 深圳 · 广州）。'
          },
          mobileShowcase: {
            kicker: 'MOBILE · KMP / KUIKLY',
            title: '移动端全链路体验',
            desc: '基于 Kotlin Multiplatform 一码多端覆盖首屏、登机牌注册、会员转化与伴随式 AI 求职助手，与 Web 实时同步云端记忆。',
            screens: [
              {
                img: 'assets/waynex/mobile-home.png',
                shortTab: '01 首页',
                label: '01 · 移动端首页与 AI 入口',
                sub: '对话式求职输入框 · 5 大核心模块快捷直达'
              },
              {
                img: 'assets/waynex/mobile-login.png',
                shortTab: '02 登录注册',
                label: '02 · 登机牌式登录 / 注册',
                sub: '「启程 ✈ Offer」视觉隐喻 · 邀请码升舱与隐私门控'
              },
              {
                img: 'assets/waynex/mobile-membership.png',
                shortTab: '03 会员额度',
                label: '03 · 会员分层与 AI 额度中心',
                sub: '建档解锁 7 天 Plus · 季卡转化卡片与裂变邀请'
              },
              {
                img: 'assets/waynex/mobile-chat.png',
                shortTab: '04 AI 助手',
                label: '04 · 伴随式 AI 求职助手',
                sub: '1v1 校招顾问 · 长期记忆与策略对话'
              },
              {
                img: 'assets/waynex/mobile-jobs.png',
                shortTab: '05 校招列表',
                label: '05 · 校招岗位实时聚合',
                sub: '多维筛选 · 实时截止日期与岗位卡片'
              },
              {
                img: 'assets/waynex/mobile-profile.png',
                shortTab: '06 个人中心',
                label: '06 · 求职资料与额度同步',
                sub: '投递计数 · 简历完整度 · Plus 额度同步'
              }
            ]
          },
          adminShowcase: {
            kicker: 'OPERATIONS & COST',
            title: 'AI PM 增长复盘驾驶舱与 Token 成本监控',
            desc: '聚合全站 UV 与获客归因、登录绑手漏斗、14 天经营趋势、用户生命周期就绪度与按用户/模型核算的 AI 预估成本，支撑增长复盘与商业化定价。',
            img: 'assets/waynex/admin-cockpit.png',
            caption: 'Waynex 运营与增长中台 — AI PM 增长复盘驾驶舱',
            pillars: [
              '01 核心总览 · 经营工作台',
              '02 用户与商业 · 会员与订单',
              '03 运营分析 · 渠道与归因',
              '04 数据与成本 · AI Token 核算',
              '05 招聘采审 · 岗位审核队列',
              '06 系统治理 · 权限与告警'
            ]
          },
          engineeringProof: {
            kicker: 'ENGINEERING VELOCITY',
            title: '全栈 AI Builder：三个统计周期代码贡献均排名第一',
            desc: '统计周期覆盖 Waynex 仓库 1,085 次非合并提交（已排除文档、备份、导出数据、依赖锁文件及合并提交）；即使排除测试代码，近一个月占比仍达 48.59%。',
            img: 'assets/waynex/git-contribution-proof.png',
            highlights: [
              { period: '项目至今 · 09/04 – 12/21', value: '40.03%', sub: '295,504 行 · 团队第 1' },
              { period: '近两个月 · 10/21 – 12/21', value: '47.31%', sub: '246,328 行 · 团队第 1' },
              { period: '近一个月 · 11/21 – 12/21', value: '50.66%', sub: '200,293 行 · 团队第 1' }
            ]
          }
        },
        decisions: [
          {
            num: '01',
            title: '为什么用 Personal Agent，而不是传统信息列表？',
            body: '高校求职者真正的卡点不是岗位太少，而是决策瘫痪。通过具备长期记忆的 Agent 串联选岗、改简历与投递，把“人找功能”重构为“围绕 Offer 目标自动推进”。'
          },
          {
            num: '02',
            title: '如何界定外部写操作的安全边界？',
            body: 'AI 负责简历精修、求职信草拟与表单自动映射，但涉及真实对外发信时强制交由人工显式确认；配合主备模型降级与操作回执，守住真实生产环境的信任底线。'
          },
          {
            num: '03',
            title: '高频 AI 调用怎样跑出健康商业模型？',
            body: '将 Token 成本核算前置到单用户与单场景维度，以免费体验 + 建档解锁 7 天 Plus + 季卡订阅 + 邀请裂变构成闭环，在高频使用下维持健康毛利。'
          }
        ],
        sections: [
          {
            heading: '全链路产品闭环与全栈交付',
            bullets: [
              '招聘聚合与推荐：企业/岗位库、多维筛选、个性化推荐、校园活动与求职进度管理。',
              '智能简历工作台：PDF/DOCX 智能解析、原文核对、结构化编辑、AI 精修、岗位定制、多版本管理与 PDF 导出。',
              '智能投递与来信跟进：网申助手、AI 自动填表、批量及授权邮箱投递、企业来信解析与笔面试日程提醒。',
              '两个月完成 204 次非合并提交，按源代码变更行数占团队 50.7%，覆盖 Web、API、Admin、Mobile、Agent 及自动化测试。'
            ]
          },
          {
            heading: 'Personal Agent 架构与真实业务安全边界',
            body: '支持通过自然语言多轮交互跨模块调用岗位查询、企业分析、简历优化、邮件投递及日程管理；设计长期记忆、上下文管理、高风险工具授权门控（Human-in-the-Loop）、主备模型降级、操作回执及异常恢复机制。'
          },
          {
            heading: '数据增长、商业化与 Token 成本监控',
            body: '独立建设覆盖经营总览、用户商业、运营分析、数据成本、招聘采审、系统治理 6 大体系 29 入口后台；搭建多端统一埋点、D1/D7 同期群留存漏斗、会员分层/额度池/加量包及按用户、模型、场景核算的 Token 成本监控平台。'
          }
        ]
      },
      {
        id: 'linco',
        category: '开源跨端 Agent',
        title: 'Linco Bridge',
        workLabel: '开源跨端 Agent 桥接',
        role: '开源跨端 Agent 桥接平台 & 开发者生态',
        scope: 'WeChat Mini Program · Web · OSS · Growth',
        location: 'Shenzhen',
        year: '2026',
        bg: '#E8EFEA',
        fg: '#1C1D20',
        previewTag: 'OPEN SOURCE · CROSS-DEVICE',
        previewStat: '93★',
        previewSub: 'GitHub Stars · 5 × 450 人核心社群',
        screenshot: 'assets/linco/linco-bridge-hero.png',
        url: 'https://github.com/lincotalk/linco-bridge',
        urlLabel: '打开 GitHub 开源仓库',
        summary: '面向本地 AI Agent 的开源跨端桥接层。无需迁移开发环境，即可通过微信小程序与 Web 实时连接并操控桌面端 Codex、Claude Code 等工具。',
        metrics: ['GitHub 93 Stars / 380 Commits', '5 个 400–500 人社群', '公众号 9,000+ / 商单变现', '抖音新号 3 天单条 10W+'],
        kpis: [
          { value: '93★', label: 'GitHub 开源 Stars · 380 Commits' },
          { value: '2,200+', label: '5 个核心开发者社群' },
          { value: '9,000+', label: '公众号自然增长 · 商业合作' },
          { value: '10W+', label: '抖音新号 3 日单条播放' }
        ],
        mediaShowcase: {
          fullDemoVideo: 'assets/linco/linco-bridge-demo.mp4',
          fullDemoPoster: 'assets/linco/linco-demo-poster.webp',
          fullDemoKicker: 'PRODUCT FILM · 01:27',
          fullDemoTitle: '桌面端 Agent 会话，移动端无缝续接',
          fullDemoCaption: '无需迁移本地开发环境与上下文，在桌面端发起的 Codex、Claude Code 任务，可在手机端实时接管、继续对话并同步执行结果。',
          playInView: true,
          mobileShowcase: {
            kicker: 'WECHAT MINI PROGRAM · UNIAPP',
            title: '微信小程序实机全链路交互',
            desc: '基于 UniApp 一码多端交付，在微信内直接配对本机 Codex、Claude Code、Hermes 与 OpenClaw，随时续接桌面项目上下文。',
            screens: [
              {
                img: 'assets/linco/mini-01-bridge.png',
                shortTab: '01 多端桥接',
                label: '01 · 主流本地 Agent 一键接入',
                sub: '支持 Codex · Claude Code · Hermes · OpenClaw'
              },
              {
                img: 'assets/linco/mini-02-connect.png',
                shortTab: '02 零迁移配对',
                label: '02 · 三行命令完成本机守护配对',
                sub: 'npm install -g linco-connect · 独立 Token 鉴权与 WebSocket 长连'
              },
              {
                img: 'assets/linco/mini-03-messages.png',
                shortTab: '03 会话中心',
                label: '03 · 多 Agent 统一会话收件箱',
                sub: '集中管理多台本地 Agent 任务状态与实时消息进展'
              },
              {
                img: 'assets/linco/mini-04-workspace.png',
                shortTab: '04 移动工作台',
                label: '04 · 挂载本机项目线程与语音指令',
                sub: '直连本地工作区 · 目录文件浏览与快捷语音输入'
              },
              {
                img: 'assets/linco/mini-05-drawer.png',
                shortTab: '05 会话归档',
                label: '05 · 历史提交线程检索与上下文续接',
                sub: '按项目与 Git 提交归档历史对话 · 跨设备随时接续'
              }
            ]
          },
          stackGallery: {
            kicker: 'OPEN SOURCE & ECOSYSTEM',
            title: '开源生态与产品演进',
            items: [
              {
                id: 'github',
                title: 'GitHub 开源仓库 · lincotalk/linco-bridge（93★ · MIT）',
                tag: 'OPEN SOURCE',
                img: 'assets/linco/github-repo.png'
              },
              {
                id: 'lincotalk',
                title: 'Linco Talk · 面向人机协同的 AI 原生 IM',
                tag: 'AGENTIC IM',
                img: 'assets/linco/official-site.png'
              }
            ]
          },
          ossExperience: {
            kicker: 'LIVE ACCESS · OSS & GROWTH',
            title: '开源生态、小程序体验与内容增长',
            desc: '主导项目开源发布、技术文档、实机演示及 5 个核心开发者社群运营；结合自研 AI Skill 自动化内容生产流，实现公众号 9,000+ 自然增长与商业合作，新号 3 日单条播放突破 10 万。',
            qrImg: 'assets/linco/mini-program-qr.png',
            qrTitle: '微信扫码体验小程序',
            qrSub: '搜索「agent桥接器」或微信扫码直达 Linco Bridge 开源 Demo',
            links: [
              { label: 'GitHub 开源仓库 (93★) ↗', href: 'https://github.com/lincotalk/linco-bridge' },
              { label: 'Linco Talk 官网 ↗', href: 'https://www.lincotalk.com/' },
              { label: 'B 站实机演示视频 ↗', href: 'https://www.bilibili.com/video/BV18Fgf6CEpC/' }
            ],
            pillars: [
              '01 零迁移桥接 · WebSocket 守护进程',
              '02 多 Agent 兼容 · Claude / Codex / OpenClaw',
              '03 UniApp 一码多端 · 微信小程序 & H5',
              '04 开源社群 · 93★ & 5 × 450 人开发者群',
              '05 AI Skill 内容流 · 公众号 9,000+ 商业合作',
              '06 短视频冷启动 · 抖音 3 日单条破 10W+'
            ]
          }
        }
      },
      {
        id: 'insightagent',
        category: '用户反馈分析',
        title: 'InsightAgent',
        role: '小米 · AI 产品经理（0-1 独立全栈交付）',
        workLabel: '小米 · Multi-Agent 洞察平台',
        scope: 'Multi-Agent · Full-Stack · LangChain · Analytics',
        location: 'Beijing',
        year: '2025–2026',
        bg: '#E4EBE5',
        fg: '#111521',
        screenshot: 'assets/insightagent/home.webp?v=2',
        thumb: 'assets/insightagent/thumb.webp?v=2',
        url: '',
        summary: '在小米独立完成多智能体趋势洞察与反馈分析平台从 0 到 1 的全栈交付，将跨平台海量声量自动转化为优先级决策与可追溯需求文档。',
        complianceNote: '注：基于信息安全与保密合规要求，本页展示的界面与演示视频均采用按真实生产量级脱敏重构的演示数据集，不涉及企业内部未公开业务数据。',
        kpis: [
          { value: '+90%', label: '反馈洞察与测试提效' },
          { value: '28.5W+', label: '跨平台有效评论规模' },
          { value: '3亿+', label: '聚合互动点赞声量' },
          { value: '4', label: '协作智能体闭环' }
        ],
        mediaShowcase: {
          muted: true,
          fullDemoVideo: 'assets/insightagent/tour.mp4?v=2',
          fullDemoPoster: 'assets/insightagent/analysis.webp?v=2',
          fullDemoKicker: 'PRODUCT FILM · 00:24',
          fullDemoTitle: '从海量声量，到可追溯 PRD',
          fullDemoCaption: '',
          fullDemoFootnote: '演示视频采用按真实生产量级脱敏重构的演示数据集，不涉及企业内部未公开业务数据。',
          stackGallery: {
            kicker: 'INTERFACE GALLERY',
            title: '四大核心工作台',
            items: [
              {
                id: 'analytics',
                title: '全平台声量趋势与严重度洞察',
                tag: 'ANALYTICS',
                img: 'assets/insightagent/analytics.webp?v=2'
              },
              {
                id: 'analysis',
                title: 'Multi-Agent 聚类与三维优先级评分',
                tag: 'SCORING',
                img: 'assets/insightagent/analysis.webp?v=2'
              },
              {
                id: 'document',
                title: '端到端可追溯 PRD 工作台',
                tag: 'PRD STUDIO',
                img: 'assets/insightagent/document.webp?v=2'
              },
              {
                id: 'collection',
                title: '多平台并发采集与批次调度',
                tag: 'COLLECTION',
                img: 'assets/insightagent/collection.webp?v=2'
              }
            ]
          }
        }
      },
      {
        id: 'enterprise',
        category: '大模型评测',
        title: 'Enterprise Eval',
        workLabel: '开通金融 · 大模型评测平台',
        role: '开通金融 · 0-1 独立全栈大模型评测平台',
        scope: 'LLM Benchmark · Multimodal · Full-Stack',
        location: 'Beijing',
        year: '2025',
        bg: '#E6EAF2',
        fg: '#1C1D20',
        previewTag: 'KAITONG FINANCE · LLM BENCHMARK',
        previewStat: '+83.3%',
        previewSub: '15+ 模型评估 · 承接 85% 算法日常验证',
        screenshot: 'assets/enterprise/eval-text-overview.png',
        url: '',
        urlLabel: '',
        summary: '0-1 独立全栈搭建 12 模块企业级大模型性能评测平台，覆盖文本、视觉多模态与实体识别，评测提效 83.3%，承接算法团队 85% 日常迭代验证。',
        complianceNote: '注：基于信息安全与保密合规要求，本页展示的评测界面采用公开模型与脱敏示例样本实测截图，不涉及企业内部业务数据与私有模型配置。',
        metrics: ['金融评测提效 83.3%', '承接 85% 算法日常验证', '15+ 主流模型评估', '月均 200+ 自动化任务'],
        kpis: [
          { value: '+83.3%', label: '模型评测流程提效' },
          { value: '85%', label: '承接算法团队日常验证' },
          { value: '15+', label: '覆盖文本/多模态主流模型' },
          { value: '200+', label: '月均自动化评测任务' }
        ],
        mediaShowcase: {
          muted: true,
          fullDemoVideo: 'assets/enterprise/tour.mp4?v=1',
          fullDemoPoster: 'assets/enterprise/eval-text-compare.png',
          fullDemoKicker: 'PRODUCT FILM · 00:45',
          fullDemoTitle: '多模型并发压测，从流式输出到横评归档',
          fullDemoCaption: '',
          fullDemoFootnote: '演示视频采用公开模型与脱敏示例样本实机录制，不涉及企业内部业务数据与私有模型配置。',
          stackGallery: {
            kicker: 'INTERFACE GALLERY',
            title: '三大核心评测工作台',
            items: [
              {
                id: 'compare',
                title: '同轮次多模型并排横评与推理对照',
                tag: 'COMPARE',
                img: 'assets/enterprise/eval-text-compare.png'
              },
              {
                id: 'rounds',
                title: '单模型逐轮流式明细与稳定性核查',
                tag: 'DRILL-DOWN',
                img: 'assets/enterprise/eval-text-rounds.png'
              },
              {
                id: 'history',
                title: '评测快照持久化归档与一键回放',
                tag: 'ARCHIVE',
                img: 'assets/enterprise/eval-text-history.png'
              }
            ]
          }
        }
      },
      {
        id: 'vertical',
        category: '垂直应用与研究',
        title: 'Vertical AI & Lab',
        workLabel: '多模态研究 · 医疗 & 机器人',
        role: '农业大模型 · 多模态医疗 & 具身机器人',
        scope: 'Multi-Agent · Multimodal LLM · Embodied AI',
        year: '2024–2025',
        bg: '#1C1D20',
        fg: '#FFFFFF',
        previewTag: 'RESEARCH · 20+ AWARDS',
        previewStat: '1st',
        previewSub: '医疗 AI 全国一等奖 · 2 项发明专利',
        screenshot: '',
        url: '',
        urlLabel: '',
        summary: '横跨农业大模型“奇稷”、UE5 数字孪生、女装 Multi-Agent 营销，以及医疗 AI 全国一等奖与具身机器人全国二等奖。',
        metrics: ['服装营销提效 25–30 倍', '京东健康全国一等奖', '申昊杯全国二等奖', '2 项发明专利 & 1 篇论文'],
        kpis: [
          { value: '30×', label: '女装 Multi-Agent 内容提效' },
          { value: '1st', label: '京东健康医疗 AI 全国一等奖' },
          { value: '2 项', label: '已申请核心发明专利' },
          { value: '20+', label: '国家级与省部级竞赛奖项' }
        ],
        sections: [
          {
            heading: '北京市农林科学院（赵春江院士团队）',
            bullets: [
              '参与农业全产业链多模态大模型“奇稷（QeeG）”产品落地，基于 AutoGen 构建多专家协作与引用溯源工作流。',
              '融合 UE5、改进 LLM 微调、分层智能体与强化学习打造小汤山蔬菜数字孪生系统（省一等奖）；参与科技创新 2030 重大项目。'
            ]
          },
          {
            heading: 'Multi-Agent 营销、医疗诊断与具身机器人',
            bullets: [
              '随机种子：为知名女装品牌打造 AutoGen Multi-Agent 自动化营销流，内容生产效率提升 25–30 倍。',
              '医院病历智能辅助诊断系统（京东健康全国总决赛一等奖，发明专利 1 项）；无人实验室仪器柔顺连接系统（申昊杯全国总决赛二等奖，发明专利 1 项）。',
              '融乘数科 AI 算法工程师经历：垂直数据构建、LoRA 微调、RAG 优化与开源模型国产化部署验证。'
            ]
          }
        ],
        recognition: {
          kicker: 'SELECTED RECOGNITION · 5 NATIONAL & REGIONAL HONORS',
          title: '精选国家级竞赛与科研实证',
          proofLabel: '凭证',
          stageImg: 'assets/awards/jd-health-stage.webp',
          stageTag: 'CAAI · JD HEALTH · 2024',
          stageTitle: '京东健康 · 全球医疗 AI 创新大赛全国总决赛一等奖',
          stageSub: '中国人工智能学会主办 · 医疗健康大模型赛道 · 50,000 元',
          items: [
            {
              year: '2024',
              title: '京东健康 · 全球医疗 AI 创新大赛（CAAI）',
              detail: '医疗健康大模型应用 · 50,000 元奖金',
              award: '全国一等奖',
              cert: 'assets/awards/jd-health-cert.webp',
              certCaption: '京东健康 · 全球医疗 AI 创新大赛（中国人工智能学会）全国总决赛一等奖'
            },
            {
              year: '2024',
              title: '“申昊杯”第六届中国研究生机器人创新设计大赛',
              detail: '第一完成人 · 无人实验室多模态认知机器人',
              award: '全国二等奖',
              cert: 'assets/awards/shenhao-cup.webp',
              certCaption: '“申昊杯”第六届中国研究生机器人创新设计大赛全国总决赛二等奖'
            },
            {
              year: '2024',
              title: 'CCF 大模型安全挑战赛 · 阿里云天池',
              detail: '第一完成人 · 全球 310 队红队安全攻防',
              award: '复赛第 4 / 初赛第 2',
              cert: 'assets/awards/ccf-llm-sec.webp',
              certCaption: '2024 CCF 大模型安全挑战赛（阿里云天池）复赛第 4 名'
            },
            {
              year: '2024',
              title: '数字中国创新大赛 · 数据要素赛道',
              detail: '肝柔相济医疗大模型 · 4 / 2,200',
              award: '全国三等奖',
              cert: 'assets/awards/digital-china.webp',
              certCaption: '2024 数字中国创新大赛全国总决赛三等奖'
            },
            {
              year: '2025',
              title: '第二十届中国研究生电子设计竞赛',
              detail: '第一完成人 · 大模型蔬菜数字孪生系统',
              award: '华北一等奖',
              cert: 'assets/awards/gdec-2025.webp',
              certCaption: '第二十届中国研究生电子设计竞赛华北分赛区团队一等奖'
            }
          ]
        }
      }
    ],

    galleryRow1: [
      { type: 'image', id: 'waynex', bg: '#E3E6EC', fg: '#1C1D20', src: 'assets/waynex/hero-home.png', caption: 'Waynex · 首页与流光入口', badge: '12,673 用户' },
      { type: 'video', id: 'waynex', tour: 'ai', bg: '#1C1D20', fg: '#FFFFFF', video: 'assets/waynex/ai.mp4', poster: 'assets/waynex/ai.webp', caption: 'Personal Agent · 多轮决策对话', badge: 'LIVE DEMO' },
      { type: 'video', id: 'insightagent', bg: '#DFEAE2', fg: '#111521', video: 'assets/insightagent/preview.mp4?v=2', poster: 'assets/insightagent/thumb.webp?v=2', caption: 'InsightAgent · 用户反馈分析', badge: 'XIAOMI' },
      { type: 'image', id: 'linco', bg: '#E8EFEA', fg: '#1C1D20', src: 'assets/linco/linco-bridge-hero.png', caption: 'Linco Bridge · 跨端本地 Agent 开源桥接', badge: '93★ OSS' }
    ],
    galleryRow2: [
      { type: 'video', id: 'waynex', tour: 'apply', bg: '#D8DDE4', fg: '#1C1D20', video: 'assets/waynex/apply.mp4', poster: 'assets/waynex/apply.webp', caption: '网申助手 · AI 一键填表', badge: 'LIVE DEMO' },
      { type: 'video', id: 'waynex', tour: 'mail', bg: '#1E2025', fg: '#FFFFFF', video: 'assets/waynex/mail.mp4', poster: 'assets/waynex/mail.webp', caption: '批量邮箱投递 · 人工确认门控', badge: '30万+ 投递' },
      { type: 'video', id: 'waynex', tour: 'progress', bg: '#E4E0D8', fg: '#1C1D20', video: 'assets/waynex/progress.mp4', poster: 'assets/waynex/progress.webp', caption: '投递进度看板 · 日程智能跟进', badge: '50.7% 代码' },
      { type: 'video', id: 'enterprise', bg: '#E6EAF2', fg: '#1C1D20', video: 'assets/enterprise/preview.mp4?v=1', poster: 'assets/enterprise/eval-text-overview.png', caption: 'Enterprise Eval · 多模型评测与性能对比', badge: '+83.3% 提效' }
    ],

    aboutModal: {
      kicker: 'ABOUT · 履历与荣誉',
      title: '栗润腾 — 兼具算法深度、全栈交付与商业增长的 AI 产品经理',
      intro: '2023 年起持续深耕大模型应用与 AI 产品，控制工程硕士（清华大学孙富春导师联合培养）。熟练使用 Claude Code、Codex、Cursor、Antigravity 等 AI Coding 工具以可运行系统替代静态原型，覆盖求职、开发者工具、小米 AIoT、金融、农业、医疗与营销多场景。',
      expTitle: '工作与实习经历',
      eduTitle: '教育背景',
      honorsTitle: '核心奖项与知识产权（20+）',
      experiences: [
        { period: '2026.04 – 至今', company: '深圳大道云科技有限公司', role: 'AI 产品经理', desc: '主导 Waynex AI 求职平台（12,673 注册 / 30万+ 投递 / 50.7% 源码变更）、开源平台 Linco Bridge（93★ / 5 大社群）、Linco AI IM 及自研 AI Skill 自动化内容增长。' },
        { period: '2025.10 – 2026.02', company: '小米科技有限责任公司', caseLabel: '查看 InsightAgent 用户反馈分析平台', caseId: 'insightagent', role: 'AI 产品经理（实习）', desc: '独立全栈交付趋势分析平台与测试辅助平台；结合 MiMo 大模型开发 Trend Agent，相关工作效率提升 90% 以上。' },
        { period: '2025.07 – 2025.10', company: '开通金融信息服务（北京）有限公司', role: 'AI 产品经理（实习）', desc: '0-1 独立全栈搭建 12 模块模型性能评测平台（15+ 模型 / 月均 200+ 任务 / 提效 83.3%）；重构企业智能客服路由策略。' },
        { period: '2024.09 – 2025.07', company: '北京市农林科学院（赵春江院士团队）', role: 'AI 产品经理（实习）', desc: '深度参与“奇稷”多模态农业大模型产品化、小汤山 UE5+LLM 数字孪生试点（省一等奖）及科技创新 2030 重大项目。' },
        { period: '2024.03 – 2024.06', company: '随机种子（北京）科技有限公司', role: 'AI 营销产品经理（实习）', desc: '基于 AutoGen 设计服装行业 Multi-Agent 自动化营销工作流，推动 MVP 落地，内容生产效率提升 25–30 倍。' },
        { period: '2023.12 – 2024.03', company: '苏州市融乘数科智能科技有限责任公司', role: 'AI 算法工程师（实习）', desc: '负责多领域数据集构建、Prompt 与 LoRA 微调、RAG 优化及开源模型国产化部署验证。' }
      ],
      education: [
        { school: '北京信息科技大学 · 控制工程（全日制硕士）', period: '2023.09 – 2026.06', detail: '清华大学联合培养（导师：清华孙富春）· 研究方向：大模型垂直领域应用；2025.07–08 赴澳门科技大学交流（具身智能与多模态大模型）。' }
      ],
      honorsProofLabel: '凭证',
      honors: [
        {
          year: '2024',
          title: '京东健康 · 全球医疗 AI 创新大赛（CAAI 主办）',
          detail: '医疗健康大模型创新应用 · 50,000 元奖金',
          award: '全国总决赛一等奖',
          cert: 'assets/awards/jd-health-cert.webp',
          certCaption: '京东健康 · 全球医疗 AI 创新大赛（中国人工智能学会）全国总决赛一等奖'
        },
        {
          year: '2024',
          title: '“申昊杯”第六届中国研究生机器人创新设计大赛',
          detail: '第一完成人 · 多模态认知大模型无人实验室柔顺连接机器人',
          award: '全国总决赛二等奖',
          cert: 'assets/awards/shenhao-cup.webp',
          certCaption: '“申昊杯”第六届中国研究生机器人创新设计大赛全国总决赛二等奖'
        },
        {
          year: '2024',
          title: 'CCF 大模型安全挑战赛 · 阿里云天池',
          detail: '第一完成人 · 内容安全检测器红队攻击（全球 310 支队伍）',
          award: '复赛第 4 / 初赛第 2',
          cert: 'assets/awards/ccf-llm-sec.webp',
          certCaption: '2024 CCF 大模型安全挑战赛（阿里云天池）复赛第 4 名'
        },
        {
          year: '2024',
          title: '数字中国创新大赛 · 数据要素赛道',
          detail: '“肝柔相济”医疗大模型医患交互平台（4 / 2,200）',
          award: '全国总决赛三等奖',
          cert: 'assets/awards/digital-china.webp',
          certCaption: '2024 数字中国创新大赛全国总决赛三等奖'
        },
        {
          year: '2025',
          title: '第二十届中国研究生电子设计竞赛',
          detail: '第一完成人 · 基于大语言模型的蔬菜生长数字孪生决策系统',
          award: '华北赛区一等奖',
          cert: 'assets/awards/gdec-2025.webp',
          certCaption: '第二十届中国研究生电子设计竞赛华北分赛区团队一等奖'
        },
        {
          year: '2024–25',
          title: '核心知识产权与学术成果',
          detail: '多模态病历信息抽取方法；多模态测控仪器智能连接方法及装置',
          award: '2 项发明专利 & 1 篇论文'
        }
      ],
      portrait: {
        img: 'assets/about/macau-walk.jpg',
        alt: '栗润腾 · 澳门雨夜',
        caption: 'MACAU · 2025 — 澳门科技大学暑期交流期间'
      },
      momentsTitle: '代码之外 · 个人瞬间',
      moments: [
        {
          img: 'assets/about/graduation.jpg',
          pos: '50% 24%',
          tag: 'BEIJING · 2026',
          title: '硕士毕业 · 自动化学院（人工智能学院）',
          sub: '控制工程硕士 · 清华大学联合培养'
        },
        {
          img: 'assets/about/macau-profile.jpg',
          pos: '50% 38%',
          tag: 'MACAU · 2025',
          title: '澳门旧城雨夜 · 暑期交流',
          sub: '澳门科技大学 · 具身智能与多模态大模型方向'
        }
      ]
    }
  },

  en: {
    pageTitle: 'Runteng Li • AI Product Manager & Builder',
    creditDefault: 'Built by Runteng Li',
    creditHover: '栗润腾 · AI Builder',
    navHome: 'Home',
    navWork: 'Work',
    navAbout: 'About',
    navContact: 'Contact',
    navMenu: 'Menu',
    navResume: 'Download Resume ↓',
    navResumeShort: 'Resume PDF',
    menuLabel: 'NAVIGATION',
    socialsLabel: 'LINKS',
    versionLabel: 'VERSION',
    localTimeLabel: 'LOCAL TIME',
    viewBadge: 'View',
    hangerHTML: 'Located in<br/>Shenzhen, CN',
    heroRoleKicker: '0 → 1 · FULL-STACK',
    heroRoleHTML: 'AI Product Manager<br/>&amp; Full-Stack Builder',
    footerStatusText: 'Shenzhen · Open to AI PM Roles',
    marqueeHTML: 'Runteng Li <span class="spacer">—</span> 栗润腾 <span class="spacer">—</span>',

    introStatementLead: 'Shipping AI products from 0 to live, scaling real-world Agent growth.',
    introStatementSub: 'Replacing static mockups with production code, live users, and sustainable unit economics.',
    introStatement: 'Shipping AI products from 0 to live, scaling real-world Agent growth. Replacing static mockups with production code, live users, and sustainable unit economics.',
    introBody: 'M.Eng. in Control Engineering (jointly supervised with Tsinghua University). Bridging algorithm R&D, full-stack execution, and growth—leading a 12,673-user AI career platform and open-source Agent tools.',
    aboutBtn: 'About me',

    recentWorkLabel: 'RECENT WORK',
    recentWorkHint: '2024 — 2026',
    ctaWaynexPill: 'Visit Waynex Live',
    ctaBridgePill: 'Linco Bridge on GitHub',
    ctaResumePill: 'Resume',
    caseMetaRole: 'Role',
    caseMetaScope: 'Scope',
    caseMetaLocation: 'Location',
    watchDemo: 'Watch demo',
    zoomImage: 'View full image',
    decisionsKicker: 'PRODUCT DECISIONS',
    decisionsTitle: 'Three Defining Trade-offs Behind Waynex',
    liveSiteBtn: 'Live site',
    openRepoBtn: 'GitHub',
    downloadResume: 'Download résumé',
    nextCaseLabel: 'Next case',
    nextCaseCursor: 'Next case',
    allWorkBtn: 'All work',
    workPageHeadline: 'Creating next level<br/>AI products',
    workFilterAll: 'All',
    workFilterProduct: 'AI Products',
    workFilterOss: 'OSS & Research',
    workColProject: 'PROJECT',
    workColLocation: 'LOCATION',
    workColScope: 'SERVICES',
    workColYear: 'YEAR',
    contactPageHeadline: '<span class="cta-line">Let\'s start a</span><span class="cta-line">project together</span>',
    contactDetailsLabel: 'CONTACT DETAILS',
    contactLocationLabel: 'LOCATION & TIME',
    contactLocationVal: 'Shenzhen, China (Open to AI PM Roles)',
    contactSendBtn: 'Send it!',
    contactSentToast: 'Mail client opened & inquiry copied to clipboard',
    contactFields: [
      { id: 'name', num: '01', label: "What's your name?", placeholder: 'Alex Chen *', required: true },
      { id: 'email', num: '02', label: "What's your email?", placeholder: 'alex@company.com *', type: 'email', required: true },
      { id: 'org', num: '03', label: "What's the name of your organization?", placeholder: 'Company / AI Team' },
      { id: 'topic', num: '04', label: 'What role or collaboration are you exploring?', placeholder: 'AI PM role, Agent product, advisory...' },
      { id: 'message', num: '05', label: 'Your message', placeholder: 'Hello Runteng, can we chat about...', textarea: true }
    ],
    aboutPageHeadline: 'Shipping AI-native products from zero to production growth.',
    aboutPillarsTitle: 'How I help teams ship',
    aboutPillars: [
      { num: '01', title: '0 → 1 AI-Native Product & Monetization', desc: 'From problem framing and UX craft to tiered pricing and Token unit-cost modeling—leading Waynex to 12,673 users and 300K+ applications.' },
      { num: '02', title: 'Agent Architecture & Eval Systems', desc: 'Designing long-term memory, human-in-the-loop permission gates, model failover, and automated eval suites (+83.3% benchmarking speed).' },
      { num: '03', title: 'Full-Stack Builder & AI Skill Growth', desc: 'Replacing static prototypes with shipped code (204 commits, 50.7% codebase share) backed by reusable AI Skill growth workflows.' }
    ],

    footerCtaHTML: '<span class="cta-line"><span class="cta-avatar"><img src="assets/hero-original.jpg" alt="Runteng Li"/></span>Let\'s build</span><span class="cta-line">together</span>',
    getInTouchBtn: 'Get in touch',
    previewResumePill: 'Preview Resume PDF ↗',
    resumeShort: 'Resume PDF',
    profileLink: 'Profile',
    copiedPrefix: 'Copied: ',

    works: [
      {
        id: 'waynex',
        category: 'AI career platform',
        title: 'Waynex',
        workLabel: '0–1 Product & Full-Stack',
        role: 'AI Native Career Platform · 0-1 & Full-Stack',
        scope: 'Web · Mobile KMP · Agent · Admin',
        year: '2026',
        bg: '#E2E5EC',
        fg: '#1C1D20',
        previewTag: 'WAYNEX · LIVE PRODUCTION',
        previewStat: '12,673',
        previewSub: 'Users · 300K+ Applications · 50.7% LOC',
        screenshot: 'assets/waynex/hero-home.png',
        url: 'https://waynex.lincolab.com/',
        urlLabel: 'Visit Waynex Live',
        summary: 'Reimagining campus job hunting with a Personal Agent—shipped from zero to real growth and sustainable unit economics.',
        metrics: ['12,673 Registered Users', '300K+ Applications (23+/user)', '204 Commits / 50.7% LOC', '29-Module Admin & Cost Stack'],
        kpis: [
          { value: '12,673', label: 'Registered Users' },
          { value: '300K+', label: 'Applications · 23+/User' },
          { value: '50.7%', label: 'Core Codebase Share' },
          { value: '29', label: 'Ops & Cost Console Modules' }
        ],
        mediaShowcase: {
          fullDemoKicker: 'WALKTHROUGH · 01:40',
          fullDemoTitle: 'Personal Agent: From 4D Career Diagnosis to Application Loop',
          fullDemoCaption: 'Multi-turn career reasoning, structured 4D diagnosis report, and seamless handoff to job search & resume tailoring.',
          fullDemoVideo: 'assets/waynex/demo-full.mp4',
          fullDemoPoster: 'assets/waynex/demo-full.webp',
          toursKicker: 'PRODUCT TOUR',
          toursTitle: 'Six Core Career Workflows',
          tours: [
            {
              id: 'ai',
              tab: 'AI Agent',
              title: 'Multi-turn reasoning & memory built for career decisions',
              desc: 'Synthesizes user experience, availability, and deadlines to surface ranked job tables and actionable next-step guidance.',
              video: 'assets/waynex/ai.mp4',
              poster: 'assets/waynex/ai.webp'
            },
            {
              id: 'resume',
              tab: 'Resume Studio',
              title: '3-pane structured editor, live layout preview & AI polish',
              desc: 'Modular resume blocks, instant WYSIWYG layout rendering, per-JD AI rewriting, version control, and pixel-clean PDF export.',
              video: 'assets/waynex/resume.mp4',
              poster: 'assets/waynex/resume.webp'
            },
            {
              id: 'mail',
              tab: 'Batch Mail',
              title: 'Tailored cover letters with explicit human sign-off',
              desc: 'Auto-drafts tailored emails paired with matching resumes; users inspect, edit, and explicitly approve before dispatch.',
              video: 'assets/waynex/mail.mp4',
              poster: 'assets/waynex/mail.webp'
            },
            {
              id: 'apply',
              tab: 'Autofill',
              title: 'One-click browser companion synced to structured resumes',
              desc: 'Maps structured resume data into employer portals automatically while preserving instant undo and manual review cues.',
              video: 'assets/waynex/apply.mp4',
              poster: 'assets/waynex/apply.webp'
            },
            {
              id: 'jobs',
              tab: 'Job Hub',
              title: 'Multi-facet campus & graduate opportunity aggregation',
              desc: 'Filter by city, industry, cohort, and company type with one-click email dispatch and live status sync.',
              video: 'assets/waynex/jobs.mp4',
              poster: 'assets/waynex/jobs.webp'
            },
            {
              id: 'progress',
              tab: 'Pipeline',
              title: 'End-to-end Kanban, list & calendar interview tracker',
              desc: 'Tracks roles from shortlist to offer while parsing inbound assessment/interview emails into reminders.',
              video: 'assets/waynex/progress.mp4',
              poster: 'assets/waynex/progress.webp'
            }
          ],
          panorama: {
            kicker: 'CAMPUS PANORAMA',
            img: 'assets/waynex/campus-panorama-ui.png',
            caption: 'Six-city campus hiring explorer across Chengdu, Beijing, Shanghai, Hangzhou, Shenzhen, and Guangzhou.'
          },
          mobileShowcase: {
            kicker: 'MOBILE · KMP / KUIKLY',
            title: 'End-to-End Mobile Experience',
            desc: 'Built with Kotlin Multiplatform across landing, boarding-pass registration, tiered monetization, and the pocket Personal Agent—synced live with Web.',
            screens: [
              {
                img: 'assets/waynex/mobile-home.png',
                shortTab: '01 Home',
                label: '01 · Mobile Home & AI Composer',
                sub: 'Natural-Language Prompt · 5 Quick-Launch Modules'
              },
              {
                img: 'assets/waynex/mobile-login.png',
                shortTab: '02 Sign Up',
                label: '02 · Boarding-Pass Login / Sign Up',
                sub: 'Departure ✈ Offer Motif · Referral Upgrade & Privacy Gate'
              },
              {
                img: 'assets/waynex/mobile-membership.png',
                shortTab: '03 Plus Tier',
                label: '03 · Membership Tiers & AI Quota',
                sub: '7-Day Plus Onboarding Unlock · Pricing Carousel & Referrals'
              },
              {
                img: 'assets/waynex/mobile-chat.png',
                shortTab: '04 AI Agent',
                label: '04 · Companion AI Agent',
                sub: '1v1 Career Advisor · Cloud Memory & Strategy'
              },
              {
                img: 'assets/waynex/mobile-jobs.png',
                shortTab: '05 Job Hub',
                label: '05 · Live Campus Directory',
                sub: 'Multi-Facet Filters · Real-Time Deadlines'
              },
              {
                img: 'assets/waynex/mobile-profile.png',
                shortTab: '06 Profile',
                label: '06 · Profile & Quota Sync',
                sub: 'Pipeline Stats · Resume Progress · Quota Sync'
              }
            ]
          },
          adminShowcase: {
            kicker: 'OPERATIONS & COST',
            title: 'AI PM Growth Cockpit & Token Unit-Cost Console',
            desc: 'Unifies site UV attribution, auth conversion funnels, 14-day growth trends, lifecycle readiness, and per-user/model AI Token cost accounting to guide iteration and pricing.',
            img: 'assets/waynex/admin-cockpit.png',
            caption: 'Waynex Operations & Growth Console — AI PM Growth Cockpit',
            pillars: [
              '01 Executive · Growth Cockpit',
              '02 Users & Billing · Tiers & Orders',
              '03 Acquisition · Attribution Funnels',
              '04 Data & Cost · AI Token Metering',
              '05 Job Ops · Review Queue',
              '06 Governance · Access & Alerts'
            ]
          },
          engineeringProof: {
            kicker: 'ENGINEERING VELOCITY',
            title: 'Full-Stack AI Builder: #1 Contributor Across All 3 Windows',
            desc: 'Measured across 1,085 non-merge commits in the Waynex monorepo, excluding docs, backups, exports, lockfiles, and merges. Even excluding tests, last-30-day share reaches 48.59%.',
            img: 'assets/waynex/git-contribution-proof.png',
            highlights: [
              { period: 'All-Time · 09/04 – 12/21', value: '40.03%', sub: '295,504 LOC · Rank #1' },
              { period: 'Last 60 Days · 10/21 – 12/21', value: '47.31%', sub: '246,328 LOC · Rank #1' },
              { period: 'Last 30 Days · 11/21 – 12/21', value: '50.66%', sub: '200,293 LOC · Rank #1' }
            ]
          }
        },
        decisions: [
          {
            num: '01',
            title: 'Why a Personal Agent instead of another job board?',
            body: 'Graduates do not suffer from a shortage of listings—they suffer from decision paralysis. A memory-backed Agent unifies matching, resume tailoring, and applying around concrete offer outcomes.'
          },
          {
            num: '02',
            title: 'Where to draw the safety boundary for external writes?',
            body: 'AI handles rewriting, cover letters, and portal field mapping, while irreversible external emails remain locked behind explicit human approval, failover routing, and auditable receipts.'
          },
          {
            num: '03',
            title: 'How to sustain healthy unit economics under heavy AI usage?',
            body: 'Per-user and per-scenario Token metering feeds directly into tiered quotas, onboarding 7-day Plus unlocks, quarterly subscriptions, and referral loops—maintaining strong gross margin.'
          }
        ],
        sections: [
          {
            heading: 'End-to-End Product Loops & Full-Stack Delivery',
            bullets: [
              'Job Discovery: Company/role directory, multi-facet filters, recommendations, and pipeline tracking.',
              'Resume Studio: PDF/DOCX parsing, source verification, JD tailoring, multi-version control, and PDF export.',
              'Auto-Apply & Follow-Up: Form autofill, batch authorized email dispatch, inbound mail parsing, and interview reminders.',
              '204 non-merge commits in 60 days (50.7% of team codebase) across Web, API, Admin, Mobile, Agent, and tests.'
            ]
          },
          {
            heading: 'Personal Agent Architecture & Safety Boundaries',
            body: 'Multi-turn tool orchestration across search, company analysis, resume edits, email apply, and calendar sync—engineered with long-term memory, human-in-the-loop permission gates, model failover, and audit receipts.'
          },
          {
            heading: 'Growth Telemetry & Token Unit Economics',
            body: 'Built a 6-pillar, 29-entry operations console, unified cross-platform event tracking, D1/D7 cohort retention funnels, tiered subscriptions, and per-user/model Token cost attribution.'
          }
        ]
      },
      {
        id: 'linco',
        category: 'Open-source agent bridge',
        title: 'Linco Bridge',
        workLabel: 'Open-Source & Ecosystem',
        role: 'Open-Source Cross-Device Agent Bridge & Ecosystem',
        scope: 'WeChat Mini Program · Web · OSS · Growth',
        location: 'Shenzhen',
        year: '2026',
        bg: '#E8EFEA',
        fg: '#1C1D20',
        previewTag: 'OPEN SOURCE · CROSS-DEVICE',
        previewStat: '93★',
        previewSub: 'GitHub Stars · 5 Core Dev Communities',
        screenshot: 'assets/linco/linco-bridge-hero.png',
        url: 'https://github.com/lincotalk/linco-bridge',
        urlLabel: 'Open GitHub Repository',
        summary: 'An open-source cross-device bridge for local AI Agents—connect to desktop Codex and Claude Code sessions directly from WeChat and Web without migrating your environment.',
        metrics: ['93 GitHub Stars / 380 Commits', '5 Groups (400–500 Members ea.)', '9,000+ WeChat · Brand Deals', '100K+ Douyin Views in 3 Days'],
        kpis: [
          { value: '93★', label: 'GitHub Stars · 380 Commits' },
          { value: '2,200+', label: '5 Developer Communities' },
          { value: '9,000+', label: 'WeChat Followers · Deals' },
          { value: '100K+', label: 'Douyin Views in 3 Days' }
        ],
        mediaShowcase: {
          fullDemoVideo: 'assets/linco/linco-bridge-demo.mp4',
          fullDemoPoster: 'assets/linco/linco-demo-poster.webp',
          fullDemoKicker: 'PRODUCT FILM · 01:27',
          fullDemoTitle: 'Seamless Cross-Device Agent Continuity',
          fullDemoCaption: 'Start a local Codex or Claude Code session on desktop and continue it live from mobile—full context, real-time streaming, and zero environment migration.',
          playInView: true,
          mobileShowcase: {
            kicker: 'WECHAT MINI PROGRAM · UNIAPP',
            title: 'Live WeChat Mini Program Walkthrough',
            desc: 'Built once in UniApp for WeChat Mini Program and H5—pair local Codex, Claude Code, Hermes, and OpenClaw instances and continue active workflows from anywhere.',
            screens: [
              {
                img: 'assets/linco/mini-01-bridge.png',
                shortTab: '01 Bridge Hub',
                label: '01 · Multi-Agent Bridge Hub',
                sub: 'One-Tap Pairing · Codex · Claude Code · Hermes · OpenClaw'
              },
              {
                img: 'assets/linco/mini-02-connect.png',
                shortTab: '02 CLI Pairing',
                label: '02 · Zero-Migration 3-Command Pairing',
                sub: 'npm install -g linco-connect · Scoped Token & WebSocket Daemon'
              },
              {
                img: 'assets/linco/mini-03-messages.png',
                shortTab: '03 Inbox',
                label: '03 · Unified Multi-Agent Session Inbox',
                sub: 'Monitor Parallel Local Agent Tasks & Real-Time Updates'
              },
              {
                img: 'assets/linco/mini-04-workspace.png',
                shortTab: '04 Workspace',
                label: '04 · Mobile Workspace & Voice Input',
                sub: 'Direct Local Repo Threads · File Access & Voice Composer'
              },
              {
                img: 'assets/linco/mini-05-drawer.png',
                shortTab: '05 Sessions',
                label: '05 · Git-Indexed Session Archive',
                sub: 'Search Commit Threads · Seamless Cross-Device Continuity'
              }
            ]
          },
          stackGallery: {
            kicker: 'OPEN SOURCE & ECOSYSTEM',
            title: 'Open Source & Ecosystem',
            items: [
              {
                id: 'github',
                title: 'GitHub Repository · lincotalk/linco-bridge (93★ · MIT)',
                tag: 'OPEN SOURCE',
                img: 'assets/linco/github-repo.png'
              },
              {
                id: 'lincotalk',
                title: 'Linco Talk · AI-Native Agentic IM',
                tag: 'AGENTIC IM',
                img: 'assets/linco/official-site.png'
              }
            ]
          },
          ossExperience: {
            kicker: 'LIVE ACCESS · OSS & GROWTH',
            title: 'Open-Source Launch, Mini Program & Growth',
            desc: 'Led open-source positioning, technical docs, live demos, and 5 developer communities—paired with reusable AI Skill content workflows driving 9,000+ WeChat followers with brand partnerships and 100K+ views in 3 days.',
            qrImg: 'assets/linco/mini-program-qr.png',
            qrTitle: 'Scan in WeChat to Try Live',
            qrSub: 'Search "agent桥接器" or scan the Mini Program code for the open-source demo',
            links: [
              { label: 'GitHub Repository (93★) ↗', href: 'https://github.com/lincotalk/linco-bridge' },
              { label: 'Linco Talk Website ↗', href: 'https://www.lincotalk.com/' },
              { label: 'Watch Demo on Bilibili ↗', href: 'https://www.bilibili.com/video/BV18Fgf6CEpC/' }
            ],
            pillars: [
              '01 Zero-Migration · WebSocket Daemon',
              '02 Multi-Agent · Claude / Codex / OpenClaw',
              '03 UniApp · WeChat Mini Program & H5',
              '04 Open Source · 93★ & 5 Dev Communities',
              '05 AI Skill Engine · 9,000+ WeChat & Deals',
              '06 Cold-Start Reach · 100K+ Views in 3 Days'
            ]
          }
        }
      },
      {
        id: 'insightagent',
        category: 'Feedback analytics',
        title: 'InsightAgent',
        role: 'Xiaomi · AI Product Manager (0-1 Full-Stack)',
        workLabel: 'Xiaomi · Multi-Agent Platform',
        scope: 'Multi-Agent · Full-Stack · LangChain · Analytics',
        location: 'Beijing',
        year: '2025–2026',
        bg: '#E4EBE5',
        fg: '#111521',
        screenshot: 'assets/insightagent/home.webp?v=2',
        thumb: 'assets/insightagent/thumb.webp?v=2',
        url: '',
        summary: 'Solo-built a multi-agent trend and user-insight platform at Xiaomi—turning cross-platform feedback streams into prioritized roadmaps and traceable PRDs.',
        complianceNote: 'Note: For confidentiality and data compliance, interface captures and walkthroughs use a sanitized demonstration dataset reflecting production scale rather than proprietary internal data.',
        kpis: [
          { value: '+90%', label: 'Workflow Efficiency Gain' },
          { value: '285K+', label: 'Cross-Platform Comments' },
          { value: '300M+', label: 'Aggregated Engagements' },
          { value: '4', label: 'Multi-Agent Pipeline' }
        ],
        mediaShowcase: {
          muted: true,
          fullDemoVideo: 'assets/insightagent/tour.mp4?v=2',
          fullDemoPoster: 'assets/insightagent/analysis.webp?v=2',
          fullDemoKicker: 'PRODUCT FILM · 00:24',
          fullDemoTitle: 'From Raw Signal to Traceable PRD',
          fullDemoCaption: '',
          fullDemoFootnote: 'Walkthrough uses a sanitized demonstration dataset reflecting production scale; no proprietary internal data is shown.',
          stackGallery: {
            kicker: 'INTERFACE GALLERY',
            title: 'Four Core Workspaces',
            items: [
              {
                id: 'analytics',
                title: 'Cross-Platform Signal Trends & Severity',
                tag: 'ANALYTICS',
                img: 'assets/insightagent/analytics.webp?v=2'
              },
              {
                id: 'analysis',
                title: 'Multi-Agent Clustering & Priority Scoring',
                tag: 'SCORING',
                img: 'assets/insightagent/analysis.webp?v=2'
              },
              {
                id: 'document',
                title: 'End-to-End Traceable PRD Studio',
                tag: 'PRD STUDIO',
                img: 'assets/insightagent/document.webp?v=2'
              },
              {
                id: 'collection',
                title: 'Multi-Platform Collection & Scheduling',
                tag: 'COLLECTION',
                img: 'assets/insightagent/collection.webp?v=2'
              }
            ]
          }
        }
      },
      {
        id: 'enterprise',
        category: 'LLM evaluation',
        title: 'Enterprise Eval',
        workLabel: 'LLM Benchmark Studio',
        role: 'Kaitong Finance · Solo 0-1 LLM Eval Platform',
        scope: 'LLM Benchmark · Multimodal · Full-Stack',
        location: 'Beijing',
        year: '2025',
        bg: '#E6EAF2',
        fg: '#1C1D20',
        previewTag: 'KAITONG FINANCE · LLM BENCHMARK',
        previewStat: '+83.3%',
        previewSub: '15+ Models · 85% Daily Algo Validation',
        screenshot: 'assets/enterprise/eval-text-overview.png',
        url: '',
        urlLabel: '',
        summary: 'Solo-shipped a 12-module enterprise LLM benchmark studio across text, vision, and NER—accelerating model evaluation by 83.3% and powering 85% of daily algorithm iterations.',
        complianceNote: 'Note: For confidentiality and compliance, benchmark captures use public model endpoints and sanitized sample prompts rather than proprietary enterprise data or internal model weights.',
        metrics: ['+83.3% Eval Speed', '85% Daily Algo Validation', '15+ Models Benchmarked', '200+ Monthly Eval Runs'],
        kpis: [
          { value: '+83.3%', label: 'Kaitong Eval Speedup' },
          { value: '85%', label: 'Daily Algo Validation Share' },
          { value: '15+', label: 'Benchmarked LLMs & VLMs' },
          { value: '200+', label: 'Monthly Automated Runs' }
        ],
        mediaShowcase: {
          muted: true,
          fullDemoVideo: 'assets/enterprise/tour.mp4?v=1',
          fullDemoPoster: 'assets/enterprise/eval-text-compare.png',
          fullDemoKicker: 'PRODUCT FILM · 00:45',
          fullDemoTitle: 'From Concurrent Benchmarks to Side-by-Side Replay',
          fullDemoCaption: '',
          fullDemoFootnote: 'Walkthrough recorded with public model endpoints and sanitized prompts; no proprietary enterprise data is shown.',
          stackGallery: {
            kicker: 'INTERFACE GALLERY',
            title: 'Three Core Benchmark Workspaces',
            items: [
              {
                id: 'compare',
                title: 'Side-by-Side Multi-Model Output Comparison',
                tag: 'COMPARE',
                img: 'assets/enterprise/eval-text-compare.png'
              },
              {
                id: 'rounds',
                title: 'Per-Round Streaming Drill-Down & Stability Audit',
                tag: 'DRILL-DOWN',
                img: 'assets/enterprise/eval-text-rounds.png'
              },
              {
                id: 'history',
                title: 'Persistent Benchmark Snapshots & Instant Replay',
                tag: 'ARCHIVE',
                img: 'assets/enterprise/eval-text-history.png'
              }
            ]
          }
        }
      },
      {
        id: 'vertical',
        category: 'Applied AI research',
        title: 'Vertical AI & Lab',
        workLabel: 'Research & Embodied AI',
        role: 'Agri-LLM · Medical AI & Embodied Robotics',
        scope: 'Multi-Agent · Multimodal LLM · Embodied AI',
        year: '2024–2025',
        bg: '#1C1D20',
        fg: '#FFFFFF',
        previewTag: 'RESEARCH · 20+ AWARDS',
        previewStat: '1st',
        previewSub: 'National 1st Prize · 2 Invention Patents',
        screenshot: '',
        url: '',
        urlLabel: '',
        summary: 'Spanning QeeG Agri-LLM, UE5 digital twin, 30× apparel Multi-Agent marketing, National 1st Prize Medical AI, and Robotics.',
        metrics: ['25–30× Apparel Output', 'JD Health National 1st Prize', 'Shenhao Cup National 2nd Prize', '2 Invention Patents & 1 Paper'],
        kpis: [
          { value: '30×', label: 'Apparel Multi-Agent Output' },
          { value: '1st', label: 'JD Health National 1st Prize' },
          { value: '2', label: 'Invention Patents Filed' },
          { value: '20+', label: 'National & Provincial Awards' }
        ],
        sections: [
          {
            heading: 'Beijing Academy of Agriculture & Forestry Sciences',
            bullets: [
              'Productized the multimodal "QeeG" agricultural LLM with AutoGen multi-expert workflows and citation traceability.',
              'Built a UE5 + fine-tuned LLM + RL digital twin piloted at Xiaotangshan (Provincial 1st Prize); contributed to STI 2030 AI Megaproject.'
            ]
          },
          {
            heading: 'Multi-Agent Marketing, Medical AI & Robotics',
            bullets: [
              'Random Seed: Built an AutoGen multi-agent fashion marketing pipeline lifting throughput 25–30×.',
              'Medical AI Clinical Assistant (National 1st Prize, 1 patent) & Unmanned Lab Compliant Robot Connector (National 2nd Prize, 1 patent).',
              'Prior AI Algorithm Engineer intern covering datasets, LoRA fine-tuning, RAG, and open-source model deployment.'
            ]
          }
        ],
        recognition: {
          kicker: 'SELECTED RECOGNITION · 5 NATIONAL & REGIONAL HONORS',
          title: 'Selected Competitions & Research Verification',
          proofLabel: 'Proof',
          stageImg: 'assets/awards/jd-health-stage.webp',
          stageTag: 'CAAI · JD HEALTH · 2024',
          stageTitle: 'JD Health Global Medical AI Challenge — National 1st Prize',
          stageSub: 'Hosted by CAAI & JD Health · Medical LLM Track (¥50,000 Prize)',
          items: [
            {
              year: '2024',
              title: 'JD Health Global Medical AI Innovation Challenge (CAAI)',
              detail: 'Medical LLM Application Track · ¥50,000 Grand Prize',
              award: 'National 1st Prize',
              cert: 'assets/awards/jd-health-cert.webp',
              certCaption: 'JD Health Global Medical AI Innovation Challenge (CAAI) — National 1st Prize'
            },
            {
              year: '2024',
              title: '6th China Graduate Robotics Innovation Design Competition',
              detail: 'Lead Author · Multimodal LLM Unmanned Lab Robot',
              award: 'National 2nd Prize',
              cert: 'assets/awards/shenhao-cup.webp',
              certCaption: '6th China Graduate Robotics Innovation Design Competition (Shenhao Cup) — National 2nd Prize'
            },
            {
              year: '2024',
              title: 'CCF LLM Security Challenge · Alibaba Cloud Tianchi',
              detail: 'Lead Author · Red-Teaming Track (310 Global Teams)',
              award: 'Final #4 / Prelim #2',
              cert: 'assets/awards/ccf-llm-sec.webp',
              certCaption: '2024 CCF LLM Security Challenge (Alibaba Tianchi) — Final Rank #4'
            },
            {
              year: '2024',
              title: 'Digital China Innovation Contest · National Summit',
              detail: 'Hepatology LLM Clinical Assistant · Rank 4 / 2,200',
              award: 'National 3rd Prize',
              cert: 'assets/awards/digital-china.webp',
              certCaption: '2024 Digital China Innovation Contest — National 3rd Prize'
            },
            {
              year: '2025',
              title: '20th China Graduate Electronic Design Contest',
              detail: 'Lead Author · LLM Agricultural Digital Twin System',
              award: 'North China 1st Prize',
              cert: 'assets/awards/gdec-2025.webp',
              certCaption: '20th China Graduate Electronic Design Contest (North China) — 1st Prize'
            }
          ]
        }
      }
    ],

    galleryRow1: [
      { type: 'image', id: 'waynex', bg: '#E3E6EC', fg: '#1C1D20', src: 'assets/waynex/hero-home.png', caption: 'Waynex · AI Native Hero', badge: '12,673 Users' },
      { type: 'video', id: 'waynex', tour: 'ai', bg: '#1C1D20', fg: '#FFFFFF', video: 'assets/waynex/ai.mp4', poster: 'assets/waynex/ai.webp', caption: 'Personal Agent · Decision Chat', badge: 'LIVE DEMO' },
      { type: 'video', id: 'insightagent', bg: '#DFEAE2', fg: '#111521', video: 'assets/insightagent/preview.mp4?v=2', poster: 'assets/insightagent/thumb.webp?v=2', caption: 'InsightAgent · Feedback to PRD', badge: 'XIAOMI' },
      { type: 'image', id: 'linco', bg: '#E8EFEA', fg: '#1C1D20', src: 'assets/linco/linco-bridge-hero.png', caption: 'Linco Bridge · Cross-Device Local Agent', badge: '93★ OSS' }
    ],
    galleryRow2: [
      { type: 'video', id: 'waynex', tour: 'apply', bg: '#D8DDE4', fg: '#1C1D20', video: 'assets/waynex/apply.mp4', poster: 'assets/waynex/apply.webp', caption: 'Autofill · One-Click Portal Sync', badge: 'LIVE DEMO' },
      { type: 'video', id: 'waynex', tour: 'mail', bg: '#1E2025', fg: '#FFFFFF', video: 'assets/waynex/mail.mp4', poster: 'assets/waynex/mail.webp', caption: 'Batch Apply · Consent Gate', badge: '300K+ Sent' },
      { type: 'video', id: 'waynex', tour: 'progress', bg: '#E4E0D8', fg: '#1C1D20', video: 'assets/waynex/progress.mp4', poster: 'assets/waynex/progress.webp', caption: 'Pipeline · Kanban & Calendar', badge: '50.7% LOC' },
      { type: 'video', id: 'enterprise', bg: '#E6EAF2', fg: '#1C1D20', video: 'assets/enterprise/preview.mp4?v=1', poster: 'assets/enterprise/eval-text-overview.png', caption: 'Enterprise Eval · LLM Benchmark Studio', badge: '+83.3% Eval' }
    ],

    aboutModal: {
      kicker: 'ABOUT · PROFILE & HONORS',
      title: 'Runteng Li — Full-Stack AI Product Manager & Builder',
      intro: 'Dedicated to LLM applications and AI-native products since 2023. M.Eng. in Control Engineering (jointly supervised with Prof. Fuchun Sun, Tsinghua University). Shipping production software with Claude Code, Codex, Cursor, and Antigravity across career tech, developer tools, Xiaomi AIoT, fintech, agriculture, healthcare, and marketing.',
      expTitle: 'Experience',
      eduTitle: 'Education',
      honorsTitle: 'Honors & Intellectual Property (20+)',
      experiences: [
        { period: '2026.04 – Present', company: 'Shenzhen Dadaoyun Technology', role: 'AI Product Manager', desc: 'Leading Waynex (12,673 users / 300K+ applications / 50.7% LOC), open-source Linco Bridge (93★ / 5 communities), Linco AI IM, and AI Skill growth workflows.' },
        { period: '2025.10 – 2026.02', company: 'Xiaomi Corporation', caseLabel: 'Explore InsightAgent', caseId: 'insightagent', role: 'AI Product Manager (Intern)', desc: 'Independently built full-stack QA trend & test platforms; developed MiMo-powered Trend Agent lifting workflow efficiency by 90%+.' },
        { period: '2025.07 – 2025.10', company: 'Kaitong Financial Information Service', role: 'AI Product Manager (Intern)', desc: 'Solo-shipped a 12-module LLM eval platform (15+ models / 200+ monthly tasks / +83.3% speed) and refactored hybrid customer support routing.' },
        { period: '2024.09 – 2025.07', company: 'Beijing Academy of Agriculture & Forestry Sciences', role: 'AI Product Manager (Intern)', desc: 'Academician Zhao Chunjiang’s team: QeeG multimodal Agri-LLM, UE5+LLM digital twin (Provincial 1st Prize), and STI 2030 AI Megaproject.' },
        { period: '2024.03 – 2024.06', company: 'Random Seed (Beijing) Technology', role: 'AI Marketing PM (Intern)', desc: 'Designed an AutoGen Multi-Agent apparel marketing workflow lifting content throughput 25–30×.' },
        { period: '2023.12 – 2024.03', company: 'Suzhou Rongcheng Digital Tech', role: 'AI Algorithm Engineer (Intern)', desc: 'Dataset curation, Prompt & LoRA fine-tuning, local RAG optimization, and open-source model deployment.' }
      ],
      education: [
        { school: 'Beijing Information Science & Technology University · M.Eng. Control Engineering', period: '2023.09 – 2026.06', detail: 'Jointly supervised with Tsinghua University (Prof. Fuchun Sun) · Vertical LLM Applications; 2025.07–08 Exchange at MUST (Embodied AI & Multimodal LLMs).' }
      ],
      honorsProofLabel: 'Proof',
      honors: [
        {
          year: '2024',
          title: 'JD Health Global Medical AI Innovation Challenge (CAAI)',
          detail: 'Medical LLM Application Track · ¥50,000 Grand Prize',
          award: 'National 1st Prize',
          cert: 'assets/awards/jd-health-cert.webp',
          certCaption: 'JD Health Global Medical AI Innovation Challenge (CAAI) — National 1st Prize'
        },
        {
          year: '2024',
          title: '6th China Graduate Robotics Innovation Design Competition',
          detail: 'Lead Author · Multimodal LLM Unmanned Lab Compliant Robot',
          award: 'National 2nd Prize',
          cert: 'assets/awards/shenhao-cup.webp',
          certCaption: '6th China Graduate Robotics Innovation Design Competition (Shenhao Cup) — National 2nd Prize'
        },
        {
          year: '2024',
          title: 'CCF LLM Security Challenge · Alibaba Cloud Tianchi',
          detail: 'Lead Author · Red-Teaming Content Safety Track (310 Global Teams)',
          award: 'Final #4 / Prelim #2',
          cert: 'assets/awards/ccf-llm-sec.webp',
          certCaption: '2024 CCF LLM Security Challenge (Alibaba Tianchi) — Final Rank #4'
        },
        {
          year: '2024',
          title: 'Digital China Innovation Contest · National Summit',
          detail: 'Hepatology LLM Clinical Assistant · Rank 4 / 2,200',
          award: 'National 3rd Prize',
          cert: 'assets/awards/digital-china.webp',
          certCaption: '2024 Digital China Innovation Contest — National 3rd Prize'
        },
        {
          year: '2025',
          title: '20th China Graduate Electronic Design Contest',
          detail: 'Lead Author · LLM-Powered Agricultural Growth Digital Twin',
          award: 'North China 1st Prize',
          cert: 'assets/awards/gdec-2025.webp',
          certCaption: '20th China Graduate Electronic Design Contest (North China) — 1st Prize'
        },
        {
          year: '2024–25',
          title: 'Intellectual Property & Academic Output',
          detail: 'Multimodal Medical Record Extraction; Intelligent Multimodal Instrument Connector',
          award: '2 Invention Patents & 1 Paper'
        }
      ],
      portrait: {
        img: 'assets/about/macau-walk.jpg',
        alt: 'Runteng Li in Macau',
        caption: 'MACAU · 2025 — Summer Exchange at MUST'
      },
      momentsTitle: 'Beyond the Screen',
      moments: [
        {
          img: 'assets/about/graduation.jpg',
          pos: '50% 24%',
          tag: 'BEIJING · 2026',
          title: 'M.Eng. Graduation · School of Automation & AI',
          sub: 'Control Engineering · Jointly Supervised with Tsinghua'
        },
        {
          img: 'assets/about/macau-profile.jpg',
          pos: '50% 38%',
          tag: 'MACAU · 2025',
          title: 'Rainy Night Walk · Old Town Macau',
          sub: 'MUST Exchange · Embodied AI & Multimodal LLMs'
        }
      ]
    }
  }
};
