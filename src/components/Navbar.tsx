import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const APP_URL = `${BASE.replace("/marketing", "")}/`;
const LOGO_URL = `${BASE}/logo.png`;

const navLinks = [
  { href: "/#platform", label: "Platform", isAnchor: true },
  { href: "/services", label: "Services", isAnchor: false },
  { href: "/about", label: "About", isAnchor: false },
  { href: "/#tracking", label: "Track", isAnchor: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0f1b2d]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0f1b2d]/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src={LOGO_URL}
            alt="Assure Logistics Services logo"
            className="h-9 w-9 rounded-full object-contain bg-white p-0.5 ring-1 ring-white/20"
          />
          <span className="text-lg font-bold tracking-tight text-white">
            Assure <span className="text-amber-400">Logistics</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) =>
            link.isAnchor ? (
              <a
                key={link.label}
                href={`${BASE}${link.href}`}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  location === link.href
                    ? "text-amber-400"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`${BASE}/#contact`}
            className="rounded-md px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20 hover:ring-white/40 transition-all"
          >
            Get a Quote
          </a>
          <a
            href={APP_URL}
            className="rounded-md bg-amber-400 px-4 py-2 text-sm font-semibold text-[#0f1b2d] hover:bg-amber-300 transition-colors"
          >
            Open Platform
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0f1b2d] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) =>
              link.isAnchor ? (
                <a
                  key={link.label}
                  href={`${BASE}${link.href}`}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    location === link.href
                      ? "text-amber-400"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
            <a
              href={`${BASE}/#contact`}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md px-3 py-2 text-sm font-semibold text-amber-400"
            >
              Request Demo →
            </a>
            <a
              href={APP_URL}
              className="mt-1 rounded-md bg-amber-400 px-3 py-2 text-center text-sm font-semibold text-[#0f1b2d]"
            >
              Open Platform
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
