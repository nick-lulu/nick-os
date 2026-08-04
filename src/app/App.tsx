import { useState, useEffect, useRef } from "react";

const principles = [
  {
    id: 1,
    title: "永远先更新 Facts",
    subtitle: "事实排第一",
    color: "#F4A523",
    wrong: ["我觉得……", "我猜……"],
    right: ["现在事实是什么？", "谁确认了？", "哪一步完成了？", "哪一步还没完成？"],
    example: {
      type: "flow",
      items: [
        { label: "Business Sign-off", status: "done" },
        { label: "Handover", status: "pending" },
        { label: "Support", status: "pending" },
      ],
    },
    principle: "Facts 永远排第一。",
  },
  {
    id: 2,
    title: "先定义真正的问题",
    subtitle: "Problem Definition",
    color: "#60A5FA",
    wrong: ["要不要现在开会？", "怎么办？"],
    right: ["真正的问题是什么？", "Handover 后的 Support Owner 尚未明确。"],
    example: null,
    principle: "问题定义正确，解决方案通常就清晰了。",
  },
  {
    id: 3,
    title: "明确自己的角色",
    subtitle: "Role Clarity",
    color: "#34D399",
    responsibilities: {
      owns: ["Lead Handover", "协调交接", "推动 Owner 对齐"],
      notOwns: ["替 Data Team 承诺运维能力", "替其他团队做决定"],
    },
    principle: "不要承诺不属于自己 Scope 的事情。",
  },
  {
    id: 4,
    title: "先明确 Scope，再讨论 Solution",
    subtitle: "Scope Before Solution",
    color: "#A78BFA",
    flow: ["Scope", "Owner", "Timeline", "Solution"],
    principle: "Scope 不清，后面的讨论价值很低。",
  },
  {
    id: 5,
    title: "每件事情都必须有明确 Owner",
    subtitle: "Owner Accountability",
    color: "#FB923C",
    raci: ["Owner", "Approver", "Support", "Consulted", "Informed"],
    principle: "没有 Owner，就没有真正的管理。",
  },
  {
    id: 6,
    title: "先做 MVP，再持续优化",
    subtitle: "Start Small, Iterate",
    color: "#F472B6",
    flow: ["Minimum Viable Process", "Pilot", "Collect Feedback", "Optimize"],
    principle: "先跑起来，再优化。",
  },
  {
    id: 7,
    title: "不要为了工具而管理",
    subtitle: "Tools Serve Management",
    color: "#38BDF8",
    tools: ["Jira", "Smartsheet", "Timesheet"],
    purposes: ["Business Visibility", "Resource Planning", "Capacity Validation", "Forecast", "Decision Making"],
    principle: "工具服务于管理，而不是相反。",
  },
  {
    id: 8,
    title: "标准化",
    subtitle: "Standardization",
    color: "#FBBF24",
    artifacts: ["SOP", "Template", "Checklist", "Governance"],
    principle: "同样的问题，下次不用重新思考。",
  },
  {
    id: 9,
    title: "PM 的价值是提前发现风险",
    subtitle: "Proactive Risk Detection",
    color: "#F87171",
    risks: ["Dependency", "Budget", "Vendor", "Timeline", "Support", "Resource"],
    principle: "Risk 要提前暴露，而不是事后处理。",
  },
  {
    id: 10,
    title: "每件事情固定问三个问题",
    subtitle: "The Three Questions",
    color: "#6EE7B7",
    questions: [
      { q: "What?", a: "到底是什么？" },
      { q: "Who?", a: "谁负责？" },
      { q: "When?", a: "什么时候完成？没有 ETA，就没有真正的计划。" },
    ],
    principle: "",
  },
];

const steps = [
  { num: "①", label: "更新 Facts" },
  { num: "②", label: "定义真正的问题" },
  { num: "③", label: "明确自己的角色" },
  { num: "④", label: "明确 Scope" },
  { num: "⑤", label: "找到 Owner" },
  { num: "⑥", label: "判断 Timing 是否成熟" },
  { num: "⑦", label: "提供 MVP Solution" },
  { num: "⑧", label: "提炼可复用 Principle" },
];

