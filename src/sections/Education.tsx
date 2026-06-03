"use client";

import { motion } from "framer-motion";
import { education } from "@/static/education";
import type { Education } from "@/static/education";
import { GraduationCap } from "lucide-react";

const Education = () => {
  return (
    <section
      id="education"
      className="min-h-screen py-16 lg:py-24 flex justify-center items-center bg-[var(--bg-dark)] w-full z-0 relative overflow-hidden"
      aria-labelledby="education-heading"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[var(--primary)] opacity-[0.06] blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[var(--accent)] opacity-[0.05] blur-[80px]" />
      </div>

      <div className="relative z-10 px-4 md:px-0 flex flex-col-reverse lg:flex-row items-center justify-center sm:justify-between gap-12 w-full sm:w-full md:w-4/5 lg:w-4/5 mx-auto">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 max-w-sm"
        >
          <span className="section-label text-[var(--accent)]" style={{ color: "var(--accent)" }}>
            My Journey
          </span>

          <h1
            id="education-heading"
            className="lg:text-6xl text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tighter"
          >
            Education &{" "}
            <span className="text-gradient">Growth</span>
          </h1>

          <p className="text-base font-normal leading-7 text-white/55">
            My academic background and continuous learning journey in technology
            and software development.
          </p>

          {/* Decorative element */}
          <div className="flex items-center gap-3 mt-2">
            <div className="h-px w-12 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
            <span className="text-xs text-white/30 uppercase tracking-widest">Timeline</span>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full lg:w-[580px] relative"
        >
          {/* Timeline line */}
          <div className="absolute left-9 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--primary)] via-[var(--accent)] to-transparent opacity-30" />

          <div className="space-y-8">
            {education.map((edu: Education, index: number) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                {/* Timeline dot with pulse */}
                <div className="absolute left-9 top-7 w-3 h-3 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] transform -translate-x-1/2 animate-timeline-pulse z-10" />

                <div className="ml-16 bg-[var(--bg-card)] border border-white/5 rounded-2xl p-6 hover:border-[var(--primary)]/25 hover:shadow-[0_8px_30px_rgba(124,58,237,0.12)] hover:-translate-y-0.5 transition-all duration-300 group">
                  {/* Top gradient line */}
                  <div className="absolute top-0 left-16 right-0 h-[1px] bg-gradient-to-r from-[var(--primary)]/50 to-transparent rounded-tl-2xl rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] shadow-[0_0_20px_rgba(124,58,237,0.3)] flex-shrink-0">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-1 leading-snug">
                        {edu.degree}
                      </h3>
                      <h4 className="text-sm font-semibold text-[var(--accent)] mb-2">
                        {edu.institution}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-white/40 mb-3">
                        <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10">{edu.location}</span>
                        <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10">{edu.year}</span>
                      </div>
                      {edu.description && (
                        <p className="text-sm text-white/50 mb-3 leading-relaxed">
                          {edu.description}
                        </p>
                      )}
                      {edu.achievements && edu.achievements.length > 0 && (
                        <ul className="space-y-1.5">
                          {edu.achievements.map((achievement: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-white/45">
                              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] mt-1.5 flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
