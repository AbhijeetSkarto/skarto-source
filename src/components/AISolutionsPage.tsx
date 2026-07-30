import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Brain, Sparkles, Database, Shield, Cpu, Play, Workflow, ArrowRight, CheckCircle2, Zap, Radio, Terminal, ChevronRight } from "lucide-react";

interface AIServiceNode {
  title: string;
  category: string;
  description: string;
  impact: string;
  tech: string[];
}

export default function AISolutionsPage() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [testQuery, setTestQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [executionOutput, setExecutionOutput] = useState<string[]>([]);

  const aiCapabilities: AIServiceNode[] = [
    {
      title: "Autonomous Multi-Agent Systems",
      category: "Workflows & Agentic Teams",
      description: "Deploy collections of specialized, self-correcting AI agents that coordinate complex tasks—from financial audit reconciliation to automated legal document parsing—without human-in-the-loop dependencies.",
      impact: "Reduces operational overhead by up to 82% while securing absolute SLA response times.",
      tech: ["Gemini 1.5 Pro / Flash Reasoning", "LangChain Agentic Pools", "Decoupled Serverless Run-loops"]
    },
    {
      title: "Knowledge Graphs & Context-Aware Grounding (RAG)",
      category: "Data Integrity & Semantics",
      description: "Convert massive, unstructured enterprise data lakes, compliance manuals, and historical logs into highly indexable vector maps. Powering instant, hallucination-free retrieval grounded in truth.",
      impact: "Enables natural-language exploration of multi-million record archives in sub-200ms.",
      tech: ["Sovereign Vector Databases", "Semantic Correlation Layers", "Secure Context Injection"]
    },
    {
      title: "Cognitive Sales & Support Dispatchers",
      category: "Conversational Automation",
      description: "Implement high-fidelity, fine-tuned customer engagement models that parse user intent, access CRM APIs safely, and generate personalized, compliance-aligned proposals or solutions automatically.",
      impact: "Boosts qualification speed by 5x and scales support operations infinitely.",
      tech: ["Custom Fine-Tuning Models", "Enterprise Tool Gateways", "TLS 1.3 State Containers"]
    },
    {
      title: "Enterprise Process & Core Automation",
      category: "Operational Efficiency",
      description: "Automate core business pipelines by replacing outdated rule-based RPA with adaptive cognitive pipelines that handle unexpected invoice anomalies, shipping discrepancies, and GTM data changes.",
      impact: "Eliminates administrative bottlenecks and prevents millions in operational capital leakage.",
      tech: ["Adaptive Inference Systems", "Automated Trigger Webhooks", "Continuous Quality Audits"]
    }
  ];

  const handleRunSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testQuery.trim() || isProcessing) return;

    setIsProcessing(true);
    setExecutionOutput([]);

    const steps = [
      "Initializing secure sandbox routing...",
      "Parsing user query and extracting intent entities...",
      "Searching vector data repositories (~42,000 corporate records)...",
      "Drafting compliance-verified reasoning framework...",
      "Compiling final optimal strategic roadmap response..."
    ];

    let currentStepIdx = 0;
    const interval = setInterval(() => {
      if (currentStepIdx < steps.length) {
        setExecutionOutput(prev => [...prev, `[system] ${steps[currentStepIdx]}`]);
        currentStepIdx++;
      } else {
        clearInterval(interval);
        setExecutionOutput(prev => [
          ...prev,
          `\n[SKARTO AI Core Response] Action completed successfully. We identified 3 severe cost inefficiencies in your supply pipeline. Recommendations: Transition storage to Cloud Native Tier 1 and ground dispatch loops.`
        ]);
        setIsProcessing(false);
      }
    }, 900);
  };

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 space-y-28">
      {/* Editorial Custom Hero */}
      <div className="pb-8 border-b border-stone-900 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-[0.25em] block mb-3">
            Practice Domain // Artificial Intelligence
          </span>
          <h1 className="text-4xl md:text-7xl font-sans font-black text-white tracking-tighter leading-none font-display">
            Cognitive Capital.
          </h1>
        </div>
        <p className="text-stone-400 text-sm md:text-base max-w-md md:text-right leading-relaxed">
          We bypass experimental playpens. We develop and scale sovereign, context-grounded AI architectures that take over complex, multi-step knowledge work securely.
        </p>
      </div>

      {/* Grid 1: Bento Style Presentation of AI Offerings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Capabilities Menu (Col 5) */}
        <div className="lg:col-span-5 space-y-4">
          <span className="font-mono text-3xs font-black text-stone-500 uppercase tracking-widest block mb-1">
            ENTERPRISE AI FRAMEWORKS
          </span>
          <div className="space-y-3">
            {aiCapabilities.map((cap, idx) => {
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
                        {cap.title}
                      </h4>
                      <span className="text-[10px] text-stone-500 font-mono mt-1 block uppercase">
                        {cap.category}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-stone-600 transition-transform ${isActive ? "translate-x-1 text-blue-500" : "group-hover:translate-x-1"}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Core Panel (Col 7) */}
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
                  <Brain className="w-5 h-5" />
                </span>
                <div>
                  <span className="font-mono text-[10px] text-blue-500 font-bold uppercase tracking-wider block">
                    {aiCapabilities[activeTab].category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    {aiCapabilities[activeTab].title}
                  </h3>
                </div>
              </div>

              <p className="text-stone-300 text-sm leading-relaxed">
                {aiCapabilities[activeTab].description}
              </p>

              <div className="p-4 bg-[#060606] border border-stone-900 rounded">
                <span className="font-mono text-3xs text-[#2563EB] uppercase tracking-widest block mb-1.5 font-bold">
                  PROJECTED STRATEGIC IMPACT
                </span>
                <p className="text-[#D1D5DB] text-xs leading-relaxed">
                  {aiCapabilities[activeTab].impact}
                </p>
              </div>

              <div>
                <span className="font-mono text-3xs text-stone-500 uppercase block mb-2 font-bold">
                  INTEGRATED COGNITIVE MODULES
                </span>
                <div className="flex flex-wrap gap-2">
                  {aiCapabilities[activeTab].tech.map((t, i) => (
                    <span key={i} className="font-mono text-4xs bg-[#090909] border border-stone-850 text-stone-400 px-3 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-stone-900 flex items-center justify-between text-stone-600 font-mono text-[10px]">
            <span>SKARTO AI SUITE v1.4</span>
            <span className="flex items-center gap-1.5 uppercase">
              <Shield className="w-3.5 h-3.5 text-blue-500" /> Grounded & Sandboxed
            </span>
          </div>
        </div>

      </div>

      {/* Grid 2: Interactive Query Analyzer Tool */}
      <div className="bg-[#020202] border border-stone-900/80 p-8 rounded-lg shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#080808_1px,transparent_1px),linear-gradient(to_bottom,#080808_1px,transparent_1px)] bg-[size:32px_32px] opacity-25" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Controls (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-widest block mb-2">
                COGNITIVE PILOT INTERACTION
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
                Trace the AI Core's Decisions.
              </h3>
              <p className="text-stone-400 text-xs mt-2 font-normal leading-relaxed">
                Enter an actual strategic query below. Our interactive model outlines its sequential analysis pipeline in real-time, showing how we protect and parse enterprise data lakes.
              </p>
            </div>

            <form onSubmit={handleRunSimulation} className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Find cost leaks in our SaaS subscription model"
                  value={testQuery}
                  onChange={(e) => setTestQuery(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-850 hover:border-stone-800 focus:border-blue-500 focus:outline-none p-4 rounded-md text-xs text-white placeholder-stone-600 font-sans transition-colors"
                />
              </div>
              <button
                type="submit"
                disabled={!testQuery.trim() || isProcessing}
                className="w-full group inline-flex items-center justify-center px-6 py-3.5 bg-stone-900 border border-stone-800 hover:border-blue-500/50 text-white font-mono font-bold text-[10px] tracking-widest uppercase rounded-md transition-all duration-300 disabled:opacity-40 cursor-pointer"
              >
                {isProcessing ? "Processing Core Pipelines..." : "Initialize Agent Loop"}
                <Play className="w-3.5 h-3.5 ml-2.5 text-blue-500 group-hover:scale-110 transition-transform" />
              </button>
            </form>
          </div>

          {/* Simulated Terminal Window (Col 7) */}
          <div className="lg:col-span-7 bg-black border border-stone-900 rounded-lg p-5 flex flex-col justify-between h-[360px] font-mono text-[10px] relative overflow-hidden">
            
            {/* Top terminal bar */}
            <div className="flex items-center justify-between pb-3 border-b border-stone-900">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                <span className="text-stone-500 uppercase text-3xs font-bold tracking-wider">
                  SKARTO_REASONING_CORE_CONSOLE
                </span>
              </div>
              <Terminal className="w-4 h-4 text-stone-700" />
            </div>

            {/* Scrollable outputs */}
            <div className="flex-1 my-4 space-y-2 overflow-y-auto pr-2 scrollbar-none text-stone-400">
              {executionOutput.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-stone-600">
                  <Radio className="w-8 h-8 text-stone-800 mb-3 animate-pulse" />
                  <p className="max-w-xs">Waiting to process. Enter a query on the left and dispatch the agent.</p>
                </div>
              ) : (
                executionOutput.map((out, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={out.startsWith("[SKARTO") ? "text-blue-400 font-semibold border-t border-stone-900 pt-3 mt-3" : "text-stone-400"}
                  >
                    {out}
                  </motion.div>
                ))
              )}
            </div>

            {/* Footers */}
            <div className="pt-3 border-t border-stone-900 flex items-center justify-between text-stone-600 text-3xs">
              <span>STATUS: {isProcessing ? "EXEC_LOOP_ACTIVE" : "AWAITING_TRIGGER"}</span>
              <span>SECURE COMPLIANCE: 100%</span>
            </div>
          </div>

        </div>
      </div>

      {/* Luxury Minimalist Section: Dedicated CTA */}
      <div className="py-16 text-center space-y-6 relative overflow-hidden bg-stone-950/60 border border-stone-900 rounded-lg max-w-5xl mx-auto">
        <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
        <span className="font-mono text-3xs text-blue-500 uppercase tracking-widest block font-bold">
          SECURE ENTRANCE
        </span>
        <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
          Commission a Custom AI Pilot.
        </h2>
        <p className="text-stone-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
          Unlock significant operational efficiencies. Book a discovery call to audit your existing databases and scope a fully compliant multi-agent system.
        </p>
        <div className="pt-4">
          <button className="group inline-flex items-center justify-center px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-2xs tracking-[0.15em] uppercase rounded-md transition-all duration-300 shadow-2xl shadow-blue-500/10 cursor-pointer">
            Explore Prototype Scope
            <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
