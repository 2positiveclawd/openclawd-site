const items = [
  {
    what: "Autonomous goal engine that knows when to stop, retry, or ask for help",
    effort: "2,400 lines",
  },
  {
    what: "Task planner that handles complex multi-step work in parallel",
    effort: "2,900 lines",
  },
  {
    what: "Research agent with interactive interviews and report synthesis",
    effort: "3,700 lines",
  },
  {
    what: "Daily trend monitoring with smart filtering and approval workflows",
    effort: "1,600 lines",
  },
  {
    what: "Automation layer that connects agents into end-to-end workflows",
    effort: "1,100 lines",
  },
  {
    what: "24 production-ready agents with distinct capabilities and memory",
    effort: "680 lines",
  },
  {
    what: "Full monitoring dashboard — command center, analytics, agent fleet, and more",
    effort: "separate app",
  },
  {
    what: "Discord integration with interactive controls and notifications",
    effort: "included",
  },
  {
    what: "Production deployment configs, setup automation, and documentation",
    effort: "1,000+ lines",
  },
];

export default function TheMath() {
  return (
    <section className="px-6 py-24 bg-surface/50">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why not build it yourself?
          </h2>
          <p className="mt-4 text-lg text-muted">
            You could try. openclaw&apos;s plugin system is open. But getting all
            of this working together reliably is a different story.
          </p>
        </div>

        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.what}
              className="flex items-center justify-between rounded-lg border border-border bg-background px-6 py-4"
            >
              <span className="text-sm sm:text-base pr-4">{item.what}</span>
              <span className="font-mono text-xs text-accent-bright shrink-0">
                {item.effort}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between rounded-lg border border-accent/40 bg-accent/5 px-6 py-4">
          <span className="font-semibold">Total</span>
          <span className="font-mono text-lg font-bold text-accent-bright">
            12,500+ lines
          </span>
        </div>

        <div className="mt-8 rounded-xl border border-accent/30 bg-accent/5 p-6 text-center">
          <p className="text-muted">
            That&apos;s weeks of full-time work — and the hard part isn&apos;t
            writing the first version. It&apos;s debugging the edge cases,
            handling the failures gracefully, and making 24 agents coexist without
            stepping on each other. Or get the battle-tested stack for{" "}
            <span className="font-mono text-xl font-bold text-accent-bright">
              $29
            </span>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
