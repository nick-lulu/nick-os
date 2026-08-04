const aiExpectations = [
  {
    title: "Insight",
    text: "AI should help reveal what is really happening across projects, resources, timesheets, and risks.",
  },
  {
    title: "Decision",
    text: "AI should turn scattered project data into management options, trade-offs, and clear next actions.",
  },
  {
    title: "Efficiency",
    text: "AI should reduce manual consolidation effort and help PMs spend more time on judgment and alignment.",
  },
];

const gateways = [
  {
    name: "GW1",
    focus: "Business need and initial scope",
    roles: "Business owner, PM, Solution, Product",
    tasks: "Confirm demand, scope boundary, owner, first timeline, and planning data.",
  },
  {
    name: "GW2",
    focus: "Solution and delivery planning",
    roles: "PM, Tech lead, QA, Vendor, Business",
    tasks: "Validate solution, resource need, delivery plan, dependency, and capacity risk.",
  },
  {
    name: "GW3",
    focus: "Build and execution control",
    roles: "PM, Dev, QA, Vendor, Support",
    tasks: "Track progress, timesheet actuals, issue ownership, risk, and delivery confidence.",
  },
  {
    name: "GW4",
    focus: "Testing and readiness",
    roles: "QA, PM, Business, Support, Release owner",
    tasks: "Validate testing coverage, defect trend, release readiness, and support handover.",
  },
  {
    name: "GW5",
    focus: "Launch, handover, and close-out",
    roles: "PM, Support owner, Business, Operation",
    tasks: "Confirm go-live, ownership transfer, lessons learned, and operational visibility.",
  },
];

const operatingSignals = [
  "Let the bullet fly when the situation is still forming, but keep the facts visible.",
  "Use timesheet as a project management signal, not only an administrative tool.",
  "Use the five gateways as governance handles to clarify roles, tasks, data updates, and risk.",
  "Resource planning should connect plan, capacity, actual effort, forecast, and early warning.",
];

export default function App() {
  return (
    <main className="min-h-screen bg-[#f7f8f6] text-[#171717]">
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-10 lg:px-8">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#607466]">
                Nick OS v2.1
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-normal text-[#111] sm:text-4xl">
                Charley PMO Operating Model
              </h1>
            </div>
            <a
              className="inline-flex w-fit items-center justify-center rounded-md border border-black/15 bg-white px-4 py-2 text-sm font-medium text-[#171717] shadow-sm transition hover:border-black/30 hover:bg-[#f7f8f6]"
              href="https://nick-lulu.github.io/lulu-resource-governance-dashboard/"
            >
              Resource Dashboard
            </a>
          </header>

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="max-w-3xl text-xl leading-8 text-[#3d403d]">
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

            <div className="rounded-md border border-black/10 bg-[#27352d] p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                Operating Thought
              </p>
              <p className="mt-4 text-2xl font-semibold leading-9">
                Sometimes in project management, let the bullet fly for a while.
              </p>
              <p className="mt-4 text-sm leading-6 text-white/72">
                不是马上增加流程或下结论，而是在关键数据可见的前提下，观察真实状态、识别趋势，再做判断。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#607466]">
              Governance Lens
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Timesheet as a PM Tool</h2>
            <p className="mt-4 text-sm leading-6 text-[#555]">
              Resource Planning 这件事说明，timesheet 不只是填报工具。它可以成为项目管理工具，用来连接计划、实际投入、forecast 和 early warning。
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {operatingSignals.map((signal) => (
              <div key={signal} className="rounded-md border border-black/10 bg-white p-4">
                <p className="text-sm leading-6 text-[#333]">{signal}</p>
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
              Gateway 是治理抓手。每个节点都要回答：谁参与、做什么、更新哪些信息、影响哪些系统、下一步是什么。
            </p>
          </div>

          <div className="mt-6 overflow-hidden rounded-md border border-black/10">
            <div className="grid grid-cols-[0.7fr_1.1fr_1.4fr_1.8fr] bg-[#f0f2ef] text-xs font-semibold uppercase tracking-[0.12em] text-[#555]">
              <div className="p-3">Gateway</div>
              <div className="p-3">Focus</div>
              <div className="p-3">Roles</div>
              <div className="p-3">Key Tasks</div>
            </div>
            {gateways.map((gateway) => (
              <div
                key={gateway.name}
                className="grid grid-cols-1 border-t border-black/10 bg-white text-sm sm:grid-cols-[0.7fr_1.1fr_1.4fr_1.8fr]"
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
            Updated Principle
          </p>
          <p className="mt-3 text-lg leading-8 text-[#222]">
            AI + Timesheet + Gateway governance can turn resource planning from a static report into a continuous management mechanism.
          </p>
          <p className="mt-3 text-sm leading-6 text-[#555]">
            中文总结：用 AI 看 insight 和支持决策，用 timesheet 承接真实项目投入，用五个 gateway 管住角色、任务和数据更新，最终形成 resource planning 的 early warning 能力。
          </p>
        </div>
      </section>
    </main>
  );
}
