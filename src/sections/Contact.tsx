"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, Phone } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/meAasifAli",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.237 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/meAasifAli",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const VP = { once: true, margin: "-80px" } as const;

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="bg-[var(--bg-light)] py-12 md:py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* Left — info */}
          <motion.div
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
            initial="hidden"
            whileInView="show"
            viewport={VP}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div className="flex flex-col gap-5">
              <motion.span variants={fadeUp}>
                <span className="tag-violet">Contact</span>
              </motion.span>
              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-light-primary)] leading-tight tracking-tight"
              >
                Let&apos;s build something{" "}
                <span className="text-[var(--violet)]">together</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-[var(--text-light-muted)] leading-relaxed text-base">
                Have a project in mind, or just want to say hi? Fill out the form and I&apos;ll get back to you within 24 hours.
              </motion.p>
            </div>

            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              <a href="mailto:aasif15310@gmail.com" className="flex items-center gap-3 text-[var(--text-light-muted)] hover:text-[var(--text-light-primary)] transition-colors duration-200">
                <div className="w-9 h-9 rounded-lg bg-[var(--violet-subtle)] border border-[var(--violet-border)] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-[var(--violet)]" />
                </div>
                <span className="text-sm">aasif15310@gmail.com</span>
              </a>
              <a href="tel:+917889423564" className="flex items-center gap-3 text-[var(--text-light-muted)] hover:text-[var(--text-light-primary)] transition-colors duration-200">
                <div className="w-9 h-9 rounded-lg bg-[var(--violet-subtle)] border border-[var(--violet-border)] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-[var(--violet)]" />
                </div>
                <span className="text-sm">+91 78894 23564</span>
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="flex gap-2">
              {socialLinks.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                  className="w-10 h-10 rounded-lg bg-white border border-[var(--border-light)] flex items-center justify-center text-zinc-400 hover:text-[var(--violet)] hover:border-[var(--violet-border)] transition-all duration-200">
                  {s.icon}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VP}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-3"
          >
            <div className="bg-white border border-[var(--border-light)] rounded-xl p-7 shadow-card">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 gap-4 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-[var(--violet-subtle)] border border-[var(--violet-border)] flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7 text-[var(--violet)]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[var(--text-light-primary)] mb-1">Message sent!</h3>
                    <p className="text-sm text-[var(--text-light-muted)]">I&apos;ll get back to you within 24 hours.</p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { name: "name", label: "Name", type: "text", placeholder: "Your name" },
                      { name: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                    ].map((f) => (
                      <div key={f.name} className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-[var(--text-light-muted)] uppercase tracking-widest">{f.label}</label>
                        <input
                          type={f.type}
                          name={f.name}
                          value={form[f.name as keyof typeof form]}
                          onChange={handleChange}
                          placeholder={f.placeholder}
                          required
                          className="w-full h-11 px-4 bg-[var(--bg-light)] border border-[var(--border-light)] rounded-lg text-[var(--text-light-primary)] text-sm placeholder-zinc-400 focus:outline-none focus:border-[var(--violet)]/50 focus:ring-1 focus:ring-[var(--violet)]/20 transition-colors duration-200"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-[var(--text-light-muted)] uppercase tracking-widest">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      rows={5}
                      required
                      className="w-full px-4 py-3 bg-[var(--bg-light)] border border-[var(--border-light)] rounded-lg text-[var(--text-light-primary)] text-sm placeholder-zinc-400 focus:outline-none focus:border-[var(--violet)]/50 focus:ring-1 focus:ring-[var(--violet)]/20 transition-colors duration-200 resize-none"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="h-11 w-full bg-[var(--violet)] hover:bg-[var(--violet-hover)] text-white text-sm font-semibold rounded-lg transition-colors duration-200"
                  >
                    Send message
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
