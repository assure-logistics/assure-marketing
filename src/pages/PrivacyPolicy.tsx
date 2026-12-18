import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, Mail, Phone, MapPin } from "lucide-react";

const LAST_UPDATED = "December 18, 2026";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#0f1b2d] py-16 border-b border-white/10">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Legal &amp; Compliance
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-slate-400">
              Effective Date: {LAST_UPDATED} &nbsp;·&nbsp; Assure LLC DBA Assure Logistics Services
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10 text-sm leading-relaxed text-muted-foreground">
            <div className="rounded-xl border bg-card p-6 text-foreground">
              <p>
                Assure LLC, doing business as <strong>Assure Logistics Services</strong> (&ldquo;Assure Logistics,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), respects your privacy and is committed to protecting the personal and business information you share with us through our website, cloud logistics software platform, and freight brokerage services (collectively, the &ldquo;Services&rdquo;).
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">1. Information We Collect</h2>
              <p>We collect information necessary to deliver our SaaS platform and coordinate freight shipments:</p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li><strong>Account &amp; Contact Information:</strong> Name, business email address, phone number, company name, and billing address when you register, request a quote, or contact us.</li>
                <li><strong>Shipment &amp; Operational Data:</strong> Origin and destination addresses, cargo descriptions, tracking numbers, carrier details, Bills of Lading (BOL), Proof of Delivery (POD), and dispatch timelines.</li>
                <li><strong>Billing &amp; Payment Information:</strong> Invoicing details and payment records processed securely through third-party payment processors. We do not store raw payment card numbers on our servers.</li>
                <li><strong>Technical &amp; Usage Data:</strong> Browser type, IP address, device identifiers, pages visited, and interactions with our website and software platform.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">2. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Provide, operate, and maintain the Assure Logistics SaaS platform and freight brokerage services.</li>
                <li>Generate freight quotes, assign vetted carriers, and deliver real-time shipment tracking updates.</li>
                <li>Process invoices, manage subscriptions, and fulfill contractual obligations.</li>
                <li>Respond to customer inquiries, technical support requests, and account notifications.</li>
                <li>Improve platform reliability, security, and user experience, and prevent fraud or unauthorized access.</li>
                <li>Comply with applicable federal, state, and transportation regulations.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">3. How We Share Information</h2>
              <p>We do not sell your personal information. We share data only as needed to operate the Services:</p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li><strong>Carriers &amp; Logistics Partners:</strong> Shipment details required to pick up, transport, insure, and deliver your freight.</li>
                <li><strong>Service Providers:</strong> Trusted cloud hosting, email delivery, analytics, and payment vendors bound by confidentiality obligations.</li>
                <li><strong>Legal &amp; Compliance:</strong> When required by law, subpoena, court order, or to protect the rights, safety, and property of Assure Logistics and our customers.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">4. Data Security &amp; Retention</h2>
              <p>
                We implement administrative, technical, and physical safeguards—including encrypted HTTPS connections and access controls—to protect your information. We retain account and shipment records only as long as necessary to provide the Services, meet statutory recordkeeping requirements (such as FMCSA and tax rules), and resolve disputes.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">5. Your Privacy Rights</h2>
              <p>
                Depending on your state of residence—including under applicable U.S. state privacy laws such as the Kentucky Consumer Data Protection Act (KCDPA) and the California Consumer Privacy Act (CCPA/CPRA)—you may have the right to:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Request access to the personal information we hold about you.</li>
                <li>Request correction of inaccurate personal information.</li>
                <li>Request deletion of your personal information, subject to legal and operational retention obligations.</li>
                <li>Opt out of marketing communications at any time by following the unsubscribe instructions or contacting us.</li>
              </ul>
              <p>
                We will not discriminate against you for exercising any of your privacy rights.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">6. Cookies &amp; Tracking Technologies</h2>
              <p>
                We use essential and functional cookies to keep our site and application secure, remember user preferences, and understand site performance. You can control cookies through your browser settings. See our Cookie Policy for additional details.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">7. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. Any updates will be posted on this page with a revised effective date.
              </p>
            </div>

            <div className="rounded-xl border bg-muted/40 p-6 space-y-3">
              <h2 className="text-base font-bold text-foreground">8. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or wish to exercise your privacy rights, please contact us:
              </p>
              <div className="pt-2 space-y-2 text-foreground">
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
