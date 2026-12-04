import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Linkedin, Building2, LineChart, Landmark, Hammer, FileSpreadsheet, ShieldCheck, Users } from "lucide-react";
import MobileCtaBar from "@/components/MobileCtaBar";
import { BOOKING_URL } from "@/lib/utils";

const BLUE = "#1238F5";
const INK = "#0A0F2C";
const grid = (size: number, alpha = 0.07) => ({
  backgroundImage: `linear-gradient(rgba(255,255,255,${alpha}) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,${alpha}) 1px, transparent 1px)`,
  backgroundSize: `${size}px ${size}px`,
});

const software: { name: string; src?: string; w?: number; h?: number }[] = [
  { name: "Buildium", src: "/logos/buildium.png", w: 107, h: 34 },
  { name: "AppFolio", src: "/logos/appfolio.png", w: 109, h: 28 },
  { name: "QuickBooks", src: "/logos/quickbooks.png", w: 118, h: 30 },
  { name: "Xero", src: "/logos/xero.png", w: 86, h: 24 },
  { name: "Airtable", src: "/logos/airtable.png", w: 115, h: 24 },
  { name: "TaxAct", src: "/logos/taxact.png", w: 94, h: 20 },
  { name: "Mercury", src: "/logos/mercury.png", w: 112, h: 26 },
  { name: "Excel", src: "/logos/excel.png", w: 87, h: 36 },
  { name: "Google Sheets" },
];

const realEstate = [
  { icon: Building2, title: "Portfolio & entity accounting", body: "Books for every LLC and property, reconciled to the bank and to your property management software." },
  { icon: FileSpreadsheet, title: "Property manager reconciliations", body: "Buildium and AppFolio reports tied out to owner distributions, so you know what the PM collected and what actually reached your bank." },
  { icon: Hammer, title: "Acquisition, rehab & refinance", body: "Purchase and settlement statements booked correctly, rehab spend proven from the bank, and refinance proceeds allocated by property." },
  { icon: LineChart, title: "Property-level P&L and NOI", body: "Monthly accrual P&Ls per property and per entity, with rent, operating costs and debt service in the right place." },
  { icon: Landmark, title: "Investor & lender reporting", body: "Clean, consistent packs for investors and lenders: cash invested, equity, rent rolls and borrowing base support." },
  { icon: ShieldCheck, title: "Partnership & entity tax", body: "Year-end close and return-ready books for partnerships and LLCs, including rental schedules and depreciation." },
];

const services = [
  { title: "Fractional CFO", body: "Strategic finance for growing businesses and investors: cash flow, funding, KPIs and decisions backed by numbers you can trust." },
  { title: "Financial controller", body: "Month-end close, reconciliations, controls and reporting, run like an in-house finance function without the full-time cost." },
  { title: "Real estate accounting", body: "Rental portfolios across multiple LLCs: property manager reconciliations, rehab and refinance accounting, and property-level P&Ls." },
  { title: "Investor & lender reporting", body: "Investor statements, capital accounts and lender packs that reconcile to source, every time." },
  { title: "Bookkeeping & reconciliations", body: "Bank, card and software feeds reconciled monthly, so the books are always ready when you need them." },
  { title: "Payroll & PAYE", body: "Accurate, compliant payroll for your team in the UK and Ireland, including CIS for construction." },
  { title: "VAT & sales tax", body: "UK VAT returns under Making Tax Digital, and US sales tax for businesses selling across states." },
  { title: "Tax returns", body: "Corporation Tax, Self Assessment and US entity returns, prepared from clean, reconciled books." },
  { title: "E-commerce accounting", body: "Amazon, Shopify and online stores: multi-channel reconciliation, inventory, VAT and margins." },
];

