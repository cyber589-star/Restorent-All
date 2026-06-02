"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Mail } from "lucide-react";

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

const socialLinks = [
  {
    href: "https://www.facebook.com/p/Bhook-61571389492106/",
    icon: FacebookIcon,
    label: "Facebook",
  },
  {
    href: "https://www.instagram.com/bhoook_restaurant/?hl=en",
    icon: InstagramIcon,
    label: "Instagram",
  },
  {
    href: "https://wa.me/923064895566",
    icon: () => <MessageCircle size={18} />,
    label: "WhatsApp",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#065F46] text-sm uppercase tracking-[0.2em]">
            Get In Touch
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold">
            Contact Us
          </h2>
          <div className="mt-2 mx-auto w-12 h-0.5 bg-[#065F46]" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 sm:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold">Bhoook Restaurant</h3>
              <p className="text-black/50 mt-1 italic">
                Taste That Ends Your Bhook.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="tel:+923064895566"
                className="flex items-center gap-3 text-black/70 hover:text-[#065F46] transition-colors"
              >
                <Phone size={18} />
                <span>+92 306 4895566</span>
              </a>
              <a
                href="mailto:bhookrestaurant@gmail.com"
                className="flex items-center gap-3 text-black/70 hover:text-[#065F46] transition-colors"
              >
                <Mail size={18} />
                <span>bhookrestaurant@gmail.com</span>
              </a>
              <div className="flex items-start gap-3 text-black/70">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                <span>117, Kathiawar CHS, Karachi, Pakistan</span>
              </div>
            </div>

            <div className="flex gap-4">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center border border-black/20 hover:border-[#065F46] hover:text-[#065F46] transition-all duration-300"
                  aria-label={s.label}
                >
                  <s.icon />
                </a>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="tel:+923064895566"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white text-sm uppercase tracking-wider hover:bg-black/80 transition-colors"
              >
                <Phone size={14} />
                Call Now
              </a>
              <a
                href="https://wa.me/923064895566"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-black text-black text-sm uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
              >
                <MessageCircle size={14} />
                WhatsApp
              </a>
              <a
                href="https://maps.google.com/?q=117+Kathiawar+CHS+Karachi+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-black text-black text-sm uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
              >
                <MapPin size={14} />
                Get Directions
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full h-[300px] sm:h-[400px] bg-black/5 overflow-hidden"
          >
            <iframe
              src="https://www.google.com/maps?q=117+Kathiawar+CHS+Karachi+Pakistan&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bhoook Restaurant Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