const gateways = [
  {
    id: 1,
    name: "Gateway 1: Intake / 立项",
    stage: "1-Intake",
    roles: ["Business Owner (BO)", "Project Manager (PM)", "Domain Lead"],
    tasks: [
      "定义清晰的项目 Scope 与业务价值描述",
      "进行初步 Facts 事实梳理与核心干系人识别",
      "在 Smartsheet/Jira 中录入 Intake 信息并提交审批",
      "估算粗颗粒度的项目预算与所需关键资源"
    ]
  },
  {
    id: 2,
    name: "Gateway 2: Feasibility / 可行性",
    stage: "2-feasibility",
    roles: ["Project Manager (PM)", "Technical Lead", "Solution Architect"],
    tasks: [
      "细化技术可行性评估与架构方案选型",
      "识别跨团队/系统的强依赖关系与潜在风险点",
      "通过 Timesheet 匹配进行系统容量评估（Capacity Validation）",
      "出具正式的 WBS（工作分解结构）与 effort estimation（工时估算）"
    ]
  },
  {
    id: 3,
    name: "Gateway 3: Delivery / 交付与测试",
    stage: "3-development",
    roles: ["Project Manager (PM)", "Developer", "QA Engineer"],
    tasks: [
      "双周迭代敏捷开发与项目进度跟进",
      "执行代码安全性与质量审计（如漏洞扫描与修复）",
      "开展跨系统集成联调与第三方系统对接测试",
      "出具 QA 测试报告与上线评估文档"
    ]
  },
  {
    id: 4,
    name: "Gateway 4: Deployment / 上线部署",
    stage: "4-DEPLOY",
    roles: ["Project Manager (PM)", "DevOps Engineer", "Operations Lead"],
    tasks: [
      "评审发布上线步骤，并明确 Tech Live Date",
      "执行老 Pipeline 向新 Pipeline 迁移的操作与校验",
      "进行生产环境发布后的回归烟雾测试（Smoke Test）",
      "监控线上服务启动指标与核心业务可用性"
    ]
  },
  {
    id: 5,
    name: "Gateway 5: Handover / 运维移交",
    stage: "5-HANDOVER",
    roles: ["Project Manager (PM)", "Ops Support Team", "Business User"],
    tasks: [
      "签署 Handover Operating Model（运维移交协议）",
      "进行系统维护 SOP 文档交底与知识转移培训",
      "明确项目后期技术支持边界与 SLA（服务等级协议）",
      "清理临时环境，正式关闭项目与结算工时"
    ]
  }
];

