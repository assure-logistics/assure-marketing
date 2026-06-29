import { CheckCircle2, HeadphonesIcon, MapPin, Clock, DollarSign, ShieldCheck } from "lucide-react";

const reasons = [
  {
    icon: CheckCircle2,
    title: "Proven Reliability",
    desc: "99% on-time delivery rate across thousands of loads moved. We hold our carriers to the highest standards so your freight always arrives when it should.",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    desc: "A real person answers every call. Our team is available Mon–Fri 7AM–7PM and Saturday 8AM–3PM PST, with an emergency line available on Sundays.",
  },
  {
    icon: MapPin,
    title: "Nationwide Coverage",
    desc: "We cover all 48 contiguous states with a vetted carrier network, giving you access to capacity anywhere in the country on short notice.",
  },
  {
    icon: Clock,
    title: "Fast Quotes",
    desc: "Get a tailored freight quote within one business day. No lengthy forms, no back-and-forth — just a fair, transparent price for your load.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    desc: "No hidden fees, no surprise charges. What we quote is what you pay. We believe honest pricing builds longer relationships.",
  },
  {
    icon: ShieldCheck,
    title: "Full Cargo Coverage",
    desc: "Every shipment we handle is covered by comprehensive cargo insurance, giving you peace of mind from pickup to final delivery.",
  },
];

const stats = [
  { value: "48", label: "States Covered" },
  { value: "10K+", label: "Loads Delivered" },
  { value: "99%", label: "On-Time Rate" },
  { value: "24/7", label: "Emergency Line" },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-700">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            The Assure Difference
          </h2>
          <p className="mt-4 text-muted-foreground">
            Hundreds of shippers trust Assure Logistics Services to move their freight because we combine carrier relationships, technology, and hands-on service into one seamless experience.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="group rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 border border-amber-200 group-hover:bg-amber-100 transition-colors">
                <r.icon className="h-5 w-5 text-amber-700" />
              </div>
              <h3 className="font-semibold text-foreground">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl bg-[#0f1b2d] px-8 py-10">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-4xl font-extrabold text-amber-400">{value}</p>
                <p className="mt-1 text-sm font-medium text-slate-300">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-white/10 pt-8 text-center">
            <p className="text-sm text-slate-400 max-w-xl mx-auto">
              Assure Tour LLC (DBA Assure Logistics Services) is a licensed, insured, and bonded freight broker headquartered in Corona, California.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-amber-400 px-6 py-3 text-sm font-semibold text-[#0f1b2d] hover:bg-amber-300 transition-colors"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
