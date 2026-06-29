import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const vehicleImages = [
  {
    src: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=700&q=80&auto=format&fit=crop",
    alt: "Fleet of semi-trucks ready for dispatch",
  },
  {
    src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=700&q=80&auto=format&fit=crop",
    alt: "Semi-truck driving on the open highway",
  },
  {
    src: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=700&q=80&auto=format&fit=crop",
    alt: "Heavy freight truck on a mountain road",
  },
  {
    src: "https://images.unsplash.com/photo-1508847154043-be5407fcaa5a?w=700&q=80&auto=format&fit=crop",
    alt: "Cargo van for last-mile delivery",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0f1b2d] pt-20 pb-16 sm:pt-32 sm:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_-20%,rgba(251,191,36,0.15),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_-10%_80%,rgba(59,130,246,0.08),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-400 uppercase tracking-widest">
              California-Based Freight Brokerage
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Freight Delivered
              <br />
              <span className="text-amber-400">On Time. Every Time.</span>
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Assure Logistics Services connects shippers with reliable carriers across the nation —
              with transparent pricing, real-time tracking, and dedicated support on every load.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 rounded-md bg-amber-400 px-6 py-3 text-sm font-semibold text-[#0f1b2d] hover:bg-amber-300 transition-colors"
              >
                Get a Free Quote <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/services"
                className="flex items-center justify-center gap-2 rounded-md border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:border-white/40 hover:bg-white/5 transition-colors"
              >
                Our Services
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-8 border-t border-white/10 pt-8">
              {[
                { value: "48", label: "States Covered" },
                { value: "99%", label: "On-Time Rate" },
                { value: "24/7", label: "Support Line" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-2xl font-extrabold text-amber-400">{value}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {vehicleImages.map((img, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-xl border border-white/10"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-44 w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
