import React from "react";
import { AnimatedSection } from "../AnimatedSection";

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-transparent relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <AnimatedSection direction="left" className="relative">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden shadow-2xl">
              {/* Premium placeholder image for founder */}
              <img 
                src="/precious.jpg" 
                alt="Precious Okoekian" 
                className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            
            {/* Highlight Stat Card */}
            <div className="absolute -bottom-8 -right-8 glass-card p-6 w-64">
              <p className="text-4xl font-bold text-white mb-2">20</p>
              <p className="text-sm text-white/80 font-medium">
                Founded ProAssistNG, innovating talent acquisition.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight">
              The Vision Behind the Execution
            </h2>
            
            <div className="space-y-6 text-lg text-white/80 leading-relaxed font-light">
              <p>
                Precious Okoekian is more than a CEO; she is a pioneer in the virtual workforce landscape. With a relentless drive to bridge the gap between global businesses and top-tier African talent, she founded ProAssistNG to serve as a catalyst for growth and operational excellence.
              </p>
              <p>
                Her philosophy centers on <span className="font-bold text-white">"The Human Standard"</span>, the belief that technology should amplify, not replace, the nuanced capability of a dedicated professional. Under her leadership, ProAssistNG has evolved into a powerhouse of efficiency, trust, and unparalleled results.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-white/10">
              <div>
                <p className="text-3xl font-bold text-white mb-1">20+</p>
                <p className="text-sm text-white/60 uppercase tracking-wider font-semibold">Clients Worldwide</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white mb-1">25+</p>
                <p className="text-sm text-white/60 uppercase tracking-wider font-semibold">Projects Delivered</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
