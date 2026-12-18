import {
  LayoutDashboard,
  Users,
  Radar,
  FileCheck2,
  BellRing,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: LayoutDashboard,
    title: "Unified Shipment Control Tower",
    description:
      "Monitor every FTL, LTL, and expedited load from one live workspace with instant status filtering and milestone timelines.",
  },
  {
    icon: Users,
    title: "Vetted Carrier Directory",
    description:
      "Track active load counts, MC compliance, insurance certificates, and on-time performance across your carrier network.",
  },
  {
    icon: Radar,
    title: "Self-Serve Live Tracking",
    description:
      "Give shippers and receivers branded tracking lookups with real-time ETA updates—cutting down check-call volume.",
  },
  {
    icon: FileCheck2,
    title: "Digital BOL & POD Vault",
    description:
      "Store rate confirmations, Bills of Lading, and signed Proofs of Delivery attached directly to each shipment record.",
  },
  {
    icon: BellRing,
    title: "Proactive Exception Alerts",
    description:
      "Spot delayed loads, missed check-ins, and route bottlenecks early so your dispatch team can resolve issues before delivery slips.",
  },
  {
    icon: BarChart3,
    title: "Fleet & SLA Analytics",
    description:
      "Track on-time delivery rates, lane volume, and carrier utilization automatically with real-time dashboard metrics.",
  },
];

const steps = [
  {
    step: "01",
    title: "Create & Dispatch Loads",
    desc: "Enter origin, destination, freight details, and assign an MC-authorized carrier in seconds.",
  },
  {
    step: "02",
    title: "Track Every Milestone",
    desc: "Log pickup, in-transit, and delivery events automatically while customers follow live status updates.",
  },
  {
    step: "03",
    title: "Close Out & Analyze",
    desc: "Capture digital POD, reconcile invoices cleanly, and review carrier on-time metrics across every lane.",
  },
];

export default function PlatformFeatures() {
  return (
    <section id="platform" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-700">
            SaaS Platform
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Everything your logistics team needs in one cloud workspace
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Replace scattered spreadsheets and endless check calls with purpose-built freight operations software.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-400/50 hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0f1b2d] text-amber-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-2xl border bg-[#0f1b2d] p-8 sm:p-10 text-white">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
              How It Works
            </p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              From quote to signed POD in three steps
            </h3>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.step} className="rounded-xl border border-white/10 bg-white/5 p-5">
                <span className="font-mono text-xs font-bold text-amber-400">{s.step}</span>
                <h4 className="mt-2 text-base font-semibold text-white">{s.title}</h4>
                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
