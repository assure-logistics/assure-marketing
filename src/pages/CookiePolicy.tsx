import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Cookie, Mail, Phone, MapPin } from "lucide-react";

const LAST_UPDATED = "December 18, 2026";

export default function CookiePolicy() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#0f1b2d] py-16 border-b border-white/10">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <Cookie className="h-3.5 w-3.5" />
              Legal &amp; Compliance
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Cookie Policy
            </h1>
            <p className="mt-3 text-sm text-slate-400">
              Effective Date: {LAST_UPDATED} &nbsp;·&nbsp; Assure LLC DBA Assure Logistics Services
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-muted-foreground">
            <div className="rounded-xl border bg-card p-6 text-foreground">
              <p>
                This Cookie Policy explains how <strong>Assure LLC DBA Assure Logistics Services</strong> uses cookies and similar browser storage technologies when you visit our website or use the Assure Logistics SaaS platform.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">1. What Are Cookies?</h2>
              <p>
                Cookies are small text files stored on your device by your web browser. They help websites function reliably, remember preferences, and provide aggregated insight into how visitors use the site.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">2. Types of Cookies We Use</h2>
              <ul className="list-disc pl-6 space-y-1.5">
                <li><strong>Essential Cookies:</strong> Required for core navigation, session security, and form submissions. The site cannot operate properly without them.</li>
                <li><strong>Functional Cookies:</strong> Remember user interface preferences such as billing period selections or dashboard display settings.</li>
                <li><strong>Performance &amp; Diagnostics:</strong> Help us understand page load speed, broken links, and feature adoption so we can improve reliability.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">3. Managing Cookies</h2>
              <p>
                Most web browsers allow you to view, delete, or block cookies through your browser settings. Please note that disabling essential cookies may affect certain features of the website or logistics platform.
              </p>
            </div>

            <div className="rounded-xl border bg-muted/40 p-6 space-y-3">
              <h2 className="text-base font-bold text-foreground">4. Contact Us</h2>
              <div className="pt-1 space-y-2 text-foreground">
                <p className="font-semibold">Assure LLC DBA Assure Logistics Services</p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-amber-600 shrink-0" />
                  212 N 2nd St Ste 100, Richmond, KY 40475, United States
                </p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4 text-amber-600 shrink-0" />
                  <a href="mailto:info@assurelogisticsservices.com" className="hover:underline text-foreground">
                    info@assurelogisticsservices.com
                  </a>
                </p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4 text-amber-600 shrink-0" />
                  <a href="tel:+18339662251" className="hover:underline text-foreground">
                    +1 (833) 966-2251
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
