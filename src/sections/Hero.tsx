"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { Github, Linkedin, Instagram, ArrowDown } from "lucide-react";

const socials = [
  { icon: Github, href: "https://github.com/meAasifAli", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/meAasifAli",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    href: "https://instagram.com/_asif_ali10",
    label: "Instagram",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const Hero = () => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-[var(--bg-dark)] pt-16 overflow-hidden"
    >
      {/* ── Grid Lines Background ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 85% 80% at 50% 45%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 80% at 50% 45%, black 30%, transparent 100%)",
        }}
      />

      {/* ── Single soft violet glow ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 62% 42%, rgba(124,58,237,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 w-full py-12 md:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          {/* ── Text ── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6 max-w-lg"
          >
            <motion.div variants={item}>
              <span className="tag-violet">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--violet)] inline-block animate-pulse" />
                Available for hire
              </span>
            </motion.div>

            <motion.p
              variants={item}
              className="text-xs font-semibold text-white/30 tracking-[0.2em] uppercase"
            >
              Aasif Ali
            </motion.p>

            <motion.h1
              variants={item}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight"
            >
              Fullstack <br />
              <span className="text-[var(--violet)]">Gen-AI Engineer</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="text-base text-white/50 leading-relaxed max-w-md"
            >
              I build intelligent, production-grade applications. From AI agents
              and RAG workflows to robust backends and intuitive interfaces.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-3">
              <a href="#portfolio">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="h-11 px-6 bg-[var(--violet)] hover:bg-[var(--violet-hover)] text-white text-sm font-semibold rounded-lg transition-colors duration-200"
                >
                  View My Work
                </motion.button>
              </a>
              <a href="mailto:aasif15310@gmail.com">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="h-11 px-6 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white text-sm font-semibold rounded-lg transition-all duration-200"
                >
                  Get in Touch
                </motion.button>
              </a>
            </motion.div>

            <motion.div
              variants={item}
              className="flex items-center gap-3 pt-1"
            >
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -2 }}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
              <span className="ml-1 text-xs text-white/20">Follow along</span>
            </motion.div>
          </motion.div>

          {/* ── Image ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
            className="relative w-full lg:w-auto flex justify-center"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[var(--violet)] opacity-10 blur-[80px]" />

            <div className="hidden md:block relative z-10">
              {!imgLoaded && (
                <div className="h-[480px] w-[480px] bg-white/5 rounded-2xl animate-pulse" />
              )}
              <Image
                src="/images/hero-desktop.png"
                alt="Aasif Ali — Full Stack Developer"
                width={2000}
                height={2000}
                loading="eager"
                className={`h-[480px] w-[480px] object-contain transition-opacity duration-500 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
                onLoad={() => setImgLoaded(true)}
              />
            </div>

            <div className="block md:hidden relative z-10">
              <Image
                src="/images/hero-mobile.png"
                alt="Aasif Ali — Full Stack Developer"
                width={800}
                height={800}
                loading="eager"
                className="h-[280px] w-[280px] object-contain"
              />
            </div>
          </motion.div>
        </div>

        {/* ── Scroll hint ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/20"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
