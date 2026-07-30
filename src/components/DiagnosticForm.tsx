import { useState, ChangeEvent, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DiagnosticInput } from "../types";
import { 
  Zap, 
  Building2, 
  Target, 
  Terminal,
  Loader2,
  CheckCircle,
  Compass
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
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

    try {
      const response = await fetch("/api/diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to submit.");
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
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
              {!submitted && !isLoading && (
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
                    Fill in your details on the left and we'll get back to you with a tailored advisory assessment.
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

              {submitted && !isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center text-center my-auto py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6">
                    <CheckCircle className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-black text-white tracking-tight mb-3">
                    Thank You, {formData.businessName}
                  </h3>
                  <p className="text-stone-400 text-sm max-w-md leading-relaxed">
                    Your diagnostic information has been received. Our principal advisory team will review your submission and reach out within 24-48 hours with a preliminary strategic assessment.
                  </p>
                  <p className="text-stone-500 text-xs mt-4 font-mono uppercase tracking-wider">
                    We look forward to building your growth blueprint.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
