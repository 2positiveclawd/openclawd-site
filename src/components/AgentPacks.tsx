const packs = [
  {
    name: "Content Creator",
    color: "from-rose-500/60 to-rose-600/60",
    agents: ["Mia (Strategist)", "Blake (Scriptwriter)", "Jordan (Social)"],
    desc: "Plan content calendars, draft scripts, schedule social posts",
  },
  {
    name: "Dev Team",
    color: "from-sky-500/60 to-sky-600/60",
    agents: ["Marcus (Tech Lead)", "Elena (Reviewer)", "Sam (Docs)"],
    desc: "Code review, architecture decisions, documentation generation",
  },
  {
    name: "Solopreneur",
    color: "from-amber-500/60 to-amber-600/60",
    agents: ["Claire (Assistant)", "Leo (Researcher)", "Harper (Outreach)"],
    desc: "Research, scheduling, lead generation, and outreach",
  },
  {
    name: "Fitness Training",
    color: "from-emerald-500/60 to-emerald-600/60",
    agents: ["Noah (Coach)", "Nina (Nutrition)", "Ethan (Accountability)"],
    desc: "Workout plans, meal tracking, habit accountability",
  },
  {
    name: "Health & Wellness",
    color: "from-teal-500/60 to-teal-600/60",
    agents: ["Olivia (Wellness)", "Mason (Sleep)", "Priya (Habits)"],
    desc: "Wellness routines, sleep optimization, habit building",
  },
  {
    name: "Finance & Taxes",
    color: "from-indigo-500/60 to-indigo-600/60",
    agents: ["Sophia (Invoices)", "Liam (Expenses)", "Nora (Tax)"],
    desc: "Invoice tracking, expense categorization, tax prep",
  },
];

export default function AgentPacks() {
  return (
    <section id="agents" className="px-6 py-24 bg-surface/50">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            24 agents.{" "}
            <span className="gradient-text">Ready to work.</span>
          </h2>
          <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
            Each agent has its own personality, memory, workspace, and tool
            permissions. Organized into 6 specialized packs that work together
            as teams. Customize everything — or use them as-is.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {packs.map((pack) => (
            <div
              key={pack.name}
              className="rounded-xl border border-border bg-surface p-5"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${pack.color}`} />
                <h3 className="font-medium text-sm">{pack.name}</h3>
              </div>
              <p className="text-xs text-muted mb-3">{pack.desc}</p>
              <div className="flex flex-wrap gap-2">
                {pack.agents.map((agent) => (
                  <span
                    key={agent}
                    className="rounded-md bg-background px-2.5 py-1 text-xs text-muted"
                  >
                    {agent}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3 text-center">
          <div className="rounded-lg border border-border bg-background p-4">
            <div className="text-lg font-mono font-bold text-accent-bright">Isolated</div>
            <p className="text-xs text-muted mt-1">
              Each agent has its own workspace and conversation history — no cross-contamination
            </p>
          </div>
          <div className="rounded-lg border border-border bg-background p-4">
            <div className="text-lg font-mono font-bold text-accent-bright">Connected</div>
            <p className="text-xs text-muted mt-1">
              Agents can delegate work to each other when you allow it
            </p>
          </div>
          <div className="rounded-lg border border-border bg-background p-4">
            <div className="text-lg font-mono font-bold text-accent-bright">Persistent</div>
            <p className="text-xs text-muted mt-1">
              Agents remember past conversations and learn from previous work
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
