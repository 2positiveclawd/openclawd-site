const included = [
  "6 production extensions (12,500+ lines of tested code)",
  "Goal Loop — set a goal, it works until it's done",
  "Planner — splits complex work into parallel tasks",
  "Researcher — interactive interviews that produce clear briefs",
  "Trend Scout — daily monitoring that filters signal from noise",
  "Automation Engine — connect agents into end-to-end workflows",
  "Mission Control Dashboard (full app — 7 views + detail pages)",
  "24 ready-to-use agents across 6 specialized packs",
  "Discord skill plugins and CLI tools",
  "Setup script that wires everything in minutes",
  "Private GitHub repo with lifetime updates",
  "30-day money-back guarantee",
];

export default function Pricing() {
  return (
    <section id="pricing" className="px-6 py-24">
      <div className="mx-auto max-w-lg">
        <div className="gradient-border rounded-2xl bg-surface p-8 sm:p-10">
          <div className="text-center">
            <h2 className="text-2xl font-bold">OpenClawd Extension Pack</h2>
            <p className="mt-2 text-sm text-muted">
              One-time purchase. Plugs into your existing openclaw gateway.
            </p>
            <div className="mt-4 flex items-baseline justify-center gap-3">
              <span className="text-2xl font-mono price-old">$49</span>
              <span className="text-6xl font-bold font-mono gradient-text">
                $29
              </span>
            </div>
            <p className="mt-2 text-sm text-accent-bright font-medium">
              Launch price &mdash; goes up at 100 sales
            </p>
          </div>

          <ul className="mt-8 space-y-3">
            {included.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <svg
                  className="h-5 w-5 shrink-0 text-success mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m4.5 12.75 6 6 9-13.5"
                  />
                </svg>
                <span className="text-sm text-muted">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <a
              href="https://gumroad.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-lg bg-accent py-4 text-center text-lg font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-dim hover:shadow-accent/40 hover:scale-[1.02]"
            >
              Get the Extension Pack
            </a>
          </div>

          <p className="mt-6 text-center text-xs text-muted">
            Self-hosted. Your data stays on your machine.
            <br />
            Requires an existing openclaw installation.
          </p>
        </div>
      </div>
    </section>
  );
}
