"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import PlanSelectionModal from "@/components/PlanSelectionModal";

const plans = [
  {
    name: "Landing Page",
    price: "$349",
    timeline: "3–5 days",
    description: "A polished, responsive single-page website that makes a great first impression.",
    deliverables: [
      "Up to 5 sections / screens",
      "Mobile-responsive design",
      "Contact form integration",
      "Basic SEO (meta, og tags)",
      "Deployed to Vercel / Netlify",
      "1 round of revisions",
    ],
    popular: false,
  },
  {
    name: "Business Website",
    price: "$799",
    timeline: "1–2 weeks",
    description: "A multi-page site with CMS, blog, and everything your business needs online.",
    deliverables: [
      "Up to 10 pages",
      "CMS integration (Sanity / Contentful)",
      "Blog or news section",
      "SEO optimisation",
      "Analytics setup",
      "Contact / booking form",
      "3 rounds of revisions",
      "1 month post-launch support",
    ],
    popular: true,
  },
  {
    name: "Web Application",
    price: "$1,799",
    timeline: "3–6 weeks",
    description: "A full-stack web application with auth, database, APIs, and a polished dashboard.",
    deliverables: [
      "User authentication (JWT / OAuth)",
      "Custom REST or GraphQL API",
      "Database design & setup",
      "Admin dashboard",
      "Cloud deployment (AWS / Vercel)",
      "Performance & security review",
      "Unlimited revisions during build",
      "3 months post-launch support",
    ],
    popular: false,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const VP = { once: true, margin: "-80px" } as const;

const PricingSection = () => {
  const [selectedPlan, setSelectedPlan] = useState<{ name: string; price: string } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="pricing" className="bg-[var(--bg-dark)] py-12 md:py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="show"
          viewport={VP}
          className="text-center mb-14"
        >
          <motion.span variants={fadeUp} className="tag-violet mb-5 inline-block">Pricing</motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight mb-4"
          >
            Simple,{" "}
            <span className="text-[var(--violet)]">transparent</span> pricing
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[var(--text-dark-muted)] max-w-xl mx-auto text-base leading-relaxed">
            Flat project rates — no hourly billing surprises. All prices are starting points; complex requirements are quoted individually.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="show"
          viewport={VP}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeUp}
              className={`relative flex flex-col rounded-xl overflow-hidden ${
                plan.popular
                  ? "ring-1 ring-[var(--violet)] bg-[var(--bg-card-dark)]"
                  : "bg-[var(--bg-card-dark)] border border-[var(--border-dark)]"
              }`}
            >
              {plan.popular && (
                <div className="bg-[var(--violet)] text-white text-xs font-bold text-center py-2 tracking-widest uppercase">
                  Most Popular
                </div>
              )}

              <div className="p-7 flex flex-col flex-1">
                <div className="mb-6">
                  <p className="text-xs font-semibold text-[var(--text-dark-muted)] uppercase tracking-widest mb-2">
                    {plan.name}
                  </p>
                  <div className="flex items-baseline gap-1.5 mb-1">
                    <span className="text-3xl font-black text-white">{plan.price}</span>
                    <span className="text-sm text-white/30">starting</span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="text-xs font-medium text-[var(--violet)] bg-[var(--violet-subtle)] border border-[var(--violet-border)] px-2 py-0.5 rounded-full">
                      ⏱ {plan.timeline}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-dark-muted)] leading-relaxed">{plan.description}</p>
                </div>

                <div className="h-px bg-[var(--border-dark)] mb-6" />

                <ul className="space-y-3 flex-1">
                  {plan.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm text-[var(--text-dark-muted)]">
                      <Check className="w-4 h-4 text-[var(--violet)] flex-shrink-0 mt-0.5" />
                      {d}
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setSelectedPlan({ name: plan.name, price: plan.price });
                    setIsModalOpen(true);
                  }}
                  className={`mt-8 w-full h-11 rounded-lg text-sm font-bold transition-colors duration-200 ${
                    plan.popular
                      ? "bg-[var(--violet)] hover:bg-[var(--violet-hover)] text-white"
                      : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
                  }`}
                >
                  Get started
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VP}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center text-sm text-white/25 mt-10"
        >
          Need something different?{" "}
          <a href="mailto:aasif15310@gmail.com" className="text-[var(--violet)] hover:underline">
            Let&apos;s talk
          </a>
        </motion.p>
      </div>

      <PlanSelectionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} selectedPlan={selectedPlan} />
    </section>
  );
};

export default PricingSection;
