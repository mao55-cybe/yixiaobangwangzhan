import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Building2,
  CalendarClock,
  Camera,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  FileScan,
  Gauge,
  Layers3,
  Menu,
  MessageSquareText,
  ScanLine,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  UserRoundCheck,
  UsersRound,
  Wrench,
  X,
} from 'lucide-react'
import brandIcon from './assets/yixiaobang-icon.png'
import './index.css'

const currentYear = new Date().getFullYear()

type Feature = {
  id: string
  number: string
  eyebrow: string
  title: string
  summary: string
  points: string[]
  icon: LucideIcon
}

type JourneyStage = {
  number: string
  title: string
  label: string
  body: string
  icon: LucideIcon
}

const navItems = [
  { id: 'features', label: '产品能力' },
  { id: 'journey', label: '场景闭环' },
  { id: 'mobile', label: '移动工作台' },
  { id: 'company', label: '企业信息' },
]

const features: Feature[] = [
  {
    id: 'ai',
    number: '01',
    eyebrow: 'AI 智能辅助',
    title: '把散落的沟通，变成可读的线索。',
    summary:
      '围绕真实跟进记录，辅助归纳客户需求、疑义、风险与下一步动作，让一线知道这次该聊什么，也方便管理者回看判断依据。',
    points: [
      '从客户原话中提炼纠结点与沟通切入点',
      '把零散记录整理为需求、异议和下一步建议',
      '让有效跟进动作沉淀为可复用的方法',
    ],
    icon: Bot,
  },
  {
    id: 'leads',
    number: '02',
    eyebrow: '客资全周期',
    title: '从第一次接触，到每一次有结果的推进。',
    summary:
      '统一承接不同渠道的客资，记录来源、客户类别、意向阶段与联系历史。谁在跟、跟到哪一步、下一步何时做，都留在同一条时间线上。',
    points: [
      '客户身份、来源、类别、意向与阶段集中管理',
      '首次触达、加微、到店、成交等关键节点留痕',
      '按跟进节奏生成待办，减少遗漏与重复联系',
    ],
    icon: UsersRound,
  },
  {
    id: 'manager',
    number: '03',
    eyebrow: '店长协同',
    title: '客户分下去，过程也能看得见。',
    summary:
      '把负责人、重点客户、逾期任务与今日遗漏放在同一视图。店长既能看结果，也能沿着跟进时间线回到过程，及时发现需要支持的人和客户。',
    points: [
      '按门店、店长与销售岗位查看客资和跟进情况',
      '重点客户、到期任务与逾期风险集中提醒',
      '独立数据空间与权限边界，减少无关数据干扰',
    ],
    icon: UserRoundCheck,
  },
  {
    id: 'workorder',
    number: '04',
    eyebrow: '工单与绩效',
    title: '手机扫一扫，让现场信息直接进入流程。',
    summary:
      'Android 工作台支持扫车牌、扫 VIN 与拍摄纸质工单。接车、施工项目、工时、施工照片、验收和业绩归属，不必再靠多张表格来回补录。',
    points: [
      '车牌、VIN 与纸质工单识别，减少现场手动输入',
      '工单记录施工项目、工时、照片与验收状态',
      '围绕工单汇总技师业绩、质保、工时与考核依据',
    ],
    icon: Wrench,
  },
  {
    id: 'analytics',
    number: '05',
    eyebrow: '经营复盘',
    title: '不只看见成交，更看见成交之前发生了什么。',
    summary:
      '把新增客资、有效跟进、加微、进直播、到店和成交放在同一观察框架中，按周期、人员与阶段回看转化，为团队复盘和经营动作调整提供依据。',
    points: [
      '周期内新增客资、跟进率与阶段转化一目了然',
      '团队与个人分析分开看，指标可回到客户样本',
      '从真实沟通中归纳共性痛点，辅助复盘与改进',
    ],
    icon: BarChart3,
  },
]