const regions = [
  {
    name: "United States",
    short: "US",
    body: "Rental portfolios, LLCs and partnerships: property management software, rehab and refinance accounting, investor reporting and entity tax.",
    stats: [
      { big: "45.9M", label: "Renter-occupied homes in the US" },
      { big: "1 in 3", label: "US households rent their home" },
      { big: "22.7M", label: "Cost-burdened renter households, a record high" },
    ],
    bg: INK,
  },
  {
    name: "United Kingdom",
    short: "UK",
    body: "Limited companies, sole traders and landlords, with HMRC filings handled end to end: payroll, VAT, Corporation Tax and Self Assessment.",
    stats: [
      { big: "£90k", label: "VAT registration threshold, on a rolling 12 months" },
      { big: "864k", label: "Sole traders and landlords brought into Making Tax Digital from April 2026" },
      { big: "£20k", label: "MTD for Income Tax threshold from April 2028" },
    ],
    bg: BLUE,
  },
  {
    name: "Ireland",
    short: "Ireland",
    body: "Payroll, VAT and tax compliance for Irish and cross-border businesses, including property owners.",
    stats: [
      { big: "€42.5k", label: "VAT registration threshold for services" },
      { big: "€85k", label: "VAT registration threshold for goods" },
      { big: "Nil", label: "VAT threshold for property transactions" },
    ],
    bg: "#0B1F8F",
  },
];

const ourStats = [
  { big: "400+", label: "Rental properties accounted for" },
  { big: "18+", label: "LLCs and partnerships" },
  { big: "3", label: "Countries: UK, Ireland, US" },
  { big: "1", label: "Accountable point of contact" },
];

const guides = [
  {
    tag: "UK tax",
    title: "The VAT threshold is rolling, not annual",
    points: [
      "Registration is required once taxable turnover passes £90,000 in any rolling 12 months, checked at the end of every month.",
      "You then have 30 days to tell HMRC. If you expect to pass £90,000 in the next 30 days alone, you must register straight away.",
      "Registering late can mean paying VAT you never charged your customers.",
    ],
  },
  {
    tag: "Real estate",
    title: "Rehab: capitalise it or expense it?",
    points: [
      "Work that improves, extends the life of or adapts a property is generally capitalised and depreciated.",
      "Routine repairs that keep a property in working order are generally expensed in the year.",
      "Getting the split right changes both your taxable profit and the value investors and lenders see.",
    ],
  },
  {
    tag: "Refinance",
    title: "What lenders ask for before a refinance",
    points: [
      "A current rent roll and a trailing twelve month P&L for each property.",
      "Debt service coverage: net operating income divided by annual debt service.",
      "Proof of rehab spend and the original settlement statements, tied to the bank.",
    ],
  },
  {
    tag: "Affordable housing",
    title: "Reconcile the two halves of every Section 8 rent",
    points: [
      "Rent arrives in two parts: the housing authority's payment and the tenant's own portion.",
      "Reconcile each one monthly against the lease and the payment schedule.",
      "Track abatements and rent changes promptly, so arrears are caught before they grow.",
    ],
  },
];

const LINKEDIN_URL = "https://www.linkedin.com/company/110583454/";

const news = [
  {
    tag: "UK · Autumn Budget 2026",
    date: "10/28/2026",
    big: "Up to 49%",
    title: "Landlord tax rates rise again from April 2027",
    body: "A further two point rise on property income takes the basic, higher and additional rates to 24%, 44% and 49%.",
    url: "https://www.mortgagesolutions.co.uk/mortgage-news/2026/10/28/autumn-budget-2026-chancellor-delivers-landlords-an-underhand-blow-with-doubled-tax-rate/",
    bg: BLUE,
  },
  {
    tag: "UK · Making Tax Digital",
    date: "04/06/2026",
    big: "£50k → £30k",
    title: "MTD for Income Tax is live, and widens in April 2027",
    body: "Sole traders and landlords over £50,000 now file quarterly. The threshold drops to £30,000 from April 2027 and £20,000 from April 2028.",
    url: "https://www.gov.uk/government/collections/making-tax-digital-for-income-tax",
    bg: INK,
  },
  {
    tag: "Ireland · Budget 2027",
    date: "10/06/2026",
    big: "33% → 31%",
    title: "Capital gains tax cut to 31% from 10/07/2026",
    body: "The standard CGT rate falls to 31%. Disposals of development land stay at 33%. Rent-a-room relief rises to €16,000.",
    url: "https://kpmg.com/ie/en/insights/tax/budget-2027/headlines.html",
    bg: "#0B1F8F",
  },
  {
    tag: "US · Real estate tax",
    date: "07/04/2025",
    big: "100%",
    title: "Bonus depreciation is back, permanently",
    body: "Qualifying property acquired and placed in service after 01/19/2025 can be expensed in full in year one. Cost segregation matters again.",
    url: "https://www.rsmus.com/insights/services/business-tax/obbba-tax-real-estate-construction",
    bg: "#2A1FB8",
  },
  {
    tag: "From OQRA",
    date: "LinkedIn",
    big: "Follow",
    title: "Get these updates first on LinkedIn",
    body: "Short, practical takes on UK, Ireland and US tax changes for landlords, investors and growing businesses.",
    url: LINKEDIN_URL,
    bg: "#121A3D",
  },
];

