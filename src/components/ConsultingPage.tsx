import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, Layers, Cpu, Brain, TrendingUp, GraduationCap, Sparkles, CheckCircle2, ChevronRight, HelpCircle, ArrowRight, ShieldCheck, Award } from "lucide-react";
import Services from "./Services";

export default function ConsultingPage() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const engagementSequence = [
    {
      title: "MECE Diagnostic Audit",
      phase: "01 // DIAGNOSTICS",
      desc: "We analyze your entire organizational structure, product workflows, and customer logs to isolate systemic barriers using our custom, mutually exclusive frameworks.",
      timeline: "Days 1-15",
      metrics: "32 Audit Nodes Scored"
    },
    {
      title: "Core Technology Decoupling",
      phase: "02 // ARCHITECTURE",
      desc: "Our engineering squad replaces brittle monolith codebases and analog pipeline hubs with high-scale serverless API microservices and secure storage vectors.",
      timeline: "Days 16-60",
      metrics: "Legacy Monolith Decoupled"
    },
    {
      title: "GTM Penetration & Performance",
      phase: "03 // HYPER-SCALE",
      desc: "We launch scientific multi-channel conversion campaigns, configure predictive multi-touch attribution, and retrain sales squads for immediate contract wins.",
      timeline: "Days 61-120",
      metrics: "Average 4.8x LTV/CAC Yield"
    },
    {
      title: "Sovereign Boardroom Integration",
      phase: "04 // STEWARDSHIP",
      desc: "Establishing secure risk-management dashboards, automated compliance trackers, and continuous alignment audits for long-term segment dominance.",
      timeline: "Ongoing Retainer",
      metrics: "Full Boardroom Security"
    }
  ];

  return (
    <div className="space-y-0">
      {/* Services Grid Section (Polished inside consulting core) */}
      <Services />

      {/* Handcrafted Framework Timeline: Visual Storytelling */}
      <section className="py-24 bg-[#020202] border-t border-stone-900 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          <div className="pb-12 border-b border-stone-900 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-[0.25em] block mb-3">
                THE ADVISORY FLOW
              </span>
              <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tighter font-display">
                The Co-Building Sequence.
              </h2>
            </div>
            <p className="text-stone-400 text-sm max-w-sm md:text-right">
              We reject high-level meetings that result in nothing. Our engagements are structured around strict, measurable milestone timelines.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Steps Rails (Col 5) */}
            <div className="lg:col-span-5 space-y-3.5">
              {engagementSequence.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left p-5 rounded border transition-all duration-300 relative overflow-hidden flex items-center justify-between cursor-pointer group ${
                      isActive
                        ? "bg-stone-950 border-blue-500/50 shadow-xl shadow-blue-500/5"
                        : "bg-stone-900/10 border-stone-900 text-stone-400 hover:border-stone-850 hover:text-stone-200"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-0 h-full w-1 bg-blue-500" />
                    )}
                    
                    <div className="flex items-center gap-4">
                      <span className={`font-mono text-xs ${isActive ? "text-blue-500 font-bold" : "text-stone-600"}`}>
                        0{idx + 1}
                      </span>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                        {step.title}
                      </h4>
                    </div>
                    
                    <span className="font-mono text-[9px] uppercase tracking-wide text-stone-500">
                      {step.timeline}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Step Detail Card (Col 7) */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-stone-950 border border-stone-900 p-8 sm:p-10 rounded relative shadow-2xl h-80 flex flex-col justify-between"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-transparent rounded-bl-full pointer-events-none" />
                  
                  <div>
                    <span className="font-mono text-3xs text-blue-500 uppercase tracking-widest block font-bold mb-1">
                      {engagementSequence[activeStep].phase}
                    </span>
                    <h3 className="text-2xl font-black text-white tracking-tight mb-4">
                      {engagementSequence[activeStep].title}
                    </h3>
                    <p className="text-[#D1D5DB]/75 text-sm leading-relaxed max-w-xl">
                      {engagementSequence[activeStep].desc}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-stone-900">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-stone-500" />
                      <span className="text-stone-500 font-mono text-4xs uppercase tracking-wider">
                        Operational Guarantee: {engagementSequence[activeStep].metrics}
                      </span>
                    </div>

                    <span className="font-mono text-3xs bg-blue-500/10 border border-blue-500/20 text-blue-500 px-3 py-1 rounded uppercase">
                      {engagementSequence[activeStep].timeline}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