const journeyStages: JourneyStage[] = [
  {
    number: '01',
    title: '客资汇入',
    label: '一处沉淀',
    body: '把不同渠道的咨询与线索统一登记，保留来源、客户身份和原始需求。',
    icon: Layers3,
  },
  {
    number: '02',
    title: '分层判断',
    label: '知道先跟谁',
    body: '按客户类别、意向、关系深度与关键事件分层，明确当前所处阶段。',
    icon: Target,
  },
  {
    number: '03',
    title: '节奏跟进',
    label: '把下一步说清楚',
    body: '每一次沟通都留下需求、异议与下一步安排，形成连续可查的时间线。',
    icon: CalendarClock,
  },
  {
    number: '04',
    title: '到店协同',
    label: '关键节点不遗漏',
    body: '预约、到店、成交等重要节点进入同一进度视图，团队协作有共同语境。',
    icon: MessageSquareText,
  },
  {
    number: '05',
    title: '工单交付',
    label: '现场信息随手录入',
    body: '扫车牌、扫 VIN 或拍纸质工单，施工项目、工时与照片随流程沉淀。',
    icon: ScanLine,
  },
  {
    number: '06',
    title: '验收复盘',
    label: '从结果回到方法',
    body: '围绕验收工单、技师业绩与客资转化周期复盘，让经验成为团队资产。',
    icon: TrendingUp,
  },
]

const companyFacts = [
  { label: '成立日期', value: '2023.09.08' },
  { label: '注册资本', value: '人民币 300 万元' },
  { label: '法定代表人', value: '孙斌' },
  { label: '企业类型', value: '有限责任公司（自然人投资或控股）' },
]

const businessScope =
  '一般项目：汽车拖车、求援、清障服务；技术服务、技术开发、技术咨询、技术交流、技术转让、技术推广；汽车零配件零售；洗车服务；汽车装饰用品销售；轮胎销售；汽车零配件批发；摩托车及零配件零售；摩托车及零配件批发；互联网销售（除销售需要许可的商品）；音响设备销售；洗车设备销售；信息咨询服务（不含许可类信息咨询服务）；机动车修理和维护。（除依法须经批准的项目外，凭营业执照依法自主开展经营活动）'

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function BrandLockup({ light = true }: { light?: boolean }) {
  return (
    <div className={`brand-lockup ${light ? 'brand-light' : 'brand-dark'}`}>
      <img src={brandIcon} alt="" width="44" height="44" />
      <div>
        <strong>艺小帮</strong>
        <span>YIXIAOBANG</span>
      </div>
    </div>
  )
}

function DashboardPreview() {
  return (
    <div className="hero-dashboard" aria-label="艺小帮工作台界面示意">
      <div className="dash-topbar">
        <div className="dash-brand">
          <img src={brandIcon} alt="" width="36" height="36" />
          <div>
            <strong>艺小帮 · 销售工作台</strong>
            <span>客户有节奏 · 团队有协同</span>
          </div>
        </div>
        <span className="demo-chip">DEMO</span>
      </div>

      <div className="dash-greeting">
        <div>
          <span>今日作战</span>
          <strong>先处理重要的，再推进高意向的。</strong>
        </div>
        <div className="dash-date">
          <span>示例视图</span>
          <b>09:30</b>
        </div>
      </div>

      <div className="dash-metrics">
        <div className="dash-metric mint">
          <span>今日待跟进</span>
          <strong>08</strong>
          <small>按节奏排列</small>
        </div>
        <div className="dash-metric gold">
          <span>重点客户</span>
          <strong>12</strong>
          <small>建议优先联系</small>
        </div>
        <div className="dash-metric sky">
          <span>待验收工单</span>
          <strong>05</strong>
          <small>现场信息已上传</small>
        </div>
      </div>

      <div className="dash-grid">
        <div className="dash-panel dash-tasks">
          <div className="dash-panel-head">
            <div>
              <span>PRIORITY</span>
              <strong>今日要跟进</strong>
            </div>
            <small>示例数据</small>
          </div>
          {[
            ['客户 A', '高意向 · 已到店', '今天 10:30', 'mint'],
            ['客户 B', '关系期 · 待回访', '今天 14:00', 'gold'],
            ['客户 C', '新增客资 · 首次触达', '今天 16:30', 'sky'],
          ].map(([name, state, time, tone]) => (
            <div className="dash-task" key={name}>
              <span className={`task-dot ${tone}`}></span>
              <div>
                <strong>{name}</strong>
                <small>{state}</small>
              </div>
              <time>{time}</time>
            </div>
          ))}
        </div>

        <div className="dash-panel dash-insight">
          <div className="dash-panel-head">
            <div>
              <span>INSIGHT</span>
              <strong>客户摘要</strong>
            </div>
            <Sparkles size={16} />
          </div>
          <div className="insight-quote">“先比较方案，再确认施工时间。”</div>
          <div className="insight-tags">
            <span>需求</span>
            <span>时间</span>
            <span>下一步</span>
          </div>
          <div className="insight-line">
            <Check size={14} />
            已形成结构化跟进记录
          </div>
        </div>
      </div>

      <div className="dash-footer">
        <span>
          <i></i>
          关键节点已同步
        </span>
        <small>界面仅作功能示意，非真实业务数据</small>
      </div>
    </div>
  )
}