const steps = [
  { title: "Free 30 min call", body: "Tell us about your portfolio or business, your entities and what is not working today." },
  { title: "Scope and catch up", body: "We agree the scope, connect to your software and bring the books up to date." },
  { title: "Every month, closed", body: "Reconciled books, reports and filings on schedule, with one person accountable." },
];

const engagements = [
  { icon: FileSpreadsheet, title: "Bookkeeping & reconciliations", body: "Monthly books and reconciliations across your entities and software." },
  { icon: Users, title: "Financial controller", body: "Close, controls, property-level reporting and investor packs.", featured: true },
  { icon: LineChart, title: "Fractional CFO", body: "Strategy, cash flow, funding and refinance planning." },
];

const Wordmark = ({ size = 22, color = INK, dot = BLUE }: { size?: number; color?: string; dot?: string }) => (
  <span className="inline-flex items-baseline font-extrabold leading-none" style={{ fontSize: size, letterSpacing: "0.01em", color }}>
    OQRA
    <span aria-hidden="true" className="inline-block rounded-full" style={{ width: size * 0.3, height: size * 0.3, marginLeft: size * 0.1, background: dot, transition: "background 300ms" }} />
  </span>
);

const Pill = ({ children }: { children: React.ReactNode }) => (
  <p className="inline-block mb-4 rounded-full px-3.5 py-1 text-[13px] font-semibold" style={{ background: "#EAEEFF", color: BLUE }}>{children}</p>
);

