import React from "react";
import { AnimatedSection } from "../AnimatedSection";

export function LeadershipSection() {
  return (
    <section className="py-32 relative overflow-hidden bg-[#5A3F2E] text-white">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="url(#grid)" />
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
        </svg>
      </div>

      <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
        <AnimatedSection direction="up">
          <svg className="w-12 h-12 mx-auto text-accent mb-8 opacity-80" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          
          <h2 className="text-3xl md:text-5xl font-light leading-tight mb-12 text-stone-100">
            "Leadership is not about being in charge. It is about taking care of those in your charge. When you elevate your talent, you elevate your outcomes."
          </h2>
          
          <div className="inline-flex items-center">
            <div className="w-12 h-12 rounded-full overflow-hidden mr-4 border-2 border-white/20">
              <img 
                src="/precious.jpg" 
                alt="Precious Okoekian" 
                className="w-full h-full object-cover grayscale"
              />
            </div>
            <div className="text-left">
              <p className="font-bold tracking-wide">Precious Okoekian</p>
              <p className="text-sm text-white/60">Founder & CEO</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
