import { motion } from "framer-motion";

const steps = [
  { title: "Book a free demo", body: "Tell us about your business, where it operates and what is taking up your time." },
  { title: "We get your books in order", body: "Behind on your books? No problem. We set you up on cloud accounting and catch up what is outstanding." },
  { title: "Every month, handled", body: "Payroll, VAT, filings and reports done on time, with a dedicated account manager you can reach." },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="max-w-6xl mx-auto px-6 pt-24 pb-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="eyebrow mb-3">How it works</p>
        <h2 className="h-section">Three steps, then it's off your plate.</h2>
      </motion.div>

      <ol className="mt-12 grid md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={`pt-6 border-t-2 ${i === 0 ? "border-copper" : "border-copper/25"}`}
          >
            <p className="font-display text-[44px] leading-none text-copper-light mb-3">{i + 1}</p>
            <h3 className="font-body text-[19px] font-semibold mb-2">{s.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{s.body}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
};

export default HowItWorksSection;
