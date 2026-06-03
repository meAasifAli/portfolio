"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Skill {
  name: string;
  icon: string;
}

const skillGroups: {
  id: string;
  label: string;
  dot: string;
  count: string;
  skills: Skill[];
}[] = [
  {
    id: "frontend",
    label: "Frontend",
    dot: "#7c3aed",
    count: "7 technologies",
    skills: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "HTML5",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
      },
      {
        name: "Redux",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg",
      },
    ],
  },
  {
    id: "mobile",
    count: "2 technologies",
    dot: "#d97706",
    label: "Mobile",
    skills: [
      {
        name: "React Native",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "Flutter",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    dot: "#0891b2",
    count: "8 technologies",
    skills: [
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
      },
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      },
      {
        name: "FastAPI",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "Django",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg",
      },
      {
        name: "Java",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
      },
      {
        name: "Spring Boot",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
      },
      {
        name: "GraphQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg",
      },
    ],
  },
  {
    id: "database",
    label: "Database",
    dot: "#059669",
    count: "5 technologies",
    skills: [
      {
        name: "MongoDB",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "PostgreSQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
      },
      {
        name: "Redis",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg",
      },
      {
        name: "Firebase",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg",
      },
    ],
  },
  {
    id: "devops",
    label: "DevOps & Tools",
    dot: "#d97706",
    count: "7 technologies",
    skills: [
      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
      },
      {
        name: "AWS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      },
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
      {
        name: "Vercel",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
      },
      {
        name: "GitHub Actions",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg",
      },
      {
        name: "Linux",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
      },
    ],
  },
 
  
];

/* ── animation variants ── */
const gridVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.045, delayChildren: 0.05 },
  },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const Skills = () => {
  const [active, setActive] = useState("frontend");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const group = skillGroups.find((g) => g.id === active)!;

  return (
    <section
      id="skills"
      className="bg-[var(--bg-dark)] py-12 md:py-20 lg:py-28 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="tag-violet mb-5 block w-fit">Technical Skills</span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
              My <span className="text-[var(--violet)]">technology</span> stack
            </h2>
            <p className="text-sm text-[var(--text-dark-muted)] sm:text-right max-w-[220px]">
              {skillGroups.reduce((a, g) => a + g.skills.length, 0)}{" "}
              technologies across {skillGroups.length} domains
            </p>
          </div>
        </motion.div>

        {/* ── Category tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {skillGroups.map((g) => (
            <button
              key={g.id}
              onClick={() => setActive(g.id)}
              className={`flex items-center gap-2 h-9 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
                active === g.id
                  ? "bg-[var(--violet)] text-white"
                  : "bg-white/5 border border-white/10 text-white/50 hover:text-white/80 hover:bg-white/8"
              }`}
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{
                  background: active === g.id ? "rgba(255,255,255,0.7)" : g.dot,
                }}
              />
              {g.label}
              <span
                className={`text-[10px] font-normal ml-0.5 ${
                  active === g.id ? "text-white/60" : "text-white/25"
                }`}
              >
                {g.skills.length}
              </span>
            </button>
          ))}
        </motion.div>

        {/* ── Skill cards ── */}
        <div className="min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              variants={gridVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-3"
            >
              {group.skills.map((skill) => (
                <motion.div
                  key={skill.name}
                  variants={cardVariants}
                  onHoverStart={() => setHoveredSkill(skill.name)}
                  onHoverEnd={() => setHoveredSkill(null)}
                  whileHover={{ scale: 1.08, y: -4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="aspect-square flex flex-col items-center justify-center gap-2 rounded-2xl cursor-default select-none transition-colors duration-200 p-3"
                  style={{
                    background:
                      hoveredSkill === skill.name
                        ? `${group.dot}22`
                        : `${group.dot}0f`,
                    border: `1.5px solid ${
                      hoveredSkill === skill.name
                        ? `${group.dot}50`
                        : `${group.dot}20`
                    }`,
                  }}
                >
                  {/* Logo */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-9 h-9 object-contain"
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  {/* Name */}
                  <span
                    className="text-[10px] font-semibold text-center leading-tight line-clamp-1 transition-colors duration-200 w-full"
                    style={{
                      color:
                        hoveredSkill === skill.name
                          ? group.dot
                          : "rgba(255,255,255,0.55)",
                    }}
                  >
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Bottom legend ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-12 pt-8 border-t border-[var(--border-dark)] flex flex-wrap items-center justify-between gap-4"
        >
          <p className="text-sm text-[var(--text-dark-muted)]">
            Click a category above to explore each domain
          </p>
          <div className="flex flex-wrap gap-4">
            {skillGroups.map((g) => (
              <button
                key={g.id}
                onClick={() => setActive(g.id)}
                className="flex items-center gap-1.5 text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: g.dot }}
                />
                {g.label} ({g.skills.length})
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
