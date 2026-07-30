import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TrendingUp, ShieldCheck, Cpu, Target, ArrowRight, Layers, Users, Zap } from "lucide-react";

interface CounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

function AnimatedCounter({ target, prefix = "", suffix = "", duration = 1400 }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    const totalFrames = 60;
    const increment = end / totalFrames;
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      start += increment;
      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, duration / totalFrames);

    return () => clearInterval(timer);
  }, [target, duration]);

  return (
    <span>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function ImpactNumbers() {
  const [activeMetric, setActiveMetric] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"strategic" | "operational">("strategic");

  const detailedMetrics = [
    {
      value: "₹50Cr+",
      number: 50,
      prefix: "₹",
      suffix: "Cr+",
      label: "MARKETING & SALES REVENUE GENERATED",
      context: "Verified Revenue Impact",
      description: "Combined marketing and sales revenue generated for our clients through data-driven campaigns, optimized sales funnels, and strategic GTM executions.",
      pillars: ["50+ Campaigns Executed", "Avg ROAS of 4.8x", "85% Client Retention Rate"],
    },
    {
      value: "4.2x",
      number: 4.2,
      prefix: "",
      suffix: "x",
      label: "AVERAGE REVENUE MULTIPLIER",
      context: "Post-Engagement Revenue Growth",
      description: "The average revenue multiple our startup clients achieve within 12 months of completing our strategic engagement.",
      pillars: ["-60% Average CAC Reduction", "+3.8x LTV/CAC Ratio", "9.6 Weeks to Break-Even"],
    },
    {
      value: "50+",
      number: 50,
      prefix: "",
      suffix: "+",
      label: "STARTUPS ACCELERATED",
      context: "Across Seed to Series A",
      description: "From solo founders with an idea to venture-backed companies scaling across India and global markets — we've helped over 50 startups find their path.",
      pillars: ["Zero to Market Programs", "GTM Sprint Playbooks", "Founder Coaching Pipelines"],
    }
  ];

  return (
    <section id="impact-metrics" className="relative py-32 bg-[#020202] border-y border-stone-900/60 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Microgrid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.015] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
      
      {/* Elite subtle blue glow flare */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-blue-900/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-900/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 pb-12 border-b border-stone-900/80">
          <div>
            <span className="font-mono text-xs font-bold text-blue-500 uppercase tracking-[0.25em] block mb-4">
              SECTION 02 // PERFORMANCE STATISTICS
            </span>
            <h2 className="text-4xl sm:text-6xl font-sans font-black text-white tracking-tighter leading-none font-display">
              Unrivaled Metrics.
            </h2>
          </div>
          <p className="mt-6 md:mt-0 text-stone-400 text-sm md:text-base max-w-lg font-normal leading-relaxed">
            SKARTO measures success by the startups we help scale. Every metric you see represents real revenue, real users, and real capital raised — not vanity numbers.
          </p>
        </div>

        {/* Cinematic Massive Interactive Statistics Section (100px+ Typography) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 items-center">
          
          {/* Huge Interactive Display Selector (Left Column) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="font-mono text-3xs text-stone-500 tracking-[0.3em] uppercase mb-4">
              SELECT PARAMETER TO AUDIT
            </div>
            
            <div className="space-y-6">
              {detailedMetrics.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveMetric(idx)}
                  className={`group p-8 rounded-lg border text-left cursor-pointer transition-all duration-300 relative overflow-hidden ${
                    activeMetric === idx
                      ? "bg-stone-950 border-blue-500/85 shadow-2xl shadow-blue-500/5"
                      : "bg-[#060606]/45 border-stone-900 hover:border-stone-800 hover:bg-stone-950/40"
                  }`}
                >
                  {/* Highlight sidebar */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300 ${
                    activeMetric === idx ? "bg-blue-600" : "bg-transparent group-hover:bg-stone-800"
                  }`} />

                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="font-mono text-3xs text-stone-400 tracking-wider block mb-2 font-bold">
                        {item.label}
                      </span>
                      <h4 className="text-lg font-bold text-white tracking-tight">
                        {item.context}
                      </h4>
                    </div>
                    
                    <span className="font-mono text-xs text-stone-600">
                      [ 0{idx + 1} ]
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Screen Displaying Massive Typography (Right Column) */}
          <div className="lg:col-span-5 bg-[#050505] border border-stone-900 rounded-lg p-10 min-h-[460px] flex flex-col justify-between relative overflow-hidden shadow-2xl">
            {/* Visual background decor */}
            <div className="absolute top-0 right-0 w-px h-full bg-stone-900/45" />
            <div className="absolute bottom-10 right-10 text-stone-900 font-mono text-[180px] font-black leading-none select-none pointer-events-none z-0">
              0{activeMetric + 1}
            </div>

            <div className="relative z-10 space-y-6">
              <span className="font-mono text-3xs text-blue-500 tracking-[0.25em] uppercase block">
                AUDITED STRATEGIC REALIZATION
              </span>

              {/* Massive 140px Typography */}
              <div className="h-40 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={activeMetric}
                    initial={{ opacity: 0, scale: 0.9, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="text-7xl sm:text-8xl md:text-[110px] font-sans font-black text-white tracking-tighter leading-none"
                  >
                    <AnimatedCounter
                      target={detailedMetrics[activeMetric].number}
                      prefix={detailedMetrics[activeMetric].prefix}
                      suffix={detailedMetrics[activeMetric].suffix}
                    />
                  </motion.h3>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMetric}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <p className="text-stone-400 text-sm leading-relaxed">
                    {detailedMetrics[activeMetric].description}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-stone-900">
                    <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest block font-bold mb-3">
                      KEY VALUE PARAMETERS:
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                      {detailedMetrics[activeMetric].pillars.map((pill, pIdx) => (
                        <div key={pIdx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                          <span className="text-stone-300 text-xs font-mono">{pill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>



      </div>
    </section>
  );
}
