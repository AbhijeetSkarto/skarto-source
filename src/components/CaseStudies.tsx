import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CASE_STUDIES } from "../data";
import { CaseStudy } from "../types";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  LineChart, 
  Line 
} from "recharts";
import { 
  CheckCircle2, 
  TrendingUp, 
  Info, 
  ChevronRight, 
  ArrowUpRight, 
  BarChart4, 
  Activity, 
  Sparkles 
} from "lucide-react";

// Chart datasets corresponding to each case study
const CHART_DATA_MATRIX: Record<string, { name: string; value: number; value2?: number }[]> = {
  "fintech-startup-gtm": [
    { name: "Month 1", value: 20, value2: 42.0 },
    { name: "Month 2", value: 55, value2: 35.2 },
    { name: "Month 3", value: 110, value2: 28.0 },
    { name: "Month 4", value: 180, value2: 21.5 },
    { name: "Month 5", value: 290, value2: 16.8 },
    { name: "Month 6", value: 420, value2: 13.4 },
  ],
  "saas-market-expansion": [
    { name: "Q1-24", value: -4.2 },
    { name: "Q2-24", value: -2.1 },
    { name: "Q3-24", value: 1.5 },
    { name: "Q4-24", value: 5.8 },
    { name: "Q1-25", value: 10.2 },
    { name: "Q2-25", value: 14.5 },
  ],
  "startup-fundraising": [
    { name: "Week 0", value: 28 },
    { name: "Week 4", value: 18 },
    { name: "Week 8", value: 12 },
    { name: "Week 12", value: 7 },
    { name: "Week 16", value: 4 },
    { name: "Week 20", value: 2 },
  ],
};

const CUSTOM_TOOLTIP_STYLE = {
  backgroundColor: "#1c1917",
  border: "1px solid #44403c",
  borderRadius: "6px",
  color: "#f5f5f4",
};

const READING_TIMES: Record<string, string> = {
  "fintech-startup-gtm": "5 min",
  "saas-market-expansion": "6 min",
  "startup-fundraising": "4 min",
};

