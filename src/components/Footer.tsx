import { Link } from "wouter";
import { MapPin, Phone, Mail } from "lucide-react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const LOGO_URL = `${BASE}/logo.png`;

const sections = [
  {
    title: "Platform",
    links: [
      { label: "Cloud Platform", href: `${BASE}/#platform`, isAnchor: true },
      { label: "Track Shipment", href: `${BASE}/#tracking`, isAnchor: true },
      { label: "Get a Quote", href: `${BASE}/#contact`, isAnchor: true },
      { label: "About Us", href: "/about", isAnchor: false },
    ],
  },
  {
    title: "Freight Services",
    links: [
      { label: "Full Truckload (FTL)", href: "/services", isAnchor: false },
      { label: "Less-Than-Truckload (LTL)", href: "/services", isAnchor: false },
      { label: "International Freight", href: "/services", isAnchor: false },
      { label: "Warehousing & Cargo Insurance", href: "/services", isAnchor: false },
    ],
  },
  {
    title: "Company & Legal",
    links: [
      { label: "About Us", href: "/about", isAnchor: false },
      { label: "Privacy Policy", href: "/privacy-policy", isAnchor: false },
      { label: "Terms and Conditions", href: "/terms", isAnchor: false },
      { label: "Cookie Policy", href: "/cookie-policy", isAnchor: false },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a1422] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <img
                src={LOGO_URL}
                alt="Assure Logistics Services logo"
                className="h-9 w-9 rounded-full object-contain bg-white p-0.5 ring-1 ring-white/20"
              />
              <span className="text-base font-bold tracking-tight text-white">
                Assure <span className="text-amber-400">Logistics</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Assure LLC DBA Assure Logistics Services. Cloud freight operations software and nationwide brokerage.
            </p>
            <address className="mt-5 not-italic space-y-2 text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 mt-0.5 text-amber-400 shrink-0" />
                <span>212 N 2nd St Ste 100, Richmond, KY 40475</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <a href="tel:+18339662251" className="hover:text-white transition-colors">
                  +1 (833) 966-2251
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <a href="mailto:info@assurelogisticsservices.com" className="hover:text-white transition-colors">
                  info@assurelogisticsservices.com
                </a>
              </p>
            </address>
          </div>

          {sections.map((sec) => (
            <div key={sec.title}>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-300">
                {sec.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {sec.links.map((link) => (
                  <li key={link.label}>
                    {link.isAnchor ? (
                      <a
                        href={link.href}
                        className="text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Assure LLC DBA Assure Logistics Services. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5 text-xs text-slate-400">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
