import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FileText, Mail, Phone, MapPin } from "lucide-react";

const LAST_UPDATED = "December 18, 2026";

export default function TermsOfService() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#0f1b2d] py-16 border-b border-white/10">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <FileText className="h-3.5 w-3.5" />
              Legal &amp; Compliance
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Terms and Conditions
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
                These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the website, cloud logistics software platform, shipment tracking tools, and freight brokerage services provided by <strong>Assure LLC DBA Assure Logistics Services</strong> (&ldquo;Assure Logistics,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). By accessing or using our Services, you agree to be bound by these Terms.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">1. Scope of Services</h2>
              <p>
                Assure Logistics provides a cloud-based freight management and shipment visibility platform (&ldquo;SaaS Platform&rdquo;) alongside freight brokerage and logistics coordination services. When arranging transportation, Assure Logistics acts as a licensed freight intermediary connecting shippers with independent, MC-authorized motor carriers.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">2. Accounts &amp; Eligibility</h2>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>You must be at least 18 years old and authorized to bind the business entity you represent.</li>
                <li>You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account.</li>
                <li>You agree to provide accurate, complete company, billing, and shipment information and keep it up to date.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">3. Subscriptions, Quotes &amp; Payments</h2>
              <ul className="list-disc pl-6 space-y-1.5">
                <li><strong>SaaS Subscriptions:</strong> Paid platform plans are billed monthly or annually in advance according to the plan selected. Subscriptions renew automatically unless cancelled prior to the renewal date.</li>
                <li><strong>Freight Quotes &amp; Invoices:</strong> Freight rates are based on shipment weight, dimensions, lane, and equipment requirements provided at booking. Accessorial charges (such as detention, liftgate, or redelivery) may apply if shipment conditions change.</li>
                <li><strong>Late Payments:</strong> Unpaid balances past their due date may result in service suspension and applicable late fees as permitted by law.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">4. Acceptable Use</h2>
              <p>When using our website or SaaS Platform, you agree not to:</p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Use the Services for unlawful shipments, hazardous materials without proper disclosure, or prohibited goods.</li>
                <li>Attempt to probe, scan, reverse-engineer, or disrupt the integrity or security of our software or infrastructure.</li>
                <li>Scrape, copy, or resell platform data or tracking feeds without our written consent.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">5. Intellectual Property</h2>
              <p>
                All software, interfaces, trademarks, logos, and content provided through the Services are the exclusive property of Assure LLC DBA Assure Logistics Services or its licensors. We grant you a limited, non-exclusive, non-transferable license to use the SaaS Platform solely for your internal business logistics operations during your active term.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">6. Cargo Claims &amp; Limitation of Liability</h2>
              <p>
                Physical transportation of cargo is performed by independent motor carriers subject to applicable federal law (including the Carmack Amendment where applicable) and the carrier&rsquo;s terms. Additional cargo insurance is available upon request prior to dispatch.
              </p>
              <p>
                To the maximum extent permitted by law, Assure Logistics provides the website and SaaS Platform &ldquo;as is&rdquo; and shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or loss of profits or data arising from your use of the Services. Our total aggregate liability for any claim relating to the SaaS Platform shall not exceed the fees paid by you to Assure Logistics in the twelve (12) months preceding the claim.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">7. Termination</h2>
              <p>
                You may cancel your subscription or stop using the Services at any time by contacting our team. We may suspend or terminate access if you materially breach these Terms or fail to pay amounts due.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">8. Governing Law</h2>
              <p>
                These Terms are governed by and construed in accordance with the laws of the Commonwealth of Kentucky, without regard to conflict-of-law principles. Any disputes arising under these Terms shall be resolved in the state or federal courts located in Madison County, Kentucky.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">9. Updates to These Terms</h2>
              <p>
                We may revise these Terms from time to time. Continued use of the Services after updated Terms are posted constitutes acceptance of the changes.
              </p>
            </div>

            <div className="rounded-xl border bg-muted/40 p-6 space-y-3">
              <h2 className="text-base font-bold text-foreground">10. Contact Information</h2>
              <p>Questions regarding these Terms and Conditions may be directed to:</p>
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