function Hero(props: { onExplore: () => void }) {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true"></div>
      <div className="hero-glow hero-glow-one" aria-hidden="true"></div>
      <div className="hero-glow hero-glow-two" aria-hidden="true"></div>
      <div className="hero-columns" aria-hidden="true">
        <span>01</span>
        <span>02</span>
        <span>03</span>
        <span>04</span>
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="hero-kicker-code">YIMAO · YIXIAOBANG</span>
            <span className="kicker-line"></span>
            <span>门店客户经营与协同工作台</span>
          </div>
          <h1>
            <span>把每一次跟进，</span>
            <span>做成<em>看得见的进展</em>。</span>
          </h1>
          <p className="hero-lead">
            把客资、跟进、协同、工单与复盘连接成一条清晰链路，
            <strong>让一线知道下一步做什么</strong>，也让管理者看见过程如何发生。
          </p>
          <div className="hero-actions">
            <button type="button" className="button button-gold" onClick={props.onExplore}>
              开始功能导览
              <ArrowRight size={18} />
            </button>
            <button type="button" className="button button-ghost" onClick={() => scrollToSection('journey')}>
              看见完整闭环
              <ArrowUpRight size={17} />
            </button>
          </div>
          <div className="hero-pillars" aria-label="产品核心组成">
            <span><i>01</i>客资全周期</span>
            <span><i>02</i>移动工作台</span>
            <span><i>03</i>经营可复盘</span>
          </div>
        </div>

        <div className="hero-stage">
          <div className="orbit orbit-one" aria-hidden="true"></div>
          <div className="orbit orbit-two" aria-hidden="true"></div>
          <div className="orbit-core" aria-hidden="true"></div>
          <div className="floating-tag floating-tag-one">
            <CalendarClock size={16} />
            今日待办
          </div>
          <div className="floating-tag floating-tag-two">
            <ScanLine size={16} />
            扫一扫录入
          </div>
          <div className="floating-tag floating-tag-three">
            <TrendingUp size={16} />
            周期复盘
          </div>
          <DashboardPreview />
        </div>
      </div>

      <div className="hero-scroll">
        <span></span>
        向下探索
      </div>
    </section>
  )
}

function SignalBand() {
  const signals = ['客资汇入', '分层判断', '节奏跟进', '到店协同', '工单交付', '验收复盘']
  return (
    <div className="signal-band" aria-label="艺小帮业务闭环">
      <div className="signal-track">
        {[...signals, ...signals].map((signal, index) => (
          <span key={`${signal}-${index}`}>
            {signal}
            <i></i>
          </span>
        ))}
      </div>
    </div>
  )
}

function ChatFeatureMock() {
  return (
    <div className="mock-ui ai-mock">
      <div className="mock-ui-title">
        <div>
          <span>客户沟通原话</span>
          <strong>从记录里找到真正关心的问题</strong>
        </div>
        <span className="live-tag">分析中</span>
      </div>
      <div className="ai-mock-grid">
        <div className="quote-stack">
          <div className="mock-label">跟进记录</div>
          <div className="quote-bubble">
            <span>客户原话 · 示例</span>
            <p>“我想先了解施工需要多久，也想看看类似情况通常怎么处理。”</p>
          </div>
          <div className="quote-meta">
            <span>沟通方式 · 微信</span>
            <span>2026.12.25 10:20</span>
          </div>
        </div>
        <div className="analysis-panel">
          <div className="analysis-head">
            <Sparkles size={16} />
            <span>AI 跟进摘要</span>
          </div>
          <div className="analysis-row">
            <span>关注点</span>
            <strong>施工周期 · 处理方式</strong>
          </div>
          <div className="analysis-row">
            <span>可能异议</span>
            <strong>担心等待时间与效果边界</strong>
          </div>
          <div className="analysis-row highlight">
            <span>建议下一步</span>
            <strong>补充项目说明，并约定确认时间</strong>
          </div>
        </div>
      </div>
    </div>
  )
}

