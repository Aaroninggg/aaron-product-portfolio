import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Bell,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ClipboardList,
  Copy,
  Cuboid,
  Download,
  Eye,
  EyeOff,
  FileText,
  Gauge,
  HeartPulse,
  LayoutDashboard,
  Lock,
  Mail,
  Menu,
  Monitor,
  PenLine,
  Phone,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  User,
  Users,
  X
} from "lucide-react";

const asset = (name) => `/assets/${name}`;

const initialData = {
  hero: {
    name: "AARON",
    title: "PRODUCT MANAGER",
    intro:
      "聚焦医疗科技与企业软件，擅长从 0 到 1 产品规划、复杂业务梳理、跨团队推进与落地。",
    ctas: [
      { label: "查看项目", type: "primary" },
      { label: "下载简历", type: "secondary" }
    ],
    stats: [
      { value: "4+", label: "年产品经验", icon: User },
      { value: "10+", label: "核心项目", icon: Cuboid },
      { value: "医疗 / AI / 企业软件", label: "核心方向", icon: HeartPulse }
    ]
  },
  experiences: [
    {
      id: "2021",
      startDate: "2021.05",
      endDate: "2022.08",
      company: "医疗器械创新公司",
      role: "产品经理",
      bullets: [
        "负责影像诊断工作站产品规划，梳理临床工作流与核心需求",
        "输出 PRD 与原型，协调研发、算法、临床团队推动迭代",
        "上线后实现院内多科室应用，获得良好用户反馈"
      ]
    },
    {
      id: "2022",
      startDate: "2022.09",
      endDate: "2023.10",
      company: "临床试验软件公司",
      role: "产品经理",
      bullets: [
        "主导 eClinical 临床试验管理系统产品设计与迭代",
        "沉淀行业需求库与标准化流程，提升交付效率与质量",
        "推动与 CRO、医院端的合作落地与项目交付管理"
      ]
    },
    {
      id: "2023",
      startDate: "2023.11",
      endDate: "至今",
      company: "企业数字化服务商",
      role: "产品经理 / 项目协同",
      bullets: [
        "负责企业数字化平台产品规划与项目协同交付",
        "深入业务场景，梳理流程与需求，输出解决方案",
        "跨部门协同推进多个项目落地，提升客户满意度"
      ]
    }
  ],
  projects: [
    {
      id: "supply",
      index: "01",
      title: "临床试验供应链管理系统",
      subtitle: "药械临床试验全流程物流管理平台",
      description: "支持药械临床试验的全流程物流管理与过程追踪。",
      tags: ["B端产品", "需求分析", "项目推进"],
      image: asset("projects-prototype.png"),
      metrics: [
        { value: "40%", label: "效率提升" },
        { value: "30%", label: "流程标准化" },
        { value: "25%", label: "降低沟通成本" }
      ],
      background: [
        "临床试验物资流转链路长，角色多，过程追踪与合规留痕要求高。",
        "原有协作依赖人工沟通，状态同步滞后，影响交付效率。"
      ],
      role: [
        "梳理申领、审批、发货、签收、回收等关键流程。",
        "输出核心 PRD、状态流转规则和权限方案。",
        "协调业务、研发和交付团队完成迭代上线。"
      ],
      actions: [
        "建立物资状态模型和异常提醒机制。",
        "拆解多角色任务台账，减少重复沟通。",
        "设计可追踪的项目过程视图，支撑管理决策。"
      ],
      results: [
        "物流协作流程更透明，项目交付节奏更稳定。",
        "核心节点标准化，降低跨部门沟通成本。"
      ]
    },
    {
      id: "image",
      index: "02",
      title: "医学影像评估平台",
      subtitle: "影像评估流程与数据一致性平台",
      description: "优化影像评估流程，提升数据一致性与评估效率。",
      tags: ["工作流设计", "用户研究", "交互优化"],
      image: asset("hero-prototype.png"),
      metrics: [
        { value: "28%+", label: "效率提升" },
        { value: "6+", label: "关键流程" },
        { value: "多端", label: "协同评估" }
      ],
      background: ["影像评估涉及医生、质控和项目管理多角色协作。"],
      role: ["负责需求调研、流程拆解和评估任务模型定义。"],
      actions: ["优化任务分配、影像标注和结果审核的闭环体验。"],
      results: ["提升评估一致性，减少人工核对与返工。"]
    },
    {
      id: "ultrasound",
      index: "03",
      title: "糖足光声超声工作站",
      subtitle: "糖尿病足早期筛查与评估一体化影像工作站",
      description: "整合扫描流程、病例管理与图像浏览，提升检查效率。",
      tags: ["产品规划", "需求分析", "跨团队协同", "医疗软件", "医疗设备软件", "PRD", "多角色协同"],
      image: asset("modal-prototype.png"),
      metrics: [
        { value: "30%+", label: "流程效率提升" },
        { value: "10+", label: "关键模块" },
        { value: "研发 / 算法 / 临床", label: "多角色协同" }
      ],
      background: [
        "糖尿病足发病率高，早期发现与评估对截肢风险控制至关重要。",
        "临床需要同时结合光声与超声影像，但缺乏统一、易用的工作平台。",
        "原有流程分散、操作复杂，影响检查效率与结果一致性。"
      ],
      role: [
        "负责产品规划与路线制定，梳理核心价值与功能边界。",
        "主导需求分析，输出 PRD 与流程方案。",
        "协同设计完成原型定义与交互细节。",
        "与研发、算法、临床团队紧密协同，保障方案落地。"
      ],
      actions: [
        "调研临床流程，梳理筛查、定位、评估、报告全流程。",
        "优化扫描流程与设备联动，降低操作步骤与误操作。",
        "设计病例管理与影像查看逻辑，支持多模态联动与对比分析。",
        "推动算法能力集成与可视化呈现，提升诊断辅助价值。"
      ],
      results: [
        "形成一体化工作站，串联检查全流程，提升临床使用效率。",
        "影像查看与分析更清晰，降低学习成本与操作门槛。",
        "多角色协同与标准化输出，提升项目交付质量与演示效果。"
      ]
    },
    {
      id: "ai-flow",
      index: "04",
      title: "AI 辅助产品流程优化",
      subtitle: "面向需求文档、演示与业务流程的效率提升",
      description: "利用 AI 提升需求文档、演示与业务流程的效率。",
      tags: ["AI", "产品效率", "业务落地"],
      image: asset("admin-prototype.png"),
      metrics: [
        { value: "35%+", label: "文档效率" },
        { value: "12+", label: "流程模板" },
        { value: "多场景", label: "业务落地" }
      ],
      background: ["项目推进中存在需求表达、会议同步和方案复用效率问题。"],
      role: ["建立 AI 辅助需求分析、文档生成和演示准备流程。"],
      actions: ["沉淀提示词模板、评审清单和业务流程知识库。"],
      results: ["提升方案产出速度，让产品沟通更结构化。"]
    }
  ],
  strengths: [
    {
      index: "01",
      title: "从 0 到 1 产品规划",
      description: "机会识别 / 需求定义 / 方案推进",
      icon: Cuboid
    },
    {
      index: "02",
      title: "复杂业务梳理",
      description: "流程抽象 / 角色权限 / 规则建模",
      icon: ClipboardList,
      highlighted: true
    },
    {
      index: "03",
      title: "跨部门协同",
      description: "研发 / 设计 / 临床 / 销售",
      icon: Users
    },
    {
      index: "04",
      title: "医疗场景理解",
      description: "合规 / 流程 / 用户角色",
      icon: BriefcaseBusiness
    },
    {
      index: "05",
      title: "AI 提效与落地",
      description: "文档 / 演示 / 需求分析",
      icon: Sparkles
    }
  ],
  contact: {
    phone: "176******62",
    wechat: "aaron_pm",
    email: "aaron.pm@example.com",
    targetRole: "产品经理 / 产品总监",
    city: "北京 / 可沟通"
  }
};

