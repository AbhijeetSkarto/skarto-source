import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, MapPin, Send, HelpCircle, ShieldCheck, ArrowRight, Loader2, Star, Check } from "lucide-react";

interface CareerPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  remuneration: string;
  challenge: string;
}

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<string>("ai-principal");
  
  // Application Form State
  const [formData, setFormData] = useState({ name: "", email: "", credentials: "", cover: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const positions: CareerPosition[] = [
    {
      id: "ai-principal",
      title: "Senior Principal Associate, AI Core Systems",
      department: "Technology & AI Infrastructure",
      location: "Singapore Hub / Hybrid",
      remuneration: "Competitive Principal Band",
      challenge: "Lead the deployment of secure multi-agent reasoning graphs and custom server-side vector groundings for our multi-billion dollar enterprise clients."
    },
    {
      id: "gtm-director",
      title: "VP of Go-to-Market (GTM) Systems",
      department: "Commercial GTM & Advisory",
      location: "Mumbai Office / On-site",
      remuneration: "Partner-track Base + Carry",
      challenge: "Deconstruct client acquisition loops, model CAC and LTV cohorts, and orchestrate localized GTM blueprints for high-velocity global startups."
    },
    {
      id: "mece-consultant",
      title: "Managing Director, MECE Restructuring",
      department: "Business Consultancy & Advisory",
      location: "London / Remote / Global",
      remuneration: "Executive Director Band",
      challenge: "Advise enterprise boardrooms on lean restructuring, divesting non-core operational cells, and restoring operational margins using McKinsey-inspired structures."
    }
  ];

  const activePosition = positions.find((p) => p.id === selectedRole) || positions[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1800);
  };

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 space-y-24">
      {/* Title */}
      <div className="pb-8 border-b border-stone-900 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-[0.25em] block mb-3">
            SECTION 10 // ACTIVE COHORT RECRUITMENT
          </span>
          <h2 className="text-4xl md:text-6xl font-sans font-black text-white tracking-tighter font-display">
            Careers.
          </h2>
        </div>
        <p className="text-stone-400 text-sm max-w-md md:text-right font-sans">
          Join an elite co-building advisory of managing consultants, AI core systems architects, and sovereign enterprise strategists.
        </p>
      </div>

      {/* Grid: Open Positions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Rails: Selector (Col 5) */}
        <div className="lg:col-span-5 space-y-4">
          <span className="font-mono text-3xs font-black text-stone-500 uppercase tracking-[0.25em] block mb-2">
            ACTIVE EXECUTIVE OPPORTUNITIES // SELECT ROLE
          </span>

          <div className="space-y-3">
            {positions.map((pos) => {
              const isActive = selectedRole === pos.id;
              return (
                <button
                  key={pos.id}
                  onClick={() => {
                    setSelectedRole(pos.id);
                    // Pre-fill cover with selected role info
                    setFormData((prev) => ({
                      ...prev,
                      cover: `Inquiring regarding the ${pos.title} opening...`
                    }));
                  }}
                  className={`w-full text-left p-5 rounded-lg border transition-all duration-300 relative overflow-hidden flex flex-col justify-between cursor-pointer group ${
                    isActive
                      ? "bg-stone-950 border-blue-500/50 shadow-xl shadow-blue-500/5"
                      : "bg-stone-900/10 border-stone-900 text-stone-400 hover:border-stone-800 hover:text-stone-200"
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 h-full w-1 bg-blue-500" />
                  )}

                  <div className="space-y-1">
                    <span className="font-mono text-[9px] uppercase text-blue-500 font-bold block">
                      {pos.department}
                    </span>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                      {pos.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-4 mt-4 pt-3 border-t border-stone-900/60 font-mono text-[9px] text-stone-500 uppercase">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-blue-500" />
                      {pos.location}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Card + Application Form (Col 7) */}
        <div className="lg:col-span-7 bg-stone-950 border border-stone-900 p-8 rounded-lg shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-transparent rounded-bl-full pointer-events-none" />

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="application-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Header Role Spec */}
                <div className="pb-4 border-b border-stone-900">
                  <span className="font-mono text-3xs text-stone-500 uppercase block tracking-wider">
                    TARGET RECRUITMENT SPECIFICATION
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight mt-1 font-mono uppercase">
                    {activePosition.title}
                  </h3>
                  <p className="text-stone-400 text-xs leading-relaxed mt-2.5">
                    {activePosition.challenge}
                  </p>
                </div>

                {/* Inline Console Application */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-stone-400 text-3xs font-mono uppercase tracking-widest block font-bold">
                        Direct Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Siddharth"
                        className="w-full p-2.5 bg-stone-900 border border-stone-850 rounded text-stone-300 text-xs font-mono placeholder-stone-600 focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-stone-400 text-3xs font-mono uppercase tracking-widest block font-bold">
                        Corporate Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. name@skarto.com"
                        className="w-full p-2.5 bg-stone-900 border border-stone-850 rounded text-stone-300 text-xs font-mono placeholder-stone-600 focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-stone-400 text-3xs font-mono uppercase tracking-widest block font-bold">
                      GitHub or LinkedIn Coordinates
                    </label>
                    <input
                      type="text"
                      value={formData.credentials}
                      onChange={(e) => setFormData({ ...formData, credentials: e.target.value })}
                      placeholder="e.g. github.com/username"
                      className="w-full p-2.5 bg-stone-900 border border-stone-850 rounded text-stone-300 text-xs font-mono placeholder-stone-600 focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-stone-400 text-3xs font-mono uppercase tracking-widest block font-bold">
                      Executive Summary & Achievements
                    </label>
                    <textarea
                      rows={3}
                      value={formData.cover}
                      onChange={(e) => setFormData({ ...formData, cover: e.target.value })}
                      placeholder="List key client outcomes, system specs, or previous PMF metrics..."
                      className="w-full p-2.5 bg-stone-900 border border-stone-850 rounded text-stone-300 text-xs font-sans placeholder-stone-600 focus:border-blue-500 focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group relative inline-flex items-center justify-center p-3 text-xs font-mono font-bold tracking-widest text-white uppercase bg-stone-900 border border-stone-800 hover:border-blue-500/50 transition-all duration-300 overflow-hidden rounded-md cursor-pointer disabled:opacity-50"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin text-blue-500" />
                        Transmitting Credentials...
                      </>
                    ) : (
                      <>
                        Submit Boardroom Dossier
                        <ArrowRight className="w-3.5 h-3.5 ml-2 text-stone-500 group-hover:text-blue-500 transition-colors" />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="application-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-6"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-500 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-black text-white font-mono uppercase tracking-wider">
                    Credentials Transmitted.
                  </h3>
                  <p className="text-stone-400 text-xs max-w-sm mx-auto leading-relaxed">
                    Sovereign encryption secure. The Directorate will review your corporate dossiers and reach out under high-level NDA protocols within 72 hours.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: "", email: "", credentials: "", cover: "" });
                  }}
                  className="inline-flex items-center gap-1.5 font-mono text-3xs font-bold text-stone-500 hover:text-white transition-colors uppercase cursor-pointer"
                >
                  Submit Secondary Dossier
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
