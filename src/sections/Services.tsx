"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Smartphone, Palette, Lightbulb, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web & AI Apps",
    description: "Production-grade web apps powered by React, Node, and generative AI.",
    features: ["Fullstack apps", "AI Agents", "REST & GraphQL", "E-commerce"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Cross-platform mobile apps built with React Native for iOS and Android.",
    features: ["iOS & Android", "Offline support", "Cross-platform", "Push notifications"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Clean, intuitive interfaces designed precisely around user needs.",
    features: ["Design systems", "Wireframing", "Responsive design", "Prototyping"],
  },
  {
    icon: Lightbulb,
    title: "Tech Consulting",
    description: "Architecture guidance and code reviews to build better software faster.",
    features: ["Stack selection", "Performance audits", "Code reviews", "Roadmap planning"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const VP = { once: true, margin: "-80px" } as const;

const Services = () => (
  <section id="services" className="bg-[var(--bg-light)] py-12 md:py-20 lg:py-28">
    <div className="max-w-6xl mx-auto px-5">
      {/* Header */}
      <motion.div
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        initial="hidden"
        whileInView="show"
        viewport={VP}
        className="mb-14"
      >
        <motion.span variants={fadeUp} className="tag-violet mb-5 block w-fit">What I Do</motion.span>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-light-primary)] leading-tight tracking-tight max-w-lg"
          >
            Services I{" "}
            <span className="text-[var(--violet)]">offer</span>
          </motion.h2>
          <motion.div variants={fadeUp}>
            <a href="#pricing">
              <button className="flex items-center gap-2 h-9 px-4 text-sm font-semibold text-[var(--violet)] border border-[var(--violet-border)] rounded-lg hover:bg-[var(--violet-subtle)] transition-colors duration-200 whitespace-nowrap">
                See Pricing <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
        initial="hidden"
        whileInView="show"
        viewport={VP}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        {services.map((s) => (
          <motion.div
            key={s.title}
            variants={fadeUp}
            className="group bg-white border border-[var(--border-light)] rounded-xl p-6 hover:border-[var(--violet-border)] hover:shadow-card-hover transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-lg bg-[var(--violet-subtle)] flex items-center justify-center mb-5">
              <s.icon className="w-5 h-5 text-[var(--violet)]" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-light-primary)] mb-2">{s.title}</h3>
            <p className="text-sm text-[var(--text-light-muted)] leading-relaxed mb-5">{s.description}</p>
            <ul className="space-y-2">
              {s.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-[var(--text-light-muted)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--violet)] flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Services;
