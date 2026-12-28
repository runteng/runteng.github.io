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
    navResume: '下载简历 PDF ↓',
    navResumeShort: '简历 PDF',
    menuLabel: 'NAVIGATION · 导航',
    socialsLabel: 'LINKS · 链接',
    versionLabel: 'VERSION',
    localTimeLabel: 'SHENZHEN TIME',
    viewBadge: '查看',
    hangerHTML: '坐标<br/>中国 · 深圳',
    heroRoleKicker: '0 → 1 · FULL-STACK',
    heroRoleHTML: 'AI 产品经理<br/>全栈 AI Builder',
    footerStatusText: '深圳 · 开放 AI PM 机会交流',
    marqueeHTML: 'Runteng Li <span class="spacer">—</span> 栗润腾 <span class="spacer">—</span>',

    introStatement: '把 AI 产品从 0 写到上线，让 Agent 在真实业务里跑出增长。不画空洞静态原型，用真实代码、真实用户与商业闭环定义下一代产品。',
    introBody: '控制工程硕士（清华大学联合培养），兼具算法研发、全栈交付与商业化增长经验。主导打造 1.26 万+ 用户 AI 求职平台与开源跨端 Agent 生态。',
    aboutBtn: '关于我',

    recentWorkLabel: 'RECENT WORK · 代表作品',
    recentWorkHint: '2024 — 2026',
    ctaWaynexPill: '体验 Waynex 线上产品',
    ctaBridgePill: 'Linco Bridge 开源仓库',
    ctaResumePill: '下载完整简历',
    caseMetaRole: 'ROLE',
    caseMetaScope: 'SCOPE',
    caseMetaYear: 'YEAR',
    decisionsKicker: 'PRODUCT DECISIONS · 关键产品思考',
    decisionsTitle: '从 0 到 1 背后的三个核心取舍',
    liveSiteBtn: '访问线上',
    openRepoBtn: '开源仓库',
    resumeOrbBtn: '简历 PDF',
    nextCaseLabel: 'Next case · 下一个作品',
    nextCaseCursor: '下一个',
    allWorkBtn: '返回全部作品',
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
        title: 'Waynex',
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
        title: 'Linco Bridge',
        role: '开源跨端 Agent 平台 & AI Skill 增长矩阵',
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
        summary: '免迁移本地开发环境，用微信小程序与 Web 实时操控桌面端 Coding Agent，并以开源社群与 AI Skill 内容流跑通自然增长与商单变现。',
        metrics: ['GitHub 93 Stars / 380 Commits', '5 个 400–500 人社群', '公众号 9,000+ / 商单变现', '抖音新号 3 天单条 10W+'],
        kpis: [
          { value: '93★', label: 'GitHub 开源 Stars · 380 Commits' },
          { value: '2,200+', label: '5 个核心开发者社群' },
          { value: '9,000+', label: '公众号自然增长 · 商单变现' },
          { value: '10W+', label: '抖音新号 3 日单条播放' }
        ],
        mediaShowcase: {
          fullDemoVideo: 'assets/linco/linco-bridge-demo.mp4',
          fullDemoPoster: 'assets/linco/linco-demo-poster.webp',
          fullDemoKicker: 'LINCO BRIDGE · 实机演示 · 01:27',
          fullDemoTitle: '电脑上开始的 Codex 任务，手机上接着做',
          fullDemoCaption: '先在电脑上用 Codex 调研灵巧手，再用手机打开同一段对话。手机上发出追问，电脑上的 Codex 就会实时传回结果。',
          playInView: true,
          mobileShowcase: {
            kicker: 'WECHAT MINI PROGRAM · UNIAPP',
            title: '微信小程序实机全链路交互',
            desc: '基于 UniApp 一码多端交付，无需离开微信即可配对本机 Codex、Claude Code、Hermes 与 OpenClaw，随时续接桌面项目上下文。',
            screens: [
              {
                img: 'assets/linco/mini-01-bridge.png',
                shortTab: '01 多端桥接',
                label: '01 · 主流本地 Agent 一键接入',
                sub: '原生支持 Codex · Claude Code · Hermes · OpenClaw'
              },
              {
                img: 'assets/linco/mini-02-connect.png',
                shortTab: '02 零迁移配对',
                label: '02 · 三行命令完成本机守护配对',
                sub: 'npm install -g linco-connect · Token 鉴权与 WebSocket 守护'
              },
              {
                img: 'assets/linco/mini-03-messages.png',
                shortTab: '03 Agent 消息流',
                label: '03 · 统一多 Agent 会话收件箱',
                sub: '像聊微信一样并行跟进多个桌面端 AI 任务进展'
              },
              {
                img: 'assets/linco/mini-04-workspace.png',
                shortTab: '04 移动工作台',
                label: '04 · 直连本机项目线程与语音输入',
                sub: '挂载 admindeMac-mini.local 工作区 · 文件浏览与临时会话'
              },
              {
                img: 'assets/linco/mini-05-drawer.png',
                shortTab: '05 会话归档',
                label: '05 · 历史提交线程检索与新建对话',
                sub: '按 Git 提交与项目归档历史上下文 · 随时无缝续接'
              }
            ]
          },
          scrollTour: {
            kicker: 'OPEN SOURCE · GITHUB & ECOSYSTEM',
            title: '从开源桥接工具到 Linco Talk',
            hint: '向下滚动浏览',
            original: '查看高清原图',
            items: [
              {
                id: 'github',
                label: '01 GitHub 开源仓库 (93★)',
                title: '从本机命令行到微信小程序',
                desc: '包含 linco-bridge-connect CLI 守护进程、NestJS + WebSocket 桥接服务端与 UniApp 微信小程序/H5 客户端，380 次提交持续演进。',
                img: 'assets/linco/github-repo.png', width: 2880, height: 1840,
                caption: 'GitHub — lincotalk/linco-bridge (93 Stars · 8 Forks · 380 Commits · MIT)'
              },
              {
                id: 'sync',
                label: '02 桌面与移动端实时同步',
                title: '换一块屏幕，继续同一段对话',
                desc: '桌面端 Codex / Claude Code 的长上下文与文件变更实时同步至手机端，外出途中也能继续审批权限、追问进展并归档会话。',
                img: 'assets/linco/linco-bridge-hero.png', width: 4096, height: 2305,
                caption: 'Linco Bridge — 桌面端与移动端跨设备实时上下文同步'
              },
              {
                id: 'lincotalk',
                label: '03 Linco Talk · Agentic IM',
                title: '让同事和 Agent 在同一段对话里协作',
                desc: '以长期记忆与真实协作关系为底座，探索从传统人际聊天向「人类 + 多 Agent + 本地 CLI 工具」协同完成任务的新一代 IM 形态。',
                img: 'assets/linco/official-site.png', width: 2880, height: 1800,
                caption: 'Linco Talk (www.lincotalk.com) — AI 原生 Agentic IM 官网'
              }
            ]
          },
          ossExperience: {
            kicker: 'LIVE ACCESS · OSS & GROWTH MATRIX',
            title: '开源生态、小程序直达与 AI Skill 增长飞轮',
            desc: '围绕开发者真实痛点完成开源文档、演示视频与 5 个 400–500 人核心社群冷启动；同时自研 AI Skill 自动化内容流沉淀信息采集、核验与多平台分发，公众号 9,000+ 粉实现商单变现，新号 3 日单条播放破 10 万。',
            qrImg: 'assets/linco/mini-program-qr.png',
            qrTitle: '微信扫码体验小程序',
            qrSub: '搜索「agent桥接器」或微信扫码直达 Linco Bridge 开源 Demo',
            links: [
              { label: 'GitHub 开源仓库 (93★) ↗', href: 'https://github.com/lincotalk/linco-bridge' },
              { label: 'Linco Talk 官网 ↗', href: 'https://www.lincotalk.com/' },
              { label: 'B 站实机演示视频 ↗', href: 'https://www.bilibili.com/video/BV18Fgf6CEpC/' }
            ],
            pillars: [
              '01 零迁移桥接 · WebSocket 守护',
              '02 多 Agent 兼容 · Claude / Codex / OpenClaw',
              '03 UniApp 一码多端 · 微信小程序 & H5',
              '04 开源社群 · 93★ & 5 × 450 人开发者群',
              '05 AI Skill 内容流 · 公众号 9,000+ 商单变现',
              '06 短视频冷启动 · 抖音 3 日单条破 10W+'
            ]
          }
        },
        decisionsTitle: 'Linco Bridge 从开源到增长的三个核心判断',
        decisions: [
          {
            num: '01',
            title: '为什么桥接本地 CLI，而不是做云端 Web IDE？',
            body: '开发者的密钥、私有代码库、MCP 工具链与运行环境全部沉淀在本地机器。零迁移桥接架构不强迫用户搬家，三行命令就能把本地最强 Agent 带到手机上。'
          },
          {
            num: '02',
            title: '怎样在 6 寸微信屏幕里把桌面级 Coding 交互做顺手？',
            body: '去掉桌面端冗余终端噪音，围绕「项目会话归档 + 流式输出 + 语音输入 + 远程权限确认」重构移动端信息架构，让通勤与外出场景真正可操作。'
          },
          {
            num: '03',
            title: '开源产品如何靠 AI Skill 跑出可复制的自然增长？',
            body: '将热点采集、信源核验、脚本生成与图文视频多端适配沉淀为可复用 AI Skill，配合 5 个高频互动开发者社群形成「内容获客 → 开源试用 → 反馈迭代」正循环。'
          }
        ],
        sections: [
          {
            heading: '免迁移本地 Agent 跨端交互',
            bullets: [
              '推进本地 Agent 跨端桥接方案开源及微信小程序、Web 客户端落地。',
              '围绕流式输出、远程权限确认与文件双向收发打磨移动端交互，同时孵化早期 AI 原生即时通讯 Linco AI IM。'
            ]
          },
          {
            heading: '开源生态与 AI Skill 自动化增长',
            bullets: [
              '负责开源发布、技术文档、使用教程、演示视频与 5 个 400–500 人核心开发者社群运营。',
              '自研 AI Skill 沉淀信息采集、来源核验、选题、图文视频与多平台适配流；公众号 9,000+ 粉、小红书 450+ 粉均获商业合作，Waynex 抖音新号 3 日内单条播放破 10 万。'
            ]
          }
        ]
      },
      {
        id: 'insightagent',
        title: 'InsightAgent',
        role: '小米 · AI 产品经理实习生',
        workLabel: '小米 · 多智能体用户反馈分析平台',
        scope: 'Product Design · Full-Stack · LangChain',
        location: 'Beijing',
        year: '2025–2026',
        bg: '#DFEAE2',
        fg: '#1C1D20',
        screenshot: 'assets/insightagent/analysis.webp',
        thumb: 'assets/insightagent/thumb.webp',
        url: '',
        summary: '在小米设计并开发多智能体分析平台，帮助产品经理从跨平台评论中识别问题、评估优先级，并起草可追溯的需求文档。',
        kpis: [
          { value: '4', label: '协作智能体 · 清洗到 PRD' },
          { value: '3', label: '评分维度 · 痛点、场景与成本' },
          { value: '14', label: '模拟采集批次 · 覆盖 3 个平台' },
          { value: '1,080', label: '模拟评论 · 微博、B 站、小红书' }
        ],
        mediaShowcase: {
          playLabel: '观看演示',
          fullDemoVideo: 'assets/insightagent/tour.mp4',
          fullDemoPoster: 'assets/insightagent/home.webp',
          fullDemoKicker: 'PRODUCT DEMO · 00:19',
          fullDemoTitle: '电话接通了，声音为什么还在电脑上？',
          fullDemoCaption: '用耳机在手机和电脑间切换的例子，展示一条反馈如何写进需求文档。演示使用模拟评论和示例评分，不含小米内部数据。',
          scrollTour: {
            kicker: 'PRODUCT TOUR · FEEDBACK ANALYSIS',
            title: '跨平台反馈分析与需求管理工作台',
            items: [
              {
                id: 'collection',
                label: '01 采集任务',
                title: '按平台和批次管理采集任务',
                desc: '按关键词或链接建立任务。每批记录保留来源、采集时间和状态，方便在同一范围内比较前后变化。',
                img: 'assets/insightagent/collection.webp',
                caption: 'InsightAgent · 采集 · 模拟数据'
              },
              {
                id: 'analytics',
                label: '02 反馈趋势',
                title: '双设备切换慢，占全部反馈的 33.7%',
                desc: '1,080 条模拟评论中，364 条提到了切换延迟。按平台和日期筛选，可以判断问题集中出现在哪个时段。',
                img: 'assets/insightagent/analytics.webp',
                caption: 'InsightAgent · 趋势 · 模拟数据'
              },
              {
                id: 'detail',
                label: '03 用户原话',
                title: '同一句“切换慢”，背后有两种故障',
                desc: '在 364 条相关反馈中，有人接通电话后听不到声音，也有人挂断后无法切回电脑会议。两种情况需要分别验证。',
                img: 'assets/insightagent/detail.webp',
                caption: 'InsightAgent · 原话 · 模拟数据'
              },
              {
                id: 'analysis',
                label: '04 问题优先级',
                title: '从最近一批反馈中选出优先处理的问题',
                desc: '在最近一批 124 条反馈中，42 条提到切换延迟。点开 4.21 分的示例结果，可以同时查看三项评分和对应原话。',
                img: 'assets/insightagent/analysis.webp',
                caption: 'InsightAgent · 优先级 · 模拟数据'
              },
              {
                id: 'document',
                label: '05 需求文档',
                title: '把接听延迟写成可复测的验收条件',
                desc: '示例草稿要求双设备连接时连续接听 20 次电话，至少 19 次在接通后 1 秒内听到对方声音。右侧保留了提出这项要求的依据。',
                img: 'assets/insightagent/document.webp',
                caption: 'InsightAgent · 需求文档 · 模拟数据'
              },
              {
                id: 'home',
                label: '06 工作台',
                title: '从工作台找回每一次分析',
                desc: '从工作台查看各平台的评论量变化，再从最近任务进入采集记录，或从分析摘要直接打开对应的需求文档。',
                img: 'assets/insightagent/home.webp',
                caption: 'InsightAgent · 工作台 · 模拟数据'
              }
            ],
            hint: '向下滚动浏览',
            original: '查看高清原图'
          },
          agentWorkflow: {
            kicker: 'MULTI-AGENT WORKFLOW · LANGCHAIN',
            title: '四个智能体如何协作起草需求',
            desc: '我将分析拆成四步，每一步都保留可复核的结果。产品经理读到验收条件时，能沿着问题分类和评分找到最初的那条反馈。',
            img: 'assets/insightagent/prd-detail.webp',
            fullImage: 'assets/insightagent/document.webp',
            highlights: [
              { period: '01 · Data Agent', value: '结构化提取', sub: '保留设备、场景与原话' },
              { period: '02 · Clus Agent', value: '归并同类问题', sub: '将不同表述归入“双设备切换慢”' },
              { period: '03 · Score Agent', value: '评估优先级', sub: '结合痛点强度、场景价值与技术成本' },
              { period: '04 · PRD Agent', value: '起草需求文档', sub: '写明触发场景、产品改动与验收方法' }
            ]
          }
        },
        decisionsTitle: '反馈分析平台的三个产品取舍',
        decisions: [
          { num: '01', title: '怎样区分问题变多和采集量变大？', body: '接入一个新平台，评论总量就可能翻倍。我在采集任务里保留来源、批次和时间，让评审人先限定相同渠道和时段，再比较问题占比。' },
          { num: '02', title: '为什么按评论量排序会漏掉重要问题？', body: '这批数据里，左右耳耗电不均有 32 条反馈，低电提示太晚只有 9 条，后者的示例评分却更高。把痛点强度、场景价值和技术成本拆开看，评审时就能说清分歧在哪里。' },
          { num: '03', title: '需求草稿为什么要和用户原话并排放？', body: '“手机上接通了，声音却还留在电脑上。”这句话指出了计时的起点。我把原话放在草稿旁边，评审时就能检查验收条件是否从接通那一刻开始计时。' }
        ]
      },
      {
        id: 'enterprise',
        title: 'Enterprise Eval',
        role: '开通金融评测平台 × 小米 Trend Agent',
        scope: 'LLM Eval Platform · MiMo Agent · Full-Stack',
        location: 'Beijing',
        year: '2025–2026',
        bg: '#E6EAF2',
        fg: '#1C1D20',
        previewTag: 'XIAOMI × KAITONG FINANCE',
        previewStat: '+83.3%',
        previewSub: '金融评测提效 · 小米测试提效 90%+',
        screenshot: 'assets/enterprise/eval-text-overview.png',
        url: '',
        urlLabel: '',
        summary: '直面金融算法团队与大厂测试一线瓶颈，从指标定义到前后端 12 模块独立全栈上线，跑出 83.3% 评测提效与 90%+ 测试提效。',
        metrics: ['金融评测提效 83.3%', '15+ 主流模型评估', '月均 200+ 自动化任务', '小米内部提效 90%+'],
        kpis: [
          { value: '+83.3%', label: '开通金融评测平台提效' },
          { value: '15+', label: '覆盖文本/多模态主流模型' },
          { value: '200+', label: '月均自动化评测任务' },
          { value: '+90%', label: '小米 Trend Agent 测试提效' }
        ],
        mediaShowcase: {
          screenTours: {
            kicker: 'KAITONG FINANCE · LLM BENCHMARK STUDIO',
            title: '从多模型并发流式压测到历史归档回放',
            sub: '独立完成 12 个核心模块全栈开发上线，覆盖文本生成、视觉多模态与实体识别，承接算法团队 85% 日常迭代验证需求。',
            items: [
              {
                id: 'overview',
                tab: '01 性能总览与对比图',
                title: '多模型并发流式评测 · 首 Token 自动排序与四维性能对比图',
                desc: '同时调度通义千问、豆包及本地私有部署模型多轮压测，实时输出 TTFT、总耗时、Token/s 吞吐与成功率，并在四色性能对比图中自动标出每项最优模型。',
                img: 'assets/enterprise/eval-text-overview.png',
                caption: 'LLM Benchmark Studio — 四模型并发评测总览与四维性能对比图'
              },
              {
                id: 'compare',
                tab: '02 多模型横评对比',
                title: '同轮次多模型并排横评 · 逻辑推理与提示词调优直觉对照',
                desc: '支持按模型与轮次自由筛选，并排对比各模型在相同 System/User Prompt 下的真实推理过程、首 Token 响应与输出完整性，快速收敛选型结论。',
                img: 'assets/enterprise/eval-text-compare.png',
                caption: 'LLM Benchmark Studio — 多模型同轮次并排输出对比视图'
              },
              {
                id: 'rounds',
                tab: '03 单轮明细追踪',
                title: '逐轮流式输出钻取 · 延迟波动与输出稳定性核查',
                desc: '展开任一模型即可逐轮查看完整响应内容、单轮首 Token / 总耗时 / 吞吐数据，并联动稳定度与完整性分析，定位长尾波动与偶发截断。',
                img: 'assets/enterprise/eval-text-rounds.png',
                caption: 'LLM Benchmark Studio — 单模型多轮流式明细与稳定性核查'
              },
              {
                id: 'history',
                tab: '04 评测归档回放',
                title: '评测快照持久化归档 · 一键恢复历史横评现场',
                desc: '自动沉淀每次多模型评测的模型集合、轮次规模与成功率摘要，支持随时回看对比详情或导出结果，让模型迭代有据可查。',
                img: 'assets/enterprise/eval-text-history.png',
                caption: 'LLM Benchmark Studio — 历史评测归档与一键对比回放'
              }
            ]
          },
          adminShowcase: {
            kicker: 'ARCHITECTURE · 12 FULL-STACK MODULES',
            title: '多模型横向对比工作台与 12 模块工程架构',
            desc: '以统一模型适配层屏蔽云端 API 与本地私有化推理接口差异，把原本依赖手工跑脚本、贴 Excel 的模型评估流程重构为可视化自动化工作台，同时重构企业智能客服混合路由架构。',
            img: 'assets/enterprise/eval-text-compare.png',
            caption: 'LLM Benchmark Studio — 多模型横评对比视图',
            pillars: [
              '01 文本评测 · 多模型流式并发',
              '02 多模态视觉 · VL 图像基准测试',
              '03 实体与情感 · 自动化数据集评测',
              '04 四维指标 · TTFT / 吞吐 / 稳定性',
              '05 统一适配层 · 15+ 云端/本地模型',
              '06 智能客服路由 · 意图 + 模板 + 兜底'
            ]
          },
          spotlightBand: {
            kicker: 'XIAOMI TECHNOLOGY · MIMO TREND AGENT',
            title: '小米科技：MiMo Trend Agent 与内部测试辅助平台',
            desc: '直接对接测试业务一线，独立完成趋势分析平台与测试辅助平台从需求定义、交互原型到全栈开发与内部上线；结合 Cursor 与小米 MiMo 大模型构建 Trend Agent，将原本依赖人工排查的海量测试日志转化为可执行策略，相关工作效率提升 90% 以上。',
            badgeValue: '+90%',
            badgeLabel: '测试业务核心流程提效',
            steps: [
              { num: '01', title: '趋势识别', desc: '自动聚合多版本测试与线上反馈信号，识别异常抬头与波动趋势。' },
              { num: '02', title: '异常聚类', desc: '基于语义相似度归并重复报错与共性根因，消除人工逐条筛查噪音。' },
              { num: '03', title: '风险分级', desc: '结合影响范围与复现频次输出优先级标签，锁定高危阻断项。' },
              { num: '04', title: '用例策略生成', desc: '联动 MiMo 大模型自动生成回归验证清单与针对性测试用例策略。' }
            ]
          }
        },
        decisionsTitle: '内部 AI 平台落地背后的三个核心取舍',
        decisions: [
          {
            num: '01',
            title: '为什么自研内部评测台，而不是直接看公开榜单？',
            body: '公开榜单无法反映金融真实业务里的实体识别准确率、多轮输出一致性与实际首 Token 延迟；把业务 Prompt、私有数据集和本地部署模型放进同一套标尺，选型结论才能直接落地生产。'
          },
          {
            num: '02',
            title: '如何把评测流程压缩 83.3%，真正替代手工脚本？',
            body: '将多模型并发 SSE 流式压测、自动按首 Token 排序、四色性能对比图、同轮次并排横评和历史归档串成闭环，让算法与产品同学在 1 分钟内完成过去半天的对比复盘。'
          },
          {
            num: '03',
            title: '企业场景如何平衡大模型智能度与生产延迟？',
            body: '在智能客服中采用「意图识别 + 确定性模板路由 + LLM 兜底」混合架构压低常规问答耗时；在小米测试平台则由 MiMo Trend Agent 专注高价值聚类与策略生成，实现 90%+ 提效。'
          }
        ],
        sections: [
          {
            heading: '开通金融：0-1 独立全栈模型性能评测平台',
            bullets: [
              '定义准确率 / 一致性 / 延迟 / 稳定性指标体系，独立完成前端 UI 与 12 个核心模块全栈开发上线。',
              '覆盖文本、多模态、实体识别场景，支持并发评测与多轮对比；支撑 15+ 模型、月均 200+ 任务，评测提效 83.3%，承接算法团队 85% 日常验证需求。',
              '重构智能客服机器人路由策略（意图识别 + 模板路由 + LLM 兜底），显著降低响应耗时。'
            ]
          },
          {
            heading: '小米科技：MiMo Trend Agent & 测试辅助平台',
            bullets: [
              '直接对接测试业务团队，独立负责趋势分析与测试辅助平台从需求、原型、全栈研发到内部上线。',
              '结合 Cursor 与小米 MiMo 等大模型开发 Trend Agent，实现趋势识别、异常聚类、风险分级与测试用例策略生成，相关工作效率提升 90% 以上。'
            ]
          }
        ]
      },
      {
        id: 'vertical',
        title: 'Vertical AI & Lab',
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
        ]
      }
    ],

    galleryRow1: [
      { type: 'image', id: 'waynex', bg: '#E3E6EC', fg: '#1C1D20', src: 'assets/waynex/hero-home.png', caption: 'Waynex · 首页与流光入口', badge: '12,673 用户' },
      { type: 'video', id: 'waynex', tour: 'ai', bg: '#1C1D20', fg: '#FFFFFF', video: 'assets/waynex/ai.mp4', poster: 'assets/waynex/ai.webp', caption: 'Personal Agent · 多轮决策对话', badge: 'LIVE DEMO' },
      { type: 'video', id: 'insightagent', bg: '#DFEAE2', fg: '#111521', video: 'assets/insightagent/preview.mp4', poster: 'assets/insightagent/thumb.webp', caption: 'InsightAgent · 用户反馈分析', badge: 'XIAOMI' },
      { type: 'image', id: 'linco', bg: '#E8EFEA', fg: '#1C1D20', src: 'assets/linco/linco-bridge-hero.png', caption: 'Linco Bridge · 跨端本地 Agent 开源桥接', badge: '93★ OSS' }
    ],
    galleryRow2: [
      { type: 'video', id: 'waynex', tour: 'apply', bg: '#D8DDE4', fg: '#1C1D20', video: 'assets/waynex/apply.mp4', poster: 'assets/waynex/apply.webp', caption: '网申助手 · AI 一键填表', badge: 'LIVE DEMO' },
      { type: 'video', id: 'waynex', tour: 'mail', bg: '#1E2025', fg: '#FFFFFF', video: 'assets/waynex/mail.mp4', poster: 'assets/waynex/mail.webp', caption: '批量邮箱投递 · 人工确认门控', badge: '30万+ 投递' },
      { type: 'video', id: 'waynex', tour: 'progress', bg: '#E4E0D8', fg: '#1C1D20', video: 'assets/waynex/progress.mp4', poster: 'assets/waynex/progress.webp', caption: '投递进度看板 · 日程智能跟进', badge: '50.7% 代码' },
      { type: 'image', id: 'enterprise', bg: '#E6EAF2', fg: '#1C1D20', src: 'assets/enterprise/eval-text-overview.png', caption: 'Enterprise Eval · 多模型评测与性能对比', badge: '+83.3% 提效' }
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
        { school: '北京信息科技大学 · 控制工程（全日制硕士）', period: '2023.09 – 2026.06', detail: '清华大学联合培养（导师：清华孙富春）· 研究方向：大模型垂直领域应用；2025.07–08 赴澳门科技大学交流（具身智能与多模态大模型）。' },
        { school: '安阳师范学院 · 电气工程及其自动化（全日制学士）', period: '2018.09 – 2022.06', detail: '物理与电气工程学院' }
      ],
      honors: [
        '京东健康 · 全球医疗 AI 创新大赛（医疗健康大模型应用）全国总决赛一等奖',
        '“申昊杯”第六届中国研究生机器人创新设计大赛全国总决赛二等奖',
        '2024 数字中国创新大赛全国总决赛三等奖（4 / 2200）',
        '天池 CCF 大模型安全挑战赛初赛第 2 / 复赛第 4',
        '2025 研究生电子设计竞赛华北赛区省一等奖',
        '2 项发明专利成果（多模态病历信息抽取方法；多模态测控仪器智能连接方法及装置）& 1 篇学术论文'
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

    introStatement: 'Shipping AI products from 0 to live, scaling real-world Agent growth. Replacing static mockups with production code, live users, and sustainable unit economics.',
    introBody: 'M.Eng. in Control Engineering (jointly supervised with Tsinghua University). Bridging algorithm R&D, full-stack execution, and growth—leading a 12,673-user AI career platform and open-source Agent tools.',
    aboutBtn: 'About me',

    recentWorkLabel: 'RECENT WORK',
    recentWorkHint: '2024 — 2026',
    ctaWaynexPill: 'Visit Waynex Live',
    ctaBridgePill: 'Linco Bridge on GitHub',
    ctaResumePill: 'Download Resume',
    caseMetaRole: 'ROLE',
    caseMetaScope: 'SCOPE',
    caseMetaYear: 'YEAR',
    decisionsKicker: 'PRODUCT DECISIONS',
    decisionsTitle: 'Three Defining Trade-offs Behind Waynex',
    liveSiteBtn: 'Live site',
    openRepoBtn: 'GitHub',
    resumeOrbBtn: 'Resume',
    nextCaseLabel: 'Next case',
    nextCaseCursor: 'Next case',
    allWorkBtn: 'All work',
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
        title: 'Waynex',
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
        title: 'Linco Bridge',
        role: 'Open-Source Cross-Device Agent & AI Growth',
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
        summary: 'Control local desktop coding agents from WeChat and Web without migrating environments—backed by open-source community traction and AI Skill growth pipelines.',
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
          fullDemoKicker: 'LINCO BRIDGE · LIVE DEMO · 01:27',
          fullDemoTitle: 'Pick up a desktop Codex task on your phone',
          fullDemoCaption: 'Start researching robotic hands on a computer, then open the same conversation on a phone. Send a follow-up and watch Codex stream the results back from the desktop. Chinese audio and captions.',
          playInView: true,
          mobileShowcase: {
            kicker: 'WECHAT MINI PROGRAM · UNIAPP',
            title: 'Live WeChat Mini Program Walkthrough',
            desc: 'Built once in UniApp for WeChat Mini Program and H5—pair local Codex, Claude Code, Hermes, and OpenClaw instances and continue active coding threads from anywhere.',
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
                sub: 'npm install -g linco-connect · Scoped Token & Daemon WS'
              },
              {
                img: 'assets/linco/mini-03-messages.png',
                shortTab: '03 Agent Inbox',
                label: '03 · Unified Multi-Agent Inbox',
                sub: 'Track Parallel Desktop Agent Tasks Inside WeChat'
              },
              {
                img: 'assets/linco/mini-04-workspace.png',
                shortTab: '04 Workspace',
                label: '04 · Mobile Coding Workspace & Voice',
                sub: 'Connected to admindeMac-mini.local · File Access & Prompt Composer'
              },
              {
                img: 'assets/linco/mini-05-drawer.png',
                shortTab: '05 Sessions',
                label: '05 · Git-Indexed Session Drawer',
                sub: 'Search Commit Threads · Seamless Mobile Context Continuation'
              }
            ]
          },
          scrollTour: {
            kicker: 'OPEN SOURCE · GITHUB & ECOSYSTEM',
            title: 'From an open-source bridge to Linco Talk',
            hint: 'Scroll to explore',
            original: 'Open full resolution',
            items: [
              {
                id: 'github',
                label: '01 GitHub Repo (93★)',
                title: 'From a local CLI to WeChat',
                desc: 'Ships the linco-connect CLI daemon, NestJS + WebSocket relay backend, and UniApp Mini Program / H5 frontend across 380 commits under the MIT license.',
                img: 'assets/linco/github-repo.png', width: 2880, height: 1840,
                caption: 'GitHub — lincotalk/linco-bridge (93 Stars · 8 Forks · 380 Commits · MIT)'
              },
              {
                id: 'sync',
                label: '02 Cross-Device Sync',
                title: 'One conversation across devices',
                desc: 'Streams live Codex and Claude Code sessions from desktop directly into mobile—keeping project threads, file edits, and approvals synchronized in real time.',
                img: 'assets/linco/linco-bridge-hero.png', width: 4096, height: 2305,
                caption: 'Linco Bridge — Real-Time Desktop & Mobile Agent Context Sync'
              },
              {
                id: 'lincotalk',
                label: '03 Linco Talk · AI IM',
                title: 'Teams and agents in one conversation',
                desc: 'Exploring an AI-native communication network built on persistent memory and real social graphs where humans, Agents, and local CLIs execute tasks together.',
                img: 'assets/linco/official-site.png', width: 2880, height: 1800,
                caption: 'Linco Talk (www.lincotalk.com) — AI-Native Agentic IM'
              }
            ]
          },
          ossExperience: {
            kicker: 'LIVE ACCESS · OSS & GROWTH MATRIX',
            title: 'Open-Source Launch, Live Mini Program & AI Skill Growth',
            desc: 'Led open-source positioning, technical docs, video demos, and 5 developer communities (400–500 members each), paired with reusable AI Skill content workflows driving 9,000+ WeChat followers with brand sponsorships and 100K+ plays in 3 days on Douyin.',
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
              '06 Viral Cold Start · 100K+ Views in 3 Days'
            ]
          }
        },
        decisionsTitle: 'Three Key Product Decisions Behind Linco Bridge',
        decisions: [
          {
            num: '01',
            title: 'Why bridge local CLIs instead of building another cloud IDE?',
            body: 'Developers’ private repos, local secrets, MCP tools, and runtimes already live on their own machines. A zero-migration WebSocket bridge unlocks mobile access in three commands without asking anyone to move environments.'
          },
          {
            num: '02',
            title: 'How to make desktop coding agents feel effortless on a 6-inch screen?',
            body: 'Stripped away raw terminal clutter in favor of project-indexed threads, streaming responses, voice prompts, and remote permission approvals—turning commute minutes into productive coding checkpoints.'
          },
          {
            num: '03',
            title: 'How did AI Skill content workflows compound open-source growth?',
            body: 'Systematized trend intake, source verification, scripting, and multi-platform packaging into reusable AI Skills—fueling 9,000+ WeChat followers, 100K+ Douyin reach, and 5 active developer groups feeding back into product iterations.'
          }
        ],
        sections: [
          {
            heading: 'Zero-Migration Cross-Device Interaction',
            bullets: [
              'Launched open-source local bridge with WeChat Mini Program and Web clients.',
              'Crafted streaming output, remote permission approval, and file transfer workflows; incubated early Linco AI IM architecture.'
            ]
          },
          {
            heading: 'Open-Source Community & AI Skill Growth',
            bullets: [
              'Led OSS launch, documentation, demos, and 5 developer communities of 400–500 members each.',
              'Built reusable AI Skill content workflows achieving commercial sponsorships on WeChat (9,000+) & Xiaohongshu, plus 100K+ plays within 3 days on a new Douyin account.'
            ]
          }
        ]
      },
      {
        id: 'insightagent',
        title: 'InsightAgent',
        role: 'Xiaomi · AI Product Manager Intern',
        workLabel: 'Xiaomi · Multi-agent feedback analysis',
        scope: 'Product Design · Full-Stack · LangChain',
        location: 'Beijing',
        year: '2025–2026',
        bg: '#DFEAE2',
        fg: '#1C1D20',
        screenshot: 'assets/insightagent/analysis.webp',
        thumb: 'assets/insightagent/thumb.webp',
        url: '',
        summary: 'I designed and built a platform at Xiaomi that turns feedback from multiple channels into ranked product issues and draft requirements linked to the original comments.',
        kpis: [
          { value: '4', label: 'Agents from cleanup to PRD' },
          { value: '3', label: 'Scoring factors' },
          { value: '14', label: 'Demo batches across 3 channels' },
          { value: '1,080', label: 'Simulated comments' }
        ],
        mediaShowcase: {
          playLabel: 'Play demo',
          fullDemoVideo: 'assets/insightagent/tour.mp4',
          fullDemoPoster: 'assets/insightagent/home.webp',
          fullDemoKicker: 'PRODUCT DEMO · 00:19',
          fullDemoTitle: 'From an audio delay to an acceptance test',
          fullDemoCaption: 'A call connects, but the headset still plays laptop audio. Follow the issue through ranking and drafting. All comments and scores are illustrative. No internal Xiaomi data is shown.',
          scrollTour: {
            kicker: 'PRODUCT TOUR · FEEDBACK ANALYSIS',
            title: 'Feedback analysis and requirements',
            items: [
              {
                id: 'collection',
                label: '01 Collection',
                title: 'Organize collection by source and batch',
                desc: 'Start with a keyword or link. Each batch retains its source, time and status so comparisons cover the same channels.',
                img: 'assets/insightagent/collection.webp',
                caption: 'InsightAgent · Collection · Simulated data'
              },
              {
                id: 'analytics',
                label: '02 Trends',
                title: 'Slow switching accounts for 33.7% of feedback',
                desc: 'Of 1,080 sample comments, 364 mention slow switching. Filter by date and source to find when reports peaked.',
                img: 'assets/insightagent/analytics.webp',
                caption: 'InsightAgent · Trends · Simulated data'
              },
              {
                id: 'detail',
                label: '03 Evidence',
                title: 'Two failures behind one label',
                desc: 'The same label covers two moments. Audio may stay on the laptop when a call connects, or fail to return to a meeting when the call ends.',
                img: 'assets/insightagent/detail.webp',
                caption: 'InsightAgent · Evidence · Simulated data'
              },
              {
                id: 'analysis',
                label: '04 Priorities',
                title: 'Rank issues within one batch',
                desc: 'In the latest batch, 42 of 124 comments mention switching delays. Open the sample score of 4.21 to compare all three factors with the supporting comments.',
                img: 'assets/insightagent/analysis.webp',
                caption: 'InsightAgent · Priorities · Simulated data'
              },
              {
                id: 'document',
                label: '05 PRD',
                title: 'Define a repeatable call test',
                desc: 'The draft proposes 20 test calls with two devices connected. The caller should be audible within a second on at least 19 calls. Supporting comments stay in view.',
                img: 'assets/insightagent/document.webp',
                caption: 'InsightAgent · PRD · Simulated data'
              },
              {
                id: 'home',
                label: '06 Workspace',
                title: 'Reopen a previous analysis',
                desc: 'Review trends by channel, return to a collection task or jump straight from an analysis summary to its draft.',
                img: 'assets/insightagent/home.webp',
                caption: 'InsightAgent · Workspace · Simulated data'
              }
            ],
            hint: 'Scroll to explore',
            original: 'Open full resolution'
          },
          agentWorkflow: {
            kicker: 'MULTI-AGENT WORKFLOW · LANGCHAIN',
            title: 'How four agents draft a requirement',
            desc: 'I split the analysis into four reviewable steps. A product manager can work back from the proposed test to the original comment.',
            img: 'assets/insightagent/prd-detail.webp',
            fullImage: 'assets/insightagent/document.webp',
            highlights: [
              { period: '01 · Data Agent', value: 'Extract context', sub: 'Keep devices, context and wording' },
              { period: '02 · Clus Agent', value: 'Group reports', sub: 'Link reports of slow switching' },
              { period: '03 · Score Agent', value: 'Rank issues', sub: 'Weigh severity, context and effort' },
              { period: '04 · PRD Agent', value: 'Draft the PRD', sub: 'Specify the trigger, change and test' }
            ]
          }
        },
        decisionsTitle: 'Three product decisions behind InsightAgent',
        decisions: [
          { num: '01', title: 'Did the issue grow or did coverage change?', body: 'Adding a channel can double the comment count. I kept source, batch and time filters so reviewers can compare the share of an issue across equivalent samples.' },
          { num: '02', title: 'Why look beyond comment counts?', body: 'Uneven battery drain drew 32 comments. Late battery warnings drew nine but ranked higher in the demo. Breaking the score into severity, context and engineering effort gives reviewers specific assumptions to challenge.' },
          { num: '03', title: 'Why keep comments beside the draft?', body: '“I answered on my phone, but the audio stayed on my laptop.” That detail tells the reviewer exactly when to start the timer. I put the quote beside the draft so the proposed test can be checked against it.' }
        ]
      },
      {
        id: 'enterprise',
        title: 'Enterprise Eval',
        role: 'Kaitong Finance Eval × Xiaomi Trend Agent',
        scope: 'LLM Eval Platform · MiMo Agent · Full-Stack',
        location: 'Beijing',
        year: '2025–2026',
        bg: '#E6EAF2',
        fg: '#1C1D20',
        previewTag: 'XIAOMI × KAITONG FINANCE',
        previewStat: '+83.3%',
        previewSub: 'Eval Speedup · +90% Xiaomi QA Gain',
        screenshot: 'assets/enterprise/eval-text-overview.png',
        url: '',
        urlLabel: '',
        summary: 'Solo-built production internal AI platforms—accelerating financial LLM benchmarking by 83.3% and Xiaomi QA workflows by 90%+.',
        metrics: ['+83.3% Eval Speed', '15+ Models Benchmarked', '200+ Monthly Eval Runs', '+90%+ Xiaomi Efficiency'],
        kpis: [
          { value: '+83.3%', label: 'Kaitong Eval Speedup' },
          { value: '15+', label: 'Benchmarked LLMs & VLMs' },
          { value: '200+', label: 'Monthly Automated Runs' },
          { value: '+90%', label: 'Xiaomi Trend Agent Gain' }
        ],
        mediaShowcase: {
          screenTours: {
            kicker: 'KAITONG FINANCE · LLM BENCHMARK STUDIO',
            title: 'From Concurrent Streaming Benchmarks to Audit Replay',
            sub: 'Solo-shipped 12 full-stack modules spanning text generation, vision VLMs, and NER—handling 85% of the algorithm team’s daily evaluation workflows.',
            items: [
              {
                id: 'overview',
                tab: '01 Benchmark & Chart',
                title: 'Concurrent multi-model streaming with auto TTFT ranking & 4-metric chart',
                desc: 'Dispatches Qwen, Doubao, and self-hosted local models across parallel rounds, capturing real TTFT, total latency, Token/s throughput, and pass rate with best-in-class highlights.',
                img: 'assets/enterprise/eval-text-overview.png',
                caption: 'LLM Benchmark Studio — 4-Model Parallel Overview & Performance Chart'
              },
              {
                id: 'compare',
                tab: '02 Side-by-Side Diff',
                title: 'Parallel cross-model output diffing for prompt & model selection',
                desc: 'Filter freely by model and round to compare real reasoning chains, latency badges, and structural completeness side by side under identical system and user prompts.',
                img: 'assets/enterprise/eval-text-compare.png',
                caption: 'LLM Benchmark Studio — Side-by-Side Multi-Model Output Comparison'
              },
              {
                id: 'rounds',
                tab: '03 Per-Round Trace',
                title: 'Per-round streaming inspection for latency variance & stability audits',
                desc: 'Expand any model row to inspect every round’s streaming output, TTFT, total time, and throughput alongside automated consistency and completeness checks.',
                img: 'assets/enterprise/eval-text-rounds.png',
                caption: 'LLM Benchmark Studio — Expanded Per-Round Streaming Trace'
              },
              {
                id: 'history',
                tab: '04 Archive & Replay',
                title: 'Persistent evaluation snapshots with one-click comparison replay',
                desc: 'Archives model sets, round counts, and pass-rate summaries for every benchmark run so teams can revisit historical comparisons and export audit artifacts anytime.',
                img: 'assets/enterprise/eval-text-history.png',
                caption: 'LLM Benchmark Studio — Evaluation History & One-Click Replay'
              }
            ]
          },
          adminShowcase: {
            kicker: 'ARCHITECTURE · 12 FULL-STACK MODULES',
            title: 'Side-by-Side Comparison Console & 12-Module Architecture',
            desc: 'Abstracted cloud APIs and self-hosted inference behind one unified adapter layer—replacing manual scripts and spreadsheets with an interactive studio, alongside a hybrid customer support router.',
            img: 'assets/enterprise/eval-text-compare.png',
            caption: 'LLM Benchmark Studio — Multi-Model Side-by-Side Comparison View',
            pillars: [
              '01 Text Eval · Parallel SSE',
              '02 Vision Eval · Multimodal VL',
              '03 NER & Sentiment · Auto Dataset',
              '04 4D Metrics · TTFT / TPS / Stability',
              '05 Unified Adapter · 15+ Models',
              '06 Support Router · Hybrid Fallback'
            ]
          },
          spotlightBand: {
            kicker: 'XIAOMI TECHNOLOGY · MIMO TREND AGENT',
            title: 'Xiaomi: MiMo Trend Agent & Internal QA Platform',
            desc: 'Partnered directly with QA teams to independently take a trend-analysis and test-assistance platform from product spec and UX to full-stack internal launch—powered by Cursor and Xiaomi’s MiMo LLM to lift workflow efficiency by 90%+.',
            badgeValue: '+90%',
            badgeLabel: 'QA Workflow Efficiency Gain',
            steps: [
              { num: '01', title: 'Trend Detection', desc: 'Aggregates multi-build test telemetry and feedback signals to flag emerging regressions early.' },
              { num: '02', title: 'Anomaly Clustering', desc: 'Groups duplicate failures and shared root causes semantically to eliminate manual log triage.' },
              { num: '03', title: 'Risk Tiering', desc: 'Scores issue severity by blast radius and recurrence frequency to surface release blockers.' },
              { num: '04', title: 'Test Strategy Gen', desc: 'Uses MiMo LLM to synthesize targeted regression checklists and prioritized test cases.' }
            ]
          }
        },
        decisionsTitle: 'Three Key Engineering & Product Trade-offs',
        decisions: [
          {
            num: '01',
            title: 'Why build an internal eval studio instead of trusting public leaderboards?',
            body: 'Public benchmarks miss domain-specific financial NER accuracy, multi-round output variance, and real TTFT under production prompts. Evaluating cloud and local models under one custom rubric makes model selection defensible.'
          },
          {
            num: '02',
            title: 'How to cut evaluation overhead by 83.3% and replace ad-hoc scripts?',
            body: 'Unifying concurrent SSE streaming, fastest-first TTFT sorting, a 4-metric bar chart, side-by-side output diffing, and persistent replay history compressed half-day spreadsheet audits into one-minute workflows.'
          },
          {
            num: '03',
            title: 'How to balance LLM intelligence with strict enterprise latency?',
            body: 'Refactored customer support into an Intent + Deterministic Template + LLM Fallback router to slash median response time, while deploying Xiaomi’s MiMo Trend Agent on high-leverage clustering and test strategy generation (+90% speedup).'
          }
        ],
        sections: [
          {
            heading: 'Kaitong Finance: Solo 0-1 LLM Evaluation Platform',
            bullets: [
              'Defined accuracy, consistency, latency, and stability frameworks; solo-shipped 12 full-stack modules.',
              'Evaluated 15+ models across text, VLM, and NER—cutting evaluation effort by 83.3% and covering 85% of algorithm iterations.',
              'Refactored support bot into Intent + Template + LLM Fallback hybrid routing.'
            ]
          },
          {
            heading: 'Xiaomi: MiMo Trend Agent & QA Platform',
            bullets: [
              'Independently delivered full-stack trend analysis and testing assistance platforms for internal QA teams.',
              'Built Trend Agent with Cursor & MiMo LLMs for anomaly clustering, risk tiering, and test strategy generation (+90% efficiency).'
            ]
          }
        ]
      },
      {
        id: 'vertical',
        title: 'Vertical AI & Lab',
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
        ]
      }
    ],

    galleryRow1: [
      { type: 'image', id: 'waynex', bg: '#E3E6EC', fg: '#1C1D20', src: 'assets/waynex/hero-home.png', caption: 'Waynex · AI Native Hero', badge: '12,673 Users' },
      { type: 'video', id: 'waynex', tour: 'ai', bg: '#1C1D20', fg: '#FFFFFF', video: 'assets/waynex/ai.mp4', poster: 'assets/waynex/ai.webp', caption: 'Personal Agent · Decision Chat', badge: 'LIVE DEMO' },
      { type: 'video', id: 'insightagent', bg: '#DFEAE2', fg: '#111521', video: 'assets/insightagent/preview.mp4', poster: 'assets/insightagent/thumb.webp', caption: 'InsightAgent · Feedback to PRD', badge: 'XIAOMI' },
      { type: 'image', id: 'linco', bg: '#E8EFEA', fg: '#1C1D20', src: 'assets/linco/linco-bridge-hero.png', caption: 'Linco Bridge · Cross-Device Local Agent', badge: '93★ OSS' }
    ],
    galleryRow2: [
      { type: 'video', id: 'waynex', tour: 'apply', bg: '#D8DDE4', fg: '#1C1D20', video: 'assets/waynex/apply.mp4', poster: 'assets/waynex/apply.webp', caption: 'Autofill · One-Click Portal Sync', badge: 'LIVE DEMO' },
      { type: 'video', id: 'waynex', tour: 'mail', bg: '#1E2025', fg: '#FFFFFF', video: 'assets/waynex/mail.mp4', poster: 'assets/waynex/mail.webp', caption: 'Batch Apply · Consent Gate', badge: '300K+ Sent' },
      { type: 'video', id: 'waynex', tour: 'progress', bg: '#E4E0D8', fg: '#1C1D20', video: 'assets/waynex/progress.mp4', poster: 'assets/waynex/progress.webp', caption: 'Pipeline · Kanban & Calendar', badge: '50.7% LOC' },
      { type: 'image', id: 'enterprise', bg: '#E6EAF2', fg: '#1C1D20', src: 'assets/enterprise/eval-text-overview.png', caption: 'Enterprise Eval · LLM Benchmark Studio', badge: '+83.3% Eval' }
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
        { school: 'Beijing Information Science & Technology University · M.Eng. Control Engineering', period: '2023.09 – 2026.06', detail: 'Jointly supervised with Tsinghua University (Prof. Fuchun Sun) · Vertical LLM Applications; 2025.07–08 Exchange at MUST (Embodied AI & Multimodal LLMs).' },
        { school: 'Anyang Normal University · B.Eng. Electrical Engineering & Automation', period: '2018.09 – 2022.06', detail: 'School of Physics and Electrical Engineering' }
      ],
      honors: [
        'JD Health Global Medical AI Innovation Challenge (LLM Track) — National 1st Prize',
        '6th China Graduate Robotics Innovation Design Competition (Shenhao Cup) — National 2nd Prize',
        '2024 Digital China Innovation Contest — National 3rd Prize (Rank 4 / 2,200)',
        'Tianchi CCF LLM Security Challenge — Prelim Rank 2 / Final Rank 4',
        '2025 Graduate Electronic Design Contest (North China) — Provincial 1st Prize',
        '2 Invention Patents (Multimodal Medical Extraction; Multimodal Lab Connector) & 1 Academic Paper'
      ]
    }
  }
};
