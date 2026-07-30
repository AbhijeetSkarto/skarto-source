import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CONSULTANTS } from "../data";
import { Consultant } from "../types";
import { 
  Linkedin, 
  BookOpen, 
  Award, 
  ExternalLink, 
  ChevronRight, 
  GraduationCap, 
  Briefcase, 
  Quote, 
  Sparkles,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

export default function ExecutiveTeam() {
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>(CONSULTANTS[0].id);

  const activePartner = CONSULTANTS.find(c => c.id === selectedPartnerId) || CONSULTANTS[0];

  return (
    <section id="leadership" className="relative py-24 bg-stone-900 border-t border-stone-800 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Editorial aesthetic: Grid background and soft gradient circles */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-[#2563EB]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-[#2563EB]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* BCG/McKinsey Editorial Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-stone-800">
          <div>
            <span className="font-mono text-xs font-bold text-[#2563EB] uppercase tracking-widest block mb-3">
              Section 04 // Principal Partners
            </span>
            <h2 className="text-3xl md:text-5xl font-sans font-black text-white tracking-tight leading-none font-display">
              The Managing Directorate.
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-stone-400 text-sm md:text-base max-w-md font-normal leading-relaxed">
            A consortium of elite digital architects, former MBB executives, and design-thinking pioneers driving high-trust strategy with algorithmic rigor.
          </p>
        </div>

        {/* Core Multi-Module Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Partners Roster Selection Column (Span 5) */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest block mb-2">
              Select Principal to Audit Credentials
            </span>
            
            <div className="space-y-4">
              {CONSULTANTS.map((partner) => {
                const isActive = partner.id === selectedPartnerId;
                return (
                  <button
                    key={partner.id}
                    onClick={() => setSelectedPartnerId(partner.id)}
                    className={`w-full text-left p-5 rounded bg-stone-950 border transition-all duration-300 flex items-center gap-4 cursor-pointer relative overflow-hidden group ${
                      isActive 
                        ? "border-[#2563EB]/50 shadow-xl shadow-[#2563EB]/5" 
                        : "border-stone-900 hover:border-stone-800 hover:bg-stone-900/40"
                    }`}
                  >
                    {/* Active Accent Bar */}
                    {isActive && (
                      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#2563EB] to-stone-500" />
                    )}

                    {/* Grayscale/Contrast Avatar */}
                    <div className="relative w-16 h-16 rounded overflow-hidden shrink-0 border border-stone-800">
                      <img
                        src={partner.avatar}
                        alt={partner.name}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover grayscale transition-all duration-500 group-hover:scale-105 ${
                          isActive ? "contrast-110 grayscale-0" : "opacity-70 group-hover:opacity-100"
                        }`}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-white tracking-tight leading-none mb-1.5 flex items-center gap-1.5">
                        {partner.name}
                        {isActive && <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />}
                      </h4>
                      <p className="text-xs text-stone-400 font-mono tracking-wide mb-2 truncate">
                        {partner.role}
                      </p>
                      
                      {/* Top expertise tag preview */}
                      <div className="flex flex-wrap gap-1">
                        {partner.focus.slice(0, 2).map((tg) => (
                          <span 
                            key={tg} 
                            className="text-4xs font-mono tracking-wider font-bold uppercase text-stone-500 px-1.5 py-0.5 rounded bg-stone-900 border border-stone-800"
                          >
                            {tg}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                      isActive ? "text-[#2563EB] translate-x-1" : "text-stone-600 group-hover:text-stone-400"
                    }`} />
                  </button>
                );
              })}
            </div>

            {/* General Team Trust Disclaimer */}
            <div className="p-5 bg-stone-950 border border-stone-900 rounded space-y-3">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#2563EB]" />
                <span className="font-mono text-3xs font-black text-white uppercase tracking-wider">
                  INSTITUTIONAL COMPLIANCE
                </span>
              </div>
              <p className="text-stone-400 text-3xs font-mono uppercase leading-relaxed">
                All partners serve on select enterprise advisory panels and have signed strict non-disclosure mandates covering global sovereign holdings.
              </p>
            </div>
          </div>

          {/* Deep-Dive Interactive Biography & Publications Dashboard (Span 7) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePartner.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-stone-950 border border-stone-800 p-6 sm:p-10 rounded-lg shadow-2xl relative"
              >
                {/* Visual Accent Corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#2563EB]/5 to-transparent rounded-bl-full pointer-events-none" />

                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-stone-900">
                  <div>
                    <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest block mb-1">
                      ACTIVE PARTNER PORTFOLIO
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
                      {activePartner.name}
                    </h3>
                    <p className="text-[#2563EB] font-mono text-xs font-bold uppercase tracking-wider mb-4">
                      {activePartner.role}
                    </p>

                    {/* Academic Credentials */}
                    {activePartner.education && (
                      <div className="flex items-center gap-2.5 text-stone-400 text-xs">
                        <GraduationCap className="w-4 h-4 text-stone-500 shrink-0" />
                        <span className="italic">{activePartner.education}</span>
                      </div>
                    )}
                  </div>

                  {/* LinkedIn Connection */}
                  {activePartner.linkedin && (
                    <a
                      href={activePartner.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-stone-900 hover:bg-stone-850 border border-stone-800 hover:border-stone-700 text-xs font-mono font-bold uppercase tracking-wider text-stone-300 hover:text-white transition-colors cursor-pointer self-start sm:self-auto shrink-0"
                    >
                      <Linkedin className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>Contact Partner</span>
                    </a>
                  )}
                </div>

                {/* Narrative Biography (IDEO storytelling) */}
                <div className="py-6 border-b border-stone-900 space-y-4">
                  <div className="flex items-start gap-3">
                    <Quote className="w-6 h-6 text-stone-700 shrink-0 mt-1" />
                    <p className="text-stone-300 text-sm leading-relaxed italic">
                      {activePartner.bio}
                    </p>
                  </div>
                  
                  {/* Expertise Pill List */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {activePartner.focus.map((f) => (
                      <span key={f} className="text-4xs font-mono font-bold tracking-wider text-[#2563EB] uppercase px-2.5 py-0.5 rounded bg-[#2563EB]/5 border border-[#2563EB]/10">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Experience & Professional Milestones */}
                {activePartner.priorExperience && (
                  <div className="py-6 border-b border-stone-900">
                    <h4 className="font-mono text-3xs font-black text-stone-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-stone-500" />
                      Prior Professional Tenure
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activePartner.priorExperience.map((exp, idx) => (
                        <div key={idx} className="p-3 rounded bg-stone-900/40 border border-stone-900 flex items-center gap-2.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                          <span className="text-stone-300 text-xs font-medium font-sans">
                            {exp}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Publications & Thought Leadership (McKinsey Authority) */}
                {activePartner.publications && activePartner.publications.length > 0 && (
                  <div className="pt-6">
                    <h4 className="font-mono text-3xs font-black text-stone-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5 text-stone-500" />
                      Selected Strategic Publications & Insights
                    </h4>

                    <div className="space-y-3">
                      {activePartner.publications.map((pub, idx) => (
                        <div 
                          key={idx} 
                          className="p-4 rounded bg-stone-900/60 border border-stone-850 hover:border-stone-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 group/pub"
                        >
                          <div className="min-w-0">
                            <span className="text-4xs font-mono text-stone-500 uppercase tracking-wider block mb-1">
                              {pub.journal} • {pub.date}
                            </span>
                            <h5 className="text-xs font-bold text-white group-hover/pub:text-[#2563EB] transition-colors tracking-tight leading-snug">
                              {pub.title}
                            </h5>
                          </div>

                          <span className="inline-flex items-center gap-1 text-4xs font-mono font-bold uppercase text-stone-400 hover:text-white shrink-0 bg-stone-950 px-2 py-1 rounded border border-stone-800">
                            Read Brief
                            <ExternalLink className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
