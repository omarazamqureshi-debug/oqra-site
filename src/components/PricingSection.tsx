import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { BOOKING_URL } from "@/lib/utils";

const plans = [
  {
    name: "Sole Trader",
    price: "£150",
    features: ["Sole trader accounts", "Self Assessment tax return", "Quarterly bookkeeping reviews", "Dedicated account manager"],
  },
  {
    name: "Limited Company",
    price: "£200",
    popular: true,
    features: ["Confirmation statement", "Financial statements", "Corporation Tax return", "Monthly bookkeeping", "Monthly payroll", "Dedicated account manager"],
  },
  {
    name: "Ltd + VAT / E-commerce",
    price: "£250",
    features: ["Everything in Limited Company", "Quarterly VAT returns", "Multi-channel reconciliation", "International tax support", "US sales tax guidance", "Priority support"],
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="max-w-6xl mx-auto px-6 pt-24 pb-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="eyebrow mb-3">Pricing</p>
        <h2 className="h-section">Simple, fixed monthly fees.</h2>
        <p className="mt-4 text-lg text-muted-foreground">No hidden fees. Pick a package and change it as you grow.</p>
      </motion.div>

      <div className="mt-12 grid md:grid-cols-3 gap-4 items-stretch">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={`rounded-3xl p-8 flex flex-col border ${
              plan.popular ? "bg-[hsl(30_22%_9%)] border-copper" : "bg-card border-border"
            }`}
          >
            <div className="flex items-center justify-between gap-3 min-h-[30px]">
              <h3 className="font-body text-lg font-semibold">{plan.name}</h3>
              {plan.popular && (
                <span className="bg-copper text-accent-foreground text-xs font-semibold rounded-full px-3 py-1">Most popular</span>
              )}
            </div>
            <p className="mt-5 mb-1">
              <span className="font-display text-[64px] leading-none">{plan.price}</span>
              <span className="text-muted-foreground"> / month</span>
            </p>
            <ul className="mt-6 mb-8 flex flex-col gap-2.5 flex-grow">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-copper-light flex-shrink-0 mt-1" aria-hidden="true" />
                  <span className="text-foreground/85">{feature}</span>
                </li>
              ))}
            </ul>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`min-h-[48px] flex items-center justify-center rounded-full font-semibold transition-colors ${
                plan.popular
                  ? "bg-copper text-accent-foreground hover:bg-copper-light"
                  : "border border-[hsl(218_15%_24%)] text-foreground hover:border-copper/60"
              }`}
            >
              Get started
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PricingSection;
