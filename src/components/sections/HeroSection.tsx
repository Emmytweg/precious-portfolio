import React from "react";
import { AnimatedSection } from "../AnimatedSection";
import { Button } from "../ui/Button";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with `#674836` to white gradient */}
      <div className="absolute inset-0 bg-transparent -z-10" />
      
      {/* Subtle animated blurs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl opacity-70 animate-blob" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/20 rounded-full mix-blend-overlay filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl opacity-70 animate-blob animation-delay-4000" />

      <div className="container mx-auto px-6 max-w-7xl flex flex-col items-center text-center">
        <AnimatedSection delay={0.1} direction="up">
          <p className="text-sm md:text-base font-medium tracking-widest text-white/80 uppercase mb-4">
            Founder & CEO, ProAssistNG
          </p>
        </AnimatedSection>
        
        <AnimatedSection delay={0.2} direction="up">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-6 drop-shadow-lg">
            Precious<br />Okoekian
          </h1>
        </AnimatedSection>
        
        <AnimatedSection delay={0.3} direction="up">
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-10 font-light">
            “Talent. Trust. Results.”
            <br />
            <span className="text-base md:text-lg text-white/70 mt-4 block">
              Bridging the gap between global demand and elite African talent through the "Human Standard" of excellence.
            </span>
          </p>
        </AnimatedSection>
{/* 
        <AnimatedSection delay={0.4} direction="up" className="flex  flex-row gap-4">
          <a href="#agency" className="inline-flex items-center justify-center font-medium rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 bg-white text-[#674836] hover:bg-stone-100 shadow-lg hover:shadow-xl px-6 py-3 text-base">
            Explore Platform
          </a>
          <a href="#contact" className="inline-flex items-center justify-center font-medium rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 bg-[#674836] text-white border-2 border-white/20 hover:border-white/50 shadow-lg hover:shadow-xl px-6 py-3 text-base">
            Contact Me
          </a>
        </AnimatedSection> */}
      </div>

   
    </section>
  );
}
