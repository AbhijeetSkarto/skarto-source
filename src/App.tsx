import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ImpactNumbers from "./components/ImpactNumbers";
import Services from "./components/Services";
import CaseStudies from "./components/CaseStudies";
import ExecutiveTeam from "./components/ExecutiveTeam";
import DiagnosticForm from "./components/DiagnosticForm";
import StrategySession from "./components/StrategySession";

// Custom pages and modules
import AboutPage from "./components/AboutPage";
import SuccessPage from "./components/SuccessPage";
import AIChatAssistant from "./components/AIChatAssistant";
import PrivacyPolicyPage from "./components/PrivacyPolicyPage";
import TermsPage from "./components/TermsPage";
import ServiceDetailPage from "./components/ServiceDetailPage";
import BackgroundAnimation from "./components/BackgroundAnimation";
import SovereignFluidCore from "./components/SovereignFluidCore";

import { ArrowUp, Shield, ArrowRight } from "lucide-react";

interface ScrollRevealProps {
  children: React.ReactNode;
}

function ScrollReveal({ children }: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface PageTransitionProps {
  children: React.ReactNode;
}

function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll for Scroll-to-Top trigger and scroll depth percentage
  useEffect(() => {
    const handleScroll = () => {
      // Toggle back to top button
      if (window.scrollY > 600) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Calculate vertical scroll depth percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Immediate recalculation when component mounts or active tab changes
    const timer = setTimeout(handleScroll, 120);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, [currentPage]);

  const handleNavigate = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-[#050505] min-h-screen text-stone-100 font-sans selection:bg-[#2563EB]/25 selection:text-white relative">
      
      
      {/* Editorial Top-of-Viewport Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 origin-left transition-all duration-100 ease-out z-[99999] shadow-[0_1px_8px_rgba(37,99,235,0.4)]"
        style={{ width: `${scrollProgress}%` }}
        id="scroll-progress-bar"
      />
      
      <SovereignFluidCore activePage={currentPage} />
      <BackgroundAnimation />

      {/* Floating AI Chat Assistant - Accessible across the enterprise site */}
      <AIChatAssistant />

      {/* Premium Floating Navigation Bar */}
      <Navbar activeSection={currentPage} onNavigate={handleNavigate} />

      {/* Main Multi-Page Route Render Container */}
      <main className="relative">
        {currentPage === "home" && (
          <div className="space-y-0">
            {/* Section 1: Cinematic Hero with animated globe/network */}
            <Hero onNavigate={handleNavigate} />

            {/* Section 2: Cinematic Featured Documentary & Trust Indicators */}
            <section className="bg-[#020202]/90 border-t border-stone-900/60 py-32 px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden">
              <ScrollReveal>
                <div className="max-w-7xl mx-auto space-y-28">
                  
                  {/* Majestic Featured Header */}
                  <div className="pb-8 border-b border-stone-900/85 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                      <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-[0.25em] block mb-3">
                        FEATURED CASE STUDY // STARTUP ACCELERATION
                      </span>
                      <h2 className="text-4xl sm:text-6xl font-sans font-black text-white tracking-tighter leading-none font-display">
                        From Zero to 50K Users.
                      </h2>
                    </div>
                      <p className="text-stone-400 text-sm md:text-base max-w-sm font-normal leading-relaxed">
                      How we helped a seed-stage fintech startup go from zero traction to 50,000 verified users in just 90 days.
                    </p>
                  </div>

                  {/* Narrative & Visual Columns */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    
                    {/* Narrative (Col 5) */}
                    <div className="lg:col-span-5 space-y-8">
                      <span className="font-mono text-[10px] font-black text-stone-500 uppercase tracking-widest block">
                        THE CHALLENGE & THE LEAP
                      </span>
                      <p className="text-stone-300 text-base leading-relaxed">
                        PaySprint came to SKARTO with a working MVP but zero market traction. Their ICP was poorly defined, their acquisition costs were unsustainable, and they needed to show meaningful growth before their seed runway ran out.
                      </p>
                      <blockquote className="border-l-2 border-blue-500 pl-4 italic text-stone-400 text-sm">
                        "SKARTO didn't just give us a strategy — they helped us find our first 50K users, fix our unit economics, and build a growth engine we could sustain. That's the difference between a consultant and a co-builder."
                      </blockquote>
                      <div className="pt-4">
                        <button 
                          onClick={() => handleNavigate("case-studies")}
                          className="group inline-flex items-center gap-2 font-mono text-2xs font-bold text-white uppercase tracking-widest cursor-pointer"
                        >
                          Explore Full Documentary
                          <ArrowRight className="w-4 h-4 text-blue-500 group-hover:translate-x-1.5 transition-transform" />
                        </button>
                      </div>
                    </div>

                    {/* Highly Polished Editorial Numbers & Graph (Col 7) */}
                    <div className="lg:col-span-7 bg-stone-950/80 border border-stone-900 rounded-lg p-10 relative overflow-hidden flex flex-col justify-between h-[360px] shadow-2xl">
                      <div className="space-y-6">
                        <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest block font-bold">
                          OUTCOME TELEMETRY
                        </span>
                        
                        <div className="grid grid-cols-2 gap-8">
                          <div>
                            <span className="text-6xl sm:text-7xl font-sans font-black text-white tracking-tighter block">52K</span>
                            <span className="text-stone-500 font-mono text-4xs uppercase tracking-wider mt-2 block">Verified Users in 90 Days</span>
                          </div>
                          
                          <div>
                            <span className="text-6xl sm:text-7xl font-sans font-black text-blue-500 tracking-tighter block">61%</span>
                            <span className="text-stone-500 font-mono text-4xs uppercase tracking-wider mt-2 block">Reduction in Customer Acquisition Cost</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-stone-900/60 flex justify-between items-center text-stone-500 font-mono text-4xs uppercase">
                        <span>SYSTEM: GROWTH VERIFIED</span>
                        <span>INDEPENDENT AUDIT CONFIRMED // 2026</span>
                      </div>
                    </div>

                  </div>

                  {/* Elite Trust Ribbon */}
                  <div className="bg-[#050505]/45 border border-stone-900/60 p-8 rounded-lg text-center mt-12">
                    <span className="font-mono text-[9px] text-stone-500 uppercase tracking-[0.25em] block mb-4">
                      TRUSTED BY LEADING STARTUP INCUBATORS AND VC FUNDS
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-12 opacity-60">
                      {["PAYSPRINT", "WORKFLOWX", "GREENGRID", "SEQUOIA INDIA", "Y COMBINATOR", "ACCEL"].map((logo) => (
                        <span
                          key={logo}
                          className="text-2xs font-sans font-black tracking-[0.35em] text-stone-400 hover:text-blue-500 transition-colors cursor-default"
                        >
                          {logo}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </ScrollReveal>
            </section>

            {/* Impact Numbers Section */}
            <ImpactNumbers />

            {/* Services Section */}
            <Services />
          </div>
        )}

        {currentPage === "about" && (
          <PageTransition>
            <div>
              <AboutPage />
              <section className="border-t border-stone-900">
                <ExecutiveTeam />
              </section>
            </div>
          </PageTransition>
        )}

        {currentPage === "case-studies" && (
          <PageTransition>
            <div className="pt-24 pb-12 space-y-12">
              <CaseStudies />
              <div className="border-t border-stone-900 pt-12">
                <SuccessPage />
              </div>
            </div>
          </PageTransition>
        )}

        {(currentPage === "digital-marketing" || currentPage === "marketing" || currentPage === "business-consultancy" || currentPage === "sales" || currentPage === "business-coaching") && (
          <PageTransition>
            <ServiceDetailPage serviceId={currentPage} onNavigate={handleNavigate} />
          </PageTransition>
        )}

        {currentPage === "contact" && (
          <PageTransition>
            <div className="pt-24 pb-12 space-y-12">
              <StrategySession />
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-stone-900">
                <div className="max-w-3xl mb-10">
                  <span className="font-mono text-xs font-black text-[#2563EB] uppercase tracking-widest block mb-2">
                    Startup Diagnostic
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight font-display">
                    Get Your Startup Health Score.
                  </h2>
                  <p className="text-stone-400 text-sm mt-3">
                    Answer a few quick questions about your startup's traction, metrics, and goals — and receive a detailed growth roadmap from our advisors in under 5 minutes.
                  </p>
                </div>
                <DiagnosticForm />
              </section>
            </div>
          </PageTransition>
        )}

        {currentPage === "privacy-policy" && (
          <PageTransition>
            <div>
              <PrivacyPolicyPage />
            </div>
          </PageTransition>
        )}

        {currentPage === "terms" && (
          <PageTransition>
            <div>
              <TermsPage />
            </div>
          </PageTransition>
        )}
      </main>

      {/* High-End Editorial Legal & Administrative Footer */}
      <footer className="bg-stone-950 border-t border-stone-900 py-16 px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden">
        {/* Subtle decorative vertical lines */}
        <div className="absolute inset-0 pointer-events-none flex justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-px h-full bg-stone-900/10" />
          <div className="w-px h-full bg-stone-900/10" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-stone-900">
          
          {/* Logo & Vision Block */}
          <div className="md:col-span-5 space-y-6">
              <div className="flex items-center cursor-pointer" onClick={() => handleNavigate("home")}>
                <img src="/assets/logo.svg" alt="SKARTO" className="w-14 h-14 object-contain" />
              </div>
            
            <p className="text-stone-400 text-sm leading-relaxed max-w-md">
              SKARTO is a business consultancy built for startups. We help founders go from idea to market, from zero to revenue, and from seed to scale — with strategy that actually ships.
            </p>

            <div className="flex items-center gap-3 text-stone-500 text-3xs font-mono uppercase tracking-widest">
              <Shield className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Founder-First Advisory</span>
            </div>
          </div>

          {/* Quick link blocks */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-stone-300 font-mono text-xs font-bold uppercase tracking-wider">
              Services
            </h5>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><button onClick={() => handleNavigate("digital-marketing")} className="hover:text-[#2563EB] transition-colors cursor-pointer text-left">Digital Marketing</button></li>
              <li><button onClick={() => handleNavigate("marketing")} className="hover:text-[#2563EB] transition-colors cursor-pointer text-left">Marketing</button></li>
              <li><button onClick={() => handleNavigate("business-consultancy")} className="hover:text-[#2563EB] transition-colors cursor-pointer text-left">Business Consultancy</button></li>
              <li><button onClick={() => handleNavigate("sales")} className="hover:text-[#2563EB] transition-colors cursor-pointer text-left">Sales</button></li>
              <li><button onClick={() => handleNavigate("business-coaching")} className="hover:text-[#2563EB] transition-colors cursor-pointer text-left">Business Coaching</button></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h5 className="text-stone-300 font-mono text-xs font-bold uppercase tracking-wider">
              Company
            </h5>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><button onClick={() => handleNavigate("case-studies")} className="hover:text-[#2563EB] transition-colors cursor-pointer text-left">Case Studies</button></li>
              <li><button onClick={() => handleNavigate("about")} className="hover:text-[#2563EB] transition-colors cursor-pointer text-left">About Us</button></li>
              <li><button onClick={() => handleNavigate("contact")} className="hover:text-[#2563EB] transition-colors cursor-pointer text-left">Book a Consultation</button></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h5 className="text-stone-300 font-mono text-xs font-bold uppercase tracking-wider">
              Legal
            </h5>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><button onClick={() => handleNavigate("privacy-policy")} className="hover:text-[#2563EB] transition-colors cursor-pointer text-left">Privacy Policy</button></li>
              <li><button onClick={() => handleNavigate("terms")} className="hover:text-[#2563EB] transition-colors cursor-pointer text-left">Terms of Service</button></li>
              <li className="font-mono text-4xs uppercase tracking-wide text-stone-500">Bangalore • Mumbai • Singapore</li>
            </ul>
          </div>

        </div>

        {/* Legal credentials and disclaimer */}
        <div className="max-w-7xl mx-auto pt-8 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-stone-600 text-4xs font-mono uppercase tracking-widest text-center sm:text-left">
            © 2026 SKARTO CONSULTING. ALL RIGHTS RESERVED.
          </p>
          <p className="text-stone-700 text-5xs font-mono uppercase tracking-wider text-center sm:text-right">
            Strategy built for founders, by founders.
          </p>
        </div>
      </footer>

      {/* Floating Scroll to top action */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-24 z-40 p-3 rounded-full bg-stone-900 border border-stone-800 hover:border-[#2563EB]/50 text-stone-400 hover:text-[#2563EB] transition-all duration-300 cursor-pointer shadow-xl shadow-black/40"
          title="Scroll back to top"
        >
          <ArrowUp className="w-4.5 h-4.5" />
        </button>
      )}

      {/* Vercel Web Analytics */}
      <Analytics />

    </div>
  );
}
