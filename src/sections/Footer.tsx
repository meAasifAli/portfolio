"use client";

import React from "react";
import { motion } from "framer-motion";

const currentYear = new Date().getFullYear();

const cols = [
  {
    title: "Pages",
    links: [
      { name: "Home", href: "#hero" },
      { name: "About", href: "#about" },
      { name: "Services", href: "#services" },
      { name: "Portfolio", href: "#portfolio" },
      { name: "Pricing", href: "#pricing" },
      { name: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "Web Development", href: "#services" },
      { name: "Mobile Apps", href: "#services" },
      { name: "UI/UX Design", href: "#services" },
      { name: "Consulting", href: "#services" },
    ],
  },
  {
    title: "Connect",
    links: [
      { name: "GitHub", href: "https://github.com/meAasifAli" },
      { name: "LinkedIn", href: "https://linkedin.com/in/meAasifAli" },
      { name: "Instagram", href: "https://instagram.com/_asif_ali10" },
      { name: "Email", href: "mailto:aasif15310@gmail.com" },
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const VP = { once: true, margin: "-60px" } as const;

const Footer = () => (
  <footer className="bg-[var(--bg-dark)] border-t border-[var(--border-dark)]">
    <div className="max-w-6xl mx-auto px-5 py-10 md:py-14">
      <motion.div
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        initial="hidden"
        whileInView="show"
        viewport={VP}
        className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-10"
      >
        {/* Brand */}
        <motion.div variants={fadeUp} className="col-span-2 sm:col-span-1 flex flex-col gap-4">
          <div>
            <p className="text-base font-bold text-white">Aasif Ali</p>
            <p className="text-xs text-white/30 mt-0.5">Full Stack Gen-AI Engineer</p>
          </div>
          <p className="text-sm text-white/30 leading-relaxed max-w-[200px]">
            Building scalable web apps and digital products.
          </p>
        </motion.div>

        {/* Link columns */}
        {cols.map((col) => (
          <motion.div key={col.title} variants={fadeUp}>
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">{col.title}</p>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="text-sm text-white/30 hover:text-white/60 transition-colors duration-200">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VP}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-12 pt-6 border-t border-[var(--border-dark)] flex flex-col sm:flex-row items-center justify-between gap-3"
      >
        <p className="text-sm text-white/20">© {currentYear} Aasif Ali. All rights reserved.</p>
        <p className="text-sm text-white/15">Built with Next.js</p>
      </motion.div>
    </div>
  </footer>
);

export default Footer;
