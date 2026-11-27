import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { BOOKING_URL } from "@/lib/utils";

const monthly = [
  { label: "Payroll & PAYE", region: "UK · IE" },
  { label: "VAT returns (MTD)", region: "UK" },
  { label: "Bookkeeping & reconciliations", region: "All" },
  { label: "Corporation Tax & Self Assessment", region: "UK" },
  { label: "Sales tax", region: "US" },
];

const facts = [
  { strong: "UK · Ireland · US", rest: "under one accountant" },
  { strong: "From £150 a month", rest: "fixed fees, no hidden extras" },
  { strong: "Cloud first", rest: "Making Tax Digital ready" },
];

const HeroSection = () => {
  return (
    <>
      <section className="relative overflow-hidden pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--copper) / 0.55), transparent 65%)" }}
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-20 flex flex-wrap items-center gap-14">
          <div className="flex-[999_1_520px] min-w-0">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center text-[13px] tracking-[0.12em] uppercase text-copper-light border border-copper/30 rounded-full px-4 py-1.5 mb-7"
            >
              Payroll · Accounting · Tax for UK, Ireland &amp; US
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-normal text-foreground text-[clamp(3rem,7vw,5.5rem)] leading-[1.02] tracking-[-0.01em]"
            >
              We handle payroll and accounting. <em className="text-copper-light">You grow.</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-7 max-w-xl text-lg md:text-[19px] text-muted-foreground leading-relaxed"
            >
              Reliable accounting, payroll and tax for businesses and individuals across the UK, Ireland and the US,
              including e-commerce sellers. Fixed monthly fees, fast replies, no judgement.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex flex-wrap gap-3.5"
            >
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[48px] bg-copper text-accent-foreground px-7 rounded-full font-semibold hover:bg-copper-light transition-colors"
              >
                Book a free demo
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center min-h-[48px] border border-[hsl(218_15%_24%)] text-foreground px-7 rounded-full font-medium hover:border-copper/60 transition-colors"
              >
                See pricing
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex-[1_1_360px] min-w-0 card-dark rounded-3xl p-7"
          >
            <p className="text-[13px] tracking-[0.1em] uppercase text-muted-foreground mb-4">Handled for you each month</p>
            <ul className="flex flex-col gap-3">
              {monthly.map((m) => (
                <li key={m.label} className="flex items-center gap-3.5 bg-background border border-border rounded-2xl px-4 py-3.5">
                  <span className="w-6 h-6 rounded-full bg-copper/15 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-copper-light" aria-hidden="true" />
                  </span>
                  <span className="font-medium text-foreground">{m.label}</span>
                  <span className="ml-auto text-[13px] text-muted-foreground">{m.region}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section aria-label="At a glance" className="border-y border-border">
        <div className="max-w-6xl mx-auto px-6 py-7 flex flex-wrap justify-between gap-x-14 gap-y-4">
          {facts.map((f) => (
            <p key={f.strong} className="text-muted-foreground">
              <strong className="text-foreground font-semibold">{f.strong}</strong> {f.rest}
            </p>
          ))}
        </div>
      </section>
    </>
  );
};

export default HeroSection;