export default function CaseStudies() {
  const [activeStudy, setActiveStudy] = useState<CaseStudy>(CASE_STUDIES[0]);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("case-studies");
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const elementHeight = rect.height;
      const viewportHeight = window.innerHeight;

      // How much has the user scrolled past the top of the element
      const scrolledIn = -rect.top;
      const totalScrollable = elementHeight - viewportHeight + 150;

      if (scrolledIn < 0) {
        setScrollProgress(0);
      } else if (scrolledIn > totalScrollable) {
        setScrollProgress(100);
      } else {
        const progress = (scrolledIn / totalScrollable) * 100;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Recalculate immediately
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeStudy]);

  const chartData = CHART_DATA_MATRIX[activeStudy.id];

  const activeReadTime = parseInt(READING_TIMES[activeStudy.id] || "5");
  const minutesLeft = Math.max(1, Math.ceil(activeReadTime * (1 - scrollProgress / 100)));

  return (
    <section id="case-studies" className="relative py-32 bg-[#020202] border-t border-stone-900/60 px-4 sm:px-6 lg:px-8">
      {/* Decorative dots pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.015] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Editorial Heading Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-stone-900">
          <div>
            <span className="font-mono text-xs font-bold text-blue-500 uppercase tracking-[0.25em] block mb-3">
              SECTION 04 // CASE ENGAGEMENTS
            </span>
            <h2 className="text-4xl sm:text-5xl font-sans font-black text-white tracking-tighter leading-none font-display">
              Proven Outcomes.
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-stone-400 text-sm md:text-base max-w-sm font-normal">
            A review of real engagements demonstrating high-yield strategic and technological scaling. No approximations, only verified outcomes.
          </p>
        </div>

        {/* Portfolios Navigation Selector */}
        <div className="flex flex-wrap gap-3 mb-12">
          {CASE_STUDIES.map((study) => (
            <button
              key={study.id}
              onClick={() => setActiveStudy(study)}
              className={`px-6 py-4 rounded-md text-xs font-mono font-bold uppercase transition-all duration-300 cursor-pointer text-left border flex items-center gap-3 ${
                activeStudy.id === study.id
                  ? "bg-stone-950 text-white border-blue-500/80 shadow-2xl shadow-blue-500/5"
                  : "bg-[#060606]/45 border-stone-900 text-stone-400 hover:text-stone-200 hover:border-stone-800"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${activeStudy.id === study.id ? "bg-blue-500 animate-pulse" : "bg-stone-800"}`} />
              <div>
                <span className="block font-sans text-3xs font-semibold normal-case tracking-normal text-stone-500 mb-0.5">
                  {study.client} • {study.industry}
                </span>
                <span>{study.title.slice(0, 32)}...</span>
              </div>
            </button>
          ))}
        </div>

        {/* Detailed Case Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Timeline Description Block (Span 7) */}
          <div className="lg:col-span-7 bg-stone-950 border border-stone-900 p-6 sm:p-10 rounded-lg shadow-2xl relative overflow-hidden">
            
            {/* Dynamic Card reading progress bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-stone-900/60 z-10">
              <div 
                className="h-full bg-blue-500 transition-all duration-150 ease-out"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-900 pb-4 mb-6 pt-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest block">
                  ACTIVE CASE REPORT • {activeStudy.year}
                </span>
                <span className="text-stone-800">•</span>
                <span className="font-mono text-3xs text-stone-400 uppercase tracking-widest">
                  Est. Read: {READING_TIMES[activeStudy.id] || "5 min"}
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-3xs uppercase tracking-wider text-blue-500 font-bold">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
                Depth: {Math.round(scrollProgress)}% Read ({minutesLeft} min left)
              </div>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4">
              {activeStudy.title}
            </h3>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-8">
              {activeStudy.tags.map((tg) => (
                <span key={tg} className="text-4xs font-mono font-bold tracking-wider text-blue-500 uppercase px-2.5 py-1 rounded bg-blue-500/5 border border-blue-500/10">
                  {tg}
                </span>
              ))}
            </div>

            <p className="text-stone-300 text-sm leading-relaxed mb-8 italic">
              "{activeStudy.summary}"
            </p>

            {/* Problem & Solution Panels */}
            <div className="space-y-6">
              
              {/* Problem */}
              <div className="p-5 bg-stone-900/10 border border-stone-900 rounded-md flex gap-4">
                <div className="p-2 h-fit rounded bg-stone-950 border border-stone-900 text-stone-400 shrink-0">
                  <Info className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold text-white uppercase tracking-wider mb-1.5">
                    Strategic Friction & Challenge
                  </h4>
                  <p className="text-stone-400 text-xs leading-relaxed">
                    {activeStudy.problem}
                  </p>
                </div>
              </div>

              {/* Solution */}
              <div className="p-5 bg-stone-900/10 border border-stone-900 rounded-md flex gap-4">
                <div className="p-2 h-fit rounded bg-stone-950 border border-stone-900 text-blue-500 shrink-0">
                  <CheckCircle2 className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold text-white uppercase tracking-wider mb-1.5">
                    SKARTO Action Plan & Integration
                  </h4>
                  <p className="text-stone-400 text-xs leading-relaxed">
                    {activeStudy.solution}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* ROI Charts & Success Metric panel (Span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Success Metrics Scoreboard */}
            <div className="bg-stone-950 border border-stone-900 p-6 rounded-lg shadow-2xl">
              <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest block mb-4">
                VERIFIED ROI KEY PERFORMANCE INDICATORS
              </span>
              <div className="space-y-4">
                {activeStudy.impactMetrics.map((met, idx) => (
                  <div key={idx} className="p-4 bg-stone-900/10 border border-stone-900 rounded-md flex items-center justify-between">
                    <div>
                      <span className="font-sans text-xs text-stone-300 font-semibold block mb-0.5">
                        {met.label}
                      </span>
                      <span className="text-stone-500 text-4xs font-mono uppercase">
                        {met.detail}
                      </span>
                    </div>
                    <span className="text-2xl font-mono font-black text-white shrink-0 bg-stone-950 px-3 py-1 border border-stone-900/80 rounded-md">
                      {met.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recharts Analytics Panel */}
            <div className="bg-stone-950 border border-stone-900 p-6 rounded-lg shadow-2xl">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-900">
                <div className="flex items-center gap-2">
                  <BarChart4 className="w-4.5 h-4.5 text-blue-500 animate-pulse" />
                  <span className="font-mono text-3xs text-white uppercase tracking-widest font-black">
                    {activeStudy.id === "fintech-startup-gtm" && "User growth (K) & CAC ($) index"}
                    {activeStudy.id === "saas-market-expansion" && "Revenue growth & margin expansion (%)"}
                    {activeStudy.id === "startup-fundraising" && "Investor engagement velocity"}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-500" />
              </div>

              {/* Chart container */}
              <div className="h-60 w-full text-stone-400 font-mono text-3xs">
                <ResponsiveContainer width="100%" height="100%">
                  {activeStudy.id === "fintech-startup-gtm" ? (
                    // Dual-axis Chart (Line + Area) for User growth & CAC reduction
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <defs>
                        <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#292524" />
                      <XAxis dataKey="name" stroke="#57534e" />
                      <YAxis stroke="#57534e" />
                      <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
                      <Area type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#userGrad)" name="Users (K)" />
                      <Line type="monotone" dataKey="value2" stroke="#a1a1aa" strokeWidth={2} name="CAC ($)" />
                    </AreaChart>
                  ) : activeStudy.id === "saas-market-expansion" ? (
                    // Area Chart showing revenue growth
                    <LineChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#292524" />
                      <XAxis dataKey="name" stroke="#57534e" />
                      <YAxis stroke="#57534e" />
                      <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
                      <Line type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={3} activeDot={{ r: 8 }} name="Revenue Growth %" />
                    </LineChart>
                  ) : (
                    // Line Chart showing EBITDA Margin swing
                    <LineChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#292524" />
                      <XAxis dataKey="name" stroke="#57534e" />
                      <YAxis stroke="#57534e" />
                      <Tooltip contentStyle={CUSTOM_TOOLTIP_STYLE} />
                      <Line type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={3} activeDot={{ r: 8 }} name="EBITDA %" />
                    </LineChart>
                  )}
                </ResponsiveContainer>
              </div>

              <p className="mt-4 text-4xs text-stone-500 font-mono leading-relaxed text-center uppercase tracking-wide">
                Values mapped from client audit reports ( audited annually ).
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