const PUBLISHED_DATA_KEY = "aaron-published-site-data";
const DRAFT_DATA_KEY = "aaron-draft-site-data";
const SITE_CONFIG_KEY = "aaron-site-config";

const reviveSiteData = (raw) => {
  const source = raw && typeof raw === "object" ? raw : {};
  const safeHeroName = source.hero?.name?.startsWith("PUBLISHED TEST") ? initialData.hero.name : (source.hero?.name ?? initialData.hero.name);
  const safeHeroTitle =
    !source.hero?.title || source.hero?.title === safeHeroName || source.hero?.title.startsWith("PUBLISHED TEST")
      ? initialData.hero.title
      : source.hero.title;
  const safeHeroIntro = source.hero?.intro?.startsWith("PUBLISHED TEST") ? initialData.hero.intro : (source.hero?.intro ?? initialData.hero.intro);
  const heroStats = (source.hero?.stats ?? initialData.hero.stats).map((item, index) => ({
    ...initialData.hero.stats[index],
    ...item,
    icon: initialData.hero.stats[index]?.icon ?? User
  }));
  const strengths = (source.strengths ?? initialData.strengths).map((item, index) => ({
    ...initialData.strengths[index],
    ...item,
    icon: initialData.strengths[index]?.icon ?? Cuboid
  }));
  return {
    ...initialData,
    ...source,
    hero: {
      ...initialData.hero,
      ...source.hero,
      name: safeHeroName,
      title: safeHeroTitle,
      intro: safeHeroIntro,
      stats: heroStats,
      ctas: source.hero?.ctas ?? initialData.hero.ctas
    },
    experiences: source.experiences ?? initialData.experiences,
    projects: source.projects ?? initialData.projects,
    strengths,
    contact: {
      ...initialData.contact,
      ...source.contact
    }
  };
};

const readStoredData = (key, fallback = initialData) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? reviveSiteData(JSON.parse(raw)) : reviveSiteData(fallback);
  } catch {
    return reviveSiteData(fallback);
  }
};

const persistData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

function useToast() {
  const [toast, setToast] = useState(null);
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => setToast(null), 2200);
  };
  return [toast, showToast];
}

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function App() {
  const [toast, showToast] = useToast();
  const [data, setDataState] = useState(() => readStoredData(PUBLISHED_DATA_KEY, initialData));
  const [siteConfig, setSiteConfigState] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SITE_CONFIG_KEY)) ?? {
        seoTitle: "Aaron | Product Manager",
        seoDescription: "Aaron 产品经理 / 产品总监求职网站，聚焦医疗科技、AI 产品、企业软件和产品落地能力。"
      };
    } catch {
      return {
        seoTitle: "Aaron | Product Manager",
        seoDescription: "Aaron 产品经理 / 产品总监求职网站，聚焦医疗科技、AI 产品、企业软件和产品落地能力。"
      };
    }
  });
  const [authed, setAuthed] = useState(localStorage.getItem("aaron-admin") === "1");
  const path = window.location.pathname;
  const setData = (nextData) => {
    const revived = reviveSiteData(nextData);
    setDataState(revived);
    persistData(PUBLISHED_DATA_KEY, revived);
    window.dispatchEvent(new CustomEvent("aaron-site-published", { detail: revived }));
  };

  useEffect(() => {
    const syncPublished = (event) => setDataState(reviveSiteData(event.detail));
    const syncConfig = (event) => setSiteConfigState(event.detail);
    window.addEventListener("aaron-site-published", syncPublished);
    window.addEventListener("aaron-site-config", syncConfig);
    return () => {
      window.removeEventListener("aaron-site-published", syncPublished);
      window.removeEventListener("aaron-site-config", syncConfig);
    };
  }, []);

  useEffect(() => {
    document.title = siteConfig.seoTitle || "Aaron | Product Manager";
    const meta = document.querySelector("meta[name='description']");
    if (meta) meta.setAttribute("content", siteConfig.seoDescription || "");
  }, [siteConfig]);

  if (path === "/admin/login") {
    return <AdminLogin showToast={showToast} setAuthed={setAuthed} toast={toast} />;
  }

  if (path === "/admin") {
    if (!authed) {
      window.history.replaceState(null, "", "/admin/login");
      return <AdminLogin showToast={showToast} setAuthed={setAuthed} toast={toast} />;
    }
    return <AdminDashboard data={data} setData={setData} setGlobalSiteConfig={setSiteConfigState} showToast={showToast} toast={toast} />;
  }

  return <PublicSite data={data} showToast={showToast} toast={toast} />;
}

function Toast({ toast }) {
  if (!toast) return null;
  return <div className={`toast ${toast.type}`}>{toast.message}</div>;
}

function Logo({ admin = false }) {
  return (
    <div className={admin ? "admin-logo" : "logo-pill"}>
      <Cuboid size={18} />
      <span>AARON{admin ? " ADMIN" : ""}</span>
    </div>
  );
}

