import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const clientTypes = [
  {
    id: "uk", label: "UK & Ireland", title: "UK & Irish businesses",
    description: "From sole traders to limited companies, we handle PAYE, VAT, Corporation Tax and Self Assessment for businesses across the UK and Ireland.",
    features: ["PAYE & payroll", "VAT returns", "Corporation Tax", "Self Assessment", "CIS returns"],
  },
  {
    id: "us", label: "US clients", title: "US businesses",
    description: "Expanding into the US or already operating there? We provide cross-border accounting, US tax compliance and bookkeeping for American businesses.",
    features: ["US tax compliance", "Cross-border accounting", "Bookkeeping", "Sales tax", "Financial reporting"],
  },
  {
    id: "ecommerce", label: "E-commerce", title: "E-commerce & online sellers",
    description: "Whether you sell on Amazon, Shopify or your own store, we manage multi-channel accounting, inventory reconciliation and international VAT and sales tax.",
    features: ["Multi-channel accounting", "Inventory reconciliation", "International VAT", "Platform integrations", "Profitability analysis"],
  },
  {
    id: "contractors", label: "Contractors", title: "CIS & contractors",
    description: "Specialist payroll and tax services for construction industry contractors and subcontractors under CIS.",
    features: ["CIS payroll", "Subcontractor payments", "CIS returns", "Tax planning", "IR35 guidance"],
  },
  {
    id: "freelancers", label: "Freelancers", title: "Freelancers & sole traders",
    description: "Starting out or scaling up, we support freelancers with bookkeeping, tax returns and financial guidance as the business grows.",
    features: ["Self Assessment", "Expense tracking", "Quarterly reviews", "Growth planning", "Making Tax Digital"],
  },
  {
    id: "agencies", label: "Agencies", title: "Agencies & creative businesses",
    description: "Marketing, design, development or video, we provide the accounting backbone so you can focus on your craft.",
    features: ["Project accounting", "Payroll management", "Cash flow forecasting", "VAT returns", "Financial statements"],
  },
];

const WhoWeHelpSection = () => {
  const [active, setActive] = useState("uk");
  const activeClient = clientTypes.find((c) => c.id === active)!;

  return (
    <section id="who-we-help" className="max-w-6xl mx-auto px-6 pt-24 pb-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="eyebrow mb-3">Who we help</p>
        <h2 className="h-section">Built for businesses like yours.</h2>
      </motion.div>

      <div role="tablist" aria-label="Client type" className="mt-9 flex flex-wrap gap-2.5">
        {clientTypes.map((type) => {
          const selected = active === type.id;
          return (
            <button
              key={type.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(type.id)}
              className={`min-h-[44px] px-5 rounded-full text-[15px] font-medium border transition-colors ${
                selected
                  ? "bg-foreground text-background border-foreground"
                  : "bg-transparent text-foreground/85 border-[hsl(218_15%_24%)] hover:border-copper/50"
              }`}
            >
              {type.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          role="tabpanel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-5 card-dark rounded-3xl p-8 md:p-10 flex flex-wrap gap-x-14 gap-y-8"
        >
          <div className="flex-[1_1_380px] min-w-0">
            <h3 className="font-display font-normal text-3xl md:text-[34px] leading-tight mb-3">{activeClient.title}</h3>
            <p className="text-muted-foreground text-[17px] leading-relaxed">{activeClient.description}</p>
          </div>
          <div className="flex-[1_1_380px] min-w-0 flex flex-wrap content-start gap-2.5">
            {activeClient.features.map((feature) => (
              <span key={feature} className="border border-[hsl(218_15%_24%)] rounded-full px-4 py-2.5 text-[15px]">
                {feature}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default WhoWeHelpSection;
