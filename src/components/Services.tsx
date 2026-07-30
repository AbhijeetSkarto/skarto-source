import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES } from "../data";
import { Service } from "../types";
import { 
  Briefcase, 
  TrendingUp, 
  Cpu, 
  Brain,
  Sparkles, 
  GraduationCap, 
  Rocket,
  X, 
  ArrowRight, 
  CheckCircle2, 
  Activity, 
  Layers 
} from "lucide-react";

const ICON_MAP: Record<string, any> = {
  Briefcase: Briefcase,
  TrendingUp: TrendingUp,
  Cpu: Cpu,
  Brain: Brain,
  Sparkles: Sparkles,
  GraduationCap: GraduationCap,
  Rocket: Rocket,
};

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="relative py-28 bg-[#050505] px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-stone-900">
      {/* Abstract Design Elements */}
      <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-[#2563EB]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-stone-900/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Heading Block */}
        <div className="max-w-3xl mb-20">
          <span className="font-mono text-xs font-bold text-[#2563EB] uppercase tracking-widest block mb-3">
            Section 03 // What We Do
          </span>
          <h2 className="text-4xl sm:text-5xl font-sans font-black text-white tracking-tight mb-6 font-display">
            Bespoke Capabilities.
          </h2>
          <p className="text-[#D1D5DB]/70 text-base md:text-lg font-normal leading-relaxed">
            We help startups build the right strategy, find their first customers, raise capital, and scale — without the overhead of a big consulting firm.
          </p>
        </div>

        {/* Services Grid (Accenture & Clay inspired layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((srv, idx) => {
            const IconComponent = ICON_MAP[srv.iconName] || Briefcase;
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-[#090909] border border-stone-900 hover:border-[#2563EB]/40 p-8 rounded flex flex-col justify-between hover:bg-[#0a0a0a] transition-all duration-300 shadow-xl"
              >
                {/* Glow bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-stone-900 to-transparent group-hover:via-[#2563EB] transition-all duration-500" />

                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 rounded bg-stone-950 border border-stone-900 flex items-center justify-center text-[#2563EB] mb-6 group-hover:scale-105 group-hover:text-white transition-all duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Headers */}
                  <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                    {srv.title}
                  </h3>
                  <span className="font-mono text-2xs text-[#2563EB] font-bold uppercase tracking-wider block mb-4">
                    {srv.subtitle}
                  </span>

                  {/* Body */}
                  <p className="text-[#D1D5DB]/65 text-sm leading-relaxed mb-6">
                    {srv.shortDescription}
                  </p>
                </div>

                {/* Interaction Button */}
                <button
                  onClick={() => setSelectedService(srv)}
                  className="inline-flex items-center gap-2 mt-auto text-xs font-mono font-bold uppercase tracking-widest text-white group-hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  Deconstruct Framework
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Strategic Framework Slide-out Drawer Overlay */}
        <AnimatePresence mode="wait">
          {selectedService && (
            <motion.div
              key="drawer-group"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 1 }}
              className="fixed inset-0 z-40"
            >
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedService(null)}
                className="absolute inset-0 bg-black"
              />

              {/* Drawer Container */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 200 }}
                className="absolute right-0 top-0 h-full w-full sm:w-11/12 md:w-3/5 lg:w-1/2 bg-[#080808] border-l border-stone-900 p-8 sm:p-12 overflow-y-auto"
              >
                {/* Header controls */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-stone-900">
                  <div className="flex items-center gap-3">
                    <Layers className="w-5 h-5 text-[#2563EB]" />
                    <span className="font-mono text-xs font-bold text-[#D1D5DB] uppercase tracking-widest">
                      SKARTO Intellectual Property Suite
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="p-1.5 rounded-full hover:bg-stone-900 border border-stone-900 text-stone-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Framework Details */}
                <div>
                  <span className="font-mono text-2xs text-[#2563EB] uppercase tracking-widest block mb-2 font-bold">
                    {selectedService.subtitle}
                  </span>
                  <h3 className="text-3xl font-black text-white tracking-tight mb-6">
                    {selectedService.title} Core Strategy
                  </h3>

                  <p className="text-[#D1D5DB]/75 text-sm leading-relaxed mb-8">
                    {selectedService.longDescription}
                  </p>

                  {/* Interactive Framework Details Box */}
                  <div className="bg-[#0b0b0b] border border-stone-900 p-6 rounded mb-8 relative">
                    <div className="absolute top-4 right-4 text-[#2563EB]/10">
                      <Activity className="w-16 h-16 stroke-[1]" />
                    </div>
                    <span className="font-mono text-3xs text-[#2563EB] uppercase tracking-widest block mb-2 font-bold">
                      PROPRIETARY METEORIC FRAMEWORK
                    </span>
                    <h4 className="text-lg font-bold text-white mb-2">
                      {selectedService.frameworkName}
                    </h4>
                    <p className="text-stone-400 text-xs leading-relaxed mb-6">
                      {selectedService.frameworkSummary}
                    </p>

                    <h5 className="font-mono text-3xs text-stone-300 uppercase tracking-widest mb-3">
                      EXECUTION SEQUENCE
                    </h5>
                    <div className="space-y-4">
                      {selectedService.frameworkSteps.map((step, idx) => (
                        <div key={idx} className="flex gap-3">
                          <span className="font-mono text-xs text-[#2563EB] font-black">
                            0{idx + 1}
                          </span>
                          <p className="text-[#D1D5DB]/75 text-xs leading-relaxed">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational Capabilities Checklist */}
                  <div>
                    <h4 className="font-sans text-sm font-bold text-white uppercase tracking-widest mb-4">
                      Verified Skill Capabilities
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedService.capabilities.map((cap, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 bg-[#0a0a0a] border border-stone-900/60 p-3 rounded">
                          <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                          <span className="text-[#D1D5DB] text-xs font-medium leading-tight">
                            {cap}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Drawer Info */}
                <div className="mt-12 pt-6 border-t border-stone-900 text-center">
                  <p className="text-stone-500 text-3xs font-mono uppercase tracking-wider">
                    CONFIDENTIAL • SKARTO ADVISORY © 2026
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
