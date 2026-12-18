import { Link } from "wouter";
import { Truck, Package, Globe2, Warehouse, Clock, ShieldCheck, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Full Truckload (FTL)",
    description:
      "Dedicated truck capacity for large, time-sensitive loads with direct point-to-point routing across all 48 contiguous states.",
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80&auto=format&fit=crop",
  },
  {
    icon: Package,
    title: "Less-Than-Truckload (LTL)",
    description:
      "Cost-effective shared shipping for smaller palletized freight through our optimized multi-stop carrier network.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80&auto=format&fit=crop",
  },
  {
    icon: Globe2,
    title: "International Freight",
    description:
      "Cross-border logistics including customs brokerage, documentation, and compliance support for imports and exports.",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80&auto=format&fit=crop",
  },
  {
    icon: Warehouse,
    title: "Warehousing & Distribution",
    description:
      "Short- and long-term storage with fulfillment capabilities designed to reduce last-mile transit times.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80&auto=format&fit=crop",
  },
  {
    icon: Clock,
    title: "Expedited Shipping",
    description:
      "Same-day or next-day priority carrier dispatch with continuous GPS monitoring for urgent freight.",
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=80&auto=format&fit=crop",
  },
  {
    icon: ShieldCheck,
    title: "Cargo Insurance",
    description:
      "All-risk cargo protection from pickup to final delivery with streamlined claims support.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80&auto=format&fit=crop",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-700">
            Managed Freight Services
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            Backed by full-service freight brokerage
          </h2>
          <p className="mt-4 text-muted-foreground">
            Pair our cloud platform with dedicated Assure Logistics dispatchers for every mode of freight.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc) => (
            <div
              key={svc.title}
              className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:border-amber-400/50 hover:shadow-md"
            >
              <div className="relative h-44 w-full overflow-hidden bg-muted">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-amber-200 bg-amber-50">
                  <svc.icon className="h-4 w-4 text-amber-700" />
                </div>
                <h3 className="font-semibold text-foreground">{svc.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {svc.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-amber-600 transition-colors"
          >
            Explore all freight services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
