"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { Calendar, Award, Smile } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";

const stats = [
  { icon: Calendar, value: 2, suffix: "+", label: "Years experience" },
  { icon: Award, value: 15, suffix: "+", label: "Projects delivered" },
  { icon: Smile, value: 100, suffix: "%", label: "Client satisfaction" },
];

/* Shared animation config — used by ALL sections */
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const VP = { once: true, margin: "-80px" } as const;

const About = () => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section id="about" className="bg-[var(--bg-light)] py-12 md:py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VP}
            transition={{ duration: 0.55 }}
            className="w-full lg:w-5/12 flex justify-center"
          >
            <div className="hidden md:block">
              {!imgLoaded && (
                <div className="h-[440px] w-[440px] bg-zinc-100 rounded-2xl animate-pulse" />
              )}
              <Image
                src="/images/about-desktop.png"
                alt="Aasif Ali"
                width={2000}
                height={2000}
                loading="lazy"
                className={`h-[440px] w-[440px] object-contain transition-opacity duration-500 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
                onLoad={() => setImgLoaded(true)}
              />
            </div>
            <div className="block md:hidden">
              <Image
                src="/images/about-mobile.png"
                alt="Aasif Ali"
                width={600}
                height={600}
                loading="lazy"
                className="h-[260px] w-[260px] object-contain"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={VP}
            className="w-full lg:w-7/12 flex flex-col gap-5"
          >
            <motion.span variants={fadeUp}>
              <span className="tag-violet">About Me</span>
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-light-primary)] leading-tight tracking-tight"
            >
              Building intelligent products{" "}
              <span className="text-[var(--violet)]">for the modern web</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-base text-[var(--text-light-muted)] leading-relaxed"
            >
              I&apos;m a Fullstack Gen-AI Engineer focused on building AI-powered products, scalable web apps, and business automation solutions.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-base text-[var(--text-light-muted)] leading-relaxed"
            >
              My expertise spans React, Next.js, Node.js, and designing intelligent multi-agent workflows. I build software that not only looks great but delivers measurable value.
            </motion.p>

            <motion.div variants={fadeUp}>
              <a href="#contact">
                <button className="h-10 px-6 bg-[var(--violet)] hover:bg-[var(--violet-hover)] text-white text-sm font-semibold rounded-lg transition-colors duration-200">
                  Work with me
                </button>
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={VP}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {stats.map(({ icon: Icon, value, suffix, label }) => (
            <motion.div
              key={label}
              variants={fadeUp}
              className="flex items-center gap-4 bg-white border border-[var(--border-light)] rounded-xl p-5 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-lg bg-[var(--violet-subtle)] flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-[var(--violet)]" />
              </div>
              <div>
                <p className="text-2xl font-black text-[var(--text-light-primary)]">
                  <AnimatedCounter targetValue={value} />
                  {suffix}
                </p>
                <p className="text-xs font-medium text-[var(--text-light-muted)] uppercase tracking-wide">
                  {label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
