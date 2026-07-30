import { useState, ChangeEvent, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DiagnosticInput, DiagnosticResult } from "../types";
import { MOCK_DIAGNOSTIC_RESPONSE } from "../data";
import { 
  Zap, 
  ArrowRight, 
  Activity, 
  Cpu, 
  HelpCircle, 
  TrendingUp, 
  Users, 
  Building2, 
  Target, 
  Compass, 
  CheckCircle,
  FileText,
  AlertTriangle,
  Lightbulb,
  Terminal,
  Loader2,
  Lock
} from "lucide-react";

const INDUSTRIES = [
  "Fintech & Cross-Border Payments",
  "Heavy Industrial & Manufacturing",
  "Supply Chain, Logistics & Maritime",
  "Consumer Retail & E-Commerce",
  "Enterprise Software (SaaS)",
  "Healthcare & Biotechnology",
];

const COMPANY_SIZES = [
  "Early-Stage Startup (< $1M ARR)",
  "High-Growth Venture ($1M - $10M ARR)",
  "Mid-Market Scale-Up ($10M - $50M ARR)",
  "Enterprise Tier ($50M+ ARR)",
];

const CORE_CHALLENGES = [
  "Inefficient customer acquisition (Elevated CAC/Churn)",
  "Monolithic tech debt & slow engineering cycles",
  "Lack of actionable data-intelligence or AI integration",
  "Regulatory blockages during cross-border expansions",
  "Squeezed operating margins & inefficient processes",
];

const AI_ADOPTIONS = [
  "Level 1: No active models integrated",
  "Level 2: Basic automation & third-party AI APIs used",
  "Level 3: Custom pipelines or vector groundings deployed",
  "Level 4: Advanced multi-agent cognitive systems integrated",
];

