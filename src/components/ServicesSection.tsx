import { motion } from "framer-motion";

const services = [
  { title: "Payroll processing & PAYE", description: "Accurate, compliant payroll with full PAYE management for your team." },
  { title: "VAT & bookkeeping", description: "VAT returns, Making Tax Digital compliance and day to day bookkeeping." },
  { title: "CIS contractor payroll", description: "Specialist CIS payroll for construction contractors and subcontractors." },
  { title: "Personal tax returns", description: "Self Assessment returns handled with care and accuracy, every time." },
  { title: "Financial reporting", description: "Clear monthly reports, reconciliations and profitability analysis." },
  { title: "UK & Irish tax compliance", description: "Stay compliant with UK and Irish tax rules with expert guidance." },
  { title: "US tax & accounting", description: "Cross-border accounting, US tax compliance and sales tax management." },
  { title: "E-commerce accounting", description: "Amazon, Shopify and online stores: inventory, VAT and profitability." },
  { title: "Part-time CFO", description: "Strategic financial oversight for growing businesses. Your pocket CFO." },
];

const ServicesSection = () => {
  return (
    <section id="services" className="max-w-6xl mx-auto px-6 pt-24 pb-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="eyebrow mb-3">Our services</p>
        <h2 className="h-section">Everything your finance function needs.</h2>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Payroll, accounting and tax for businesses across the UK, Ireland and the US.
        </p>
      </motion.div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border rounded-3xl overflow-hidden">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="bg-background p-8 hover:bg-card transition-colors"
          >
            <p className="text-[13px] font-semibold text-copper-light mb-4">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="font-body text-[19px] font-semibold mb-2">{service.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
