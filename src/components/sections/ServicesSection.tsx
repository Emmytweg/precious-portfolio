import React from "react";
import { AnimatedSection } from "../AnimatedSection";
import { Button } from "../ui/Button";

const services = [
  {
    title: "Virtual Assistant",
    description: "Calendar management, email triage, and executive coordination with zero friction.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    tags: ["Scheduling", "Travel Planning"]
  },
  {
    title: "Customer Support",
    description: "Omnichannel support that turns queries into loyal brand advocates through empathy.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    tags: ["24/7 Response", "Ticketing Systems"]
  },
  {
    title: "Social Media",
    description: "Cohesive digital storytelling and community engagement across all major platforms.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
      </svg>
    ),
    tags: ["Content Strategy", "Growth Analytics"]
  },
  {
    title: "Web Development",
    description: "High-performance, responsive websites built with modern stacks and SEO in mind.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    tags: ["Landing Pages", "E-commerce"]
  },
  {
    title: "Content Writing",
    description: "Persuasive copy and thought leadership articles that establish authority.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    tags: ["SEO Blogging", "White Papers"]
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-transparent">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <AnimatedSection direction="up" className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              Bespoke Solutions for Dynamic Leaders
            </h2>
            <p className="text-lg text-white/80 font-light">
              Specialized support tailored to the unique requirements of modern enterprises and ambitious founders.
            </p>
          </AnimatedSection>
          
          <AnimatedSection direction="left" delay={0.2}>
            <Button variant="outline" href="#contact">
              View All Capabilities
            </Button>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <AnimatedSection key={index} delay={index * 0.1} direction="up">
              <div className="p-8 rounded-2xl border border-white/10 hover:border-white/30 bg-white/5 hover:shadow-xl transition-all duration-300 group h-full flex flex-col">
                <div className="w-10 h-10 rounded-lg  flex items-center justify-center text-white/80 group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-6">
                  {service.icon}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-white/80 font-light mb-6 flex-grow">{service.description}</p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {service.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/10 text-white/80 text-xs font-medium rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}

          {/* Need a custom solution card */}
          <AnimatedSection delay={0.5} direction="up">
             <div className="p-8 rounded-2xl border border-white/10 bg-white/10 h-full flex flex-col items-center justify-center text-center">
                <h3 className="text-lg font-medium text-white mb-4 italic">Need a custom stack?</h3>
                <Button variant="primary" size="sm" href="#contact">Consult Us</Button>
             </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
