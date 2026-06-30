import Link from "next/link";
import { LogoWhite } from "@/components/ui/Logo";
import { Mail, Phone, MapPin, Mic } from "lucide-react";

const footerLinks = {
  "Shop": [
    { label: "Cardboard Boxes", href: "/boxes" },
    { label: "Shop by Use", href: "/shop-by-use" },
    { label: "Packaging Materials", href: "/packaging-materials" },
    { label: "New Arrivals", href: "/boxes?sort=new" },
  ],
  "Company": [
    { label: "How It Works", href: "/how-it-works" },
    { label: "Sustainability", href: "/sustainability" },
    { label: "About Us", href: "/about" },
    { label: "Podcast", href: "/podcast" },
  ],
  "Help": [
    { label: "Contact Us", href: "/contact" },
    { label: "FAQs", href: "/faqs" },
    { label: "Delivery Info", href: "/delivery" },
    { label: "Returns Policy", href: "/returns" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#00461a] text-white">
      {/* Impact bar */}
      <div className="border-b border-white/10 bg-[#003515]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-white/70">
            Every box reused saves{" "}
            <span className="text-[#00b48f] font-semibold">trees, CO₂, energy &amp; water</span>{" "}
            — join thousands choosing reuse over recycling.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <LogoWhite className="h-7 w-auto mb-4" />
            <p className="text-sm text-white/65 leading-relaxed max-w-xs mb-6">
              The UK&apos;s home for quality second-hand cardboard boxes. Buy reused,
              save resources, reduce waste.
            </p>

            {/* Contact */}
            <div className="space-y-2">
              <a
                href="mailto:hello@reuseabox.co.uk"
                className="flex items-center gap-2 text-sm text-white/70 hover:text-[#00b48f] transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0" />
                hello@reuseabox.co.uk
              </a>
              <a
                href="tel:+441234567890"
                className="flex items-center gap-2 text-sm text-white/70 hover:text-[#00b48f] transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0" />
                01234 567 890
              </a>
              <span className="flex items-center gap-2 text-sm text-white/70">
                <MapPin className="h-4 w-4 shrink-0" />
                United Kingdom
              </span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/65 hover:text-[#00b48f] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Podcast callout */}
        <div className="mt-10 p-5 rounded-xl border border-white/10 bg-white/5 flex items-center gap-4">
          <div className="shrink-0 w-10 h-10 rounded-full bg-[#00b48f] flex items-center justify-center">
            <Mic className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-white">The Reuseabox Podcast</p>
            <p className="text-xs text-white/60 mt-0.5">
              Conversations about sustainability, circular economy and reducing packaging waste.
            </p>
          </div>
          <Link
            href="/podcast"
            className="ml-auto shrink-0 text-xs font-medium text-[#00b48f] hover:text-white transition-colors"
          >
            Listen →
          </Link>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Reuseabox. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
