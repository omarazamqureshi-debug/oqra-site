import { Check } from "lucide-react";
import MobileCtaBar from "@/components/MobileCtaBar";
import { BOOKING_URL } from "@/lib/utils";

const NAVY = "#030820";
const COPPER = "#C2703D";
const gridPattern = {
  backgroundColor: NAVY,
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
  backgroundSize: "28px 28px",
  backgroundPosition: "-1px -1px",
};

const stats = [
  { big: "£150", small: "Plans from, per month" },
  { big: "3", small: "Countries: UK, Ireland, US" },
  { big: "9", small: "Services under one roof" },
  { big: "MTD", small: "Making Tax Digital ready" },
];

const services = [
  { title: "Payroll & PAYE", body: "Accurate, compliant payroll with full PAYE management for your team." },
  { title: "VAT & bookkeeping", body: "VAT returns, Making Tax Digital compliance and day to day bookkeeping." },
  { title: "CIS contractor payroll", body: "Specialist CIS payroll for construction contractors and subcontractors." },
  { title: "Personal tax returns", body: "Self Assessment returns done with care and accuracy, every time." },
  { title: "Financial reporting", body: "Clear monthly reports, reconciliations and profitability analysis." },
  { title: "UK & Irish tax compliance", body: "Stay compliant with UK and Irish tax rules with expert guidance." },
  { title: "US tax & accounting", body: "Cross-border accounting, US tax compliance and sales tax." },
  { title: "E-commerce accounting", body: "Amazon, Shopify and online stores: inventory, VAT and profit." },
  { title: "Part-time CFO", body: "Strategic financial oversight for growing businesses." },
];

const who = [
  { title: "UK & Irish businesses", body: "Sole traders to limited companies: PAYE, VAT, Corporation Tax and Self Assessment." },
  { title: "US businesses", body: "Cross-border accounting, US tax compliance, bookkeeping and sales tax." },
  { title: "E-commerce sellers", body: "Amazon, Shopify and your own store, with multi-channel reconciliation." },
  { title: "Contractors (CIS)", body: "CIS payroll, subcontractor payments, CIS returns and IR35 guidance." },
  { title: "Freelancers", body: "Bookkeeping, Self Assessment and quarterly reviews as you grow." },
  { title: "Agencies", body: "Project accounting, payroll, cash flow forecasting and VAT." },
];

const steps = [
  { title: "Free 30 min call", body: "Tell us about your business and what is taking up your time." },
  { title: "We get you up to date", body: "Cloud accounting set up, and anything outstanding caught up." },
  { title: "Every month, handled", body: "Payroll, VAT and filings on time, with one account manager." },
];

const plans = [
  { name: "Sole Trader", price: "£150", features: ["Sole trader accounts", "Self Assessment tax return", "Quarterly bookkeeping reviews", "Dedicated account manager"] },
  { name: "Limited Company", price: "£200", popular: true, features: ["Confirmation statement", "Financial statements", "Corporation Tax return", "Monthly bookkeeping", "Monthly payroll", "Dedicated account manager"] },
  { name: "Ltd + VAT / E-commerce", price: "£250", features: ["Everything in Limited Company", "Quarterly VAT returns", "Multi-channel reconciliation", "International tax support", "US sales tax guidance", "Priority support"] },
];

const display = "font-display font-semibold tracking-[-0.025em]";
const btn = "inline-flex items-center justify-center min-h-[48px] px-6 rounded-[10px] font-semibold transition-colors";

const Logo = () => (
  <a href="#top" className="flex items-center gap-2.5 text-ink" aria-label="OQRA home">
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
      <rect width="30" height="30" rx="8" fill={COPPER} />
      <path d="M9 18l6-6 6 6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span className="font-display font-bold tracking-[0.2em]">OQRA</span>
  </a>
);

