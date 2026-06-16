import React from "react";
import { AnimatedSection } from "../AnimatedSection";

const differentiators = [
  {
    title: "Vetted Professionals",
    description: "A rigorous multi-stage vetting process ensuring technical proficiency and cultural fit.",
  },
  {
    title: "Full Transparency",
    description: "Real-time time tracking tools and weekly detailed performance reporting.",
  },
  {
    title: "Unmatched Quality",
    description: "Dedicated Quality Assurance managers overseeing every high-stakes project.",
  },
  {
    title: "Global Standards",
    description: "Operating excellence that meets the benchmarks of fortune 500 companies.",
  },
];

export function DifferentiatorsSection() {
  return (
    <section className="py-24 bg-transparent relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <AnimatedSection direction="up">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 tracking-tight">
                What Makes Us Different
              </h2>
            </AnimatedSection>

            <div className="space-y-8">
              {differentiators.map((item, index) => (
                <AnimatedSection key={index} delay={index * 0.1} direction="up" className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#674836] shadow-lg">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-6">
                    <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-white/80 font-light leading-relaxed">{item.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          <AnimatedSection direction="left" delay={0.3} className="relative hidden lg:block">
            {/* Minimal abstract representation of scale/global standard */}
            <div className="aspect-square bg-white rounded-3xl shadow-xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
                alt="Corporate Excellence" 
                className="object-cover w-full h-full opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent mix-blend-multiply"></div>
            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
}
