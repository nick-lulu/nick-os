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

function FlowDiagram({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col items-start gap-0 mt-3">
      {items.map((item, i) => (
        <div key={i} className="flex flex-col items-start">
          <div className="px-3 py-1.5 rounded bg-black/4 border border-black/8 text-sm font-mono text-foreground/80 min-w-[180px]">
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
          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-black/4 border border-black/8 text-sm min-w-[200px]">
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
            {/* Wrong/Right */}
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

            {/* Example: status flow */}
            {p.example?.type === "flow" && (
              <div>
                <div className="text-xs font-mono text-muted-foreground mb-1 uppercase tracking-wider">示例</div>
                <StatusFlow items={p.example.items} />
              </div>
            )}

            {/* Responsibilities */}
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

            {/* Flow */}
            {"flow" in p && p.flow && <FlowDiagram items={p.flow} />}

            {/* RACI */}
            {"raci" in p && p.raci && (
              <div className="flex flex-wrap gap-2 mt-2">
                {p.raci.map((r, i) => (
                  <span key={i} className="px-3 py-1 rounded text-xs font-mono border" style={{ borderColor: p.color + "40", color: p.color, backgroundColor: p.color + "10" }}>
                    {r}
                  </span>
                ))}
              </div>
            )}

            {/* Tools → Purposes */}
            {"tools" in p && p.tools && (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  {p.tools.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded text-xs font-mono bg-black/5 border border-black/8 text-foreground/40 line-through">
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

            {/* Artifacts */}
            {"artifacts" in p && p.artifacts && (
              <div className="flex flex-wrap gap-2 mt-2">
                {p.artifacts.map((a, i) => (
                  <span key={i} className="px-3 py-1 rounded text-xs font-mono border" style={{ borderColor: p.color + "40", color: p.color, backgroundColor: p.color + "10" }}>
                    {a}
                  </span>
                ))}
              </div>
            )}

            {/* Risks */}
            {"risks" in p && p.risks && (
              <div className="grid grid-cols-3 gap-2 mt-2">
                {p.risks.map((r, i) => (
                  <div key={i} className="rounded-lg p-2 text-center text-xs font-mono" style={{ backgroundColor: p.color + "10", color: p.color, border: `1px solid ${p.color}25` }}>
                    {r}
                  </div>
                ))}
              </div>
            )}

            {/* Questions */}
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
  const [activeSection, setActiveSection] = useState(0);
  const [showFramework, setShowFramework] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const ids = principles.map((p) => `principle-${p.id}`).concat(["framework"]);
    const observers: IntersectionObserver[] = [];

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
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'Noto Sans SC', sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded flex items-center justify-center text-xs font-mono font-bold bg-primary text-primary-foreground">N</span>
            <span className="text-sm font-medium tracking-wide">Nick OS</span>
            <span className="hidden sm:block text-xs font-mono text-muted-foreground ml-2 border border-border px-2 py-0.5 rounded">
              Charley 思维操作系统
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-xs font-mono text-muted-foreground">v1.0</span>
          </div>
        </div>
      </header>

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
                    className={`w-full text-left px-2 py-1.5 rounded text-xs font-mono transition-all duration-200 flex items-center gap-2 group ${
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
                    className={`w-full text-left px-2 py-1.5 rounded text-xs font-mono transition-all flex items-center gap-2 ${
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

            {/* Bonus: Retrospective */}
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
                        <div className="text-xs font-mono text-muted-foreground/40 mt-0.5">Step {i + 1} of 8</div>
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
    </div>
  );
}
