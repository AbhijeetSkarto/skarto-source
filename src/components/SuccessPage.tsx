import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, FileText, CheckCircle2, Star, Quote, ArrowRight, X, Sparkles, TrendingUp, ShieldCheck } from "lucide-react";

interface Review {
  id: string;
  client: string;
  industry: string;
  founder: string;
  founderRole: string;
  avatarInitials: string;
  rating: number;
  teaser: string;
  metric: string;
  metricLabel: string;
  growthTime: string;
  challenge: string;
  skartoStrategy: string;
  quote: string;
}

export default function SuccessPage() {
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  const reviews: Review[] = [
    {
      id: "agrilink",
      client: "AgriLink India",
      industry: "AgriTech & Supply Chain",
      founder: "Amit Verma",
      founderRole: "Co-Founder & CEO",
      avatarInitials: "AV",
      rating: 5,
      teaser: "How AgriLink restructured its regional distribution and scaled from ₹5 Lakhs MRR to ₹85 Lakhs MRR in 12 months.",
      metric: "17x MRR Boost",
      metricLabel: "Growth in Regional Markets",
      growthTime: "12 Months",
      challenge: "High delivery failures, fragmented local broker channels, and manual dispatch logs that caused massive cargo loss.",
      skartoStrategy: "We deployed a head-less automated dispatch ledger and integrated local micro-hubs with SMS-based transactional triggers to guarantee cargo custody verification.",
      quote: "SKARTO did not just advise us; they wrote the actual dispatch telemetry code and remodeled our entire GTM footprint. We went from a localized Bangalore project to serving 12 Indian states."
    },
    {
      id: "healthsovereign",
      client: "HealthSovereign",
      industry: "Healthcare & MedTech",
      founder: "Dr. Priya Nair",
      founderRole: "Founder & Chief Medical Officer",
      avatarInitials: "PN",
      rating: 5,
      teaser: "Securing full HIPAA compliance and deploying a custom patient triage system serving 2M users.",
      metric: "99.99% compliance",
      metricLabel: "Security Audit Rating",
      growthTime: "3 Months",
      challenge: "Legacy database silos, regulatory compliance blockages delaying the launch, and complex clinical intake pathways leading to 45% customer dropoff.",
      skartoStrategy: "Designed a clean, modular patient intake interface, built an end-to-end encrypted database framework, and structured standard operational compliance playbooks.",
      quote: "To launch in MedTech, compliance is everything. SKARTO delivered a pristine, secure technical backend that passed external audits on the first run. Intake drop-offs plummeted to just 4%."
    },
    {
      id: "saasflow",
      client: "SaaSFlow Core",
      industry: "B2B Developer Tools",
      founder: "Vikram Sinha",
      founderRole: "Founder & CTO",
      avatarInitials: "VS",
      rating: 5,
      teaser: "Deploying high-intent product analytics and securing a $12M Series A capital round via strategic pitch alignment.",
      metric: "$12M Raised",
      metricLabel: "Series A Capital Injection",
      growthTime: "6 Months",
      challenge: "Weak conversion of free trial developers to high-ticket enterprise buyers, and pitch decks that failed to quantify product retention metrics.",
      skartoStrategy: "Injected product-use telemetry to flag enterprise-ready buyer clusters, mapped high-intent accounts, and structured a compelling VC pitch narrative focusing on net retention.",
      quote: "SKARTO aligned our tech core with commercial realities. They helped us identify exactly which corporate buyers were logging high usage, leading directly to our institutional round."
    }
  ];

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 space-y-16">
      {/* Title */}
      <div className="pb-8 border-b border-stone-900 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-black text-[#2563EB] uppercase tracking-widest block mb-3">
            Section 08 // Validation & Proof
          </span>
          <h2 className="text-4xl md:text-6xl font-sans font-black text-white tracking-tight font-display">
            Success Stories.
          </h2>
        </div>
        <p className="text-stone-400 text-sm max-w-md md:text-right font-sans">
          Proven EBITDA expansion, verified capital rounds, and GTM rollouts. We don't measure success by actions taken, but by revenues unlocked.
        </p>
      </div>

      {/* Styled Trust Bar - Sleek Client Logos */}
      <div className="bg-stone-950 border border-stone-900 p-8 rounded text-center space-y-6">
        <span className="font-mono text-4xs text-stone-500 uppercase tracking-widest block">
          TRUSTED BY LEADERS WORLDWIDE
        </span>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center justify-items-center opacity-65">
          {["AGRILINK", "SOVEREIGN", "SAASFLOW", "FINEXA", "MEDCORE", "LOGISTIX"].map((logo) => (
            <span
              key={logo}
              className="text-xs font-sans font-black tracking-widest text-stone-400 font-display hover:text-[#2563EB] transition-colors cursor-default"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>

      {/* Testimonials Video Simulation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-stone-950 border border-stone-900 p-6 rounded flex flex-col justify-between transition-all duration-300 hover:border-[#2563EB]/35 relative group"
          >
            <div className="space-y-6">
              {/* Media Card Simulation */}
              <div className="h-48 w-full bg-stone-900 rounded border border-stone-850 relative overflow-hidden flex items-center justify-center cursor-pointer" onClick={() => setSelectedReview(rev)}>
                <div className="absolute inset-0 bg-[radial-gradient(#1c1917_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-transparent to-transparent" />
                
                {/* Simulated Waveform / Accent */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <span className="text-4xs font-mono font-bold text-[#2563EB] uppercase block">
                      {rev.client}
                    </span>
                    <span className="text-white text-xs font-bold block mt-0.5 font-display">
                      {rev.founder}
                    </span>
                  </div>
                  <span className="font-mono text-5xs text-stone-400 bg-stone-950 px-2 py-0.5 rounded border border-stone-850">
                    {rev.growthTime}
                  </span>
                </div>

                {/* Simulated Play button */}
                <div className="w-12 h-12 rounded-full bg-[#2563EB]/15 border border-[#2563EB]/35 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#2563EB] group-hover:text-white text-[#2563EB] transition-all duration-300">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>

              {/* Text content */}
              <div className="space-y-3">
                <div className="flex gap-1 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                <h4 className="text-sm font-bold text-white tracking-tight leading-snug">
                  "{rev.teaser}"
                </h4>

                {/* Big Metric Callout */}
                <div className="pt-4 border-t border-stone-900 flex items-center gap-3">
                  <TrendingUp className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <div>
                    <span className="font-mono text-3xs text-[#2563EB] uppercase tracking-wider font-bold block">
                      {rev.metric}
                    </span>
                    <span className="text-stone-500 text-4xs font-sans block">
                      {rev.metricLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedReview(rev)}
              className="mt-6 w-full py-2.5 bg-stone-900 border border-stone-850 hover:border-[#2563EB]/45 text-stone-300 hover:text-white rounded text-xs font-mono font-bold uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Read Casework Summary</span>
            </button>
          </div>
        ))}
      </div>

      {/* Success Casework Summary Drawer */}
      <AnimatePresence>
        {selectedReview && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReview(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-2xl bg-stone-950 border-l border-stone-900 z-50 p-6 sm:p-10 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-stone-900 mb-8">
                  <span className="font-mono text-xs font-bold text-[#2563EB] uppercase">
                    Verification // Casework Brief
                  </span>
                  <button
                    onClick={() => setSelectedReview(null)}
                    className="p-1.5 rounded bg-stone-900 border border-stone-850 text-stone-400 hover:text-white hover:bg-stone-850 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Client Bio */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/25 flex items-center justify-center text-[#2563EB] font-mono font-bold text-sm">
                      {selectedReview.avatarInitials}
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-white font-display">
                        {selectedReview.founder}
                      </h3>
                      <p className="text-2xs text-stone-400 font-mono uppercase">
                        {selectedReview.founderRole} • <span className="text-[#2563EB]">{selectedReview.client}</span>
                      </p>
                    </div>
                  </div>

                  <h4 className="text-lg sm:text-xl font-bold text-stone-200 tracking-tight leading-snug pt-4">
                    "{selectedReview.teaser}"
                  </h4>
                </div>

                {/* ROI Highlight Card */}
                <div className="p-5 bg-[#2563EB]/5 border border-[#2563EB]/15 rounded flex items-center justify-between gap-4 mb-8">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-[#2563EB] animate-pulse shrink-0" />
                    <div>
                      <span className="font-mono text-3xs text-[#2563EB] uppercase block font-bold">
                        Verified KPI Expansion
                      </span>
                      <span className="text-xs text-stone-300 font-medium font-sans">
                        {selectedReview.metricLabel}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xl font-mono font-black text-white block">
                      {selectedReview.metric}
                    </span>
                    <span className="text-5xs font-mono text-stone-500 uppercase">
                      Timeline: {selectedReview.growthTime}
                    </span>
                  </div>
                </div>

                {/* Casework Challenge & Strategy */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className="font-mono text-4xs text-rose-500 uppercase tracking-widest block font-bold">
                      THE BOTTLENECK CHALLENGE
                    </span>
                    <p className="text-stone-300 text-xs leading-relaxed">
                      {selectedReview.challenge}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="font-mono text-4xs text-[#2563EB] uppercase tracking-widest block font-bold">
                      SKARTO ALIGNMENT ENGINE
                    </span>
                    <p className="text-stone-300 text-xs leading-relaxed">
                      {selectedReview.skartoStrategy}
                    </p>
                  </div>

                  {/* Core Quote */}
                  <div className="p-5 bg-stone-900/50 border border-stone-900 rounded space-y-4 relative">
                    <Quote className="absolute right-4 top-4 w-12 h-12 text-stone-900 pointer-events-none" />
                    <span className="font-mono text-4xs text-stone-500 uppercase tracking-wider block">
                      VERIFIED EXECUTIVE DIRECTIVE
                    </span>
                    <blockquote className="text-white text-sm font-serif italic leading-relaxed relative z-10">
                      "{selectedReview.quote}"
                    </blockquote>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <div className="pt-8 border-t border-stone-900 mt-12 flex justify-end">
                <button
                  onClick={() => setSelectedReview(null)}
                  className="px-6 py-2.5 bg-stone-900 hover:bg-stone-850 border border-stone-800 text-xs font-mono font-bold uppercase rounded text-stone-300 hover:text-white transition-colors cursor-pointer flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
                  <span>Dismiss Brief</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
