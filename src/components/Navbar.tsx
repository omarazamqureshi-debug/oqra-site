import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import oqraLogo from "@/assets/oqra-logo.png";
import { BOOKING_URL } from "@/lib/utils";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Who we help", href: "#who-we-help" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const OqraLogo = () => (
  <a
    href="/"
    onClick={(e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }}
    aria-label="OQRA, back to top"
    className="flex items-center gap-3"
  >
    <img src={oqraLogo} alt="" className="w-8 h-8 rounded-lg" />
    <span className="font-body text-foreground text-[15px] font-semibold tracking-[0.28em] uppercase">OQRA</span>
  </a>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Main" className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6">
        <OqraLogo />

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-5">
          <a href="tel:+447735649173" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            +44 7735 649173
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] text-sm font-semibold bg-copper text-accent-foreground px-5 rounded-full hover:bg-copper-light transition-colors"
          >
            Book a free demo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="lg:hidden text-foreground w-11 h-11 flex items-center justify-center"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-background border-t border-border overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-foreground/80 hover:text-foreground transition-colors text-lg"
                >
                  {link.label}
                </a>
              ))}
              <a href="tel:+447735649173" className="text-muted-foreground">+44 7735 649173</a>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center bg-copper text-accent-foreground font-semibold px-5 py-3 rounded-full mt-2"
              >
                Book a free demo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