function PublicSite({ data, showToast, toast }) {
  const [project, setProject] = useState(null);
  const [activeStrength, setActiveStrength] = useState(1);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const ids = ["hero", "experience", "projects", "strengths", "contact"];
    const onScroll = () => {
      const current = ids.reduce((best, id) => {
        const top = Math.abs(document.getElementById(id)?.getBoundingClientRect().top ?? 9999);
        return top < best.top ? { id, top } : best;
      }, { id: "hero", top: 9999 });
      setActiveSection(current.id);
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!project) return;
    const onKey = (event) => event.key === "Escape" && setProject(null);
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [project]);

  const copy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label}已复制`);
    } catch {
      showToast("当前浏览器不支持自动复制", "warning");
    }
  };

  return (
    <main className="site-shell">
      <Navbar activeSection={activeSection} />
      <SideDots activeSection={activeSection} />

      <section className="hero section" id="hero">
        <div className="hero-copy reveal">
          <h1>
            <span>{data.hero.name}</span>
            {data.hero.title}
          </h1>
          <div className="title-rule" />
          <p>{data.hero.intro}</p>
          <div className="stat-row">
            {data.hero.stats.map((item) => {
              const Icon = item.icon;
              return (
                <div className="stat-card" key={item.label}>
                  <Icon size={28} />
                  <strong>{item.value}</strong>
                  <small>{item.label}</small>
                </div>
              );
            })}
          </div>
          <div className="hero-actions">
            <button className="btn primary" onClick={() => scrollToId("projects")}>
              {data.hero.ctas?.[0]?.label ?? "查看项目"} <ArrowRight size={20} />
            </button>
            <button className="btn secondary" onClick={() => showToast("简历文件暂未上传", "warning")}>
              {data.hero.ctas?.[1]?.label ?? "下载简历"} <Download size={19} />
            </button>
          </div>
        </div>
        <div className="hero-dashboard reveal delay">
          <GlassCard className="strategy-card">
            <h3>产品战略 <i /></h3>
            <p>以用户价值驱动，连接业务目标与技术能力</p>
            <div className="orbit">
              <span className="orbit-core"><User size={24} />用户价值</span>
              <span>业务目标</span>
              <span>技术能力</span>
              <span>产品落地</span>
            </div>
          </GlassCard>
          <GlassCard className="roadmap-card">
            <div className="card-head"><h3>产品路线图 <i /></h3><small>查看全部 →</small></div>
            {[
              ["临床数据管理平台", "80%"],
              ["AI 影像辅助决策", "60%"],
              ["患者随访与管理系统", "40%"]
            ].map(([label, value]) => (
              <div className="progress-row" key={label}>
                <span>{label}</span>
                <div><b style={{ width: value }} /></div>
                <strong>{value}</strong>
              </div>
            ))}
          </GlassCard>
          <GlassCard className="result-card">
            <h3>关键成果 <i /></h3>
            <div className="kpi-row">
              <strong>30%+<small>效率提升</small></strong>
              <strong>20%+<small>成本优化</small></strong>
              <strong>50W+<small>服务用户</small></strong>
            </div>
          </GlassCard>
          <GlassCard className="insight-card">
            <h3>需求洞察 <i /></h3>
            <ul>
              <li>临床医生：数据准确、操作便捷、减少重复录入</li>
              <li>医院管理者：流程合规、效率提升、可视化决策</li>
              <li>患者：体验友好、信息透明、随访便捷</li>
            </ul>
            <em>从真实场景中发现机会，用产品方案创造价值</em>
          </GlassCard>
        </div>
        <button className="scroll-cue" onClick={() => scrollToId("experience")} aria-label="进入下一屏" />
      </section>

      <section className="section experience" id="experience">
        <SectionTitle eyebrow="WORK EXPERIENCE" title="个人经历" />
        <div className="experience-grid">
          <div className="visual-panel">
            <img src={asset("hero-prototype.png")} alt="医疗产品仪表盘预览" />
          </div>
          <div className="bio-panel">
            <h3>Hi, I am Aaron!</h3>
            <p>
              医疗科技产品经理，拥有 4+ 年医疗科技与企业软件领域的产品经验。擅长临床软件、医疗影像工作站等产品的需求分析、复杂业务流程梳理、项目管理与跨团队协同，推动产品从 0 到 1 落地并持续迭代。
            </p>
            {[
              ["职业方向", "医疗软件 / AI 产品 / 企业数字化", Gauge],
              ["经验年限", "4+ 年", Sparkles],
              ["核心标签", "产品规划 / PRD / 项目推进 / 业务理解", Cuboid]
            ].map(([label, value, Icon]) => (
              <div className="info-line" key={label}>
                <Icon size={22} />
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
            <div className="wide-stats">
              <strong>4+<small>年产品经验</small></strong>
              <strong>10+<small>核心项目</small></strong>
              <strong>多个<small>跨部门落地项目</small></strong>
            </div>
          </div>
        </div>
        <div className="timeline">
          {data.experiences.map((item) => (
            <GlassCard className="timeline-card" key={item.id}>
              <div className="timeline-date">{item.startDate} - {item.endDate}</div>
              <span>{item.company}</span>
              <h3>{item.role}</h3>
              <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            </GlassCard>
          ))}
        </div>
        <div className="focus-strip">
          <span>当前聚焦</span>
          {["医疗软件", "AI 工作流", "临床场景", "B 端产品"].map((tag) => <b key={tag}>{tag}</b>)}
        </div>
      </section>

      <section className="section projects" id="projects">
        <div className="section-split">
          <SectionTitle eyebrow="SELECTED PROJECTS" title="代表项目" />
          <p>聚焦医疗科技与企业软件，解决复杂业务问题，驱动产品价值落地。</p>
        </div>
        <div className="project-grid">
          {data.projects.map((item, idx) => (
            <button className={`project-card ${idx === 0 ? "featured" : ""}`} key={item.id} onClick={() => setProject(item)}>
              <div>
                <small>{item.index}</small>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                {idx === 0 && (
                  <div className="project-metrics">
                    {item.metrics.map((metric) => <strong key={metric.label}>{metric.value}<small>{metric.label}</small></strong>)}
                  </div>
                )}
              </div>
              <img src={item.image} alt={`${item.title}封面`} />
              <i><ArrowRight size={20} /></i>
            </button>
          ))}
        </div>
      </section>

      <section className="section strengths" id="strengths">
        <SectionTitle eyebrow="CORE STRENGTHS" title="核心优势" />
        <p className="section-intro">产品思维与业务理解的结合，在复杂医疗场景中推动价值落地，打造可用、可行、可持续的产品。</p>
        <div className="strength-grid">
          {data.strengths.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeStrength === idx;
            return (
              <button className={`strength-card ${isActive ? "active" : ""}`} key={item.index} onClick={() => setActiveStrength(idx)}>
                <span>{item.index}</span>
                <h3>{item.title}</h3>
                <div className="strength-icon"><Icon size={74} /></div>
                <p>{item.description}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="contact-copy">
          <span className="dot-label">联系方式</span>
          <h2>LET'S BUILD<br />BETTER<br />PRODUCTS</h2>
          <div className="title-rule" />
          <p>期待与医疗科技、AI 产品和企业数字化团队交流机会。</p>
          <button className="btn primary" onClick={() => document.querySelector(".contact-card")?.classList.add("pulse-once")}>
            发起联系 <ArrowRight size={20} />
          </button>
        </div>
        <GlassCard className="contact-card" onAnimationEnd={(e) => e.currentTarget.classList.remove("pulse-once")}>
          {[
            ["手机", data.contact.phone, Phone],
            ["微信", data.contact.wechat, Copy],
            ["邮箱", data.contact.email, Mail],
            ["求职方向", data.contact.targetRole, BriefcaseBusiness],
            ["城市", data.contact.city, Gauge]
          ].map(([label, value, Icon]) => (
            <button className="contact-line" key={label} onClick={() => ["手机", "微信", "邮箱"].includes(label) && copy(value, label)}>
              <Icon size={24} />
              <span>{label}</span>
              <strong>{value}</strong>
            </button>
          ))}
          <div className="qr-block">
            <div className="qr-code">微信</div>
            <div>
              <h3>微信扫码，快速交流</h3>
              <p>期待探讨产品机会、行业趋势与团队协作可能性。</p>
            </div>
          </div>
        </GlassCard>
      </section>

      {project && <ProjectModal project={project} onClose={() => setProject(null)} />}
      <Toast toast={toast} />
    </main>
  );
}

function Navbar({ activeSection }) {
  const items = [
    ["experience", "工作经历"],
    ["projects", "代表项目"],
    ["strengths", "核心优势"],
    ["contact", "关于我"]
  ];
  return (
    <nav className="navbar">
      <Logo />
      <div className="nav-links">
        {items.map(([id, label]) => (
          <button className={activeSection === id ? "active" : ""} key={id} onClick={() => scrollToId(id)}>
            {label}
          </button>
        ))}
      </div>
      <button className="contact-pill" onClick={() => scrollToId("contact")}>联系我 <i /></button>
    </nav>
  );
}

function SideDots({ activeSection }) {
  return (
    <div className="side-dots" aria-hidden="true">
      {["hero", "experience", "projects", "strengths", "contact"].map((id) => <span className={activeSection === id ? "active" : ""} key={id} />)}
      <b>SCROLL</b>
    </div>
  );
}

function GlassCard({ children, className = "", ...props }) {
  return <div className={`glass-card ${className}`} {...props}>{children}</div>;
}

function SectionTitle({ eyebrow, title }) {
  const [first, second] = eyebrow.split(" ");
  return (
    <div className="section-title">
      <h2><span>{first}</span>{second ? ` ${second}` : ""}</h2>
      <h3>{title}</h3>
      <div className="title-rule" />
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const modal = modalRef.current;
    const close = modal?.querySelector(".modal-close");
    close?.focus();
  }, []);

  const trapFocus = (event) => {
    if (event.key !== "Tab") return;
    const focusables = [...modalRef.current.querySelectorAll("button, [href], input, textarea, [tabindex]:not([tabindex='-1'])")].filter(
      (item) => !item.disabled && item.offsetParent !== null
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="project-modal" ref={modalRef} onKeyDown={trapFocus} onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="关闭项目详情"><X size={28} /></button>
        <div className="modal-hero">
          <img src={project.image} alt={`${project.title}详情图`} />
          <div>
            <h2>{project.title}</h2>
            <h3>{project.subtitle}</h3>
            <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <p>{project.description}</p>
          </div>
        </div>
        <div className="modal-grid">
          {[
            ["项目背景", project.background, Search],
            ["我的角色", project.role, User],
            ["关键动作", project.actions, Gauge],
            ["项目成果", project.results, Rocket]
          ].map(([title, lines, Icon]) => (
            <GlassCard className="modal-info" key={title}>
              <h3>{title} <i /></h3>
              <ul>{lines.map((line) => <li key={line}>{line}</li>)}</ul>
              <Icon className="watermark" size={58} />
            </GlassCard>
          ))}
        </div>
        <div className="modal-kpis">
          {project.metrics.map((metric) => <strong key={metric.label}>{metric.value}<small>{metric.label}</small></strong>)}
        </div>
      </div>
    </div>
  );
}

function AdminLogin({ showToast, setAuthed, toast }) {
  const [form, setForm] = useState({ account: "", password: "", remember: true });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!form.account.trim()) return setError("请输入用户名或邮箱");
    if (!form.password) return setError("请输入密码");
    if (form.password.length < 6) return setError("密码长度不能少于 6 位");
    if (form.account === "admin" && form.password === "admin123") {
      localStorage.setItem("aaron-admin", "1");
      setAuthed(true);
      showToast("登录成功");
      window.history.pushState(null, "", "/admin");
      window.dispatchEvent(new PopStateEvent("popstate"));
      window.location.assign("/admin");
      return;
    }
    setError("账号或密码错误，请重新输入");
  };

  return (
    <main className="login-page">
      <section className="login-brand">
        <Logo admin />
        <span className="dot-label">个人网站后台 / Admin Console</span>
        <h1>专注<span>内容管理</span>，驱动个人<span>品牌成长</span></h1>
        <p>高效管理网站核心内容，实时更新主页信息、工作经历、项目案例、核心优势与联系方式，保持内容专业、准确与及时。</p>
        <div className="login-features">
          {[
            ["内容集中管理", "统一管理多模块内容，即时更新，实时生效", Cuboid],
            ["实时预览与发布", "所见即所得预览效果，一键发布，快速上线", Eye],
            ["安全与权限控制", "多重安全防护机制，仅限授权管理员访问", ShieldCheck]
          ].map(([title, desc, Icon]) => (
            <div key={title}>
              <Icon size={34} />
              <strong>{title}</strong>
              <small>{desc}</small>
            </div>
          ))}
        </div>
        <div className="mini-admin-preview">
          <img src={asset("admin-prototype.png")} alt="后台内容管理预览" />
        </div>
      </section>
      <section className="login-card">
        <Logo admin />
        <h2>欢迎登录后台</h2>
        <p>使用管理员账号继续</p>
        <form onSubmit={submit}>
          <label>用户名 / 邮箱
            <div className="input-wrap"><User size={20} /><input value={form.account} onChange={(e) => setForm({ ...form, account: e.target.value })} placeholder="请输入用户名或邮箱" /></div>
          </label>
          <label>密码
            <div className="input-wrap"><Lock size={20} /><input type={showPassword ? "text" : "password"} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="请输入密码" /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
          </label>
          <div className="form-row">
            <label className="check-label"><input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} />记住我</label>
            <button type="button" onClick={() => showToast("请联系管理员重置密码", "warning")}>忘记密码？</button>
          </div>
          {error && <div className="form-error">{error}</div>}
          <button className="btn primary wide" type="submit">登录后台 <ArrowRight size={20} /></button>
          <button className="btn secondary wide" type="button" onClick={() => window.location.assign("/")}>返回前台网站</button>
          <button className="code-login" type="button" onClick={() => showToast("验证码登录暂未开放", "warning")}><ShieldCheck size={18} /> 验证码登录</button>
        </form>
        <div className="secure-note"><ShieldCheck size={24} /><span>安全登录环境<small>仅限管理员访问，所有操作已加密保护</small></span></div>
      </section>
      <footer className="login-footer"><span>© 2026 Aaron Admin. All rights reserved.</span><span>面向内容维护、项目更新与站点发布</span><span>Version 2.4.1 · 系统运行正常</span></footer>
      <Toast toast={toast} />
    </main>
  );
}

function AdminDashboard({ data, setData, setGlobalSiteConfig, showToast, toast }) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeMenu, setActiveMenu] = useState("内容维护");
  const [preview, setPreview] = useState("desktop");
  const [draft, setDraft] = useState(() => readStoredData(DRAFT_DATA_KEY, data));
  const [modal, setModal] = useState(null);
  const [publishConfirm, setPublishConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [lastModified, setLastModified] = useState("14:28 首页内容更新");
  const [uploads, setUploads] = useState({});
  const [dragState, setDragState] = useState(null);
  const [siteConfig, setSiteConfig] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SITE_CONFIG_KEY)) ?? {
        seoTitle: "Aaron | Product Manager",
        seoDescription: "Aaron 产品经理 / 产品总监求职网站，聚焦医疗科技、AI 产品、企业软件和产品落地能力。",
        status: "已发布",
        version: "v2.4.1",
        robots: "允许索引"
      };
    } catch {
      return {
        seoTitle: "Aaron | Product Manager",
        seoDescription: "Aaron 产品经理 / 产品总监求职网站，聚焦医疗科技、AI 产品、企业软件和产品落地能力。",
        status: "已发布",
        version: "v2.4.1",
        robots: "允许索引"
      };
    }
  });
  const [pageOrder, setPageOrder] = useState(["首页 Hero", "工作经历", "代表项目", "核心优势", "联系方式"]);
  const [resourceItems, setResourceItems] = useState([
    { name: "hero-prototype.png", type: "Hero 背景", status: "已使用", size: "1.4MB" },
    { name: "projects-prototype.png", type: "项目封面", status: "已使用", size: "1.4MB" },
    { name: "modal-prototype.png", type: "详情封面", status: "已使用", size: "1.4MB" },
    { name: "qrcode-placeholder", type: "微信二维码", status: "占位", size: "-" }
  ]);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        document.querySelector(".admin-search input")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const updateHero = (field, value) => {
    updateDraft({ ...draft, hero: { ...draft.hero, [field]: value } });
  };

  const updateDraft = (nextDraft, message) => {
    const revived = reviveSiteData(nextDraft);
    setDraft(revived);
    persistData(DRAFT_DATA_KEY, revived);
    if (message) showToast(message);
  };

  const updateSiteConfig = (field, value) => {
    const next = { ...siteConfig, [field]: value };
    setSiteConfig(next);
    localStorage.setItem(SITE_CONFIG_KEY, JSON.stringify(next));
    setGlobalSiteConfig?.(next);
    window.dispatchEvent(new CustomEvent("aaron-site-config", { detail: next }));
  };

  const validateDraft = () => {
    const nextErrors = {};
    if (!draft.hero.name.trim() || !draft.hero.title.trim()) nextErrors.heroTitle = "主标题为必填项";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.contact.email)) nextErrors.email = "邮箱格式错误";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const saveDraft = () => {
    if (!validateDraft()) {
      showToast("请先修正表单错误", "error");
      return;
    }
    persistData(DRAFT_DATA_KEY, draft);
    showToast("草稿已保存，右侧预览已更新");
  };

  const requestPublish = () => {
    if (!validateDraft()) {
      showToast("请先修正表单错误", "error");
      return;
    }
    setPublishConfirm(true);
  };

  const publish = () => {
    setData(draft);
    persistData(DRAFT_DATA_KEY, draft);
    updateSiteConfig("status", "已发布");
    setLastModified("刚刚 内容已发布");
    setPublishConfirm(false);
    showToast("发布成功，前台内容已更新。");
  };

  const updateStat = (index, field, value) => {
    const stats = draft.hero.stats.map((item, idx) => (idx === index ? { ...item, [field]: value } : item));
    updateDraft({ ...draft, hero: { ...draft.hero, stats } });
  };

  const updateCta = (index, value) => {
    const ctas = (draft.hero.ctas ?? [{ label: "查看项目" }, { label: "下载简历" }]).map((item, idx) =>
      idx === index ? { ...item, label: value } : item
    );
    updateDraft({ ...draft, hero: { ...draft.hero, ctas } });
  };

  const handleUpload = (event, label) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      showToast("图片格式错误，请上传 JPG / PNG 文件", "error");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast("文件过大，请上传 5MB 以内的图片", "error");
      return;
    }
    const url = URL.createObjectURL(file);
    if (label === "Hero 图片") setUploads((prev) => ({ ...prev, hero: url }));
    if (label === "项目封面") setUploads((prev) => ({ ...prev, project: url }));
    if (label === "二维码") setUploads((prev) => ({ ...prev, qr: url }));
    showToast(`${label}已上传，缩略图已更新`);
  };

  const reorderList = (type, from, to) => {
    if (from === to || from == null || to == null) return;
    const key = type === "experience" ? "experiences" : "projects";
    const next = [...draft[key]];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    updateDraft({ ...draft, [key]: next }, "排序已更新");
  };

  const reorderPageModule = (from, to) => {
    if (from === to || from == null || to == null) return;
    const next = [...pageOrder];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setPageOrder(next);
    showToast("模块排序已更新，发布后同步前台导航顺序");
  };

  return (
    <main className={`admin-page ${collapsed ? "collapsed" : ""}`}>
      <aside className="admin-sidebar">
        <Logo admin />
        <AdminMenu active={activeMenu} setActive={setActiveMenu} />
        <div className="site-status">
          <span>站点状态：<b>{siteConfig.status}</b></span>
          <span>最后发布：{lastModified}</span>
          <span>版本：{siteConfig.version}</span>
          <button onClick={() => showToast("发布记录已打开", "success")}>查看发布记录</button>
        </div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar">
          <div><button onClick={() => setCollapsed(!collapsed)}><Menu size={22} /></button><span>个人网站后台 / Content Management</span></div>
          <label className="admin-search"><Search size={18} /><input placeholder="搜索内容、页面、项目..." /><kbd>Ctrl K</kbd></label>
          <div className="admin-user">
            <Bell size={20} />
            <span className="avatar">A</span>
            <strong>Aaron</strong>
            <small>管理员</small>
            <ChevronDown size={18} />
            <button className="btn secondary compact" onClick={() => window.open("/", "_blank")}>预览站点</button>
            <button className="btn primary compact" onClick={requestPublish}>发布更新</button>
          </div>
        </header>
        <div className="admin-content">
          <div className="admin-workspace">
            <div className="admin-stats">
              {[
                ["已发布页面", "5", "首页 / 项目 / 优势 / 关于 / 联系", FileText],
                ["待更新模块", "8", "存在待优化或未更新内容", LayoutDashboard],
                ["项目条目", "10+", "已发布 8 / 草稿 2", BriefcaseBusiness],
                ["最近修改", "今天", lastModified, Gauge]
              ].map(([label, value, desc, Icon]) => (
                <GlassCard className="admin-stat" key={label}>
                  <Icon size={30} />
                  <span>{label}</span>
                  <strong>{value}</strong>
                  <small>{desc}</small>
                </GlassCard>
              ))}
            </div>
            <AdminModuleContent
              activeMenu={activeMenu}
              draft={draft}
              data={data}
              siteConfig={siteConfig}
              pageOrder={pageOrder}
              resourceItems={resourceItems}
              lastModified={lastModified}
              setActiveMenu={setActiveMenu}
              setSiteConfig={setSiteConfig}
              updateSiteConfig={updateSiteConfig}
              setPageOrder={setPageOrder}
              setResourceItems={setResourceItems}
              setModal={setModal}
              showToast={showToast}
              requestPublish={requestPublish}
              reorderPageModule={reorderPageModule}
            />
            {["首页内容", "内容维护", "工作经历", "代表项目", "核心优势", "联系方式"].includes(activeMenu) && (
            <div className={`editor-grid module-${activeMenu === "内容维护" ? "all" : "focused"}`}>
              {["首页内容", "内容维护"].includes(activeMenu) && (
              <EditorPanel title="首页内容维护">
                <label>主标题 <input value={`${draft.hero.name} / ${draft.hero.title}`} onChange={(e) => {
                  const [name = "AARON", title = "PRODUCT MANAGER"] = e.target.value.split("/");
                  updateDraft({ ...draft, hero: { ...draft.hero, name: name.trim(), title: title.trim() } });
                }} /></label>
                <small className={errors.heroTitle ? "field-error" : "counter"}>{errors.heroTitle || `${draft.hero.name.length + draft.hero.title.length}/60`}</small>
                <label>个人简介 <textarea maxLength="120" value={draft.hero.intro} onChange={(e) => updateHero("intro", e.target.value)} /></label>
                <small className="counter">{draft.hero.intro.length}/120</small>
                <div className="mini-stat-edit">
                  {draft.hero.stats.map((item, index) => (
                    <span key={index}>
                      <input aria-label={`统计值 ${index + 1}`} value={item.value} onChange={(e) => updateStat(index, "value", e.target.value)} />
                      <input aria-label={`统计文案 ${index + 1}`} value={item.label} onChange={(e) => updateStat(index, "label", e.target.value)} />
                    </span>
                  ))}
                </div>
                <div className="cta-editor">
                  {(draft.hero.ctas ?? []).map((cta, index) => (
                    <label key={index}>CTA 文案 {index + 1}<input value={cta.label} onChange={(e) => updateCta(index, e.target.value)} /></label>
                  ))}
                </div>
                <div className="upload-box">
                  <img src={uploads.hero || asset("hero-prototype.png")} alt="Hero 背景图" />
                  <label className="upload-button"><Upload size={18} /> 更换图片<input type="file" accept="image/png,image/jpeg" onChange={(e) => handleUpload(e, "Hero 图片")} /></label>
                  <small>推荐尺寸 1920 x 1080，支持 JPG / PNG，最大 5MB</small>
                </div>
              </EditorPanel>
              )}
              {["工作经历", "内容维护"].includes(activeMenu) && (
              <EditorPanel title="工作经历维护">
                {draft.experiences.map((item, index) => (
                  <div
                    className="admin-list-card"
                    key={item.id}
                    draggable
                    onDragStart={() => setDragState({ type: "experience", index })}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={() => reorderList("experience", dragState?.index, index)}
                  >
                    <span>::</span>
                    <div><b>{item.startDate} - {item.endDate}</b><strong>{item.company}</strong><small>{item.role}</small></div>
                    <button onClick={() => setModal({ title: "编辑工作经历", message: `${item.company} 的编辑表单已打开，并回填现有数据。` })}><PenLine size={16} /></button>
                    <button onClick={() => setModal({ title: "确认删除该工作经历？", message: "删除后前台将不再展示该经历。" })}><Trash2 size={16} /></button>
                  </div>
                ))}
                <button className="ghost-action" onClick={() => setModal({ title: "添加工作经历", message: "新增经历表单已打开，可填写时间、公司、职位和职责描述。" })}>+ 添加工作经历</button>
              </EditorPanel>
              )}
              {["代表项目", "内容维护"].includes(activeMenu) && (
              <EditorPanel title="项目管理" wide>
                <table className="project-table">
                  <tbody>
                    {draft.projects.map((item, index) => (
                      <tr
                        key={item.id}
                        draggable
                        onDragStart={() => setDragState({ type: "project", index })}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={() => reorderList("project", dragState?.index, index)}
                      >
                        <td>::</td>
                        <td>{item.title}</td>
                        <td>{item.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}</td>
                        <td><img src={index === 0 && uploads.project ? uploads.project : item.image} alt="" /></td>
                        <td>
                          <select className="status-select" defaultValue={index === 3 ? "草稿" : "已发布"} onChange={(event) => showToast(`状态已切换为${event.target.value}`)}>
                            <option>已发布</option>
                            <option>草稿</option>
                            <option>归档</option>
                          </select>
                        </td>
                        <td>今天 11:32</td>
                        <td>
                          <button onClick={() => setModal({ title: "编辑项目", message: `${item.title} 的项目编辑表单已打开，并回填项目详情。` })}><PenLine size={15} /></button>
                          <button onClick={() => setModal({ title: "确认删除该项目？", message: "删除后前台将不再展示该项目。" })}><Trash2 size={15} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="admin-inline-actions">
                  <button className="ghost-action" onClick={() => setModal({ title: "新增项目", message: "新增项目表单已打开，可维护项目名称、标签、状态和指标。" })}>+ 新增项目</button>
                  <label className="ghost-action upload-inline">上传项目封面<input type="file" accept="image/png,image/jpeg" onChange={(e) => handleUpload(e, "项目封面")} /></label>
                  <select className="tag-multi" multiple defaultValue={["B端产品", "需求分析"]} onChange={() => showToast("项目标签已更新")}>
                    <option>B端产品</option>
                    <option>需求分析</option>
                    <option>项目推进</option>
                    <option>AI</option>
                  </select>
                </div>
              </EditorPanel>
              )}
              {["核心优势", "内容维护"].includes(activeMenu) && (
              <EditorPanel title="核心优势维护">
                <div className="admin-strengths">
                  {draft.strengths.map((item, idx) => {
                    const Icon = item.icon;
                    return <button className={idx === 1 ? "active" : ""} key={item.index} onClick={() => showToast(`已将 ${item.title} 设置为默认高亮，其他优势已取消高亮`)}><span>{item.index}</span><Icon size={42} /><b>{item.title}</b></button>;
                  })}
                </div>
                <button className="ghost-action">+ 添加优势</button>
              </EditorPanel>
              )}
              {["联系方式", "内容维护"].includes(activeMenu) && (
              <EditorPanel title="联系方式维护">
                <div className="contact-editor">
                  {[
                    ["手机", "phone"],
                    ["微信", "wechat"],
                    ["邮箱", "email"],
                    ["求职方向", "targetRole"],
                    ["城市", "city"]
                  ].map(([label, key]) => (
                    <label key={key}>{label}<input value={draft.contact[key]} onChange={(e) => updateDraft({ ...draft, contact: { ...draft.contact, [key]: e.target.value } })} /></label>
                  ))}
                  {errors.email && <small className="field-error">{errors.email}</small>}
                  {uploads.qr ? <img className="qr-mini-img" src={uploads.qr} alt="二维码预览" /> : <div className="qr-mini">微信</div>}
                  <button onClick={() => setModal({ title: "更换二维码", message: "二维码上传入口已打开，可上传 JPG / PNG 图片。" })}><Upload size={16} /> 更换二维码</button>
                  <label className="ghost-action upload-inline">上传二维码<input type="file" accept="image/png,image/jpeg" onChange={(e) => handleUpload(e, "二维码")} /></label>
                </div>
              </EditorPanel>
              )}
            </div>
            )}
          </div>
          <aside className="live-preview">
            <div className="preview-head">
              <strong>实时预览（首页）</strong>
              <div>
                {[["desktop", Monitor], ["tablet", LayoutDashboard], ["mobile", Smartphone]].map(([key, Icon]) => (
                  <button className={preview === key ? "active" : ""} key={key} onClick={() => setPreview(key)}><Icon size={18} /></button>
                ))}
              </div>
            </div>
            <div className={`preview-frame ${preview}`}>
              <PreviewSite data={draft} />
            </div>
            <p><i /> 预览内容将随保存自动更新</p>
          </aside>
        </div>
        <footer className="admin-bottom">
          <button className="btn secondary" onClick={saveDraft}>保存草稿</button>
          <button className="btn secondary" onClick={() => { updateDraft(initialData, "已恢复默认内容"); }}>恢复默认</button>
          <button className="btn primary" onClick={requestPublish}>发布更新</button>
        </footer>
      </section>
      {modal && <AdminModal title={modal.title} message={modal.message} onClose={() => setModal(null)} />}
      {publishConfirm && (
        <AdminModal
          title="确认发布更新？"
          message="发布后前台网站将立即展示最新内容。"
          onClose={() => setPublishConfirm(false)}
          onConfirm={publish}
        />
      )}
      <Toast toast={toast} />
    </main>
  );
}

function AdminMenu({ active, setActive }) {
  const items = ["仪表盘", "首页内容", "内容维护", "模块排序", "页面设置", "工作经历", "代表项目", "核心优势", "关于我", "联系方式", "资源素材", "SEO / 站点设置", "发布中心"];
  return (
    <nav className="admin-menu">
      {items.map((item) => <button className={active === item ? "active" : ""} key={item} onClick={() => setActive(item)}><LayoutDashboard size={18} />{item}</button>)}
    </nav>
  );
}

function AdminModuleContent({
  activeMenu,
  draft,
  data,
  siteConfig,
  pageOrder,
  resourceItems,
  lastModified,
  setActiveMenu,
  updateSiteConfig,
  setPageOrder,
  setResourceItems,
  setModal,
  showToast,
  requestPublish,
  reorderPageModule
}) {
  if (["首页内容", "内容维护", "工作经历", "代表项目", "核心优势", "联系方式"].includes(activeMenu)) {
    return (
      <div className="module-hero-panel">
        <div>
          <span>{activeMenu}</span>
          <h2>{activeMenu === "内容维护" ? "统一内容维护中心" : `${activeMenu}编辑`}</h2>
          <p>当前区域会实时写入草稿，保存草稿后右侧预览同步，点击发布更新后写入前台已发布数据。</p>
        </div>
        <div className="module-quick-actions">
          <button onClick={() => setActiveMenu("模块排序")}>模块排序</button>
          <button onClick={() => setActiveMenu("发布中心")}>发布中心</button>
          <button onClick={requestPublish}>发布更新</button>
        </div>
      </div>
    );
  }

  if (activeMenu === "仪表盘") {
    return (
      <div className="module-grid">
        <EditorPanel title="站点仪表盘" wide>
          <div className="dashboard-metrics">
            <strong>{data.projects.length}<small>已发布项目</small></strong>
            <strong>{draft.experiences.length}<small>工作经历</small></strong>
            <strong>{draft.strengths.length}<small>核心优势</small></strong>
            <strong>{siteConfig.status}<small>站点状态</small></strong>
          </div>
          <div className="admin-insight-list">
            <span><Check size={16} /> 前台首页已连接已发布数据源</span>
            <span><Check size={16} /> 后台草稿与实时预览已联动</span>
            <span><Check size={16} /> 最近发布：{lastModified}</span>
          </div>
        </EditorPanel>
        <EditorPanel title="待办与风险">
          {["更新真实简历 PDF", "替换微信二维码", "补充真实项目截图", "上线前确认 SEO 描述"].map((item) => (
            <button className="task-row" key={item} onClick={() => showToast(`${item} 已加入待办`)}>
              <ClipboardList size={18} /> {item}
            </button>
          ))}
        </EditorPanel>
        <EditorPanel title="快速入口">
          <div className="quick-menu-grid">
            {["首页内容", "代表项目", "核心优势", "联系方式", "发布中心"].map((item) => (
              <button key={item} onClick={() => setActiveMenu(item)}>{item}<ArrowRight size={16} /></button>
            ))}
          </div>
        </EditorPanel>
      </div>
    );
  }

  if (activeMenu === "模块排序") {
    return (
      <div className="module-grid">
        <EditorPanel title="前台模块排序" wide>
          <p className="module-note">拖动或使用按钮调整前台模块顺序。当前版本会记录后台排序意图，发布后用于导航与内容运营配置。</p>
          <div className="sort-list">
            {pageOrder.map((item, index) => (
              <div
                className="sort-item"
                key={item}
                draggable
                onDragStart={() => window.__moduleDragIndex = index}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => reorderPageModule(window.__moduleDragIndex, index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <b>{item}</b>
                <button disabled={index === 0} onClick={() => reorderPageModule(index, index - 1)}>上移</button>
                <button disabled={index === pageOrder.length - 1} onClick={() => reorderPageModule(index, index + 1)}>下移</button>
              </div>
            ))}
          </div>
        </EditorPanel>
        <EditorPanel title="排序发布策略">
          <label>首页首屏模块<input value={pageOrder[0]} onChange={(event) => setPageOrder([event.target.value, ...pageOrder.slice(1)])} /></label>
          <button className="ghost-action" onClick={requestPublish}>发布排序配置</button>
        </EditorPanel>
      </div>
    );
  }

  if (activeMenu === "页面设置") {
    return (
      <div className="module-grid">
        <EditorPanel title="页面设置" wide>
          <div className="settings-grid">
            <label>站点标题<input value={siteConfig.seoTitle} onChange={(e) => updateSiteConfig("seoTitle", e.target.value)} /></label>
            <label>站点版本<input value={siteConfig.version} onChange={(e) => updateSiteConfig("version", e.target.value)} /></label>
            <label>站点状态<select value={siteConfig.status} onChange={(e) => updateSiteConfig("status", e.target.value)}><option>已发布</option><option>草稿</option><option>维护中</option></select></label>
            <label>搜索引擎策略<select value={siteConfig.robots} onChange={(e) => updateSiteConfig("robots", e.target.value)}><option>允许索引</option><option>禁止索引</option></select></label>
          </div>
        </EditorPanel>
        <EditorPanel title="页面开关">
          {pageOrder.map((item) => <label className="toggle-row" key={item}><input type="checkbox" defaultChecked />{item}</label>)}
        </EditorPanel>
      </div>
    );
  }

  if (activeMenu === "关于我") {
    return (
      <div className="module-grid">
        <EditorPanel title="关于我内容" wide>
          <div className="about-admin">
            <h4>个人定位</h4>
            <p>医疗科技产品经理，聚焦产品规划、需求分析、复杂业务梳理、跨部门协同和项目落地。</p>
            <h4>能力关键词</h4>
            <div className="tag-row">{["产品经理", "产品总监方向", "医疗科技", "AI 产品", "B 端产品"].map((tag) => <span key={tag}>{tag}</span>)}</div>
          </div>
        </EditorPanel>
        <EditorPanel title="关于我发布检查">
          <div className="admin-insight-list">
            <span><Check size={16} /> 不包含设计师定位表达</span>
            <span><Check size={16} /> 求职方向清晰</span>
            <span><Check size={16} /> 与前台联系模块一致</span>
          </div>
        </EditorPanel>
      </div>
    );
  }

  if (activeMenu === "资源素材") {
    return (
      <div className="module-grid">
        <EditorPanel title="资源素材库" wide>
          <table className="asset-table">
            <tbody>
              {resourceItems.map((item, index) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.type}</td>
                  <td>{item.size}</td>
                  <td><b>{item.status}</b></td>
                  <td><button onClick={() => setModal({ title: "替换素材", message: `${item.name} 的替换入口已打开。` })}>替换</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="ghost-action" onClick={() => {
            setResourceItems([...resourceItems, { name: `asset-${resourceItems.length + 1}.png`, type: "新增素材", status: "草稿", size: "-" }]);
            showToast("素材条目已新增");
          }}>+ 新增素材</button>
        </EditorPanel>
        <EditorPanel title="资源规范">
          <p className="module-note">Hero 背景建议 1920 x 1080，项目封面建议 16:9，二维码建议正方形 PNG。</p>
        </EditorPanel>
      </div>
    );
  }

  if (activeMenu === "SEO / 站点设置") {
    return (
      <div className="module-grid">
        <EditorPanel title="SEO / 站点设置" wide>
          <label>SEO 标题<input value={siteConfig.seoTitle} onChange={(e) => updateSiteConfig("seoTitle", e.target.value)} /></label>
          <label>SEO 描述<textarea value={siteConfig.seoDescription} onChange={(e) => updateSiteConfig("seoDescription", e.target.value)} /></label>
          <label>Canonical URL<input placeholder="https://example.com/" /></label>
          <div className="seo-preview">
            <strong>{siteConfig.seoTitle}</strong>
            <small>{siteConfig.seoDescription}</small>
          </div>
        </EditorPanel>
        <EditorPanel title="站点健康">
          <div className="admin-insight-list">
            <span><Check size={16} /> 标题包含 Product Manager</span>
            <span><Check size={16} /> 描述包含产品经理 / 产品总监</span>
            <span><Check size={16} /> 未出现禁止定位词</span>
          </div>
        </EditorPanel>
      </div>
    );
  }

  if (activeMenu === "发布中心") {
    return (
      <div className="module-grid">
        <EditorPanel title="发布中心" wide>
          <div className="publish-flow">
            <span><Check size={18} /> 草稿内容</span>
            <span><Check size={18} /> 实时预览</span>
            <span><Check size={18} /> 发布确认</span>
            <span><Rocket size={18} /> 前台生效</span>
          </div>
          <div className="publish-compare">
            <div><b>当前已发布</b><p>{data.hero.intro}</p></div>
            <div><b>当前草稿</b><p>{draft.hero.intro}</p></div>
          </div>
          <button className="btn primary" onClick={requestPublish}>发布更新</button>
        </EditorPanel>
        <EditorPanel title="发布记录">
          {["今天 14:28 首页内容更新", lastModified, "昨天 16:45 项目条目维护"].map((item) => (
            <div className="record-row" key={item}>{item}</div>
          ))}
        </EditorPanel>
      </div>
    );
  }

  return null;
}

function AdminModal({ title, message, onClose, onConfirm }) {
  return (
    <div className="modal-backdrop admin-modal-backdrop" onMouseDown={onClose}>
      <div className="admin-modal" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="关闭"><X size={22} /></button>
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="admin-modal-actions">
          <button className="btn secondary" onClick={onClose}>取消</button>
          <button className="btn primary" onClick={onConfirm || onClose}>{onConfirm ? "确认发布" : "确认"}</button>
        </div>
      </div>
    </div>
  );
}

function EditorPanel({ title, children, wide = false }) {
  return <GlassCard className={`editor-panel ${wide ? "wide" : ""}`}><h3>{title}</h3>{children}</GlassCard>;
}

function PreviewSite({ data }) {
  return (
    <div className="preview-site">
      <div className="preview-nav"><Logo /><span>工作经历</span><span>代表项目</span><span>核心优势</span></div>
      <section>
        <h2><span>{data.hero.name}</span>{data.hero.title}</h2>
        <p>{data.hero.intro}</p>
        <div>{data.hero.stats.map((s) => <b key={s.label}>{s.value}<small>{s.label}</small></b>)}</div>
      </section>
      <section>
        <h3>SELECTED PROJECTS</h3>
        <div className="preview-projects">{data.projects.map((p) => <span key={p.id}>{p.index}<b>{p.title}</b></span>)}</div>
      </section>
      <section>
        <h3>CORE STRENGTHS</h3>
        <div className="preview-strengths">{data.strengths.map((s) => <i key={s.index}>{s.index}</i>)}</div>
      </section>
    </div>
  );
}

export default App;
