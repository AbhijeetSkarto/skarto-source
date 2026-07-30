import { motion } from "motion/react";
import { Shield, Users, Target, Rocket, Award, ArrowUpRight, Clock, MapPin, Zap } from "lucide-react";

export default function AboutPage() {
  const coreValues = [
    {
      icon: <Shield className="w-5 h-5 text-[#2563EB]" />,
      title: "Founder-First Approach",
      description: "We put founders at the center of everything. Every recommendation, every playbook, every strategy is designed for real people building real companies.",
    },
    {
      icon: <Target className="w-5 h-5 text-[#2563EB]" />,
      title: "Lean & Practical",
      description: "No bloated slide decks. No theoretical frameworks that gather dust. We deliver actionable strategies that work within your runway and resource constraints.",
    },
    {
      icon: <Users className="w-5 h-5 text-[#2563EB]" />,
      title: "Empathy-Led Strategy",
      description: "We understand the founder journey because we've lived it. Strategy without empathy fails — we design for humans, not org charts.",
    },
    {
      icon: <Rocket className="w-5 h-5 text-[#2563EB]" />,
      title: "Velocity & Execution",
      description: "Speed is the only moat for startups. We move fast, iterate constantly, and ship strategies that produce measurable results within weeks, not quarters.",
    },
  ];

  const timelineMilestones = [
    {
      year: "2019",
      title: "Founding Principle",
      location: "Delhi, IN",
      desc: "SKARTO is founded with a simple mission: help business build strategy that actually ships. We start by advising three SaaS teams on go-to-market fundamentals.",
    },
    {
      year: "2020",
      title: "Startup Advisory Practice",
      location: "Delhi, IN",
      desc: "Launched our dedicated startup advisory practice, helping 10+ early-stage companies refine their business models, fix unit economics, and prepare for fundraising.",
    },
    {
      year: "2022",
      title: "Expanded to Fundraising Support",
      location: "Indore, IN",
      desc: "Opened our Indore office and launched dedicated fundraising advisory, helping 5 portfolio startups raise their seed rounds within 6 months.",
    },
    {
      year: "2024",
      title: "Growth & GTM Practice Launch",
      location: "Indore, IN",
      desc: "Added growth marketing and GTM strategy as core offerings, scaling our client base to 50+ startups across fintech, SaaS, D2C, and climate tech.",
    },
    {
      year: "2026",
      title: "Target: 100 Startups Accelerated",
      location: "Global",
      desc: "Powering the next generation of Indian startups. Standardizing founder advisory to help 100 startups achieve product-market fit and raise their next round.",
    },
  ];

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 space-y-24">
      {/* Page Title */}
      <div className="pb-8 border-b border-stone-900 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-black text-[#2563EB] uppercase tracking-widest block mb-3">
            Section 02 // Core Identity
          </span>
          <h2 className="text-4xl md:text-6xl font-sans font-black text-white tracking-tight font-display">
            The Managing Advisory.
          </h2>
        </div>
          <p className="text-stone-400 text-sm max-w-md md:text-right font-sans">
            We help founders build companies that last — from idea to market, from zero to revenue, from seed to scale.
          </p>
      </div>

      {/* Grid: Why SKARTO & Founder Story */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Why Exist */}
        <div className="lg:col-span-6 space-y-6">
          <span className="font-mono text-3xs font-black text-stone-500 uppercase tracking-widest block">
            THE CHRONICLE OF SKARTO
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display leading-tight">
            Why we exist: Founders don't need more slides — they need a strategy that ships.
          </h3>
          <p className="text-stone-400 text-sm leading-relaxed font-sans">
            SKARTO was born from a simple observation: most startup advice is either too abstract to execute or too tactical to matter. Founders need a partner who understands both the big picture and the daily grind.
          </p>
          <p className="text-stone-400 text-sm leading-relaxed font-sans">
            We are that partner. We work shoulder-to-shoulder with founders — from market validation to fundraising, from GTM strategy to operational scaling. No bloated engagements, no billable hour padding — just strategy that ships.
          </p>

          <div className="p-5 bg-stone-950 border border-stone-900 rounded flex gap-4 items-center">
            <Award className="w-8 h-8 text-[#2563EB] shrink-0" />
            <div>
              <span className="font-mono text-2xs text-white uppercase block font-bold">
                Trusted by 50+ Startups
              </span>
              <p className="text-stone-500 text-3xs font-mono uppercase tracking-wide mt-1">
                Across fintech, SaaS, D2C, climate tech, and more.
              </p>
            </div>
          </div>
        </div>

        {/* Founder Story Block */}
        <div className="lg:col-span-6 bg-stone-950 border border-stone-900 p-8 rounded relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#2563EB]/5 to-transparent rounded-bl-full pointer-events-none" />
          
          <span className="font-mono text-3xs text-[#2563EB] uppercase tracking-widest block font-bold">
            FOUNDER STATEMENT
          </span>

          <blockquote className="text-lg text-white font-serif italic leading-relaxed">
            "Building a startup is hard enough. Founders deserve a partner who brings clarity, not complexity — who helps them move faster, spend smarter, and build something that actually lasts."
          </blockquote>

          <div className="flex items-center gap-4 pt-4 border-t border-stone-900">
            <div className="w-12 h-12 rounded-full bg-stone-900 border border-stone-850 flex items-center justify-center">
              <span className="text-white font-mono font-bold text-xs">SP</span>
            </div>
            <div>
              <h5 className="text-sm font-bold text-white tracking-tight">Founding Team</h5>
              <p className="text-2xs text-[#2563EB] font-mono uppercase font-bold mt-0.5">
                SKARTO Consulting
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="space-y-12">
        <div>
          <span className="font-mono text-3xs font-black text-stone-500 uppercase tracking-widest block mb-2">
            Practice Principles
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
            The SKARTO Code of Advisory.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((val, idx) => (
            <div key={idx} className="p-6 bg-stone-950 border border-stone-900 rounded space-y-4">
              <div className="p-2 w-fit bg-stone-900 rounded border border-stone-850">
                {val.icon}
              </div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                {val.title}
              </h4>
              <p className="text-stone-400 text-xs leading-relaxed font-sans">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Company Timeline */}
      <div className="space-y-12">
        <div>
          <span className="font-mono text-3xs font-black text-stone-500 uppercase tracking-widest block mb-2">
            HISTORICAL TIMELINE
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
            The Trajectory of Growth.
          </h3>
        </div>

        <div className="relative border-l border-stone-900 ml-4 pl-8 space-y-10">
          {timelineMilestones.map((mil, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Bullet */}
              <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-stone-950 border-2 border-stone-900 group-hover:border-[#2563EB] transition-colors flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-stone-600 group-hover:bg-[#2563EB] transition-colors" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-2">
                <span className="text-sm font-bold font-mono text-[#2563EB]">
                  {mil.year}
                </span>
                <span className="hidden sm:inline text-stone-700">•</span>
                <h4 className="text-sm font-bold text-white tracking-tight">
                  {mil.title}
                </h4>
                <span className="sm:ml-auto inline-flex items-center gap-1.5 font-mono text-5xs uppercase text-stone-500 border border-stone-900 px-2 py-0.5 rounded">
                  <MapPin className="w-2.5 h-2.5" />
                  {mil.location}
                </span>
              </div>
              <p className="text-stone-400 text-xs leading-relaxed max-w-3xl">
                {mil.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
