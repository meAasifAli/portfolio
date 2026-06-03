"use client";

import React from "react";
import { projectProps } from "@/types/project";
import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const categoryColor: Record<string, string> = {
  "Full Stack": "bg-violet-500/10 text-violet-400",
  Frontend: "bg-sky-500/10 text-sky-400",
  Backend: "bg-emerald-500/10 text-emerald-400",
  Mobile: "bg-amber-500/10 text-amber-400",
};

const PortfolioCard = ({
  title,
  deployURL,
  gitURL,
  content,
  category,
  thumbnail,
  year,
  technologies,
}: projectProps) => {
  const badge = categoryColor[category] ?? "bg-zinc-800 text-zinc-400";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="group flex flex-col bg-[var(--bg-card-dark)] border border-[var(--border-dark)] rounded-xl overflow-hidden hover:border-[var(--violet-border)] transition-all duration-300"
    >
      {/* Thumbnail */}
      <div className="relative h-44 overflow-hidden">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Overlay with links — visible on hover */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <Link
            href={gitURL}
            target="_blank"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white text-xs font-semibold hover:bg-white/20 transition-colors"
          >
            <Github className="w-3.5 h-3.5" /> Code
          </Link>
          <Link
            href={deployURL}
            target="_blank"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--violet)] rounded-lg text-white text-xs font-semibold hover:bg-[var(--violet-hover)] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Live
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center gap-2">
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${badge}`}>
            {category}
          </span>
          <span className="text-xs text-white/30">{year}</span>
        </div>

        <h2 className="text-base font-bold text-white leading-snug group-hover:text-[var(--violet)] transition-colors duration-200">
          {title}
        </h2>

        <p className="text-sm text-white/40 line-clamp-2 leading-relaxed flex-1">
          {content}
        </p>

        {/* Tech chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-white/40"
            >
              {tech}
            </span>
          ))}
          {technologies.length > 4 && (
            <span className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-white/30">
              +{technologies.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default PortfolioCard;
