"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/static/testimonials";
import type { Testimonial } from "@/static/testimonials";
import { Star } from "lucide-react";
import Image from "next/image";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 2, slidesToSlide: 1 },
  tablet: { breakpoint: { max: 1024, min: 640 }, items: 1, slidesToSlide: 1 },
  mobile: { breakpoint: { max: 640, min: 0 }, items: 1, slidesToSlide: 1 },
};

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-[var(--bg-light)] py-12 md:py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="tag-violet mb-5 block w-fit">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-light-primary)] leading-tight tracking-tight max-w-lg">
            What clients{" "}
            <span className="text-[var(--violet)]">say</span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Carousel
            responsive={responsive}
            infinite={true}
            autoPlay={true}
            autoPlaySpeed={5000}
            keyBoardControl={true}
            arrows={false}
            showDots={true}
            containerClass="pb-12"
            dotListClass="flex gap-2 justify-center custom-dots"
            itemClass="px-3"
          >
            {testimonials.map((t: Testimonial, i: number) => (
              <div key={i} className="h-full pb-1">
                <div className="bg-white border border-[var(--border-light)] rounded-xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 h-full flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4">
                    {Array(5).fill(0).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-base text-[var(--text-light-muted)] leading-relaxed flex-1 mb-6">
                    &ldquo;{t.content}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-5 border-t border-[var(--border-light)]">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                      <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[var(--text-light-primary)]">{t.name}</p>
                      <p className="text-xs text-[var(--text-light-muted)]">{t.position}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
