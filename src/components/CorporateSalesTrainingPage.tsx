import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GraduationCap, Shield, Target, BookOpen, UserCheck, Zap, Award, BarChart3, ChevronRight, HelpCircle, FileText, ArrowRight } from "lucide-react";

interface TrainingModule {
  title: string;
  focus: string;
  description: string;
  skills: string[];
  duration: string;
}

export default function CorporateSalesTrainingPage() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const modules: TrainingModule[] = [
    {
      title: "Enterprise Sales Engineering",
      focus: "Prospecting & High-Value Pitch Design",
      description: "Retrain commercial teams to transcend basic feature selling. Align pitch decks with corporate financials, map organizational stakeholder decision-trees, and design multi-million dollar proposal documents.",
      skills: ["Stakeholder Mapping", "Financial Alignment Metrics", "Technical Value Framing"],
      duration: "4 Weeks Intensive"
    },
    {
      title: "Commercial Negotiation Psychology",
      focus: "Contract Closure & Margin Protection",
      description: "Establish a scientific approach to high-level negotiation. Train leaders on price defending, trade-off anchoring matrices, and navigating complex procurement and legal committee hurdles safely.",
      skills: ["Price Guardrail Systems", "Concession Scoping", "Procurement Anchoring"],
      duration: "2 Weeks Sandbox"
    },
    {
      title: "Consultative Persuasion & Discovery",
      focus: "Isolating Deep Pain Vectors",
      description: "Transform generic product demos into clinical diagnostic discoveries. Learn to run MECE-inspired client consultations that uncover deep economic cost leaks before proposing software solutions.",
      skills: ["MECE Discovery Diagnostic", "Economic Friction Auditing", "Pain Vector Prioritization"],
      duration: "3 Weeks Live Clinics"
    },
    {
      title: "Revenue Operations & Team Leadership",
      focus: "Scale Velocity & CRM Compliance",
      description: "Standardize pipeline pipeline hygiene. Align prospecting, client-success coordination, and leadership analytics, ensuring standard, auditable deal-velocity tracking across all accounts.",
      skills: ["Attribution Flow Modeling", "CRM Pipeline Hygiene", "Predictive Forecasting"],
      duration: "Continuous Partnership"
    }
  ];

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 space-y-28">
      {/* Page Title & custom header */}
      <div className="pb-8 border-b border-stone-900 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-[0.25em] block mb-3">
            Practice Domain // Corporate Enablement
          </span>
          <h1 className="text-4xl md:text-7xl font-sans font-black text-white tracking-tighter leading-none font-display">
            Revenue Architecture.
          </h1>
        </div>
        <p className="text-stone-400 text-sm md:text-base max-w-md md:text-right leading-relaxed">
          Strategy without absolute execution is inert. We restructure commercial sales pipelines and retrain corporate squads into elite, consultative closing teams.
        </p>
      </div>

      {/* Grid 1: Modular Playbooks & Curriculum */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Playbook List (Col 5) */}
        <div className="lg:col-span-5 space-y-4">
          <span className="font-mono text-3xs font-black text-stone-500 uppercase tracking-widest block mb-1">
            SALES RETRAINING TRACKS
          </span>
          <div className="space-y-3">
            {modules.map((mod, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-6 rounded-md border transition-all duration-300 relative overflow-hidden flex items-center justify-between cursor-pointer group ${
                    isActive
                      ? "bg-stone-950 border-blue-500/50 shadow-xl shadow-blue-500/10"
                      : "bg-[#090909]/40 border-stone-900 hover:border-stone-850 text-stone-400 hover:text-stone-200"
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 h-full w-1 bg-blue-500" />
                  )}
                  <div className="flex items-center gap-4">
                    <span className={`font-mono text-xs ${isActive ? "text-blue-500 font-bold" : "text-stone-600"}`}>
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                        {mod.title}
                      </h4>
                      <span className="text-[10px] text-stone-500 font-mono mt-1 block uppercase">
                        {mod.focus}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-stone-600 transition-transform ${isActive ? "translate-x-1 text-blue-500" : "group-hover:translate-x-1"}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Curriculum Core (Col 7) */}
        <div className="lg:col-span-7 bg-stone-950 border border-stone-900 p-8 sm:p-10 rounded-lg relative overflow-hidden min-h-[420px] flex flex-col justify-between shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-transparent rounded-bl-full pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4 pb-4 border-b border-stone-900">
                <span className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-500 rounded">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <div>
                  <span className="font-mono text-[10px] text-blue-500 font-bold uppercase tracking-wider block">
                    {modules[activeTab].focus}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    {modules[activeTab].title}
                  </h3>
                </div>
              </div>

              <p className="text-stone-300 text-sm leading-relaxed">
                {modules[activeTab].description}
              </p>

              <div className="p-4 bg-[#060606] border border-stone-900 rounded">
                <span className="font-mono text-3xs text-[#2563EB] uppercase tracking-widest block mb-1.5 font-bold">
                  TACTICAL SKILLS RETRAINED
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                  {modules[activeTab].skills.map((skill, index) => (
                    <div key={index} className="flex items-center gap-2 text-stone-400 text-xs">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-mono text-3xs text-stone-500 uppercase block mb-1 font-bold">
                  DELIVERY PARAMETERS
                </span>
                <span className="inline-block font-mono text-4xs bg-[#090909] border border-stone-850 text-stone-300 px-3 py-1 rounded">
                  Duration: {modules[activeTab].duration}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-stone-900 flex items-center justify-between text-stone-600 font-mono text-[10px]">
            <span>SKARTO REVENUE SUITE © 2026</span>
            <span className="flex items-center gap-1.5 uppercase font-bold">
              <Award className="w-4 h-4 text-blue-500" /> Executive Endorsed
            </span>
          </div>
        </div>
      </div>

      {/* Grid 2: Tactical GTM Playbook Preview */}
      <div className="bg-[#020202] border border-stone-900/80 p-8 rounded-lg shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#080808_1px,transparent_1px),linear-gradient(to_bottom,#080808_1px,transparent_1px)] bg-[size:32px_32px] opacity-25" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Theory / Intro (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-widest block mb-2">
                REVENUE PLAYBOOKS
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
                Engineered Playbooks.
              </h3>
              <p className="text-stone-400 text-xs mt-2 font-normal leading-relaxed">
                We reject boilerplate slides. We design completely custom commercial blueprints containing targeted qualification criteria, email and live call matrices, and margin defending tools.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 p-4 bg-stone-950/80 border border-stone-900 rounded">
                <FileText className="w-8 h-8 text-blue-500 shrink-0" />
                <div>
                  <span className="font-mono text-2xs text-white uppercase block font-bold">The Outbound Anchor Matrix</span>
                  <p className="text-stone-500 text-3xs font-mono uppercase mt-1">Tactical cold calling blueprints targeting billion-dollar procurement teams.</p>
                </div>
              </div>
              
              <div className="flex gap-4 p-4 bg-stone-950/80 border border-stone-900 rounded">
                <BarChart3 className="w-8 h-8 text-blue-500 shrink-0" />
                <div>
                  <span className="font-mono text-2xs text-white uppercase block font-bold">Value Realization Models</span>
                  <p className="text-stone-500 text-3xs font-mono uppercase mt-1">Live spreadsheets showing clients immediate ROI in active sales discussions.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Graphical Representation block (Col 7) */}
          <div className="lg:col-span-7 bg-stone-950 border border-stone-900 rounded-lg p-8 relative overflow-hidden flex flex-col justify-between h-[360px] shadow-2xl">
            <div className="space-y-4">
              <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest block font-bold">
                MOCK HIGH-VALUE PIPELINE YIELD
              </span>
              <div className="h-44 bg-black/60 border border-stone-900/60 rounded p-4 flex flex-col justify-end space-y-3 relative">
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  <span className="font-mono text-4xs text-stone-500 uppercase">Interactive Yield Track</span>
                </div>
                
                {/* Horizontal bars mapping skill retrain with performance */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between font-mono text-4xs text-stone-400 mb-1">
                      <span>BEFORE SKARTO (Legacy outbound)</span>
                      <span>18% Deal Win Rate</span>
                    </div>
                    <div className="h-2 w-full bg-stone-900 rounded-full overflow-hidden">
                      <div className="h-full w-[18%] bg-stone-600 rounded-full" />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between font-mono text-4xs text-blue-500 mb-1 font-bold">
                      <span>AFTER SKARTO (Consultative discovery)</span>
                      <span>44% Deal Win Rate</span>
                    </div>
                    <div className="h-2 w-full bg-stone-900 rounded-full overflow-hidden">
                      <div className="h-full w-[44%] bg-blue-500 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.4)]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-mono text-4xs text-emerald-500 mb-1 font-bold">
                      <span>WITH CONTINUOUS REVENUE OPERATIONS</span>
                      <span>61% Deal Win Rate</span>
                    </div>
                    <div className="h-2 w-full bg-stone-900 rounded-full overflow-hidden">
                      <div className="h-full w-[61%] bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-900/60 flex justify-between items-center text-stone-500 font-mono text-4xs uppercase">
              <span>SYSTEM: PIPELINE HYGIENE AUDITED</span>
              <span>ESTIMATED YIELD: +2.4x LTV VALUE</span>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom CTA Block */}
      <div className="py-16 text-center space-y-6 relative overflow-hidden bg-stone-950/60 border border-stone-900 rounded-lg max-w-5xl mx-auto">
        <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
        <span className="font-mono text-3xs text-blue-500 uppercase tracking-widest block font-bold">
          STRATEGIC AUDIT INITIATION
        </span>
        <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
          Retrain Your Sales Force today.
        </h2>
        <p className="text-stone-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
          Stop bleeding pipeline capital. Connect with our principal advisors to design custom playbooks and kick off live, consultative sales coaching.
        </p>
        <div className="pt-4">
          <button className="group inline-flex items-center justify-center px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-2xs tracking-[0.15em] uppercase rounded-md transition-all duration-300 shadow-2xl shadow-blue-500/10 cursor-pointer">
            Begin Discovery Program
            <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