const Index = () => (
  <div className="bg-white text-ink">
    <header className="max-w-[1200px] mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">
      <Logo />
      <nav aria-label="Main" className="hidden md:flex gap-7 text-[15px]">
        <a href="#services" className="text-slate hover:text-ink">Services</a>
        <a href="#who" className="text-slate hover:text-ink">Who we help</a>
        <a href="#pricing" className="text-slate hover:text-ink">Pricing</a>
        <a href="#contact" className="text-slate hover:text-ink">Contact</a>
      </nav>
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${btn} min-h-[44px] px-5 text-[15px] text-white`} style={{ background: NAVY }}>
        Book a free call
      </a>
    </header>

    <main>
      <section id="top" className="max-w-[1200px] mx-auto px-6 pt-16 pb-16 md:pt-[72px]">
        <p className="text-sm font-semibold text-copper-dark mb-5">Payroll · Accounting · Tax for the UK, Ireland and the US</p>
        <h1 className={`${display} max-w-[980px] text-[clamp(48px,7.2vw,96px)] leading-[0.98] tracking-[-0.035em]`}>
          Your books, payroll and tax. Handled, every month.
        </h1>
        <div className="mt-10 flex flex-wrap gap-10 items-end justify-between">
          <p className="max-w-[520px] text-[19px] text-slate">
            Fixed monthly fees, fast replies and no judgement if you are behind. For sole traders, limited companies and online sellers.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${btn} text-white hover:opacity-90`} style={{ background: COPPER }}>
              Book a free 30 min call
            </a>
            <a href="#pricing" className={`${btn} border border-line-strong hover:border-ink`}>See pricing</a>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
          {stats.map((s) => (
            <div key={s.small} className="bg-white p-6">
              <p className={`${display} text-[30px] leading-tight`}>{s.big}</p>
              <p className="mt-1 text-sm text-slate">{s.small}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="bg-mist">
        <div className="max-w-[1200px] mx-auto px-6 py-24">
          <div className="flex flex-wrap justify-between items-end gap-6">
            <h2 className={`${display} max-w-[640px] text-[clamp(34px,4.4vw,52px)] leading-[1.05]`}>Everything your finance function needs.</h2>
            <p className="max-w-[380px] text-slate">One accountant across payroll, bookkeeping, VAT and tax, in the UK, Ireland and the US.</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <div key={s.title} className="bg-white border border-line rounded-2xl p-7">
                <p className="text-[13px] font-semibold text-copper-dark mb-4">{String(i + 1).padStart(2, "0")}</p>
                <h3 className={`${display} text-xl tracking-[-0.01em] mb-1.5`}>{s.title}</h3>
                <p className="text-[15px] text-slate">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="who" className="max-w-[1200px] mx-auto px-6 py-24">
        <h2 className={`${display} text-[clamp(34px,4.4vw,52px)] leading-[1.05]`}>Who we work with</h2>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 border-t border-line">
          {who.map((w) => (
            <div key={w.title} className="py-7 pr-7 border-b border-line">
              <h3 className={`${display} text-xl mb-1.5`}>{w.title}</h3>
              <p className="text-[15px] text-slate">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 pb-24">
        <div className="text-white rounded-3xl p-8 md:p-16" style={gridPattern}>
          <h2 className={`${display} text-[clamp(30px,3.8vw,44px)]`}>How it works</h2>
          <ol className="mt-10 grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <li key={s.title}>
                <p className={`${display} text-[56px] leading-none mb-3`} style={{ color: "#F2B48A" }}>0{i + 1}</p>
                <h3 className="font-body text-[19px] font-semibold mb-1.5">{s.title}</h3>
                <p style={{ color: "#D2DAF7" }}>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="bg-mist">
        <div className="max-w-[1200px] mx-auto px-6 py-24">
          <h2 className={`${display} text-[clamp(34px,4.4vw,52px)] leading-[1.05]`}>Simple monthly pricing</h2>
          <p className="mt-3 text-slate">Fixed fees. No hidden extras. Change plan as you grow.</p>
          <div className="mt-12 grid md:grid-cols-3 gap-4 items-stretch">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl p-8 flex flex-col border ${p.popular ? "text-white" : "bg-white border-line"}`}
                style={p.popular ? { ...gridPattern, borderColor: NAVY } : undefined}
              >
                <div className="flex items-center justify-between gap-3 min-h-[28px]">
                  <h3 className="font-body text-[17px] font-semibold">{p.name}</h3>
                  {p.popular && <span className="text-xs font-semibold text-white px-2.5 py-1 rounded-md" style={{ background: COPPER }}>Most popular</span>}
                </div>
                <p className="mt-5">
                  <span className={`${display} text-[56px] tracking-[-0.03em]`}>{p.price}</span>
                  <span style={{ color: p.popular ? "#D2DAF7" : undefined }} className={p.popular ? "" : "text-slate"}> / month</span>
                </p>
                <ul className="mt-6 mb-8 flex flex-col gap-2.5 flex-grow text-[15px]">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5 items-start">
                      <Check className="w-[18px] h-[18px] flex-shrink-0 mt-[3px]" style={{ color: COPPER }} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${btn} ${p.popular ? "text-white hover:opacity-90" : "border border-line-strong hover:border-ink"}`}
                  style={p.popular ? { background: COPPER } : undefined}
                >
                  Get started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-[1200px] mx-auto px-6 py-28 text-center">
        <h2 className={`${display} mx-auto max-w-[820px] text-[clamp(40px,5.6vw,72px)] leading-none tracking-[-0.035em]`}>
          Ready to stop worrying about deadlines?
        </h2>
        <p className="mt-5 mx-auto max-w-[520px] text-lg text-slate">
          Book a free 30 minute call. We will tell you exactly what you need and what it costs.
        </p>
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${btn} mt-8 px-8 text-white hover:opacity-90`} style={{ background: COPPER }}>
          Book a free call
        </a>
        <p className="mt-7 text-[15px] text-slate">
          <a href="mailto:omar@oqra.uk" className="text-copper-dark hover:underline">omar@oqra.uk</a> ·{" "}
          <a href="tel:+447735649173" className="text-copper-dark hover:underline">+44 7735 649173</a> · London, UK
        </p>
      </section>
    </main>

    <footer className="border-t border-line pb-20 md:pb-0">
      <div className="max-w-[1200px] mx-auto px-6 py-7 flex flex-wrap justify-between gap-3 text-sm text-slate">
        <span>© {new Date().getFullYear()} OQRA. Payroll &amp; Accounting.</span>
        <span className="flex flex-wrap gap-5">
          <a href="https://www.linkedin.com/company/110583454/" target="_blank" rel="noopener noreferrer" className="hover:text-ink">LinkedIn</a>
          <span>Serving the UK, Ireland and the US</span>
        </span>
      </div>
    </footer>

    <MobileCtaBar />
  </div>
);

export default Index;