function LeadsFeatureMock() {
  const leads = [
    ['客户 A', '微信咨询', '关系期', '今天 14:00', 'mint'],
    ['客户 B', '总部扶持', '准成交', '明天 10:30', 'gold'],
    ['客户 C', '自然到店', '浅触达', '周五 09:30', 'sky'],
  ]
  return (
    <div className="mock-ui leads-mock">
      <div className="mock-ui-title">
        <div>
          <span>我的客资</span>
          <strong>按节奏推进，而不是按记忆翻找</strong>
        </div>
        <div className="mock-search">搜索姓名 / 微信 / 车牌</div>
      </div>
      <div className="stage-rail">
        {['新客资', '浅触达', '关系期', '准成交', '已成交'].map((stage, index) => (
          <div className={index === 2 ? 'active' : ''} key={stage}>
            <i></i>
            <span>{stage}</span>
          </div>
        ))}
      </div>
      <div className="lead-list">
        {leads.map(([name, source, stage, next, tone]) => (
          <div className="lead-row" key={name}>
            <span className={`lead-avatar ${tone}`}>{name.slice(-1)}</span>
            <div className="lead-main">
              <strong>{name}</strong>
              <small>{source}</small>
            </div>
            <span className="stage-chip">{stage}</span>
            <div className="lead-next">
              <small>下次跟进</small>
              <strong>{next}</strong>
            </div>
            <ChevronRight size={18} />
          </div>
        ))}
      </div>
    </div>
  )
}

