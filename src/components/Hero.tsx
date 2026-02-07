export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:py-32 lg:py-40">
      <div className="hero-glow" />
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm text-muted">
          <span className="inline-block h-2 w-2 rounded-full bg-success animate-pulse" />
          12,500+ lines of extension code + full dashboard for openclaw
        </div>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Turn openclaw into a{" "}
          <span className="gradient-text">real agent orchestrator.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
          Agents that pursue goals on their own. A planner that decomposes complex
          work and runs tasks in parallel. Budget controls that prevent runaway
          spend. A dashboard to see it all. Plug it in, start it up.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-dim hover:shadow-accent/40 hover:scale-105"
          >
            Get the Extension Pack &mdash;{" "}
            <span className="price-old text-zinc-400">$49</span> $29
          </a>
          <a
            href="https://github.com/openclaw/openclaw"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-8 py-4 text-lg font-medium text-foreground transition-all hover:border-accent hover:text-accent-bright"
          >
            openclaw is free &rarr;
          </a>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted">
          <div className="flex items-center gap-2">
            <span className="text-accent-bright font-mono text-lg font-bold">12.5K</span>
            lines of code
          </div>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2">
            <span className="text-accent-bright font-mono text-lg font-bold">6</span>
            extensions
          </div>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2">
            <span className="text-accent-bright font-mono text-lg font-bold">24</span>
            agents
          </div>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2">
            <span className="text-accent-bright font-mono text-lg font-bold">7</span>
            dashboard pages
          </div>
        </div>
      </div>
    </section>
  );
}
