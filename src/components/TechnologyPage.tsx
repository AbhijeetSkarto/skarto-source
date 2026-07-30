import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Server, Shield, Brain, Sparkles, Activity, Zap, CheckCircle, Database, ChevronRight, Play, RefreshCw } from "lucide-react";

interface TechNode {
  id: string;
  name: string;
  short: string;
  desc: string;
  latency: string;
  security: string;
  icon: any;
}

export default function TechnologyPage() {
  const [activeNode, setActiveNode] = useState<string>("ingest");
  
  // Interactive Simulator State
  const [throughput, setThroughput] = useState<number>(350); // RPS
  const [contextWindow, setContextWindow] = useState<number>(128); // k tokens
  const [guardrailRigor, setGuardrailRigor] = useState<number>(85); // %
  const [isSimulating, setIsSimulating] = useState<boolean>(true);

  // Dynamic calculations based on state to show real engineering parameters
  const calculatedLatency = Math.max(12, Math.round((contextWindow * 1.5) + (throughput * 0.08) - (guardrailRigor * 0.1)));
  const calculatedIntegrity = Math.min(99.99, (80 + (guardrailRigor * 0.18) + (contextWindow * 0.03))).toFixed(2);
  const cpuLoad = Math.min(100, Math.round((throughput * 0.22) + (contextWindow * 0.15)));
  
  const techNodes: TechNode[] = [
    {
      id: "ingest",
      name: "Sovereign Ingestion Gateway",
      short: "Secure Telemetry API Endpoint",
      desc: "An edge-cached, highly available ingestion node built to process and clean telemetry data from client channels under strict AES-256 protocols.",
      latency: "12ms",
      security: "Enterprise Encrypted",
      icon: <Server className="w-5 h-5" />
    },
    {
      id: "vector",
      name: "Vector & Semantic Embedding Engine",
      short: "Hybrid Semantic Search Pipeline",
      desc: "Transforms unstructured user logs, PDF whitepapers, and operational graphs into hyper-dense vectors mapped in real-time, enabling sub-100ms context matching.",
      latency: "45ms",
      security: "VPC Isolated",
      icon: <Database className="w-5 h-5" />
    },
    {
      id: "orchestrator",
      name: "Gemini Reasoning Core",
      short: "Agentic Cognitive Dispatcher",
      desc: "SKARTO's customized server-side agentic brain. Leverages Gemini models for advanced chain-of-thought, intent resolution, and secure tool calling.",
      latency: "180ms",
      security: "Double-Guardrailed",
      icon: <Brain className="w-5 h-5" />
    },
    {
      id: "edge",
      name: "Decoupled Serverless Delivery",
      short: "Microservice Response Node",
      desc: "Caches and dispatches reasoning outputs into client-facing portals, minimizing browser resource footprint and maximizing security.",
      latency: "8ms",
      security: "TLS 1.3 Secure",
      icon: <Cpu className="w-5 h-5" />
    }
  ];

  const activeNodeData = techNodes.find(n => n.id === activeNode) || techNodes[0];

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 space-y-24">
      {/* Title */}
      <div className="pb-8 border-b border-stone-900 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-[0.25em] block mb-3">
            SECTION 04 // THE ARCHITECTURE
          </span>
          <h2 className="text-4xl md:text-6xl font-sans font-black text-white tracking-tighter font-display">
            The Digital Core.
          </h2>
        </div>
        <p className="text-stone-400 text-sm max-w-md md:text-right font-sans">
          Bypassing slow slides. We build secure, modular microservices and automated agentic groundings configured for high-scale enterprise operations.
        </p>
      </div>

      {/* Grid 1: The Interactive Cognitive Stack (Visual Framework) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Visual Pipeline Stack (Col 6) */}
        <div className="lg:col-span-6 space-y-4">
          <span className="font-mono text-3xs font-black text-stone-500 uppercase tracking-[0.25em] block mb-2">
            INTELLIGENT REASONING STACK // CLICK TO EXPAND
          </span>
          
          <div className="space-y-3">
            {techNodes.map((node) => {
              const isActive = activeNode === node.id;
              return (
                <button
                  key={node.id}
                  onClick={() => setActiveNode(node.id)}
                  className={`w-full text-left p-5 rounded-lg border transition-all duration-300 relative overflow-hidden flex items-center justify-between cursor-pointer group ${
                    isActive
                      ? "bg-stone-950 border-blue-500/60 shadow-xl shadow-blue-500/5"
                      : "bg-stone-900/20 border-stone-900 hover:border-stone-800 text-stone-400 hover:text-stone-200"
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 h-full w-1 bg-blue-500" />
                  )}
                  
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-md ${isActive ? "bg-blue-500/10 border border-blue-500/20 text-blue-500" : "bg-stone-950 border border-stone-900"}`}>
                      {node.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                        {node.name}
                      </h4>
                      <span className="text-[10px] text-stone-500 font-mono mt-0.5 block uppercase tracking-wide">
                        {node.short}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-4xs bg-stone-950 border border-stone-900 px-2.5 py-1 text-stone-500 rounded uppercase">
                      {node.latency}
                    </span>
                    <ChevronRight className={`w-4 h-4 text-stone-600 transition-transform ${isActive ? "translate-x-1 text-blue-500" : "group-hover:translate-x-1"}`} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Spec Canvas (Col 6) */}
        <div className="lg:col-span-6 bg-stone-950 border border-stone-900 p-8 rounded-lg relative overflow-hidden min-h-[380px] flex flex-col justify-between shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-transparent rounded-bl-full pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNodeData.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3.5 pb-4 border-b border-stone-900">
                <span className="p-2.5 bg-blue-500/10 border border-blue-500/25 text-blue-500 rounded">
                  {activeNodeData.icon}
                </span>
                <div>
                  <span className="font-mono text-3xs text-blue-500 uppercase tracking-widest block font-bold">
                    MODULE SPECIFICATIONS
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {activeNodeData.name}
                  </h3>
                </div>
              </div>

              <p className="text-stone-300 text-sm leading-relaxed">
                {activeNodeData.desc}
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-stone-900/30 border border-stone-900 rounded">
                  <span className="text-stone-500 font-mono text-4xs uppercase block mb-1">
                    Internal Dispatch Latency
                  </span>
                  <span className="text-white font-mono text-sm font-bold">
                    {activeNodeData.latency}
                  </span>
                </div>
                <div className="p-4 bg-stone-900/30 border border-stone-900 rounded">
                  <span className="text-stone-500 font-mono text-4xs uppercase block mb-1">
                    Security Architecture
                  </span>
                  <span className="text-blue-500 font-mono text-sm font-bold uppercase">
                    {activeNodeData.security}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-stone-900 flex items-center justify-between text-stone-600 font-mono text-4xs uppercase">
            <span>SKARTO COGNITIVE PLATFORM v2.6</span>
            <span>END-TO-END TLS ENCRYPTION</span>
          </div>
        </div>
      </div>

      {/* Grid 2: Interactive Telemetry Simulator (Show Instead of Telling) */}
      <div className="bg-[#020202] border border-stone-900 p-8 rounded-lg shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#090909_1px,transparent_1px),linear-gradient(to_bottom,#090909_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12">
          {/* Simulator Controls */}
          <div className="lg:w-1/2 space-y-6">
            <div>
              <span className="font-mono text-xs font-bold text-blue-500 uppercase tracking-[0.25em] block mb-3">
                REAL-TIME TELEMETRY SYSTEM SIMULATOR
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
                Adjust Enterprise Variables.
              </h3>
              <p className="text-stone-400 text-xs mt-2 max-w-md font-normal leading-relaxed">
                Tune these operational metrics to simulate cognitive pipeline behavior, throughput limits, and security guardrail response vectors instantly.
              </p>
            </div>

            <div className="space-y-5">
              {/* Variable 1: Throughput */}
              <div className="space-y-2">
                <div className="flex justify-between font-mono text-3xs uppercase">
                  <span className="text-stone-400">Throughput Demand</span>
                  <span className="text-white font-bold">{throughput} RPS</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="25"
                  value={throughput}
                  onChange={(e) => setThroughput(Number(e.target.value))}
                  className="w-full h-1 bg-stone-900 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
                />
              </div>

              {/* Variable 2: Context Window */}
              <div className="space-y-2">
                <div className="flex justify-between font-mono text-3xs uppercase">
                  <span className="text-stone-400">Context Window Size</span>
                  <span className="text-white font-bold">{contextWindow}k Tokens</span>
                </div>
                <input
                  type="range"
                  min="8"
                  max="512"
                  step="8"
                  value={contextWindow}
                  onChange={(e) => setContextWindow(Number(e.target.value))}
                  className="w-full h-1 bg-stone-900 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
                />
              </div>

              {/* Variable 3: Guardrail Rigor */}
              <div className="space-y-2">
                <div className="flex justify-between font-mono text-3xs uppercase">
                  <span className="text-stone-400">Guardrail Rigor Index</span>
                  <span className="text-white font-bold">{guardrailRigor}% Strict</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={guardrailRigor}
                  onChange={(e) => setGuardrailRigor(Number(e.target.value))}
                  className="w-full h-1 bg-stone-900 rounded-lg appearance-none cursor-pointer accent-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={() => {
                setThroughput(350);
                setContextWindow(128);
                setGuardrailRigor(85);
              }}
              className="inline-flex items-center gap-2 text-3xs font-mono font-bold uppercase tracking-widest text-stone-500 hover:text-white transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Variables
            </button>
          </div>

          {/* Futuristic Scope & Telemetry Monitor */}
          <div className="lg:w-1/2 bg-black border border-stone-900/80 p-6 rounded-lg relative overflow-hidden flex flex-col justify-between h-[340px]">
            {/* Grid Line Header */}
            <div className="flex items-center justify-between pb-3 border-b border-stone-900">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isSimulating ? "bg-emerald-500 animate-pulse" : "bg-stone-700"}`} />
                <span className="font-mono text-4xs text-stone-400 uppercase tracking-widest">
                  LIVE TELEMETRY FEED // COMPILING MODEL
                </span>
              </div>
              <Activity className="w-4 h-4 text-stone-600" />
            </div>

            {/* Scope Graph (Interactive visual block representing active compiling code) */}
            <div className="flex items-center justify-center relative my-4 h-24 overflow-hidden border border-stone-900/60 bg-[#040404] rounded">
              <div className="absolute inset-0 pointer-events-none flex justify-between px-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-px h-full bg-stone-900/40" />
                ))}
              </div>
              {/* Dynamic pulse wave based on calculated latency and throughput */}
              <svg className="w-full h-16 stroke-blue-500/80 fill-none" strokeWidth="1.5">
                <path d={`M 0,30 Q 30,${calculatedLatency % 40} 60,30 T 120,${40 - (calculatedLatency % 20)} T 180,30 T 240,${15 + (cpuLoad % 20)} T 300,30 T 360,${30 - (calculatedLatency % 15)} T 420,30 T 480,${30 + (calculatedLatency % 20)} T 540,30 T 600,30`} />
              </svg>
            </div>

            {/* Real-time Dynamic Metrics Output */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-stone-950 border border-stone-900/80 p-3 rounded text-center">
                <span className="text-stone-500 font-mono text-[9px] uppercase block mb-1">
                  EST. LATENCY
                </span>
                <span className="text-white font-mono text-base font-bold">
                  {calculatedLatency}ms
                </span>
              </div>
              <div className="bg-stone-950 border border-stone-900/80 p-3 rounded text-center">
                <span className="text-stone-500 font-mono text-[9px] uppercase block mb-1">
                  INTEGRITY
                </span>
                <span className="text-blue-500 font-mono text-base font-bold">
                  {calculatedIntegrity}%
                </span>
              </div>
              <div className="bg-stone-950 border border-stone-900/80 p-3 rounded text-center">
                <span className="text-stone-500 font-mono text-[9px] uppercase block mb-1">
                  CPU LOAD
                </span>
                <span className="text-rose-500 font-mono text-base font-bold">
                  {cpuLoad}%
                </span>
              </div>
            </div>

            {/* Compliance footnote */}
            <div className="pt-3 border-t border-stone-900/60 flex justify-between items-center text-stone-500 font-mono text-[8px] uppercase">
              <span>SYSTEM LOAD: {throughput > 600 ? "HEAVY DEMAND" : "STABLE"}</span>
              <span>ISO 27001 SECURE SCHEMA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
