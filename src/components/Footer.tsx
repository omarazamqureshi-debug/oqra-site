import { Linkedin, Phone, Mail, ArrowRight } from "lucide-react";
import oqraLogo from "@/assets/oqra-logo.png";
import { BOOKING_URL } from "@/lib/utils";

const quickLinks = [
  { label: "How we're different", href: "#different" },
  { label: "Who we help", href: "#who-we-help" },
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  return (
    <footer className="pt-16 pb-8 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img src={oqraLogo} alt="" className="w-8 h-8 rounded-lg" />
              <span className="font-body text-foreground text-[15px] font-semibold tracking-[0.28em] uppercase">
                OQRA
              </span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Payroll, accounting and tax for growing businesses across the UK,
              Ireland and the US, including e-commerce.
            </p>
            <a
              href="https://www.linkedin.com/company/110583454/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OQRA on LinkedIn"
              className="inline-flex mt-5 text-muted-foreground hover:text-copper transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h3 className="font-body text-sm font-semibold uppercase tracking-widest text-foreground/80">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-copper transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact + CTA */}
          <div>
            <h3 className="font-body text-sm font-semibold uppercase tracking-widest text-foreground/80">
              Get in touch
            </h3>
            <div className="mt-4 space-y-2.5">
              <a
                href="tel:+447735649173"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-copper transition-colors"
              >
                <Phone className="w-4 h-4" />
                +44 7735 649173
              </a>
              <a
                href="mailto:omar@oqra.uk"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-copper transition-colors"
              >
                <Mail className="w-4 h-4" />
                omar@oqra.uk
              </a>
            </div>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 min-h-[44px] bg-copper text-accent-foreground px-6 rounded-full font-semibold text-sm hover:bg-copper-light transition-colors"
            >
              Book a free demo
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-wrap justify-between gap-3 text-muted-foreground text-sm">
          <span>© {new Date().getFullYear()} OQRA. Payroll &amp; Accounting.</span>
          <span>London, UK · Serving the UK, Ireland and the US</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
