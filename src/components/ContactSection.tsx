import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { BOOKING_URL } from "@/lib/utils";

const ContactSection = () => {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 pt-24 pb-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-copper text-background rounded-[2rem] p-9 md:p-16 flex flex-wrap items-end justify-between gap-10"
      >
        <div className="flex-[999_1_480px] min-w-0">
          <h2 className="font-display font-normal text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02]">Ready to simplify your finances?</h2>
          <p className="mt-5 max-w-xl text-lg text-[hsl(25_40%_12%)]">
            Book a free demo and see how OQRA handles your payroll and accounting, so you can focus on what matters most.
          </p>
        </div>
        <div className="flex-[1_1_300px] min-w-0 flex flex-col gap-3">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[52px] inline-flex items-center justify-center gap-2 bg-background text-foreground font-semibold rounded-full px-7 hover:bg-card transition-colors"
          >
            Book a free demo
            <ArrowRight className="w-4 h-4" />
          </a>
          <a href="mailto:omar@oqra.uk" className="inline-flex items-center justify-center gap-2 font-medium py-2 hover:underline">
            <Mail className="w-4 h-4" aria-hidden="true" /> omar@oqra.uk
          </a>
          <a href="tel:+447735649173" className="inline-flex items-center justify-center gap-2 font-medium py-2 hover:underline">
            <Phone className="w-4 h-4" aria-hidden="true" /> +44 7735 649173
          </a>
          <span className="inline-flex items-center justify-center gap-2 font-medium">
            <MapPin className="w-4 h-4" aria-hidden="true" /> London, UK
          </span>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
