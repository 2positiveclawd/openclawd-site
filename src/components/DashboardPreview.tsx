const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function DashboardPreview() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            See everything.{" "}
            <span className="gradient-text">Control everything.</span>
          </h2>
          <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
            A full dashboard — Command Center, Agents, Analytics,
            Automation, System, and detail drill-downs for every goal, plan,
            and agent. Track every dollar spent. Runs locally — your data
            never leaves your machine.
          </p>
        </div>

        <div className="relative rounded-xl border border-border overflow-hidden shadow-2xl shadow-black/50">
          <div className="flex items-center gap-2 bg-surface px-4 py-3 border-b border-border">
            <div className="flex gap-1.5">
              <div className="h-3 w-3 rounded-full bg-red-500/60" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
              <div className="h-3 w-3 rounded-full bg-green-500/60" />
            </div>
            <span className="text-xs text-muted font-mono ml-2">
              your-machine / command
            </span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE_PATH}/dashboard.png`}
            alt="OpenClawd Mission Control Dashboard showing Kanban board with active goals, plans, and agent sessions"
            width={1920}
            height={1080}
            className="w-full h-auto"
          />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-4 text-center">
          <div className="rounded-lg border border-border bg-surface p-4">
            <div className="text-sm font-semibold">Mission Board</div>
            <p className="text-xs text-muted mt-1">
              See every goal and plan organized by status at a glance
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-4">
            <div className="text-sm font-semibold">Agent Fleet</div>
            <p className="text-xs text-muted mt-1">
              Monitor all 24 agents — what they&apos;re doing, how they&apos;re performing
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-4">
            <div className="text-sm font-semibold">Cost Tracking</div>
            <p className="text-xs text-muted mt-1">
              Know exactly what each agent costs you, broken down by operation
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-4">
            <div className="text-sm font-semibold">System Overview</div>
            <p className="text-xs text-muted mt-1">
              Scheduling, security, trends, and more — all in one place
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
