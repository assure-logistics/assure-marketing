import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Truck, Package, Globe2, Warehouse, Clock, ShieldCheck, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const services = [
  {
    icon: Truck,
    title: "Full Truckload (FTL)",
    description:
      "Dedicated truck capacity for large, time-sensitive loads. Direct point-to-point routing with no stops, ensuring your cargo arrives intact and on schedule.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80&auto=format&fit=crop",
    color: "text-blue-400",
    bg: "bg-blue-400/10 border-blue-400/20",
  },
  {
    icon: Package,
    title: "Less-Than-Truckload (LTL)",
    description:
      "Cost-effective shared shipping for smaller freight. Pay only for the space you use while benefiting from our optimized multi-stop carrier network.",
    image: "https://images.unsplash.com/photo-1586528116022-aee6d63e68fb?w=800&q=80&auto=format&fit=crop",
    color: "text-amber-400",
    bg: "bg-amber-400/10 border-amber-400/20",
  },
  {
    icon: Globe2,
    title: "International Freight",
    description:
      "Seamless cross-border logistics including customs brokerage, documentation, and compliance support for imports and exports worldwide.",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80&auto=format&fit=crop",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10 border-emerald-400/20",
  },
  {
    icon: Warehouse,
    title: "Warehousing & Distribution",
    description:
      "Short and long-term storage with fulfillment services. Our strategically located facilities reduce last-mile delivery times across key markets.",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80&auto=format&fit=crop",
    color: "text-purple-400",
    bg: "bg-purple-400/10 border-purple-400/20",
  },
  {
    icon: Clock,
    title: "Expedited Shipping",
    description:
      "When time is critical, our expedited service guarantees same-day or next-day delivery with priority carrier assignments and continuous monitoring.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80&auto=format&fit=crop",
    color: "text-orange-400",
    bg: "bg-orange-400/10 border-orange-400/20",
  },
  {
    icon: ShieldCheck,
    title: "Freight Insurance",
    description:
      "Comprehensive cargo coverage for every shipment. Our all-risk policies protect your goods from pickup to delivery with fast claims resolution.",
    image: "https://images.unsplash.com/photo-1516733968668-dbdce39c4651?w=800&q=80&auto=format&fit=crop",
    color: "text-rose-400",
    bg: "bg-rose-400/10 border-rose-400/20",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-[#0f1b2d] py-20 sm:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_-20%,rgba(251,191,36,0.12),transparent_60%)]"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
              What We Offer
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              End-to-End Logistics Solutions
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
              From a single pallet to a full fleet — we have the services to move your freight smarter, faster, and more affordably.
            </p>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {services.map((svc, i) => (
                <div
                  key={svc.title}
                  className={`grid grid-cols-1 gap-10 items-center lg:grid-cols-2 ${
                    i % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${svc.bg}`}>
                      <svc.icon className={`h-6 w-6 ${svc.color}`} />
                    </div>
                    <h2 className="text-2xl font-extrabold tracking-tight text-foreground">{svc.title}</h2>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">{svc.description}</p>
                    <Link
                      href="/#contact"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:text-amber-700 transition-colors"
                    >
                      Request a quote <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className={`overflow-hidden rounded-xl border ${svc.bg} ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <img
                      src={svc.image}
                      alt={svc.title}
                      loading="lazy"
                      className="h-64 w-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0f1b2d] py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Ready to Move Your Freight?</h2>
            <p className="mt-3 text-slate-400">Get a custom quote within one business day — no commitment required.</p>
            <Link
              href="/#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-amber-400 px-8 py-3 text-sm font-semibold text-[#0f1b2d] hover:bg-amber-300 transition-colors"
            >
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
