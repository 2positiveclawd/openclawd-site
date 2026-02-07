const beforeItems = [
  "Chat-only interface — you type, it replies, nothing persists",
  "Run every task manually, one message at a time",
  "No way to set a goal and walk away",
  "No visibility into what agents are doing or spending",
  "No coordination between agents",
  "No scheduling — everything is on-demand",
  "Configure agents, crons, and tools by hand from scratch",
];

const afterItems = [
  "Set a goal, walk away — agents work until it's done or budget is hit",
  "Complex work runs in parallel, not one painful step at a time",
  "Hard spending limits on every operation — no surprise bills, ever",
  "A full dashboard shows goals, plans, agents, costs, and system health",
  "Agents hand off work to each other automatically",
  "Trend monitoring and scheduled tasks run 24/7 without you",
  "One setup script gets you from zero to 24 agents in minutes",
];

export default function BeforeAfter() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            openclaw is powerful.{" "}
            <span className="gradient-text">This makes it autonomous.</span>
          </h2>
          <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
            openclaw gives you a gateway with 20+ messaging channels and multi-provider
            AI support. The Extension Pack adds the orchestration layer that makes agents
            actually useful.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Before */}
          <div className="rounded-xl border border-border bg-surface/30 p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800 text-zinc-500">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-zinc-500">
                openclaw alone
              </h3>
            </div>
            <ul className="space-y-3">
              {beforeItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-zinc-500">
                  <svg className="h-4 w-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
                  </svg>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* After */}
          <div className="rounded-xl border border-accent/30 bg-accent/5 p-8 shadow-lg shadow-accent/5">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20 text-accent-bright">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-accent-bright">
                + Extension Pack
              </h3>
            </div>
            <ul className="space-y-3">
              {afterItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-foreground">
                  <svg className="h-4 w-4 shrink-0 text-success mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
