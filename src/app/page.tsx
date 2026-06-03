"use client";

import Loader from "@/components/Loader";
import ScrollToTop from "@/components/ScrollToTop";
import dynamic from "next/dynamic";

const Hero = dynamic(() => import("@/sections/Hero"), { ssr: false, loading: () => <Loader /> });
const About = dynamic(() => import("@/sections/About"), { ssr: false, loading: () => <Loader /> });
const Skills = dynamic(() => import("@/sections/Skills"), { ssr: false, loading: () => <Loader /> });
const Services = dynamic(() => import("@/sections/Services"), { ssr: false, loading: () => <Loader /> });
const Portfolio = dynamic(() => import("@/sections/Portfolio"), { ssr: false, loading: () => <Loader /> });
const Testimonials = dynamic(() => import("@/sections/Testimonials"), { ssr: false, loading: () => <Loader /> });
const Pricing = dynamic(() => import("@/sections/PricingSection"), { ssr: false, loading: () => <Loader /> });
const Contact = dynamic(() => import("@/sections/Contact"), { ssr: false, loading: () => <Loader /> });
const Footer = dynamic(() => import("@/sections/Footer"), { ssr: false, loading: () => <Loader /> });

export default function Page() {
  return (
    <main>
      {/* 1. Hook — who you are + CTA */}
      <Hero />
      {/* 2. Trust — story, background, stats */}
      <About />
      {/* 3. Credibility — what tech you know */}
      <Skills />
      {/* 4. Offering — what you can do */}
      <Services />
      {/* 5. Proof — past work */}
      <Portfolio />
      {/* 6. Social proof — client words */}
      <Testimonials />
      {/* 7. Investment — pricing */}
      <Pricing />
      {/* 8. Conversion — reach out */}
      <Contact />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
