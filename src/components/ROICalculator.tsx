import { useState } from "react";
import { motion } from "motion/react";
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { TrendingUp, Percent, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export default function ROICalculator() {
  const [revenue, setRevenue] = useState<number>(10000000); // 1 Crore default
  const [stage, setStage] = useState<string>("scaling");
  const [bottleneck, setBottleneck] = useState<string>("gtm");

  // Format currency in Indian Rupees
  const formatINR = (value: number) => {
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(1)} Cr`;
    }
    return `₹${(value / 100000).toFixed(1)} L`;
  };

  // Trajectory multiplier based on stage and bottleneck
  const getMultipliers = () => {
    let baseMult = 1.3;
    let acceleratedMult = 2.5;

    if (stage === "idea") {
      baseMult = 1.1;
      acceleratedMult = 3.2;
    } else if (stage === "early") {
      baseMult = 1.25;
      acceleratedMult = 2.8;
    } else if (stage === "scaling") {
      baseMult = 1.35;
      acceleratedMult = 2.4;
    } else {
      baseMult = 1.15;
      acceleratedMult = 1.8;
    }

    // Adjust based on bottleneck solved
    if (bottleneck === "pmf") acceleratedMult += 0.3;
    if (bottleneck === "ai") acceleratedMult += 0.4;
    if (bottleneck === "gtm") acceleratedMult += 0.2;

    return { baseMult, acceleratedMult };
  };

  const { baseMult, acceleratedMult } = getMultipliers();

  // Generate 3-year chart data
  const chartData = [
    {
      name: "Year 0",
      Current: Math.round(revenue),
      Accelerated: Math.round(revenue),
    },
    {
      name: "Year 1",
      Current: Math.round(revenue * baseMult),
      Accelerated: Math.round(revenue * acceleratedMult * 0.7),
    },
    {
      name: "Year 2",
      Current: Math.round(revenue * Math.pow(baseMult, 1.8)),
      Accelerated: Math.round(revenue * Math.pow(acceleratedMult, 1.8) * 0.65),
    },
    {
      name: "Year 3",
      Current: Math.round(revenue * Math.pow(baseMult, 2.5)),
      Accelerated: Math.round(revenue * Math.pow(acceleratedMult, 2.5) * 0.6),
    },
  ];

  const year3Current = chartData[3].Current;
  const year3Accelerated = chartData[3].Accelerated;
  const netAddedValue = year3Accelerated - year3Current;
  const roiPercentage = ((netAddedValue) / (revenue * 0.15)) * 100; // Simulated 15% consulting cost ROI

  return (
    <div className="bg-stone-950 border border-stone-900 rounded p-6 sm:p-8 relative overflow-hidden">
      {/* Editorial aesthetic backglow */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#2563EB]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-stone-900 gap-4">
        <div>
          <span className="font-mono text-xs font-black text-[#2563EB] uppercase tracking-widest block mb-2">
            Interactive Growth Modeler
          </span>
          <h3 className="text-xl sm:text-2xl font-sans font-black text-white tracking-tight font-display">
            Evaluate Your Accelerated Trajectory.
          </h3>
        </div>
        <div className="flex items-center gap-2 bg-[#2563EB]/5 border border-[#2563EB]/15 px-3 py-1.5 rounded text-[#2563EB]">
          <TrendingUp className="w-4 h-4" />
          <span className="font-mono text-3xs font-bold uppercase tracking-wider">
            EBITDA Catalyst Simulator
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Controls Block (Col 5) */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          <div className="space-y-5">
            {/* Range Slider for Revenue */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-stone-400 text-2xs font-mono uppercase tracking-widest">
                  Current Annual Revenue
                </label>
                <span className="text-white font-mono font-bold text-sm">
                  {formatINR(revenue)}
                </span>
              </div>
              <input
                type="range"
                min={1000000} // 10 Lakhs
                max={500000000} // 50 Crores
                step={1000000}
                value={revenue}
                onChange={(e) => setRevenue(Number(e.target.value))}
                className="w-full h-1 bg-stone-900 rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
              />
              <div className="flex justify-between text-stone-600 font-mono text-4xs uppercase">
                <span>₹10 L</span>
                <span>₹25 Cr</span>
                <span>₹50 Cr</span>
              </div>
            </div>

            {/* Stage Picker */}
            <div className="space-y-2">
              <label className="text-stone-400 text-2xs font-mono uppercase tracking-widest">
                Growth Phase Stage
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "idea", name: "Pre-Revenue/Idea" },
                  { id: "early", name: "Early Commercial" },
                  { id: "scaling", name: "Growth Scaling" },
                  { id: "enterprise", name: "Established Corp" },
                ].map((stg) => (
                  <button
                    key={stg.id}
                    onClick={() => setStage(stg.id)}
                    className={`p-2 text-3xs text-left rounded font-mono font-bold uppercase transition-all border ${
                      stage === stg.id
                        ? "bg-[#2563EB]/10 border-[#2563EB] text-[#2563EB]"
                        : "bg-stone-950 border-stone-900 text-stone-500 hover:border-stone-850 hover:text-stone-300"
                    }`}
                  >
                    {stg.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottleneck Selector */}
            <div className="space-y-2">
              <label className="text-stone-400 text-2xs font-mono uppercase tracking-widest">
                Primary Structural Bottleneck
              </label>
              <select
                value={bottleneck}
                onChange={(e) => setBottleneck(e.target.value)}
                className="w-full p-2.5 bg-stone-950 border border-stone-900 rounded text-stone-300 text-2xs font-mono uppercase focus:border-[#2563EB] focus:outline-none cursor-pointer"
              >
                <option value="pmf">Product-Market Fit & Value Prop</option>
                <option value="gtm">Go-To-Market & Revenue Velocity</option>
                <option value="tech">Technology Architecture & Core Code</option>
                <option value="ai">AI Solutions & Cognitive Systems</option>
                <option value="sales">Corporate Sales & Enterprise Training</option>
              </select>
            </div>
          </div>

          {/* Quick Stats Result Card */}
          <div className="bg-stone-950 border border-stone-900 p-4 rounded space-y-3.5">
            <div>
              <span className="font-mono text-4xs text-stone-500 uppercase tracking-widest block mb-0.5">
                Simulated 3-Year Strategic Gain
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold font-mono text-white">
                  +{formatINR(netAddedValue)}
                </span>
                <span className="text-2xs font-mono text-[#2563EB] font-bold">
                  ({((year3Accelerated / year3Current) * 100 - 100).toFixed(0)}% Increase)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-stone-900/40 border border-stone-900 p-2.5 rounded">
              <Percent className="w-4 h-4 text-[#2563EB] shrink-0" />
              <div className="min-w-0">
                <span className="font-mono text-4xs text-stone-500 uppercase block">
                  Projected Engagement ROI
                </span>
                <span className="font-mono text-2xs font-black text-stone-200">
                  {roiPercentage.toFixed(0)}% Net Value Index
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Graph Block (Col 7) */}
        <div className="lg:col-span-7 bg-stone-900/10 border border-stone-900 p-5 rounded flex flex-col justify-between">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-3xs text-stone-400 uppercase tracking-wider">
              3-Year Revenue Growth Trajectory (INR)
            </span>
            <div className="flex items-center gap-3 text-4xs font-mono uppercase tracking-widest text-stone-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded bg-stone-600" />
                <span>Base Trajectory</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded bg-[#2563EB]" />
                <span>SKARTO-Accelerated</span>
              </div>
            </div>
          </div>

          <div className="h-64 sm:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="roiAccelGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1c1917" />
                <XAxis dataKey="name" stroke="#57534e" fontSize={10} fontFamily="monospace" />
                <YAxis
                  stroke="#57534e"
                  fontSize={10}
                  fontFamily="monospace"
                  tickFormatter={(v) => formatINR(v)}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0c0a09",
                    border: "1px solid #1c1917",
                    borderRadius: "4px",
                    fontFamily: "monospace",
                    fontSize: "11px",
                  }}
                  formatter={(value: any) => [formatINR(value), ""]}
                />
                <Area
                  type="monotone"
                  dataKey="Accelerated"
                  stroke="#2563EB"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#roiAccelGrad)"
                  name="SKARTO Track"
                />
                <Area
                  type="monotone"
                  dataKey="Current"
                  stroke="#4b5563"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  fillOpacity={0}
                  name="Standard Track"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-4 border-t border-stone-900 mt-4 flex items-center justify-between text-2xs text-stone-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
              <p className="font-mono text-3xs uppercase tracking-wider">
                Simulated against McKinsey MECE growth multipliers.
              </p>
            </div>
            <button className="flex items-center gap-1.5 font-mono text-3xs font-black text-white hover:text-[#2563EB] transition-colors uppercase cursor-pointer">
              <span>Secure Playbook Brief</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