function FlowDiagram({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col items-start gap-0 mt-3">
      {items.map((item, i) => (
        <div key={i} className="flex flex-col items-start">
          <div className="px-3 py-1.5 rounded bg-black/5 border border-black/10 text-sm font-mono text-foreground/80 min-w-[180px]">
            {item}
          </div>
          {i < items.length - 1 && (
            <div className="ml-4 flex flex-col items-center">
              <div className="w-px h-3 bg-black/15" />
              <div className="text-black/25 text-xs">↓</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function StatusFlow({ items }: { items: { label: string; status: string }[] }) {
  return (
    <div className="flex flex-col gap-0 mt-3">
      {items.map((item, i) => (
        <div key={i} className="flex flex-col items-start">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-black/5 border border-black/10 text-sm min-w-[200px]">
            <span
              className={`w-2 h-2 rounded-full flex-shrink-0 ${
                item.status === "done" ? "bg-green-500" : "bg-black/15"
              }`}
            />
            <span className="font-mono text-foreground/80">{item.label}</span>
            {item.status === "done" && (
              <span className="ml-auto text-green-600 text-xs font-mono">✅</span>
            )}
            {item.status === "pending" && (
              <span className="ml-auto text-black/30 text-xs font-mono">未开始</span>
            )}
          </div>
          {i < items.length - 1 && (
            <div className="ml-4">
              <div className="w-px h-3 bg-black/15" />
              <div className="text-black/25 text-xs">↓</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function PrincipleCard({ p, active }: { p: (typeof principles)[0]; active: boolean }) {
  return (
    <div
      id={`principle-${p.id}`}
      className={`rounded-xl border transition-all duration-300 p-6 ${
        active ? "border-black/12 bg-card shadow-sm" : "border-black/6 bg-card/70"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-sm font-mono font-medium"
          style={{ backgroundColor: p.color + "22", color: p.color }}
        >
          {String(p.id).padStart(2, "0")}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-3 flex-wrap">
            <h2 className="text-lg font-bold leading-snug" style={{ fontFamily: "'Noto Serif SC', serif" }}>
              {p.title}
            </h2>
            <span className="text-xs font-mono px-2 py-0.5 rounded" style={{ backgroundColor: p.color + "18", color: p.color }}>
              {p.subtitle}
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {p.wrong && p.right && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-lg p-3 bg-red-500/5 border border-red-500/15">
                  <div className="text-xs font-mono text-red-400 mb-2 uppercase tracking-wider">错误方式</div>
                  {p.wrong.map((w, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-foreground/60 mt-1">
                      <span className="text-red-400/60 mt-0.5">✕</span>
                      <span>{w}</span>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg p-3 bg-green-500/5 border border-green-500/15">
                  <div className="text-xs font-mono text-green-400 mb-2 uppercase tracking-wider">正确方式</div>
                  {p.right.map((r, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-foreground/70 mt-1">
                      <span className="text-green-400/60 mt-0.5">✓</span>
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {p.example?.type === "flow" && (
              <div>
                <div className="text-xs font-mono text-muted-foreground mb-1 uppercase tracking-wider">示例</div>
                <StatusFlow items={p.example.items} />
              </div>
            )}

            {"responsibilities" in p && p.responsibilities && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-lg p-3 bg-green-500/5 border border-green-500/15">
                  <div className="text-xs font-mono text-green-400 mb-2 uppercase tracking-wider">负责</div>
                  {p.responsibilities.owns.map((r, i) => (
                    <div key={i} className="text-sm text-foreground/70 mt-1 flex items-center gap-2">
                      <span style={{ color: p.color }}>·</span> {r}
                    </div>
                  ))}
                </div>
                <div className="rounded-lg p-3 bg-red-500/5 border border-red-500/15">
                  <div className="text-xs font-mono text-red-400 mb-2 uppercase tracking-wider">不负责</div>
                  {p.responsibilities.notOwns.map((r, i) => (
                    <div key={i} className="text-sm text-foreground/60 mt-1 flex items-center gap-2">
                      <span className="text-red-400/50">·</span> {r}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {"flow" in p && p.flow && <FlowDiagram items={p.flow} />}

            {"raci" in p && p.raci && (
              <div className="flex flex-wrap gap-2 mt-2">
                {p.raci.map((r, i) => (
                  <span key={i} className="px-3 py-1 rounded text-xs font-mono border" style={{ borderColor: p.color + "40", color: p.color, backgroundColor: p.color + "10" }}>
                    {r}
                  </span>
                ))}
              </div>
            )}

            {"tools" in p && p.tools && (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  {p.tools.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded text-xs font-mono bg-black/5 border border-black/8 text-foreground/45 line-through">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">↓ 真正目的</div>
                <div className="flex flex-wrap gap-2">
                  {p.purposes.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded text-xs font-mono" style={{ backgroundColor: p.color + "15", color: p.color, border: `1px solid ${p.color}30` }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {"artifacts" in p && p.artifacts && (
              <div className="flex flex-wrap gap-2 mt-2">
                {p.artifacts.map((a, i) => (
                  <span key={i} className="px-3 py-1 rounded text-xs font-mono border" style={{ borderColor: p.color + "40", color: p.color, backgroundColor: p.color + "10" }}>
                    {a}
                  </span>
                ))}
              </div>
            )}

            {"risks" in p && p.risks && (
              <div className="grid grid-cols-3 gap-2 mt-2">
                {p.risks.map((r, i) => (
                  <div key={i} className="rounded-lg p-2 text-center text-xs font-mono" style={{ backgroundColor: p.color + "10", color: p.color, border: `1px solid ${p.color}25` }}>
                    {r}
                  </div>
                ))}
              </div>
            )}

            {"questions" in p && p.questions && (
              <div className="space-y-3 mt-2">
                {p.questions.map((q, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-black/3 border border-black/7">
                    <span className="flex-shrink-0 w-12 text-center font-mono font-bold text-base" style={{ color: p.color }}>
                      {q.q}
                    </span>
                    <span className="text-sm text-foreground/70">{q.a}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {p.principle && (
            <div className="mt-4 pt-4 border-t border-black/8">
              <p className="text-sm italic text-muted-foreground">
                <span style={{ color: p.color }}>原则：</span>
                {p.principle}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<"dashboard" | "os">("dashboard");
  const [activeSection, setActiveSection] = useState(0);
  const [showFramework, setShowFramework] = useState(false);
  const [selectedGateway, setSelectedGateway] = useState<number>(1);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (currentTab !== "os") return;
    const ids = principles.map((p) => `principle-${p.id}`).concat(["framework"]);

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          if (entry.target.id === "framework") {
            setShowFramework(true);
          } else {
            const num = parseInt(entry.target.id.replace("principle-", ""));
            setActiveSection(num);
          }
        }
      }
    };

    observerRef.current = new IntersectionObserver(handleIntersect, {
      threshold: 0.3,
      rootMargin: "-10% 0px -50% 0px",
    });

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [currentTab]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] text-foreground"
      style={{ fontFamily: "'Inter', 'Noto Sans SC', sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-mono font-bold bg-[#0B5145] text-white">N</span>
            <div>
              <span className="text-sm font-bold tracking-wide text-gray-900 block">Nick OS</span>
              <span className="text-[10px] font-mono text-muted-foreground block -mt-1">Charley 思维操作系统</span>
            </div>
          </div>
          
          {/* Tab Selector */}
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setCurrentTab("dashboard")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 cursor-pointer ${
                currentTab === "dashboard"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              资源治理看板
            </button>
            <button
              onClick={() => setCurrentTab("os")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 cursor-pointer ${
                currentTab === "os"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              核心操作系统
            </button>
          </div>
        </div>
      </header>

      {currentTab === "dashboard" ? (
        /* TAB 1: RESOURCE GOVERNANCE DASHBOARD */
        <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
            <div>
              <div className="text-[10px] tracking-widest font-bold text-[#0B5145] uppercase mb-1">
                LULULEMON PORTFOLIO RESOURCE PLANNING
              </div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
                Actual vs Planned, Then Q3 Forecast
              </h1>
              <p className="text-sm text-gray-500 max-w-3xl leading-relaxed">
                Boss view: Q1 and Q2 actual effort should be measured against their planned MD; Q3 is a forecast readiness view because actuals have not started yet.
              </p>
            </div>
            
            {/* Excel detail link */}
            <div className="flex-shrink-0">
              <a
                href="./fy2026_domain_projects_wishlist.xlsx"
                download="fy2026_domain_projects_wishlist.xlsx"
                className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold rounded-lg shadow-sm transition-all duration-150 text-gray-700"
              >
                <svg className="w-4 h-4 text-emerald-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Excel detail
              </a>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Card 1 */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between min-h-[140px]">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-gray-400 uppercase font-mono">Resource Scope</span>
                <span className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </span>
              </div>
              <div className="mt-4">
                <div className="text-2xl font-black text-gray-900">15 people</div>
                <div className="text-[11px] text-gray-400 mt-1 leading-snug">Operation + dedicated QA + confirmed Q3 resource</div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl border border-gray-200 border-t-4 border-t-blue-500 p-5 shadow-sm flex flex-col justify-between min-h-[140px]">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-gray-400 uppercase font-mono">Q1 Actual vs Planned</span>
                <span className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </span>
              </div>
              <div className="mt-4">
                <div className="text-2xl font-black text-gray-900">437.8 / 235.8 MD</div>
                <div className="text-[11px] text-blue-600 font-semibold mt-1">Actual was 202.1 MD above plan</div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl border border-gray-200 border-t-4 border-t-orange-500 p-5 shadow-sm flex flex-col justify-between min-h-[140px]">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-gray-400 uppercase font-mono">Q2 Actual vs Planned</span>
                <span className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7.463 8.243a8 8 0 1014.926 0M4.537 16.243A8 8 0 0119.463 16.24" />
                  </svg>
                </span>
              </div>
              <div className="mt-4">
                <div className="text-2xl font-black text-gray-900">540.9 / 426.1 MD</div>
                <div className="text-[11px] text-orange-600 font-semibold mt-1">Actual was 114.8 MD above plan</div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-xl border border-gray-200 border-t-4 border-t-emerald-600 p-5 shadow-sm flex flex-col justify-between min-h-[140px]">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-gray-400 uppercase font-mono">Q3 Forecast / Planned</span>
                <span className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </span>
              </div>
              <div className="mt-4">
                <div className="text-2xl font-black text-gray-900">171.9 MD</div>
                <div className="text-[11px] text-gray-400 mt-1 leading-snug font-semibold text-emerald-700">Forecast plus confirmed Q3 project effort; no Q3 actual yet</div>
              </div>
            </div>
          </div>

          {/* Takeaways and Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Takeaways (Left) */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                  Takeaway
                </h2>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-red-50 text-red-600 border border-red-100 uppercase tracking-wider">
                  High
                </span>
              </div>
              
              <div className="space-y-4">
                <div className="border-l-[3px] border-l-emerald-700 pl-4 py-0.5">
                  <h4 className="text-xs font-bold text-gray-900 leading-snug">
                    Q1 and Q2 both show actual effort above plan.
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                    Q1 actual was 202.1 MD above planned MD; Q2 actual was 114.8 MD above planned MD.
                  </p>
                </div>
                
                <div className="border-l-[3px] border-l-emerald-700 pl-4 py-0.5">
                  <h4 className="text-xs font-bold text-gray-900 leading-snug">
                    This is a planning accuracy issue, not only a resource capacity question.
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                    Q1 plan covered 54% of actual effort; Q2 plan covered 79% of actual effort.
                  </p>
                </div>
                
                <div className="border-l-[3px] border-l-emerald-700 pl-4 py-0.5">
                  <h4 className="text-xs font-bold text-gray-900 leading-snug">
                    Q3 should be read as forecast readiness.
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                    Q3 planned is 171.9 MD after confirmed project effort is included; actual comparison starts once Q3 timesheet data exists.
                  </p>
                </div>

                <div className="border-l-[3px] border-l-blue-500 pl-4 py-0.5 bg-blue-50/20 rounded-r-lg">
                  <h4 className="text-xs font-bold text-gray-900 leading-snug flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    项目管理哲学：让子弹飞一会儿
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                    在面临模糊的初期阶段或跨团队对齐时，不要急于做决策或强推方案。有时候“让子弹飞一会儿”，等待更充分的事实（Facts）与数据反馈，能做出更符合实际的决策。
                  </p>
                </div>

                <div className="border-l-[3px] border-l-blue-500 pl-4 py-0.5 bg-blue-50/20 rounded-r-lg">
                  <h4 className="text-xs font-bold text-gray-900 leading-snug flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    Timesheet 升维：是项目管理和容量验证工具
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                    Timesheet 不仅是事后的工时填报记录，更应该是前置的容量验证（Capacity Validation）和资源规划的核心工具。通过比对 Actual vs Planned，来评估计划的精准度和执行偏差。
                  </p>
                </div>
              </div>
            </div>

            {/* Insights (Right) */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                  Insight
                </h2>
                <a href="#how-to-read" className="text-xs font-semibold text-[#0B5145] hover:underline">
                  How to read this
                </a>
              </div>
              
              <div className="space-y-4">
                <div className="border-l-[3px] border-l-gray-900 pl-4 py-0.5">
                  <h4 className="text-xs font-bold text-gray-900 leading-snug">
                    Historical insight.
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                    The resource plan underestimated actual delivery in both Q1 and Q2, so the governance mechanism should review plan quality, not just resource availability.
                  </p>
                </div>
                
                <div className="border-l-[3px] border-l-gray-900 pl-4 py-0.5">
                  <h4 className="text-xs font-bold text-gray-900 leading-snug">
                    Forward-looking insight.
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                    For Q3, the useful question is whether all known demand has been forecasted and assigned before execution begins.
                  </p>
                </div>
                
                <div className="border-l-[3px] border-l-gray-900 pl-4 py-0.5">
                  <h4 className="text-xs font-bold text-gray-900 leading-snug">
                    Early warning trigger.
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                    Once Q3 actuals arrive, compare Q3 actual vs Q3 planned weekly and flag variance above 20% or unplanned actual effort.
                  </p>
                </div>

                <div className="border-l-[3px] border-l-emerald-600 pl-4 py-0.5 bg-emerald-50/10 rounded-r-lg">
                  <h4 className="text-xs font-bold text-gray-900 leading-snug flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    Charley 提议：AI 决策愿景 (Insight & Efficiency)
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                    对 AI 的核心期望不是简单的文本生成，而是“通过 AI 看到更深的 Insight 并辅助做决策”，同时“通过 AI 的自动化能力大幅度提高整体的执行效率（Efficiency）”。
                  </p>
                </div>

                <div className="border-l-[3px] border-l-emerald-600 pl-4 py-0.5 bg-emerald-50/10 rounded-r-lg">
                  <h4 className="text-xs font-bold text-gray-900 leading-snug flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    以 5 大 Gateways 为抓手进行流程治理
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                    治理机制的核心是要将 5 大 Gateways 作为日常管理的强力抓手。每一个门禁阶段中，参与的角色、核心职责以及关键任务都必须固化并做到极致清晰。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Gateway Matrix Section */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm">
            <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                  5 Gateways 治理矩阵 (Leverages & Matrix)
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">清晰定义每一个门禁阶段的角色与核心关键任务</p>
              </div>
              <div className="text-[10px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded font-bold">
                PMO Operating Model
              </div>
            </div>

            {/* Matrix Tabs */}
            <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-100 pb-4">
              {gateways.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setSelectedGateway(g.id)}
                  className={`px-3 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedGateway === g.id
                      ? "bg-[#0B5145] text-white shadow-sm"
                      : "bg-gray-50 hover:bg-gray-100 text-gray-600"
                  }`}
                >
                  {g.name.split(":")[0]}
                </button>
              ))}
            </div>

            {/* Selected Gateway Detail Panel */}
            {(() => {
              const currentG = gateways.find((g) => g.id === selectedGateway)!;
              return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50/50 rounded-xl p-6 border border-gray-100">
                  {/* Left info */}
                  <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0 md:pr-6">
                    <h3 className="text-base font-extrabold text-gray-900 leading-snug mb-3">
                      {currentG.name}
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">匹配系统 Stage 状态</div>
                        <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 border border-emerald-100 text-emerald-800 font-mono">
                          {currentG.stage}
                        </span>
                      </div>
                      
                      <div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">核心参与角色</div>
                        <div className="flex flex-wrap gap-1.5">
                          {currentG.roles.map((r, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded bg-white border border-gray-200 text-[10px] font-medium text-gray-700">
                              {r}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right tasks */}
                  <div className="md:col-span-2 space-y-3">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">该门禁的关键任务与交付标准</div>
                    <ul className="space-y-2">
                      {currentG.tasks.map((task, idx) => (
                        <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg border border-gray-100 shadow-2xs">
                          <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center text-xs font-bold font-mono flex-shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="text-xs text-gray-700 leading-relaxed font-medium">
                            {task}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })()}
          </div>
        </main>
      ) : (
        /* TAB 2: ORIGINAL CORE OS PRINCIPLES */
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-8 relative">
            {/* Sidebar */}
            <aside className="hidden lg:block w-52 flex-shrink-0">
              <div className="sticky top-20 py-8">
                <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4 px-2">
                  10 Principles
                </div>
                <nav className="space-y-0.5">
                  {principles.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => scrollTo(`principle-${p.id}`)}
                      className={`w-full text-left px-2 py-1.5 rounded text-xs font-mono transition-all duration-200 flex items-center gap-2 group cursor-pointer ${
                        activeSection === p.id
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground/70"
                      }`}
                    >
                      <span
                        className="w-1 h-4 rounded-full flex-shrink-0 transition-all duration-200"
                        style={{
                          backgroundColor: activeSection === p.id ? p.color : "transparent",
                          border: `1px solid ${activeSection === p.id ? p.color : "rgba(0,0,0,0.1)"}`,
                        }}
                      />
                      <span className="truncate leading-tight">{p.title}</span>
                    </button>
                  ))}
                  <div className="pt-3 mt-3 border-t border-border">
                    <button
                      onClick={() => scrollTo("framework")}
                      className={`w-full text-left px-2 py-1.5 rounded text-xs font-mono transition-all flex items-center gap-2 cursor-pointer ${
                        showFramework ? "text-primary" : "text-muted-foreground hover:text-foreground/70"
                      }`}
                    >
                      <span
                        className="w-1 h-4 rounded-full flex-shrink-0"
                        style={{
                          backgroundColor: showFramework ? "#1A56DB" : "transparent",
                          border: `1px solid ${showFramework ? "#1A56DB" : "rgba(0,0,0,0.1)"}`,
                        }}
                      />
                      八步思考法
                    </button>
                  </div>
                </nav>
              </div>
            </aside>

            {/* Main content */}
            <main className="flex-1 min-w-0 py-10">
              {/* Hero */}
              <div className="mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs font-mono text-primary uppercase tracking-wider">Operating System</span>
                </div>
                <h1
                  className="text-3xl sm:text-4xl font-bold leading-tight mb-4"
                  style={{ fontFamily: "'Noto Serif SC', serif" }}
                >
                  Charley 思维操作系统
                </h1>
                <p className="text-muted-foreground text-base leading-relaxed max-w-2xl">
                  不是学习如何做一个项目，而是建立一套可以复用的项目管理思维系统。
                </p>
                <div className="mt-6 flex flex-wrap gap-4 text-sm font-mono text-muted-foreground">
                  <span className="flex items-center gap-1.5"><span className="text-primary">10</span> 核心原则</span>
                  <span className="text-border">·</span>
                  <span className="flex items-center gap-1.5"><span className="text-primary">8</span> 步思考框架</span>
                  <span className="text-border">·</span>
                  <span className="flex items-center gap-1.5"><span className="text-primary">1</span> 套可复用系统</span>
                </div>
              </div>

              {/* Principles */}
              <div className="space-y-4">
                {principles.map((p) => (
                  <PrincipleCard key={p.id} p={p} active={activeSection === p.id} />
                ))}
              </div>

              {/* Retrospective */}
              <div className="mt-6 rounded-xl border border-border bg-card/60 p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-sm font-mono font-medium bg-black/5 text-muted-foreground">
                    ＋
                  </div>
                  <div>
                    <h2 className="text-lg font-bold leading-snug" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                      每个项目结束后的复盘
                    </h2>
                    <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                      不要只总结项目。要总结：
                    </p>
                    <div className="mt-3 p-3 rounded-lg bg-primary/8 border border-primary/15">
                      <p className="text-sm text-foreground/80 italic">
                        这件事可以沉淀成什么<span className="text-primary font-medium">原则（Principle）</span>？
                      </p>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">以后遇到同类问题，直接复用。</p>
                  </div>
                </div>
              </div>

              {/* 8-Step Framework */}
              <div id="framework" className="mt-10 rounded-xl border border-primary/20 bg-card p-6 sm:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center">
                    <span className="text-primary font-mono font-bold text-sm">8</span>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                      Nick OS 八步思考法
                    </h2>
                    <p className="text-xs font-mono text-muted-foreground mt-0.5">The Core Framework</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {steps.map((step, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-4 rounded-lg bg-black/3 border border-black/7 hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 group"
                    >
                      <span className="text-2xl font-mono text-primary/60 group-hover:text-primary transition-colors w-8 flex-shrink-0 text-center">
                        {step.num}
                      </span>
                      <div>
                        <div className="text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors">
                          {step.label}
                        </div>
                        {i < steps.length - 1 && (
                          <div className="text-xs font-mono text-muted-foreground/45 mt-0.5">Step {i + 1} of 8</div>
                        )}
                        {i === steps.length - 1 && (
                          <div className="text-xs font-mono text-primary/50 mt-0.5">Final step</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Connecting arrows shown inline */}
                <div className="mt-6 flex items-center gap-2 flex-wrap text-xs font-mono text-muted-foreground">
                  {steps.map((step, i) => (
                    <span key={i} className="flex items-center gap-2">
                      <span className="text-foreground/50">{step.label}</span>
                      {i < steps.length - 1 && <span className="text-border">→</span>}
                    </span>
                  ))}
                </div>
              </div>

              {/* Closing quote */}
              <div className="mt-8 mb-12 p-8 rounded-xl bg-gradient-to-br from-primary/8 via-transparent to-blue-500/5 border border-primary/15">
                <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">一句话总结</div>
                <p className="text-base sm:text-lg leading-relaxed text-foreground/85" style={{ fontFamily: "'Noto Serif SC', serif" }}>
                  先更新事实，再定义问题；明确角色，再界定 Scope；落实 Owner 和 Timing，提供 MVP 方案；最后沉淀 Principle，让经验变成能力。
                </p>
              </div>
            </main>
          </div>
        </div>
      )}
    </div>
  );
}