export default function DiagnosticForm() {
  const [formData, setFormData] = useState<DiagnosticInput>({
    businessName: "",
    industry: INDUSTRIES[0],
    businessSize: COMPANY_SIZES[0],
    keyChallenge: CORE_CHALLENGES[0],
    aiAdoption: AI_ADOPTIONS[0],
    targetMarket: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"summary" | "swot" | "pillars" | "timeline" | "architecture">("summary");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const executeDiagnostic = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.businessName.trim()) {
      setError("Please specify your business or project name to proceed.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/gemini/diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to complete AI strategy mapping.");
      }

      const data = await response.json();
      setResult(data);
      setActiveTab("summary");
    } catch (err: any) {
      console.warn("AI Diagnostic backend failed, falling back to cached standard models:", err);
      // Fallback to high-quality local template so user is NEVER blocked
      setError("We encountered a service alignment delay (typical when Gemini API keys are not fully verified). For preview purposes, we have generated our signature SKARTO high-fidelity diagnostic framework instead.");
      setResult(MOCK_DIAGNOSTIC_RESPONSE);
      setActiveTab("summary");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="diagnostic" className="relative py-24 bg-stone-950 border-t border-stone-800 px-4 sm:px-6 lg:px-8">
      {/* Editorial Grid Lines */}
      <div className="absolute inset-0 pointer-events-none flex justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-px h-full bg-stone-900/20" />
        <div className="w-px h-full bg-stone-900/20" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs font-bold text-[#2563EB] uppercase tracking-widest block mb-3">
            Section 05 // Cognitive Decision Engine
          </span>
          <h2 className="text-4xl sm:text-5xl font-sans font-black text-white tracking-tight mb-6 font-display">
            Instant GTM & AI Diagnostic.
          </h2>
          <p className="text-stone-400 text-base md:text-lg font-normal leading-relaxed">
            Diagnose organizational blockages and receive a custom GTM strategy roadmap instantly. Combining McKinsey's rigor, BCG's transformation layers, and IDEO's creativity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Wizard Form (Left Panel - Span 5) */}
          <div className="lg:col-span-5 bg-stone-900/40 border border-stone-900 p-6 sm:p-8 rounded shadow-2xl relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#2563EB]" />
            
            <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-stone-900">
              <Terminal className="w-4.5 h-4.5 text-[#2563EB]" />
              <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                Strategic Diagnostic Wizard
              </span>
            </div>

            <form onSubmit={executeDiagnostic} className="space-y-5">
              
              {/* Business Name */}
              <div>
                <label className="block text-2xs font-mono font-bold text-stone-400 uppercase tracking-wider mb-2">
                  Client Organization / Venture Name *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-500">
                    <Building2 className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    placeholder="e.g. Acme Logistics, Valo Bank"
                    required
                    className="block w-full pl-10 pr-3 py-3 bg-stone-950 border border-stone-900 rounded text-stone-200 text-sm focus:border-[#2563EB]/55 focus:outline-none transition-colors font-sans"
                  />
                </div>
              </div>

              {/* Industry Selection */}
              <div>
                <label className="block text-2xs font-mono font-bold text-stone-400 uppercase tracking-wider mb-2">
                  Core Industry Vertical
                </label>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  className="block w-full px-3 py-3 bg-stone-950 border border-stone-900 rounded text-stone-300 text-sm focus:border-[#2563EB]/55 focus:outline-none transition-colors"
                >
                  {INDUSTRIES.map(ind => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
              </div>

              {/* Company Scale */}
              <div>
                <label className="block text-2xs font-mono font-bold text-stone-400 uppercase tracking-wider mb-2">
                  Current Corporate Scale
                </label>
                <select
                  name="businessSize"
                  value={formData.businessSize}
                  onChange={handleChange}
                  className="block w-full px-3 py-3 bg-stone-950 border border-stone-900 rounded text-stone-300 text-sm focus:border-[#2563EB]/55 focus:outline-none transition-colors"
                >
                  {COMPANY_SIZES.map(sz => (
                    <option key={sz} value={sz}>{sz}</option>
                  ))}
                </select>
              </div>

              {/* Target Audience */}
              <div>
                <label className="block text-2xs font-mono font-bold text-stone-400 uppercase tracking-wider mb-2">
                  Primary Target Market / ICP
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-500">
                    <Target className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    name="targetMarket"
                    value={formData.targetMarket}
                    onChange={handleChange}
                    placeholder="e.g. SME SaaS buyers, US cross-border workers"
                    className="block w-full pl-10 pr-3 py-3 bg-stone-950 border border-stone-900 rounded text-stone-200 text-sm focus:border-[#2563EB]/55 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Core Friction Point */}
              <div>
                <label className="block text-2xs font-mono font-bold text-stone-400 uppercase tracking-wider mb-2">
                  Core Organizational Challenge
                </label>
                <select
                  name="keyChallenge"
                  value={formData.keyChallenge}
                  onChange={handleChange}
                  className="block w-full px-3 py-3 bg-stone-950 border border-stone-900 rounded text-stone-300 text-sm focus:border-[#2563EB]/55 focus:outline-none transition-colors"
                >
                  {CORE_CHALLENGES.map(ch => (
                    <option key={ch} value={ch}>{ch}</option>
                  ))}
                </select>
              </div>

              {/* AI Adoption */}
              <div>
                <label className="block text-2xs font-mono font-bold text-stone-400 uppercase tracking-wider mb-2">
                  Current AI Integration Level
                </label>
                <select
                  name="aiAdoption"
                  value={formData.aiAdoption}
                  onChange={handleChange}
                  className="block w-full px-3 py-3 bg-stone-950 border border-stone-900 rounded text-stone-300 text-sm focus:border-[#2563EB]/55 focus:outline-none transition-colors"
                >
                  {AI_ADOPTIONS.map(ad => (
                    <option key={ad} value={ad}>{ad}</option>
                  ))}
                </select>
              </div>

              {/* Action Trigger */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center py-4 bg-[#2563EB] hover:bg-[#1d4ed8] text-white rounded font-mono font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:scale-101 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2.5 animate-spin" />
                    Analyzing Market Vectors...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2.5" />
                    Formulate Advisory Deck
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Diagnostic Outputs Dashboard (Right Panel - Span 7) */}
          <div className="lg:col-span-7 flex flex-col h-full min-h-[550px] bg-stone-900/30 border border-stone-800 rounded-lg p-6 sm:p-8 relative">
            
            <AnimatePresence mode="wait">
              {!result && !isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center my-auto py-12"
                >
                  <div className="w-16 h-16 rounded bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-600 mb-6 animate-pulse">
                    <Compass className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                    Awaiting Business Parameters
                  </h3>
                  <p className="text-stone-500 text-sm max-w-sm font-normal">
                    Submit your enterprise variables on the left to activate SKARTO's decision engine and generate a high-end advisory dossier.
                  </p>
                </motion.div>
              )}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center my-auto py-12"
                >
                  <div className="relative w-16 h-16 mb-8">
                    <div className="absolute inset-0 rounded-full border-2 border-[#2563EB]/10 border-t-[#2563EB] animate-spin" />
                    <div className="absolute inset-2 rounded-full border-2 border-stone-800/10 border-b-stone-400 animate-spin" style={{ animationDirection: "reverse" }} />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight mb-3">
                    Formulating Advisory Dossier
                  </h3>
                  <p className="text-stone-400 text-sm max-w-sm font-normal mb-1 font-mono uppercase tracking-widest text-3xs animate-pulse text-[#2563EB]">
                    Running structural value audits
                  </p>
                  <p className="text-stone-500 text-xs max-w-xs leading-relaxed">
                    Executing SWOT matrix mappings, decoupling monolith barriers, and synthesizing GTM rollout timetables.
                  </p>
                </motion.div>
              )}

              {result && !isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col h-full"
                >
                  {/* Alert banner if error occurred but fallback activated */}
                  {error && (
                    <div className="mb-6 p-4 rounded bg-[#2563EB]/10 border border-[#2563EB]/30 flex items-start gap-3">
                      <AlertTriangle className="w-4.5 h-4.5 text-[#2563EB] shrink-0 mt-0.5" />
                      <p className="text-stone-300 text-2xs font-mono leading-relaxed">{error}</p>
                    </div>
                  )}

                  {/* Header metadata */}
                  <div className="mb-6 pb-4 border-b border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest">
                        Advisory Dossier for
                      </span>
                      <h4 className="text-2xl font-black text-white tracking-tight">
                        {formData.businessName}
                      </h4>
                    </div>
                    <span className="font-mono text-2xs bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 px-2.5 py-1 rounded-md uppercase self-start">
                      {formData.industry.split(" ")[0]} Vertical
                    </span>
                  </div>

                  {/* Tabs control */}
                  <div className="flex flex-wrap gap-1.5 border-b border-stone-800 pb-4 mb-6">
                    {(["summary", "swot", "pillars", "timeline", "architecture"] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-3 py-1.5 rounded text-2xs font-mono font-bold uppercase transition-all duration-300 cursor-pointer ${
                          activeTab === tab
                            ? "bg-stone-800 text-white border border-stone-700"
                            : "text-stone-400 hover:text-stone-200 hover:bg-stone-900/60"
                        }`}
                      >
                        {tab === "summary" && "Appraisal"}
                        {tab === "swot" && "SWOT"}
                        {tab === "pillars" && "Strategic Pillars"}
                        {tab === "timeline" && "Timeline"}
                        {tab === "architecture" && "Tech & Concept"}
                      </button>
                    ))}
                  </div>

                  {/* Tab Contents */}
                  <div className="flex-grow">
                    <AnimatePresence mode="wait">
                      
                      {/* Summary Tab */}
                      {activeTab === "summary" && (
                        <motion.div
                          key="summary-tab"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-6"
                        >
                          <div className="p-6 bg-stone-900/60 border border-stone-900 rounded relative overflow-hidden">
                            <span className="font-mono text-3xs text-[#2563EB] uppercase tracking-widest font-black block mb-3">
                              EXECUTIVE APPRAISAL BRIEF
                            </span>
                            <p className="text-stone-200 text-sm md:text-base leading-relaxed font-normal italic">
                              "{result.executiveSummary}"
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-stone-900/20 border border-stone-900 p-5 rounded flex items-start gap-3">
                              <Building2 className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                              <div>
                                <h5 className="font-sans text-xs font-bold text-white uppercase tracking-wider mb-1">
                                  Current Footprint
                                </h5>
                                <p className="text-stone-400 text-xs">
                                  {formData.businessSize}
                                </p>
                              </div>
                            </div>

                            <div className="bg-stone-900/20 border border-stone-900 p-5 rounded flex items-start gap-3">
                              <Target className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                              <div>
                                <h5 className="font-sans text-xs font-bold text-white uppercase tracking-wider mb-1">
                                  Primary Market Aim
                                </h5>
                                <p className="text-stone-400 text-xs">
                                  {formData.targetMarket || "Global/Enterprise Tier"}
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* SWOT Tab */}
                      {activeTab === "swot" && (
                        <motion.div
                          key="swot-tab"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                        >
                          {/* Strengths */}
                          <div className="bg-stone-900/20 border border-stone-900 p-5 rounded">
                            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-stone-900/60">
                              <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                              <h5 className="font-mono text-2xs font-black text-white uppercase tracking-wider">
                                STRENGTHS
                              </h5>
                            </div>
                            <ul className="space-y-2">
                              {result.swotAnalysis.strengths.map((str, idx) => (
                                <li key={idx} className="flex gap-2 text-[#D1D5DB]/85 text-xs leading-relaxed">
                                  <span className="text-[#2563EB] font-bold">•</span>
                                  <span>{str}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Weaknesses */}
                          <div className="bg-stone-900/20 border border-stone-900 p-5 rounded">
                            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-stone-900/60">
                              <span className="w-2 h-2 rounded-full bg-stone-500" />
                              <h5 className="font-mono text-2xs font-black text-white uppercase tracking-wider">
                                WEAKNESSES
                              </h5>
                            </div>
                            <ul className="space-y-2">
                              {result.swotAnalysis.weaknesses.map((wk, idx) => (
                                <li key={idx} className="flex gap-2 text-[#D1D5DB]/85 text-xs leading-relaxed">
                                  <span className="text-stone-500 font-bold">•</span>
                                  <span>{wk}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Opportunities */}
                          <div className="bg-stone-900/20 border border-stone-900 p-5 rounded">
                            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-stone-900/60">
                              <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                              <h5 className="font-mono text-2xs font-black text-white uppercase tracking-wider">
                                OPPORTUNITIES
                              </h5>
                            </div>
                            <ul className="space-y-2">
                              {result.swotAnalysis.opportunities.map((opp, idx) => (
                                <li key={idx} className="flex gap-2 text-[#D1D5DB]/85 text-xs leading-relaxed">
                                  <span className="text-[#2563EB] font-bold">•</span>
                                  <span>{opp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Threats */}
                          <div className="bg-stone-900/20 border border-stone-900 p-5 rounded">
                            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-stone-900/60">
                              <span className="w-2 h-2 rounded-full bg-stone-400" />
                              <h5 className="font-mono text-2xs font-black text-white uppercase tracking-wider">
                                THREATS
                              </h5>
                            </div>
                            <ul className="space-y-2">
                              {result.swotAnalysis.threats.map((thr, idx) => (
                                <li key={idx} className="flex gap-2 text-[#D1D5DB]/85 text-xs leading-relaxed">
                                  <span className="text-stone-400 font-bold">•</span>
                                  <span>{thr}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}

                      {/* Pillars Tab */}
                      {activeTab === "pillars" && (
                        <motion.div
                          key="pillars-tab"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-4"
                        >
                          {result.strategicPillars.map((pillar, idx) => (
                            <div key={idx} className="p-5 bg-stone-900/25 border border-stone-900 rounded relative">
                              <div className="flex items-start justify-between gap-4 mb-2">
                                <h5 className="font-sans text-sm font-bold text-white">
                                  {pillar.title}
                                </h5>
                                <span className="font-mono text-3xs font-black text-[#2563EB] bg-[#2563EB]/5 px-2 py-0.5 rounded border border-[#2563EB]/10 shrink-0">
                                  PILLAR 0{idx + 1}
                                </span>
                              </div>
                              <p className="text-[#D1D5DB]/75 text-xs leading-relaxed mb-4">
                                {pillar.explanation}
                              </p>
                              <div className="flex items-center gap-2 text-xs bg-stone-950 p-3 rounded border border-stone-900/40">
                                <TrendingUp className="w-4 h-4 text-[#2563EB] shrink-0" />
                                <span className="font-mono text-3xs text-stone-400 uppercase tracking-widest shrink-0">
                                  EXPECTED IMPACT INDEX:
                                </span>
                                <span className="text-[#2563EB] font-bold text-2xs ml-1 font-mono">
                                  {pillar.impactMeasure}
                                </span>
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      )}

                      {/* Timeline Tab */}
                      {activeTab === "timeline" && (
                        <motion.div
                          key="timeline-tab"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-6"
                        >
                          <div className="space-y-4 relative pl-4 before:absolute before:left-1 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-900">
                            {result.gtmTimeline.map((item, idx) => (
                              <div key={idx} className="relative">
                                {/* Timeline Dot */}
                                <div className="absolute -left-5 top-1.5 w-2 h-2 rounded-full bg-[#2563EB] border-2 border-stone-950 shadow-md shadow-[#2563EB]/10" />
                                
                                <div className="p-4 bg-stone-900/15 border border-stone-900 rounded">
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                                    <h5 className="font-sans text-xs font-bold text-white uppercase tracking-wider">
                                      {item.phase}
                                    </h5>
                                    <span className="font-mono text-3xs text-[#2563EB] font-semibold uppercase">
                                      {item.duration}
                                    </span>
                                  </div>
                                  <ul className="space-y-1.5">
                                    {item.objectives.map((obj, oIdx) => (
                                      <li key={oIdx} className="flex items-start gap-2 text-[#D1D5DB]/80 text-xs leading-relaxed">
                                        <CheckCircle className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                                        <span>{obj}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {/* Architecture & Concept Tab */}
                      {activeTab === "architecture" && (
                        <motion.div
                          key="architecture-tab"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-6"
                        >
                          {/* Tech Stack */}
                          <div className="p-5 bg-stone-900/20 border border-stone-900 rounded">
                            <div className="flex items-center gap-2 mb-3">
                              <Cpu className="w-4.5 h-4.5 text-[#2563EB]" />
                              <h5 className="font-mono text-2xs font-black text-white uppercase tracking-wider">
                                RECOMMENDED CORE ARCHITECTURE LAYERS
                              </h5>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              {result.technologyStack.map((tech, idx) => (
                                <div key={idx} className="bg-stone-950 p-3 rounded border border-stone-900/60 flex flex-col justify-between">
                                  <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest block mb-2">
                                    LAYER 0{idx + 1}
                                  </span>
                                  <p className="text-stone-200 text-xs leading-tight font-medium">
                                    {tech}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* IDEO Concept */}
                          <div className="p-5 bg-stone-900/20 border border-stone-900 rounded relative overflow-hidden">
                            <div className="absolute top-4 right-4 text-[#2563EB]/10">
                              <Lightbulb className="w-16 h-16 stroke-[1]" />
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                              <Lightbulb className="w-4.5 h-4.5 text-[#2563EB]" />
                              <h5 className="font-mono text-2xs font-black text-white uppercase tracking-wider">
                                IDEO-INSPIRED CREATIVE CONCEPT
                              </h5>
                            </div>
                            <p className="text-[#D1D5DB]/80 text-xs leading-relaxed relative z-10">
                              {result.ideationConcept}
                            </p>
                          </div>
                        </motion.div>
                      )}

                    </AnimatePresence>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
