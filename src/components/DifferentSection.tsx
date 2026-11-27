import { motion } from "framer-motion";
import { Zap, Heart, Shield, Clock, Sparkles, Globe } from "lucide-react";

const values = [
  { icon: Heart, title: "Proactive & personal", description: "We don't just crunch numbers. We build relationships and anticipate your needs before you ask." },
  { icon: Zap, title: "Highly responsive", description: "No more chasing your accountant. Quick replies and clear updates at every stage." },
  { icon: Shield, title: "Peace of mind", description: "Finances, payroll and tax handled by people who genuinely care about getting it right." },
  { icon: Sparkles, title: "Technology led", description: "Modern cloud accounting tools for faster, more accurate and transparent results." },
  { icon: Clock, title: "No judgement", description: "Behind on your books? No problem. We meet you where you are and get things in order." },
  { icon: Globe, title: "Global reach", description: "One accountant for the UK, Ireland and the US, wherever your business operates." },
];

const DifferentSection = () => {
  return (
    <section id="different" className="max-w-6xl mx-auto px-6 pt-28 pb-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="eyebrow mb-3">How we're different</p>
        <h2 className="h-section max-w-3xl">Your accountant should make life easier, not harder.</h2>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Our philosophy is simple: make accounting simple. A true accountant handles the complexity so you can focus on growing your business.
        </p>
      </motion.div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {values.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="card-dark p-7 hover:border-copper/40 transition-colors"
          >
            <item.icon className="w-6 h-6 text-copper-light mb-5" aria-hidden="true" />
            <h3 className="font-body text-lg font-semibold mb-2">{item.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default DifferentSection;