const ArrowBtn = ({ label, big = false }: { label: string; big?: boolean }) => (
  <a
    href={BOOKING_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-3 bg-white font-semibold rounded-full pl-6 pr-1.5 ${big ? "min-h-[52px]" : "min-h-[48px]"} hover:shadow-lg transition-shadow`}
    style={{ color: INK }}
  >
    {label}
    <span className={`${big ? "w-10 h-10" : "w-9 h-9"} rounded-full flex items-center justify-center`} style={{ background: BLUE }}>
      <ArrowUpRight className="w-4 h-4 text-white" aria-hidden="true" />
    </span>
  </a>
);

const Index = () => {
  const [svc, setSvc] = useState(0);
  const [region, setRegion] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const newsRef = useRef<HTMLDivElement>(null);
  const cur = services[svc];

  return (
    <div className="bg-white p-3" style={{ color: INK }}>
      {/* HERO */}
      <section id="top" className="rounded-[28px] text-white overflow-hidden pt-5 px-5 min-h-[calc(100svh-24px)] flex flex-col" style={{ backgroundColor: BLUE, ...grid(64) }}>
        <div className="h-[60px]" aria-hidden="true" />
        <div className="fixed top-5 inset-x-0 z-50 px-5 pointer-events-none">
        <header className={`pointer-events-auto max-w-[1400px] mx-auto rounded-full border border-white/20 py-2 pr-2 pl-5 sm:pl-6 flex items-center justify-between gap-2 sm:gap-3 transition-all duration-300 ${scrolled ? "bg-white/75 backdrop-blur-xl border-white/70 shadow-[0_8px_32px_rgba(10,15,44,0.12)]" : "bg-white/[0.04] backdrop-blur-md"}`}>
          <a href="#top" className="flex items-center min-h-[44px]" aria-label="OQRA Accountants home">
            <Wordmark color={scrolled ? INK : "#FFFFFF"} dot={scrolled ? BLUE : INK} />
            <span className="ml-1.5 sm:ml-2 text-[10px] min-[400px]:text-[11px] sm:text-[13px] font-semibold tracking-[0.04em] sm:tracking-[0.08em] uppercase transition-colors duration-300" style={{ color: scrolled ? "#5A6080" : "#C8D2FF" }}>Accountants</span>
          </a>
          <nav aria-label="Main" className={`hidden md:flex gap-8 text-sm font-medium transition-colors duration-300 ${scrolled ? "text-[#2A3157] [&_a:hover]:text-[#1238F5]" : "text-white/90 [&_a:hover]:text-white"}`}>
            <a href="#real-estate">Real estate</a>
            <a href="#services">Services</a>
            <a href="#insights">Insights</a>
            <a href="#news">News</a>
            <a href="#engage">Work with us</a>
          </nav>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] px-4 sm:px-5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-300" style={scrolled ? { background: BLUE, color: "#FFFFFF" } : { background: "#FFFFFF", color: BLUE }}>
            Book a<span className="hidden sm:inline">&nbsp;free</span>&nbsp;call
          </a>
        </header>
        </div>

        <div className="w-full my-auto px-1 sm:px-[clamp(8px,5vw,120px)] pt-14 pb-14 md:pt-16 flex flex-wrap gap-10 items-end justify-between">
          <div className="flex-[999_1_560px] min-w-0">
            <div className="flex flex-wrap gap-2 mb-7">
              {["UK, Ireland & US accountants", "Real estate", "Accounts, payroll & tax", "Financial controller", "Fractional CFO"].map((t, i) => (
                <span key={t} className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium border" style={{ background: "rgba(255,255,255,0.14)", borderColor: "rgba(255,255,255,0.28)" }}>
                  {i === 0 && <span className="w-[7px] h-[7px] rounded-full" style={{ background: "#7CF3C4" }} />}
                  {t}
                </span>
              ))}
            </div>
            <h1 className="font-bold text-[clamp(44px,6.4vw,104px)] leading-none tracking-[-0.045em] max-w-[1050px]">
              Financial control for real estate investors <span className="font-normal" style={{ color: "#B9C6FF" }}>and growing businesses.</span>
            </h1>
          </div>
          <div className="flex-[1_1_300px] min-w-0 max-w-[420px]">
            <p className="text-[17px]" style={{ color: "#DDE3FF" }}>
              Books, reconciliations and reporting for rental portfolios and the businesses behind them, across the UK, Ireland and the US.
              <strong className="text-white font-bold"> The finance function you need, without the full-time hire.</strong>
            </p>
            <div className="mt-6"><ArrowBtn label="Book a free 30 min call" /></div>
          </div>
        </div>

        {/* SOFTWARE MARQUEE */}
        <div className="-mx-5 border-t py-6 overflow-hidden" style={{ borderColor: "rgba(255,255,255,0.18)" }}>
          <p className="text-center text-xs font-semibold tracking-[0.12em] uppercase mb-4" style={{ color: "#B9C6FF" }}>Working inside the software you already use</p>
          <div className="relative overflow-hidden" aria-label={`Software: ${software.map((s) => s.name).join(", ")}`}>
            <div className="marquee-track flex w-max items-center gap-16 pr-16" aria-hidden="true">
              {[...software, ...software].map((s, i) =>
                s.src ? (
                  <span key={i} className="shrink-0 block" style={{ width: s.w, height: s.h, backgroundColor: "#DDE3FF", WebkitMaskImage: `url(${s.src})`, maskImage: `url(${s.src})`, WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center" }} />
                ) : (
                  <span key={i} className="text-[22px] font-bold tracking-[-0.02em] whitespace-nowrap" style={{ color: "#DDE3FF" }}>{s.name}</span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* OUR STATS */}
      <section className="w-full px-5 sm:px-[clamp(20px,calc(5vw+20px),152px)] pt-24 pb-6">
        <p className="text-center text-[clamp(22px,2.6vw,32px)] leading-snug tracking-[-0.03em] mb-12" style={{ color: "#6A7096" }}>
          Hands-on experience <span className="font-extrabold" style={{ color: BLUE }}>from purchase and rehab to refinance</span>.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y" style={{ borderColor: "#E6E9F2" }}>
          {ourStats.map((st, i) => (
            <div key={st.label} className={`py-9 px-6 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`} style={{ borderColor: "#E6E9F2" }}>
              <p className="text-[clamp(48px,6vw,80px)] font-extrabold leading-none tracking-[-0.05em]" style={{ color: i === 0 ? BLUE : INK }}>{st.big}</p>
              <p className="mt-3 text-[15px] font-medium" style={{ color: "#4A5070" }}>{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REAL ESTATE */}
      <section id="real-estate" className="w-full px-5 sm:px-[clamp(20px,calc(5vw+20px),152px)] pt-20 pb-10">
        <div className="text-center">
          <Pill>Real estate accounting</Pill>
          <h2 className="text-[clamp(34px,4.4vw,56px)] leading-[1.08] tracking-[-0.04em]"><strong className="font-extrabold">Built for</strong> rental portfolios</h2>
          <p className="mt-4 mx-auto max-w-[620px]" style={{ color: "#5A6080" }}>
            Single-family and multifamily portfolios held across multiple LLCs, run through property managers. We keep every entity, property and dollar accounted for.
          </p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {realEstate.map((r) => (
            <div key={r.title} className="rounded-3xl p-7" style={{ background: "#F4F6FC" }}>
              <span className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: "#EAEEFF" }}>
                <r.icon className="w-5 h-5" style={{ color: BLUE }} aria-hidden="true" />
              </span>
              <h3 className="text-[19px] font-bold tracking-[-0.01em] mb-1.5">{r.title}</h3>
              <p className="text-[15px]" style={{ color: "#4A5070" }}>{r.body}</p>
            </div>
          ))}
        </div>

        {/* AFFORDABLE HOUSING CALLOUT */}
        <div className="mt-3 rounded-3xl text-white p-8 md:p-12 flex flex-wrap gap-8 items-center justify-between" style={{ backgroundColor: INK, ...grid(40, 0.06) }}>
          <div className="flex-[999_1_480px] min-w-0">
            <p className="text-sm font-semibold mb-3" style={{ color: "#B9C6FF" }}>Affordable housing</p>
            <h3 className="text-[clamp(26px,3vw,38px)] font-bold tracking-[-0.03em] leading-tight">Section 8 and affordable portfolios, reconciled properly.</h3>
            <p className="mt-3 max-w-[620px]" style={{ color: "#C8D2FF" }}>
              Housing authority payments and tenant portions tracked separately, rent changes and abatements followed up, and property managers held to account for what they collect.
            </p>
          </div>
          <div className="flex-[1_1_240px] min-w-0 flex md:justify-end"><ArrowBtn label="Talk to us" /></div>
        </div>
      </section>

      {/* SERVICES ACCORDION */}
      <section id="services" className="w-full px-5 sm:px-[clamp(20px,calc(5vw+20px),152px)] pt-24 pb-10">
        <div className="text-center">
          <Pill>Services</Pill>
          <h2 className="text-[clamp(34px,4.4vw,56px)] leading-[1.08] tracking-[-0.04em]"><strong className="font-extrabold">Everything</strong> your finance function needs</h2>
        </div>
        <div className="mt-14 flex flex-wrap gap-6 items-stretch">
          <div className="flex-[1_1_420px] min-w-0 rounded-3xl text-white p-9 flex flex-col justify-between min-h-[380px]" style={{ backgroundColor: BLUE, ...grid(40) }}>
            <div>
              <p className="text-sm font-semibold mb-4" style={{ color: "#B9C6FF" }}>{String(svc + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</p>
              <h3 className="text-[34px] font-bold tracking-[-0.03em] leading-[1.1] mb-3">{cur.title}</h3>
              <p className="text-[17px]" style={{ color: "#DDE3FF" }}>{cur.body}</p>
            </div>
            <div className="mt-7"><ArrowBtn label="Talk to us" /></div>
          </div>
          <div className="flex-[1_1_420px] min-w-0 flex flex-col">
            {services.map((s, i) => {
              const on = i === svc;
              return (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setSvc(i)}
                  aria-pressed={on}
                  className="flex justify-between items-center gap-3 w-full min-h-[56px] px-1 border-b text-left text-lg"
                  style={{ borderColor: "#E6E9F2", fontWeight: on ? 700 : 500, color: on ? BLUE : INK }}
                >
                  <span className="inline-flex items-center gap-3.5">
                    <span className="w-[34px] h-[34px] rounded-[10px] inline-flex items-center justify-center text-[13px] font-bold" style={on ? { background: BLUE, color: "#fff" } : { background: "#EAEEFF", color: BLUE }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.title}
                  </span>
                  <span aria-hidden="true" className="text-[22px] font-normal" style={{ color: BLUE }}>{on ? "−" : "+"}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* COVERAGE */}
      <section id="coverage" className="w-full px-5 sm:px-[clamp(20px,calc(5vw+20px),152px)] pt-24 pb-10">
        <div className="text-center">
          <Pill>Coverage</Pill>
          <h2 className="text-[clamp(34px,4.4vw,56px)] leading-[1.08] tracking-[-0.04em]"><strong className="font-extrabold">Local expertise</strong> in three markets</h2>
          <p className="mt-4 mx-auto max-w-[600px]" style={{ color: "#5A6080" }}>UK, Irish and US accountants under one roof, for every service on this page.</p>
        </div>
        <div className="mt-12 flex flex-col lg:flex-row gap-3 lg:h-[560px]">
          {regions.map((r, i) => {
            const open = i === region;
            return (
              <div
                key={r.name}
                onMouseEnter={() => setRegion(i)}
                className={`relative rounded-[28px] overflow-hidden text-white transition-[flex-grow] duration-500 ease-out ${open ? "lg:flex-[3.2]" : "lg:flex-1"}`}
                style={{ backgroundColor: r.bg, ...grid(40, 0.07) }}
              >
                <button
                  type="button"
                  onClick={() => setRegion(i)}
                  aria-expanded={open}
                  className="absolute inset-0 w-full h-full lg:block hidden"
                  aria-label={`Show ${r.name}`}
                />
                <div className={`relative h-full flex flex-col justify-end p-8 md:p-10 ${open ? "" : "lg:pointer-events-none"}`}>
                  <h3 className="text-[clamp(34px,3.4vw,48px)] font-bold tracking-[-0.04em] leading-none">
                    <span className={open ? "" : "lg:hidden"}>{r.name}</span>
                    {!open && <span className="hidden lg:inline">{r.short}</span>}
                  </h3>
                  <div className={`${open ? "lg:opacity-100 lg:max-h-[600px]" : "lg:opacity-0 lg:max-h-0"} transition-all duration-500 overflow-hidden`}>
                    <p className="mt-4 max-w-[520px] text-[16px]" style={{ color: "#DDE3FF" }}>{r.body}</p>
                    <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-[720px]">
                      {r.stats.map((st) => (
                        <div key={st.label} className="rounded-2xl p-5 min-h-[104px] sm:min-h-[150px] flex flex-col justify-between backdrop-blur-sm" style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.22)" }}>
                          <p className="text-[34px] font-semibold tracking-[-0.04em] leading-none">{st.big}</p>
                          <p className="mt-6 text-[13px] font-medium leading-snug" style={{ color: "#E4E9FF" }}>{st.label}</p>
                        </div>
                      ))}
                    </div>
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="relative z-10 mt-7 inline-flex items-center gap-2.5 font-semibold text-white">
                      Talk to us about {r.name === "United States" ? "the US" : r.name === "United Kingdom" ? "the UK" : "Ireland"}
                      <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center"><ArrowUpRight className="w-4 h-4" style={{ color: BLUE }} aria-hidden="true" /></span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs" style={{ color: "#7A809E" }}>
          Sources: U.S. Census Bureau Housing Vacancy Survey, Q4 2025; Congressional Research Service; Harvard Joint Center for Housing Studies, 2024 data; HMRC and GOV.UK; Irish Revenue and EU SME VAT rules. Figures as published at the time of writing.
        </p>
      </section>

      {/* INSIGHTS */}
      <section id="insights" className="w-full px-5 sm:px-[clamp(20px,calc(5vw+20px),152px)] pt-24 pb-10">
        <div className="flex flex-wrap justify-between items-end gap-6">
          <div>
            <Pill>Insights</Pill>
            <h2 className="text-[clamp(34px,4.4vw,56px)] leading-[1.08] tracking-[-0.04em]"><strong className="font-extrabold">Worth knowing</strong> before it costs you</h2>
          </div>
          <p className="max-w-[380px]" style={{ color: "#5A6080" }}>Short, practical notes from the work we do every month. General guidance only; speak to us about your situation.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-3">
          {guides.map((g) => (
            <article key={g.title} className="rounded-3xl p-8 border" style={{ borderColor: "#E6E9F2" }}>
              <p className="text-[13px] font-semibold mb-3" style={{ color: BLUE }}>{g.tag}</p>
              <h3 className="text-[24px] font-bold tracking-[-0.025em] leading-tight mb-5">{g.title}</h3>
              <ol className="flex flex-col gap-3">
                {g.points.map((p, i) => (
                  <li key={i} className="flex gap-3 text-[15px]" style={{ color: "#3A4166" }}>
                    <span className="flex-shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center mt-0.5" style={{ background: "#EAEEFF", color: BLUE }}>{i + 1}</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>

      {/* NEWS */}
      <section id="news" className="pt-24 pb-10">
        <div className="w-full px-5 sm:px-[clamp(20px,calc(5vw+20px),152px)] flex flex-wrap justify-between items-end gap-6">
          <h2 className="text-[clamp(34px,4.4vw,56px)] leading-[1.05] tracking-[-0.04em]"><strong className="font-extrabold">Latest news</strong><br />&amp; updates</h2>
          <p className="max-w-[420px]" style={{ color: "#5A6080" }}>Tax and accounting changes that matter to landlords, investors and growing businesses in the UK, Ireland and the US.</p>
          <div className="flex items-center gap-3">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-full font-semibold text-white whitespace-nowrap" style={{ background: BLUE }}>
              <Linkedin className="w-4 h-4" aria-hidden="true" /> <span className="hidden sm:inline">Follow on</span> LinkedIn
            </a>
            <button type="button" aria-label="Previous news" onClick={() => newsRef.current?.scrollBy({ left: -420, behavior: "smooth" })} className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-[#EAEEFF]" style={{ borderColor: "#D6DBEA" }}>
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next news" onClick={() => newsRef.current?.scrollBy({ left: 420, behavior: "smooth" })} className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-[#EAEEFF]" style={{ borderColor: "#D6DBEA" }}>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div ref={newsRef} className="mt-12 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ paddingInline: "clamp(20px, calc(5vw + 20px), 152px)", scrollPaddingInline: "clamp(20px, calc(5vw + 20px), 152px)" }}>
          {news.map((n) => (
            <a key={n.title} href={n.url} target="_blank" rel="noopener noreferrer" className="group snap-start shrink-0 w-[300px] sm:w-[380px]">
              <div className="relative rounded-[28px] h-[400px] sm:h-[460px] overflow-hidden text-white p-8 flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-1" style={{ backgroundColor: n.bg, ...grid(40, 0.08) }}>
                <div className="flex justify-between items-start gap-3 text-[13px] font-semibold" style={{ color: "#C8D2FF" }}>
                  <span>{n.tag}</span>
                  <span>{n.date}</span>
                </div>
                <p className="text-[clamp(44px,5vw,60px)] font-extrabold tracking-[-0.05em] leading-none">{n.big}</p>
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span className="text-[17px] font-extrabold tracking-[0.01em]">OQRA</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span style={{ color: "#C8D2FF" }}>{n.tag.startsWith("From") ? "Insight" : "Update"}</span>
                </div>
              </div>
              <h3 className="mt-5 text-[19px] font-bold tracking-[-0.015em] leading-snug group-hover:text-[#1238F5]">{n.title}</h3>
              <p className="mt-1.5 text-[15px]" style={{ color: "#5A6080" }}>{n.body}</p>
              <span className="mt-3 inline-flex items-center gap-2 font-semibold" style={{ color: BLUE }}>
                {n.tag.startsWith("From") ? "Read on LinkedIn" : "Read more"}
                <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: BLUE }}><ArrowUpRight className="w-3.5 h-3.5 text-white" aria-hidden="true" /></span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="w-full px-5 sm:px-[clamp(20px,calc(5vw+20px),152px)] pt-24 pb-10">
        <div className="text-center">
          <Pill>How it works</Pill>
          <h2 className="text-[clamp(34px,4.4vw,56px)] leading-[1.08] tracking-[-0.04em]"><strong className="font-extrabold">Three steps</strong> to clean numbers</h2>
        </div>
        <ol className="mt-12 grid md:grid-cols-3 gap-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-3xl p-8" style={{ background: "#F4F6FC" }}>
              <p className="text-[48px] font-extrabold tracking-[-0.05em] leading-none mb-4" style={{ color: BLUE }}>0{i + 1}</p>
              <h3 className="text-[19px] font-bold mb-1.5">{s.title}</h3>
              <p className="text-[15px]" style={{ color: "#4A5070" }}>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ENGAGEMENT / AFFORDABILITY */}
      <section id="engage" className="w-full px-5 sm:px-[clamp(20px,calc(5vw+20px),152px)] pt-24 pb-10">
        <div className="text-center">
          <Pill>Work with us</Pill>
          <h2 className="text-[clamp(34px,4.4vw,56px)] leading-[1.08] tracking-[-0.04em]"><strong className="font-extrabold">Affordable,</strong> and scoped to your portfolio</h2>
          <p className="mt-4 mx-auto max-w-[620px]" style={{ color: "#5A6080" }}>
            No one-size packages. We price each engagement on your entities, properties and the work involved, so you pay for what you actually need, and a fraction of a full-time finance hire.
          </p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-3 items-stretch">
          {engagements.map((e) => (
            <div
              key={e.title}
              className="rounded-3xl p-8 flex flex-col"
              style={e.featured ? { backgroundColor: BLUE, ...grid(40), color: "#fff" } : { background: "#F4F6FC" }}
            >
              <span className="w-11 h-11 rounded-xl flex items-center justify-center mb-6" style={{ background: e.featured ? "rgba(255,255,255,0.15)" : "#EAEEFF" }}>
                <e.icon className="w-5 h-5" style={{ color: e.featured ? "#fff" : BLUE }} aria-hidden="true" />
              </span>
              <h3 className="text-[22px] font-bold tracking-[-0.02em] mb-2">{e.title}</h3>
              <p className="flex-grow text-[15px] mb-7" style={{ color: e.featured ? "#DDE3FF" : "#4A5070" }}>{e.body}</p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[50px] rounded-full flex items-center justify-center font-bold"
                style={e.featured ? { background: "#fff", color: BLUE } : { background: BLUE, color: "#fff" }}
              >
                Get a quote
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="pt-24">
        <div className="rounded-[28px] text-white text-center px-6 py-[clamp(48px,7vw,96px)]" style={{ backgroundColor: BLUE, ...grid(64) }}>
          <h2 className="mx-auto max-w-[860px] text-[clamp(38px,5.4vw,74px)] leading-[1.02] tracking-[-0.045em]">
            Get a <strong className="font-extrabold">head start</strong> on your numbers
          </h2>
          <p className="mt-5 mx-auto max-w-[540px] text-lg" style={{ color: "#DDE3FF" }}>
            A free 30 minute call. Tell us about your portfolio or business and we will tell you what you need.
          </p>
          <div className="mt-8"><ArrowBtn label="Book a free call" big /></div>
          <p className="mt-7 text-[15px]" style={{ color: "#DDE3FF" }}>
            <a href="mailto:omar@oqra.uk" className="text-white hover:underline">omar@oqra.uk</a> ·{" "}
            <a href="tel:+447735649173" className="text-white hover:underline">+44 7735 649173</a> · London, UK
          </p>
        </div>
        <footer className="pt-6 pb-20 md:pb-3 px-3 flex flex-wrap justify-between gap-3 text-sm" style={{ color: "#5A6080" }}>
          <span className="inline-flex items-center gap-3"><Wordmark size={18} /> © {new Date().getFullYear()} OQRA Accountants. Accounting, financial control &amp; fractional CFO.</span>
          <span className="flex gap-5">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="OQRA Accountants on LinkedIn" className="inline-flex items-center gap-1.5 hover:text-[#1238F5]"><Linkedin className="w-4 h-4" aria-hidden="true" /> LinkedIn</a>
            <span>UK · Ireland · US</span>
          </span>
        </footer>
      </section>

      <MobileCtaBar />
    </div>
  );
};

export default Index;
