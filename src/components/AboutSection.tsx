import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Experienced team of qualified accountants",
  "Affordable pricing for businesses of all sizes",
  "Accurate financial reporting & compliance",
  "Serving the UK, Ireland and the US",
  "Dedicated support for your business growth",
];

const AboutSection = () => {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 pt-24 pb-10">
      <div className="card-dark rounded-3xl p-8 md:p-12 flex flex-wrap gap-x-16 gap-y-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex-[1_1_420px] min-w-0"
        >
          <p className="eyebrow mb-3">About OQRA</p>
          <h2 className="h-section">Your trusted partner in financial management.</h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Our mission is simple: deliver accurate financial management, compliant payroll processing and dependable
            support, so businesses can focus on growth.
          </p>
        </motion.div>
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex-[1_1_340px] min-w-0 flex flex-col justify-center gap-4"
        >
          {highlights.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-copper-light flex-shrink-0" aria-hidden="true" />
              <span className="text-foreground/85">{item}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default AboutSection;
