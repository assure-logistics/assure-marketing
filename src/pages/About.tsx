import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Shield, Users, Globe2, Clock } from "lucide-react";
import { Link } from "wouter";

const values = [
  {
    icon: Shield,
    title: "Reliability",
    desc: "Every load is treated with the same care and urgency. We deliver what we promise — on time, every time.",
  },
  {
    icon: Users,
    title: "Partnership",
    desc: "We build long-term relationships with shippers and carriers alike, creating a network built on trust.",
  },
  {
    icon: Globe2,
    title: "Reach",
    desc: "Coast-to-coast coverage across all 48 contiguous states with a vetted carrier network.",
  },
  {
    icon: Clock,
    title: "Responsiveness",
    desc: "Our team is available 6 days a week with an emergency line on Sundays — because freight doesn't sleep.",
  },
];

export default function About() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-[#0f1b2d] py-20 sm:py-28">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_-20%,rgba(251,191,36,0.12),transparent_60%)]"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
                About Us
              </span>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                California-Based.
                <br />
                <span className="text-amber-400">Nationally Trusted.</span>
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">
                Assure Tour LLC (DBA Assure Logistics Services) is a licensed freight brokerage headquartered in Corona, California. We connect shippers with dependable carriers to move goods safely and efficiently across the United States.
              </p>
              <Link
                href="/#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-amber-400 px-6 py-3 text-sm font-semibold text-[#0f1b2d] hover:bg-amber-300 transition-colors"
              >
                Work with Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-700">
                Our Values
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
                What Drives Us
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v) => (
                <div key={v.title} className="rounded-xl border bg-card p-6 shadow-sm">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 border border-amber-200">
                    <v.icon className="h-5 w-5 text-amber-700" />
                  </div>
                  <h3 className="font-semibold text-foreground">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#0f1b2d]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1400&q=80&auto=format&fit=crop"
                alt="Semi truck on a California highway at sunset"
                className="h-72 w-full object-cover"
              />
            </div>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 text-center">
              {[
                { stat: "48", label: "States Covered" },
                { stat: "10,000+", label: "Loads Moved" },
                { stat: "99%", label: "On-Time Rate" },
              ].map(({ stat, label }) => (
                <div key={label}>
                  <p className="text-4xl font-extrabold text-amber-400">{stat}</p>
                  <p className="mt-1 text-sm font-medium text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
