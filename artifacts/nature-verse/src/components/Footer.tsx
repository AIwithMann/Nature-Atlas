import { motion } from "framer-motion";
import { Leaf, Twitter, Instagram, Youtube, Facebook, ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const quickLinks = [
  { label: "Animals", href: "#animals" },
  { label: "Plants", href: "#plants" },
  { label: "Ecosystems", href: "#ecosystems" },
  { label: "Conservation", href: "#conservation" },
  { label: "AI Assistant", href: "#ai" },
  { label: "About Us", href: "#about" },
];

const socials = [
  { Icon: Twitter, label: "Twitter", href: "#" },
  { Icon: Instagram, label: "Instagram", href: "#" },
  { Icon: Youtube, label: "YouTube", href: "#" },
  { Icon: Facebook, label: "Facebook", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-[hsl(154,44%,8%)] dark:bg-[hsl(154,44%,5%)] text-white/80">
      <div className="container mx-auto px-6 md:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-2 mb-5">
              <Leaf className="w-7 h-7 text-[hsl(var(--secondary))]" />
              <span className="text-xl font-bold text-white">NatureVerse AI</span>
            </div>
            <p className="text-sm leading-relaxed text-white/60 mb-6">
              A premium AI-powered encyclopedia of the natural world. Explore, learn, and protect the living planet.
            </p>
            <div className="flex gap-3">
              {socials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[hsl(var(--secondary))] hover:text-[hsl(154,44%,8%)] transition-all duration-200 flex items-center justify-center text-white/60 hover:text-current hover:scale-110"
                  data-testid={`link-social-${label.toLowerCase()}`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-[hsl(var(--secondary))] transition-colors flex items-center gap-1 group"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs">→</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[hsl(var(--secondary))]" />
                <span>Nature Research Center<br />123 Canopy Lane, Greenfield, CA 94102</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0 text-[hsl(var(--secondary))]" />
                <a href="mailto:hello@natureverse.ai" className="hover:text-[hsl(var(--secondary))] transition-colors">
                  hello@natureverse.ai
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0 text-[hsl(var(--secondary))]" />
                <span>+1 (800) NATURE-1</span>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Newsletter</h4>
            <p className="text-sm text-white/60 mb-5">
              Get weekly nature discoveries, conservation news, and AI updates delivered to your inbox.
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[hsl(var(--secondary))] transition-colors"
                data-testid="input-newsletter-email"
              />
              <Button
                className="w-full rounded-xl bg-[hsl(var(--secondary))] hover:bg-[hsl(147,43%,65%)] text-[hsl(154,44%,8%)] font-semibold gap-2 h-11"
                data-testid="button-newsletter-subscribe"
              >
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© 2026 NatureVerse AI. All rights reserved. Built with care for the planet.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
