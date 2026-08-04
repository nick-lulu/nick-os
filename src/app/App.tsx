const aiExpectations = [
  {
    title: "Insight",
    text: "Use AI to see the real signal behind fragmented information.",
  },
  {
    title: "Decision",
    text: "Use AI to clarify options, trade-offs, ownership, and next actions.",
  },
  {
    title: "Efficiency",
    text: "Use AI to reduce manual consolidation and speed up management work.",
  },
];

const gateways = [
  {
    name: "GW1",
    focus: "Intake",
    roles: "Business owner, PM, domain lead",
    tasks: "Clarify business need, facts, scope boundary, key stakeholders, and initial ownership.",
  },
  {
    name: "GW2",
    focus: "Feasibility",
    roles: "PM, solution architect, technical lead",
    tasks: "Validate feasibility, dependencies, assumptions, delivery risk, and rough effort.",
  },
  {
    name: "GW3",
    focus: "Delivery",
    roles: "PM, delivery team, QA, vendor",
    tasks: "Manage execution, issues, decisions, timeline confidence, and cross-team alignment.",
  },
  {
    name: "GW4",
    focus: "Deployment",
    roles: "PM, release owner, DevOps, operation",
    tasks: "Confirm release readiness, launch plan, rollback plan, support readiness, and communication.",
  },
  {
    name: "GW5",
    focus: "Handover",
    roles: "PM, support owner, business user, operation",
    tasks: "Complete ownership transfer, documentation, support model, lessons learned, and closure.",
  },
];

const operatingPrinciples = [
  "Do not create new processes too quickly. First connect the existing people, tools, data, and checkpoints.",
  "When facts are still forming, let the situation run for a short while, but keep ownership and visibility clear.",
  "Each gateway should define who participates, what must be updated, and what decision is needed next.",
  "The goal of PMO governance is not more reporting. The goal is better visibility, better decisions, and repeatable execution.",
];

export default function App() {
  return (
    <main className="min-h-screen bg-[#f7f8f6] text-[#171717]">
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#607466]">
            Nick OS v2.1
          </p>
          <h1 className="mt-2 max-w-4xl text-3xl font-semibold tracking-normal text-[#111] sm:text-4xl">
            Charley PMO Operating Model
          </h1>
          <p className="mt-5 max-w-3xl text-xl leading-8 text-[#3d403d]">
            Charley 今天强调的核心是：AI 的价值不只是生成内容，而是帮助 PM 看到 insight、支持决策，并提升项目管理效率。
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {aiExpectations.map((item) => (
              <div key={item.title} className="rounded-md border border-black/10 bg-[#fbfbfa] p-4">
                <h2 className="text-sm font-semibold text-[#111]">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#555]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-md border border-black/10 bg-[#27352d] p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              Operating Thought
            </p>
            <p className="mt-4 text-2xl font-semibold leading-9">
              Sometimes in project management, let the bullet fly for a while.
            </p>
            <p className="mt-4 text-sm leading-6 text-white/72">
              不是马上增加流程或急着下结论，而是在事实还没有完全成型时，保持信息可见、角色清楚、节奏稳定，然后基于趋势做判断。
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {operatingPrinciples.map((principle) => (
              <div key={principle} className="rounded-md border border-black/10 bg-white p-4">
                <p className="text-sm leading-6 text-[#333]">{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#607466]">
                Five Gateway Handles
              </p>
              <h2 className="mt-2 text-2xl font-semibold">每个 Gateway 都要清楚角色和关键任务</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-[#555]">
              Gateway 是治理抓手。每个节点都要回答：谁参与、做什么、哪些信息必须更新、哪些系统会被影响、下一步是什么。
            </p>
          </div>

          <div className="mt-6 overflow-hidden rounded-md border border-black/10">
            <div className="grid grid-cols-[0.7fr_1fr_1.5fr_1.9fr] bg-[#f0f2ef] text-xs font-semibold uppercase tracking-[0.12em] text-[#555]">
              <div className="p-3">Gateway</div>
              <div className="p-3">Focus</div>
              <div className="p-3">Roles</div>
              <div className="p-3">Key Tasks</div>
            </div>
            {gateways.map((gateway) => (
              <div
                key={gateway.name}
                className="grid grid-cols-1 border-t border-black/10 bg-white text-sm sm:grid-cols-[0.7fr_1fr_1.5fr_1.9fr]"
              >
                <div className="p-3 font-semibold text-[#27352d]">{gateway.name}</div>
                <div className="p-3 text-[#333]">{gateway.focus}</div>
                <div className="p-3 text-[#555]">{gateway.roles}</div>
                <div className="p-3 leading-6 text-[#555]">{gateway.tasks}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
        <div className="rounded-md border border-black/10 bg-[#fbfbfa] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#607466]">
            One Sentence
          </p>
          <p className="mt-3 text-lg leading-8 text-[#222]">
            PM 管理的是项目；PMO 管理的是项目如何被管理。
          </p>
        </div>
      </section>
    </main>
  );
}
