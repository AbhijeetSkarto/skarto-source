import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GraduationCap, Factory, Activity, Home, ShoppingCart, Rocket, Server, Building, ChevronRight, CheckCircle, HelpCircle, Briefcase } from "lucide-react";

interface Industry {
  id: string;
  name: string;
  icon: any;
  tagline: string;
  challenge: string;
  playbook: string[];
  metric: string;
  metricLabel: string;
  representativeCase: string;
}

export default function IndustriesPage() {
  const [selectedInd, setSelectedInd] = useState<string>("saas");

  const industries: Industry[] = [
    {
      id: "saas",
      name: "B2B SaaS",
      icon: <Server className="w-5 h-5 text-[#2563EB]" />,
      tagline: "Unlocking product-led growth & enterprise scale.",
      challenge: "High customer acquisition costs (CAC), churn rate acceleration, and difficulties moving from developer-centric tools to premium enterprise buyers.",
      playbook: [
        "Deploy custom telemetry analytics to map high-intent user habits.",
        "Refine pricing architecture from usage-based to tiered enterprise matrices.",
        "Incorporate server-side semantic search systems to increase system stickiness."
      ],
      metric: "4.2x",
      metricLabel: "LTV to CAC Ratio Lift",
      representativeCase: "SaaS CRM scaling to secure $12M Series A"
    },
    {
      id: "retail",
      name: "Retail & E-Com",
      icon: <ShoppingCart className="w-5 h-5 text-[#2563EB]" />,
      tagline: "Synchronizing supply chain allocation with omnichannel sales.",
      challenge: "Fragmented inventory tracking across online/offline nodes, and manual demand forecasting resulting in constant stockouts and bloated warehouse costs.",
      playbook: [
        "Integrate AI-led predictive forecasting algorithms to map seasonality.",
        "Consolidate retail nodes into a unified omnichannel inventory core.",
        "Implement head-less checkout checkout systems to increase mobile speed."
      ],
      metric: "28%",
      metricLabel: "Warehouse Holding Cost Reduction",
      representativeCase: "Omnichannel apparel network with 150 outlets"
    },
    {
      id: "healthcare",
      name: "Healthcare & MedTech",
      icon: <Activity className="w-5 h-5 text-[#2563EB]" />,
      tagline: "Rigorous compliance, secure systems, and clinical trust.",
      challenge: "Regulatory blockages in healthcare scaling, legacy EHR database silos, and poor clinical friction mapping in digital patient onboarding.",
      playbook: [
        "Architect fully HIPAA-compliant encrypted telemetry and storage pipelines.",
        "Design frictionless, patient-first web booking and triage applications.",
        "Integrate predictive model scoring for patient clinic throughput."
      ],
      metric: "99.99%",
      metricLabel: "Regulatory Compliance Score",
      representativeCase: "E-Pharmacy & diagnostic network serving 2M users"
    },
    {
      id: "manufacturing",
      name: "Manufacturing",
      icon: <Factory className="w-5 h-5 text-[#2563EB]" />,
      tagline: "Scaling OEE via real-time telemetry pipelines.",
      challenge: "Unplanned factory downtime, manual quality assurance checking bottlenecking output, and analog supply chain tracking.",
      playbook: [
        "Inject edge-telemetry models for predictive factory floor maintenance.",
        "Automate high-speed quality assurance with computer vision modules.",
        "Consolidate supplier tracking logs into an automated, responsive matrix."
      ],
      metric: "+18%",
      metricLabel: "Overall Equipment Effectiveness (OEE)",
      representativeCase: "Automotive ancillary scaling multi-factory throughput"
    },
    {
      id: "education",
      name: "Education & EdTech",
      icon: <GraduationCap className="w-5 h-5 text-[#2563EB]" />,
      tagline: "Interactive digital classrooms and school-B2B pipelines.",
      challenge: "Plunging digital course completion ratios, high lead costs, and difficulties locking down high-ticket school and institutional B2B contracts.",
      playbook: [
        "Create rich interactive courseware systems optimized for lower-bandwidth networks.",
        "Deploy institutional sales playbooks targeting school boards.",
        "Unify sales tracking systems to cut student lead capture costs."
      ],
      metric: "52%",
      metricLabel: "Course Engagement Score Increase",
      representativeCase: "K-12 Math portal reaching 800 schools across India"
    },
    {
      id: "realestate",
      name: "Real Estate & PropTech",
      icon: <Home className="w-5 h-5 text-[#2563EB]" />,
      tagline: "Liquidizing asset transactions and fractional modeling.",
      challenge: "Offline deal-flow friction, poor transparency in broker pipelines, and complex tech integrations for fractional ownership structures.",
      playbook: [
        "Build secure, modular platforms for legal transaction escrow and logging.",
        "Integrate fractional asset pooling calculators for retail real-estate investors.",
        "Design interactive 3D and high-speed walkthrough web dashboards."
      ],
      metric: "14 Days",
      metricLabel: "Average Transaction Cycle Speedup",
      representativeCase: "Fractional co-working asset broker scaling to ₹500 Cr AUM"
    },
    {
      id: "startups",
      name: "Startups (Pre-PMF)",
      icon: <Rocket className="w-5 h-5 text-[#2563EB]" />,
      tagline: "Iterating code to product-market fit in record velocity.",
      challenge: "Running out of capital runway before locating real product-market fit, over-engineered architectures, and weak pitch narratives.",
      playbook: [
        "Strip non-essential components to compile a pristine MVP within 30 days.",
        "Conduct empirical customer diagnostic interviews and traction validation.",
        "Construct high-end capital pitch modeling and investor pitch decks."
      ],
      metric: "90 Days",
      metricLabel: "Average Time to Launch MVP",
      representativeCase: "FinTech payroll startup launching in 8 weeks"
    },
    {
      id: "msmes",
      name: "MSMEs",
      icon: <Building className="w-5 h-5 text-[#2563EB]" />,
      tagline: "Injecting digital cores into traditional business nodes.",
      challenge: "Analog tracking systems, reliance on manual bookkeeping/invoicing, and high competition from VC-backed digital giants.",
      playbook: [
        "Modernize accounting and stock-taking onto responsive mobile apps.",
        "Train localized sales teams in modern corporate and digital sales techniques.",
        "Deploy basic local Google Search & GTM SEO engines to seize geographic intent."
      ],
      metric: "+35%",
      metricLabel: "Local Lead Capture Rate",
      representativeCase: "B2B metal fabricator digitalizing core invoice logistics"
    }
  ];

  const activeInd = industries.find((i) => i.id === selectedInd) || industries[0];

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 space-y-16">
      {/* Title */}
      <div className="pb-8 border-b border-stone-900 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-black text-[#2563EB] uppercase tracking-widest block mb-3">
            Section 06 // Sector Domains
          </span>
          <h2 className="text-4xl md:text-6xl font-sans font-black text-white tracking-tight font-display">
            Target Industries.
          </h2>
        </div>
        <p className="text-stone-400 text-sm max-w-md md:text-right font-sans">
          Tailored advisory frameworks designed specifically for core Indian sectors and hyper-scaling global startups.
        </p>
      </div>

      {/* Selector Grid & Detail Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Selector Rail (Col 4) */}
        <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2.5">
          {industries.map((ind) => {
            const isSelected = selectedInd === ind.id;
            return (
              <button
                key={ind.id}
                onClick={() => setSelectedInd(ind.id)}
                className={`p-4 rounded border text-left transition-all duration-300 flex items-center gap-4 cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? "bg-stone-950 border-[#2563EB]/50 shadow-lg shadow-[#2563EB]/5"
                    : "bg-stone-900/35 border-stone-900 text-stone-400 hover:border-stone-800 hover:text-stone-200 hover:bg-stone-900/50"
                }`}
              >
                {/* Active Indicator Slide */}
                {isSelected && (
                  <div className="absolute left-0 top-0 h-full w-1 bg-[#2563EB]" />
                )}

                <div className={`p-2 rounded shrink-0 ${isSelected ? "bg-stone-900 border border-[#2563EB]/20" : "bg-stone-950 border border-stone-900"}`}>
                  {ind.icon}
                </div>

                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                    {ind.name}
                  </h4>
                  <span className="text-[10px] text-stone-500 font-mono truncate block mt-0.5">
                    {ind.metricLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Detail Panel (Col 8) */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeInd.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-stone-950 border border-stone-900 p-6 sm:p-10 rounded relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#2563EB]/5 to-transparent rounded-bl-full pointer-events-none" />

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-stone-900">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="p-2 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded text-[#2563EB]">
                      {activeInd.icon}
                    </span>
                    <h3 className="text-2xl font-black text-white tracking-tight">
                      {activeInd.name}
                    </h3>
                  </div>
                  <p className="text-stone-400 text-xs font-mono tracking-wide">
                    {activeInd.tagline}
                  </p>
                </div>

                {/* Metric Hero Card */}
                <div className="bg-stone-900 border border-stone-850 p-4 rounded shrink-0 text-center sm:text-right min-w-[150px]">
                  <span className="font-mono text-3xs text-[#2563EB] uppercase tracking-widest block mb-1">
                    Verified Trajectory
                  </span>
                  <span className="text-2xl font-mono font-black text-white block">
                    {activeInd.metric}
                  </span>
                  <span className="text-[10px] text-stone-500 font-sans block mt-1 leading-tight">
                    {activeInd.metricLabel}
                  </span>
                </div>
              </div>

              <div className="py-6 space-y-6">
                {/* Challenge Block */}
                <div className="space-y-2">
                  <span className="font-mono text-4xs text-rose-500 uppercase tracking-widest block font-bold">
                    PRIMARY SECTOR BOTTLENECK
                  </span>
                  <p className="text-stone-300 text-xs leading-relaxed font-sans">
                    {activeInd.challenge}
                  </p>
                </div>

                {/* Playbook / Framework Block */}
                <div className="space-y-4">
                  <span className="font-mono text-4xs text-[#2563EB] uppercase tracking-widest block font-bold">
                    SKARTO CO-BUILDING PLAYBOOK
                  </span>
                  <div className="grid grid-cols-1 gap-3">
                    {activeInd.playbook.map((p, idx) => (
                      <div key={idx} className="p-4 bg-stone-900/40 border border-stone-900/80 rounded flex gap-3">
                        <CheckCircle className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span className="text-stone-300 text-xs leading-relaxed">
                          {p}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Success Footer */}
              <div className="pt-6 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-stone-500" />
                  <span className="font-mono text-3xs text-stone-500 uppercase">
                    Representative Engagement: <span className="text-stone-300 font-bold">{activeInd.representativeCase}</span>
                  </span>
                </div>

                <button className="text-2xs font-mono font-bold uppercase text-[#2563EB] hover:text-[#1D4ED8] transition-colors flex items-center gap-1.5 cursor-pointer">
                  <span>Inquire Domain Playbook</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
