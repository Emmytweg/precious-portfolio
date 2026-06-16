"use client";

import React, { useState } from "react";
import { AnimatedSection } from "../AnimatedSection";
import { Button } from "../ui/Button";

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-transparent relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <AnimatedSection direction="up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Let's Build the Future Together
            </h2>
            <p className="text-lg text-white/80 font-light mb-12 max-w-md">
              Whether you're looking to scale your team or need strategic consultation, I'm here to help you navigate the journey.
            </p>

            <div className="space-y-6">
              {/* <div className="flex items-center text-white/80">
                <svg className="w-6 h-6 mr-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:08108051130" className="hover:text-white transition-colors font-medium">0810 805 1130</a>
              </div> */}

              <div className="flex items-center text-white/80">
                <svg className="w-6 h-6 mr-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:proassistng@gmail.com" className="hover:text-white transition-colors font-medium">proassistng@gmail.com</a>
              </div>

              <div className="flex items-center text-white/80">
                <svg className="w-6 h-6 mr-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <a href="https://www.proassistng.com.ng" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-medium">www.proassistng.com.ng</a>
              </div>
            </div>

            <div className="mt-12 flex space-x-4">
              <a href="https://www.instagram.com/proassist_ng/" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-stone-500 hover:bg-primary hover:text-white hover:border-primary transition-all">
                <span className="sr-only">Instagram</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://www.tiktok.com/@proassistng?_r=1&_t=ZS-97FuxP5LMQS" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-stone-500 hover:bg-primary hover:text-white hover:border-primary transition-all">
                <span className="sr-only">TikTok</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2c0 1.96-.52 3.94-1.62 5.56-1.49 2.17-4.14 3.32-6.73 3.19-2.52-.12-4.92-1.39-6.3-3.41-1.35-1.99-1.74-4.57-1.01-6.84.72-2.24 2.5-4.06 4.68-4.8 2.05-.71 4.39-.63 6.38.32v4.21c-1.16-.54-2.56-.63-3.78-.17-1.11.42-1.97 1.34-2.34 2.45-.37 1.09-.23 2.34.36 3.32.61 1.02 1.71 1.7 2.89 1.83 1.25.13 2.56-.25 3.49-1.11.96-.89 1.45-2.19 1.45-3.52V0h-1.55z"/></svg>
              </a>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection direction="up" delay={0.2} className="bg-white/10 text-white/5 border border-white/10 p-8 md:p-10 rounded-2xl border border-stone-100">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent</h3>
                <p className="text-white/80">Thank you for reaching out. I'll get back to you shortly.</p>
                <Button className="mt-8" onClick={() => setSubmitted(false)}>Send Another</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white/90 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required 
                      className="w-full px-4 py-3 rounded-lg border border-white/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all bg-white/10 text-white"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white/90 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required 
                      className="w-full px-4 py-3 rounded-lg border border-white/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all bg-white/10 text-white"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-white/90 mb-2">Service of Interest</label>
                  <select 
                    id="service" 
                    className="w-full px-4 py-3 rounded-lg border border-white/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all bg-[#674836] text-white text-white/90"
                  >
                    <option value="virtual-assistance">Virtual Assistance</option>
                    <option value="customer-support">Customer Support</option>
                    <option value="social-media">Social Media Management</option>
                    <option value="web-dev">Web Development</option>
                    <option value="content-writing">Content Writing</option>
                    <option value="other">Other / Consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/90 mb-2">Your Message</label>
                  <textarea 
                    id="message" 
                    rows={4} 
                    required 
                    className="w-full px-4 py-3 rounded-lg border border-white/20 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all bg-white/10 text-white resize-none"
                    placeholder="Tell me about your business goals..."
                  ></textarea>
                </div>

                <Button type="submit" variant="primary" className="w-full py-4 text-lg" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