function ManagerFeatureMock() {
  const team = [
    ['店长 A', '跟进正常', 86],
    ['店长 B', '重点客户待回访', 68],
    ['店长 C', '逾期任务需关注', 46],
  ] as const
  return (
    <div className="mock-ui manager-mock">
      <div className="mock-ui-title">
        <div>
          <span>团队视图</span>
          <strong>让分派、过程与结果出现在同一屏</strong>
        </div>
        <span className="outline-tag">门店独立空间</span>
      </div>
      <div className="manager-summary">
        <div>
          <span>重点客户</span>
          <strong>12</strong>
          <small>建议优先查看</small>
        </div>
        <div>
          <span>今日遗漏</span>
          <strong>03</strong>
          <small>需要及时补跟进</small>
        </div>
        <div className="manager-alert">
          <Clock3 size={18} />
          <span>逾期任务已进入提醒</span>
        </div>
      </div>
      <div className="team-panel">
        <div className="team-head">
          <span>成员</span>
          <span>跟进状态</span>
          <span>节奏表现</span>
        </div>
        {team.map(([name, state, value], index) => (
          <div className="team-row" key={name}>
            <div className="team-name">
              <span className={`team-avatar tone-${index + 1}`}>{name.slice(-1)}</span>
              <strong>{name}</strong>
            </div>
            <span>{state}</span>
            <div className="progress-cell">
              <div><i style={{ width: `${value}%` }}></i></div>
              <small>示意</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function WorkOrderFeatureMock() {
  return (
    <div className="mock-ui workorder-mock">
      <div className="mock-ui-title">
        <div>
          <span>移动工单</span>
          <strong>现场录入、照片留痕、验收闭环</strong>
        </div>
        <span className="live-tag">Android v2.2.7</span>
      </div>
      <div className="workorder-grid">
        <div className="scan-card">
          <div className="scan-frame">
            <ScanLine size={34} />
            <span>扫车牌 / VIN / 纸质工单</span>
          </div>
          <div className="scan-options">
            <span><Camera size={15} />拍工单</span>
            <span><FileScan size={15} />扫 VIN</span>
          </div>
        </div>
        <div className="order-card">
          <div className="order-head">
            <span>施工工单 · 示例</span>
            <b>施工中</b>
          </div>
          <div className="order-field">
            <span>车身项目</span>
            <strong>示例项目 / 局部处理</strong>
          </div>
          <div className="order-field">
            <span>工时与人员</span>
            <strong>已分配 · 信息同步</strong>
          </div>
          <div className="order-timeline">
            <div className="done"><i></i><span>接车</span></div>
            <div className="done"><i></i><span>施工</span></div>
            <div><i></i><span>验收</span></div>
            <div><i></i><span>交车</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AnalyticsFeatureMock() {
  return (
    <div className="mock-ui analytics-mock">
      <div className="mock-ui-title">
        <div>
          <span>经营分析</span>
          <strong>从结果指标，回到每一个客户样本</strong>
        </div>
        <span className="outline-tag">周期可切换</span>
      </div>
      <div className="analytics-grid">
        <div className="funnel-card">
          <span className="mock-label">客资转化观察</span>
          {[
            ['新增客资', 100],
            ['有效跟进', 78],
            ['建立连接', 58],
            ['到店 / 沟通深入', 39],
            ['成交', 24],
          ].map(([label, width]) => (
            <div className="funnel-row" key={label}>
              <span>{label}</span>
              <div><i style={{ width: `${width}%` }}></i></div>
            </div>
          ))}
          <small>宽度仅用于表达转化层级，不代表真实比例</small>
        </div>
        <div className="trend-card">
          <div className="trend-head">
            <div>
              <span className="mock-label">跟进趋势</span>
              <strong>周度走势示意</strong>
            </div>
            <TrendingUp size={18} />
          </div>
          <svg viewBox="0 0 360 170" role="img" aria-label="示意趋势图">
            <defs>
              <linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#62ead6" stopOpacity=".34" />
                <stop offset="100%" stopColor="#62ead6" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g className="chart-grid">
              <line x1="0" x2="360" y1="32" y2="32" />
              <line x1="0" x2="360" y1="82" y2="82" />
              <line x1="0" x2="360" y1="132" y2="132" />
            </g>
            <path
              className="chart-area"
              d="M8 134 C44 120, 60 128, 92 104 S150 92, 180 78 S242 94, 266 54 S320 48, 352 18 L352 170 L8 170 Z"
            />
            <path
              className="chart-line"
              d="M8 134 C44 120, 60 128, 92 104 S150 92, 180 78 S242 94, 266 54 S320 48, 352 18"
            />
            {[['8', '134'], ['92', '104'], ['180', '78'], ['266', '54'], ['352', '18']].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="4" />
            ))}
          </svg>
          <div className="trend-axis">
            <span>周一</span>
            <span>周三</span>
            <span>周五</span>
            <span>周日</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function FeatureVisual({ id }: { id: string }) {
  switch (id) {
    case 'ai':
      return <ChatFeatureMock />
    case 'leads':
      return <LeadsFeatureMock />
    case 'manager':
      return <ManagerFeatureMock />
    case 'workorder':
      return <WorkOrderFeatureMock />
    default:
      return <AnalyticsFeatureMock />
  }
}

function FeaturesSection() {
  const [activeId, setActiveId] = useState(features[0].id)
  const activeFeature = features.find((feature) => feature.id === activeId) ?? features[0]

  return (
    <section className="section features-section" id="features">
      <div className="section-orb feature-orb" aria-hidden="true"></div>
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <div className="section-kicker dark">
              <span>01</span>
              PRODUCT CAPABILITIES
            </div>
            <h2>
              五个经营支点，
              <br />
              连成一条完整链路。
            </h2>
          </div>
          <p>
            好的门店工具，既要让一线少填表、快响应，也要让店长看清过程、及时协同，
            更要让每一次经营动作有数据可回看。
          </p>
        </div>

        <div className="feature-layout">
          <div className="feature-tabs" role="tablist" aria-label="产品能力">
            {features.map((feature) => {
              const Icon = feature.icon
              const isActive = feature.id === activeId
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="feature-stage"
                  className={`feature-tab ${isActive ? 'active' : ''}`}
                  key={feature.id}
                  onClick={() => setActiveId(feature.id)}
                >
                  <span className="feature-tab-number">{feature.number}</span>
                  <span className="feature-tab-icon">
                    <Icon size={20} />
                  </span>
                  <span className="feature-tab-copy">
                    <strong>{feature.eyebrow}</strong>
                    <small>{feature.title}</small>
                  </span>
                  <ChevronRight size={18} />
                </button>
              )
            })}
          </div>

          <div className="feature-content" id="feature-stage" role="tabpanel" aria-live="polite">
            <div className="feature-copy" key={`${activeFeature.id}-copy`}>
              <div className="feature-copy-top">
                <span>{activeFeature.number}</span>
                <strong>{activeFeature.eyebrow}</strong>
              </div>
              <h3>{activeFeature.title}</h3>
              <p>{activeFeature.summary}</p>
              <ul>
                {activeFeature.points.map((point) => (
                  <li key={point}>
                    <span><Check size={14} /></span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`feature-console accent-${activeFeature.id}`} key={`${activeFeature.id}-visual`}>
              <div className="console-bar">
                <div className="console-dots"><i></i><i></i><i></i></div>
                <span>艺小帮工作台 · 功能示意</span>
                <div className="console-status"><i></i>实时协同</div>
              </div>
              <div className="console-body">
                <FeatureVisual id={activeFeature.id} />
              </div>
              <div className="console-foot">
                <ShieldCheck size={14} />
                界面与数据仅用于说明产品结构
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function JourneySection() {
  return (
    <section className="section journey-section" id="journey">
      <div className="journey-grid-bg" aria-hidden="true"></div>
      <div className="container">
        <div className="section-heading journey-heading">
          <div>
            <div className="section-kicker light">
              <span>02</span>
              ONE CONTINUOUS FLOW
            </div>
            <h2>
              从一条客资，
              <br />
              到一次交付。
            </h2>
          </div>
          <p>
            客户经营不是某一个页面的工作。艺小帮把发生在不同角色、不同设备上的动作，
            接到同一条可追溯的业务链路上。
          </p>
        </div>

        <div className="journey-rail">
          <div className="journey-line" aria-hidden="true"></div>
          {journeyStages.map((stage, index) => {
            const Icon = stage.icon
            return (
              <article
                className="journey-step"
                key={stage.number}
                style={{ '--delay': `${index * 0.5}s` } as CSSProperties}
              >
                <div className="journey-node">
                  <span>{stage.number}</span>
                  <Icon size={22} />
                </div>
                <div className="journey-card">
                  <small>{stage.label}</small>
                  <h3>{stage.title}</h3>
                  <p>{stage.body}</p>
                </div>
              </article>
            )
          })}
        </div>

        <div className="journey-note">
          <div className="journey-note-mark">∞</div>
          <p>
            从今天的跟进，到月底的复盘，每一次动作都成为下一次判断的依据。
            <strong>不是把表格搬到线上，而是让协同真正发生。</strong>
          </p>
        </div>
      </div>
    </section>
  )
}

function PhoneMock() {
  return (
    <div className="phone-wrap" aria-label="艺小帮 Android 移动工作台界面示意">
      <div className="phone-shadow" aria-hidden="true"></div>
      <div className="phone">
        <div className="phone-speaker"></div>
        <div className="phone-screen">
          <div className="phone-status">
            <span>09:30</span>
            <div><i></i><i></i><i></i></div>
          </div>
          <div className="phone-header">
            <div>
              <img src={brandIcon} alt="" />
              <span>
                <small>艺小帮门店端</small>
                <strong>今日待办</strong>
              </span>
            </div>
            <span className="phone-plus">＋</span>
          </div>
          <div className="phone-hero-card">
            <div>
              <span>先把今天的事排好序</span>
              <strong>到店 → 重要紧急 → 要跟进</strong>
            </div>
            <div className="phone-rings" aria-hidden="true"><i></i><i></i><i></i></div>
          </div>
          <div className="phone-stat-row">
            <div><span>今日到店</span><strong>02</strong></div>
            <div><span>重要紧急</span><strong>03</strong></div>
            <div><span>要跟进</span><strong>08</strong></div>
          </div>
          <div className="phone-section-title">
            <strong>优先处理</strong>
            <span>示例视图</span>
          </div>
          <div className="phone-task-card">
            <span className="phone-task-avatar">A</span>
            <div className="phone-task-main">
              <div><strong>客户 A</strong><em>高意向</em></div>
              <p>已到店 · 建议今天继续确认</p>
              <div className="phone-task-tags"><span>待跟进</span><span>今天</span></div>
            </div>
            <ChevronRight size={17} />
          </div>
          <div className="phone-task-card">
            <span className="phone-task-avatar second">B</span>
            <div className="phone-task-main">
              <div><strong>客户 B</strong><em className="warm">关系期</em></div>
              <p>下一次联系：今天 14:00</p>
              <div className="phone-task-tags"><span>重点客户</span><span>待回访</span></div>
            </div>
            <ChevronRight size={17} />
          </div>
          <div className="phone-quick">
            <div><MessageSquareText size={20} /><span>跟进</span></div>
            <div className="scan"><ScanLine size={24} /><span>扫一扫</span></div>
            <div><ClipboardCheck size={20} /><span>工单</span></div>
            <div><Gauge size={20} /><span>数据</span></div>
          </div>
          <div className="phone-tabbar">
            <span className="active"><i></i>首页</span>
            <span><i></i>客资</span>
            <span><i></i>工单</span>
            <span><i></i>我的</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function MobileSection() {
  const mobilePoints = [
    {
      icon: ScanLine,
      title: '现场识别，少一点手忙脚乱',
      body: '支持扫车牌、扫 VIN 与拍摄纸质工单，把现场信息更快带入客户与工单流程。',
    },
    {
      icon: Smartphone,
      title: '今日作战，先做重要的事',
      body: '到店、重要紧急与待跟进线索分层呈现，让一线打开手机就知道先联系谁。',
    },
    {
      icon: Camera,
      title: '施工留痕，验收有据',
      body: '施工项目、工时、施工照片与验收状态随工单沉淀，后续交接和复盘更容易。',
    },
  ]

  return (
    <section className="section mobile-section" id="mobile">
      <div className="mobile-backdrop-word" aria-hidden="true">MOBILE</div>
      <div className="container">
        <div className="mobile-layout">
          <div className="mobile-visual">
            <div className="mobile-visual-frame">
              <div className="mobile-coordinate coordinate-top">YIMAO · SALES OS</div>
              <div className="mobile-coordinate coordinate-bottom">ANDROID · v2.2.7</div>
              <PhoneMock />
            </div>
          </div>
          <div className="mobile-copy">
            <div className="section-kicker dark">
              <span>03</span>
              MOBILE WORKBENCH
            </div>
            <h2>
              一线在前线，
              <br />
              工具也要跟到现场。
            </h2>
            <p className="mobile-intro">
              艺小帮不仅是一张电脑端报表。Android 应用把客户、跟进、识别、工单与验收带到手机里，
              让门店里正在发生的事，及时进入团队共同的经营视图。
            </p>
            <div className="mobile-points">
              {mobilePoints.map((point) => {
                const Icon = point.icon
                return (
                  <div className="mobile-point" key={point.title}>
                    <span><Icon size={22} /></span>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.body}</p>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="mobile-note">
              <ShieldCheck size={18} />
              <span>
                艺小帮为门店内部授权工具。应用版本、功能范围与数据权限，以实际开通账号为准。
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CompanyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="company-modal" role="dialog" aria-modal="true" aria-labelledby="company-modal-title">
        <div className="modal-header">
          <div>
            <span className="modal-kicker">BUSINESS REGISTRATION</span>
            <h2 id="company-modal-title">工商登记信息</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="关闭工商信息">
            <X size={22} />
          </button>
        </div>
        <div className="modal-company-name">
          <img src={brandIcon} alt="" />
          <div>
            <span>企业名称</span>
            <strong>山东艺猫汽车技术服务有限公司</strong>
          </div>
        </div>
        <div className="modal-fact-grid">
          <div><span>统一社会信用代码</span><strong>91370303MACWETJ12T</strong></div>
          <div><span>法定代表人</span><strong>孙斌</strong></div>
          <div><span>注册资本</span><strong>人民币叁佰万元整</strong></div>
          <div><span>成立日期</span><strong>2023年09月08日</strong></div>
          <div><span>企业类型</span><strong>有限责任公司（自然人投资或控股）</strong></div>
          <div><span>登记状态依据</span><strong>营业执照（副本）</strong></div>
        </div>
        <div className="modal-address">
          <span>住所</span>
          <strong>山东省淄博市高新区鲁泰大道36号院内西北角</strong>
        </div>
        <div className="modal-scope">
          <span>经营范围（营业执照登记原文）</span>
          <p>{businessScope}</p>
        </div>
        <div className="modal-disclaimer">
          <ShieldCheck size={17} />
          <p>
            以上信息依据营业执照（副本）及现有公司简介整理。登记事项如后续发生变更，
            以市场监督管理部门最新登记信息为准。
          </p>
        </div>
      </section>
    </div>
  )
}

function CompanySection(props: { onOpenModal: () => void }) {
  return (
    <section className="section company-section" id="company">
      <div className="company-rule" aria-hidden="true"></div>
      <div className="container">
        <div className="company-layout">
          <div className="company-copy">
            <div className="section-kicker dark">
              <span>04</span>
              COMPANY FOUNDATION
            </div>
            <h2>
              来自汽车后市场，
              <br />
              更懂门店现场。
            </h2>
            <p>
              山东艺猫汽车技术服务有限公司成立于 2023 年 9 月 8 日，注册地位于淄博市高新区。
              公司业务围绕汽车技术服务、技术培训、汽车维修养护与相关产品销售展开，
              并以数字化工具支持门店客户管理、业务协同和经营复盘。
            </p>
            <p>
              艺小帮正是这套门店数字化实践的载体：把汽车后市场一线对客户、施工、人员与经营的理解，
              转化为可日常使用的工具与流程。
            </p>
            <button type="button" className="text-link" onClick={props.onOpenModal}>
              查看完整工商登记信息
              <ArrowUpRight size={18} />
            </button>
          </div>

          <div className="company-panel">
            <div className="company-panel-head">
              <div>
                <span>企业名片</span>
                <strong>山东艺猫汽车技术服务有限公司</strong>
              </div>
              <Building2 size={28} />
            </div>
            <div className="company-fact-grid">
              {companyFacts.map((fact) => (
                <div key={fact.label}>
                  <span>{fact.label}</span>
                  <strong>{fact.value}</strong>
                </div>
              ))}
            </div>
            <div className="company-code">
              <span>统一社会信用代码</span>
              <strong>91370303MACWETJ12T</strong>
              <div className="code-bars" aria-hidden="true">
                {'91370303MACWETJ12T'.split('').map((character, index) => (
                  <i key={`${character}-${index}`} style={{ height: `${14 + ((character.charCodeAt(0) + index * 7) % 26)}px` }}></i>
                ))}
              </div>
            </div>
            <div className="company-panel-foot">
              <span><ShieldCheck size={15} />工商信息已按营业执照核对</span>
              <span>登记日期 · 2026.10.15</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ClosingSection() {
  return (
    <section className="closing-section">
      <div className="closing-grid" aria-hidden="true"></div>
      <div className="closing-orb" aria-hidden="true"></div>
      <div className="container closing-inner">
        <div className="closing-mark" aria-hidden="true">
          <span>艺</span>
          <i></i>
        </div>
        <div className="closing-copy">
          <span>让每一次经营动作，都有迹可循。</span>
          <h2>下一位客户，值得被及时看见。</h2>
          <p>
            想进一步了解艺小帮的功能、适用门店与开通方式，
            请联系艺猫门店服务人员，结合实际业务场景进行演示。
          </p>
          <div className="closing-actions">
            <button type="button" className="button button-gold" onClick={() => scrollToSection('features')}>
              再看产品能力
              <ArrowUpRight size={18} />
            </button>
            <button type="button" className="button button-ghost" onClick={() => scrollToSection('mobile')}>
              查看移动工作台
              <Smartphone size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer(props: { onOpenModal: () => void }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <BrandLockup />
          <p>门店客户经营与协同工作台</p>
        </div>
        <div className="footer-links">
          <button type="button" onClick={() => scrollToSection('features')}>产品能力</button>
          <button type="button" onClick={() => scrollToSection('journey')}>场景闭环</button>
          <button type="button" onClick={() => scrollToSection('mobile')}>移动工作台</button>
          <button type="button" onClick={props.onOpenModal}>工商信息</button>
        </div>
        <div className="footer-company">
          <strong>山东艺猫汽车技术服务有限公司</strong>
          <span>山东省淄博市高新区鲁泰大道36号院内西北角</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {currentYear} 山东艺猫汽车技术服务有限公司</span>
        <p>
          本页界面、客户名称与指标均为功能示意，不代表真实业务数据；产品功能以实际授权版本为准。
        </p>
      </div>
    </footer>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('features')
  const [companyModalOpen, setCompanyModalOpen] = useState(false)

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.05, 0.2, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const goTo = (id: string) => {
    setMenuOpen(false)
    window.setTimeout(() => scrollToSection(id), 40)
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <button type="button" className="brand-button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="返回首页">
            <BrandLockup />
          </button>
          <nav className="desktop-nav" aria-label="页面导航">
            {navItems.map((item) => (
              <button
                type="button"
                className={activeSection === item.id ? 'active' : ''}
                onClick={() => goTo(item.id)}
                key={item.id}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button type="button" className="header-cta" onClick={() => goTo('features')}>
            功能导览
            <ArrowUpRight size={17} />
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} id="mobile-menu">
          {navItems.map((item, index) => (
            <button type="button" onClick={() => goTo(item.id)} key={item.id}>
              <span>0{index + 1}</span>
              {item.label}
              <ArrowRight size={18} />
            </button>
          ))}
        </div>
      </header>

      <main>
        <Hero onExplore={() => goTo('features')} />
        <SignalBand />
        <FeaturesSection />
        <JourneySection />
        <MobileSection />
        <CompanySection onOpenModal={() => setCompanyModalOpen(true)} />
        <ClosingSection />
      </main>

      <Footer onOpenModal={() => setCompanyModalOpen(true)} />
      <CompanyModal open={companyModalOpen} onClose={() => setCompanyModalOpen(false)} />
    </div>
  )
}

export default App
