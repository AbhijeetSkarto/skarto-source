import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GraduationCap, Award, BookOpen, Users, Compass, CheckCircle2, ChevronRight, Zap, ArrowRight, Library, Landmark } from "lucide-react";

interface CurriculumTrack {
  title: string;
  focus: string;
  description: string;
  components: string[];
  metrics: string;
}

export default function CollegeTrainingPage() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const curriculums: CurriculumTrack[] = [
    {
      title: "Core Industry Readiness",
      focus: "Skill Gaps & Modern Frameworks",
      description: "Modern academic plans often lack direct hands-on tools. We bridge this divide by training engineering and business graduates in production-grade frameworks (React, Python APIs, data engineering) and McKinsey analytical structures.",
      components: ["Full-Stack Web Engineering", "Analytical Problem Solving", "Cloud Deployment Basics"],
      metrics: "94% Candidate Placement Yield"
    },
    {
      title: "Interactive Interview Bootcamps",
      focus: "Clinical Mock Panels & Coding Drills",
      description: "Prepare students to face hyper-selective FAANG and global tier-1 consulting interview boards. We run systematic coding drills, system architecture case studies, and live consultative behavioral panels.",
      components: ["Algorithmic Data Structures", "Interactive System Design", "Consultative Case Studies"],
      metrics: "Average 2.4x Starting Offer Bump"
    },
    {
      title: "Professional Soft Skills & Communication",
      focus: "Sovereign Executive Alignment",
      description: "A technical skill is only as valuable as the capacity to present it. We retrain candidate demeanor, strategic presentation, writing compliance, and client negotiation skills.",
      components: ["Executive Pitching", "Corporate Document Writing", "Strategic Presentation"],
      metrics: "Rated 9.8/10 by Corporate Partners"
    },
    {
      title: "Direct Placement & Corporate Access",
      focus: "Bridging the Recruitment Gap",
      description: "Bypass standard job portals. We connect pre-vetted, highly-trained campus talent pools directly with our active enterprise clients, tech startups, and international directorates looking for immediate hires.",
      components: ["Campus Recruitment Drives", "Direct Referral Pipelines", "Venture Partner matching"],
      metrics: "1,200+ Placed Across India & SG"
    }
  ];

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 space-y-28">
      {/* Page Title & custom header */}
      <div className="pb-8 border-b border-stone-900 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-[0.25em] block mb-3">
            Practice Domain // Academic Acceleration
          </span>
          <h1 className="text-4xl md:text-7xl font-sans font-black text-white tracking-tighter leading-none font-display">
            Career Acceleration.
          </h1>
        </div>
        <p className="text-stone-400 text-sm md:text-base max-w-md md:text-right leading-relaxed">
          Bridging the gap between theory and production code. We retrain academic institutes and graduates to be instantly ready for elite enterprise hiring pipelines.
        </p>
      </div>

      {/* Grid 1: Bento Style Presentation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Navigation panel (Col 5) */}
        <div className="lg:col-span-5 space-y-4">
          <span className="font-mono text-3xs font-black text-stone-500 uppercase tracking-widest block mb-1">
            ACQUISITION & PLACEMENT TRACKS
          </span>
          <div className="space-y-3">
            {curriculums.map((track, idx) => {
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
                        {track.title}
                      </h4>
                      <span className="text-[10px] text-stone-500 font-mono mt-1 block uppercase">
                        {track.focus}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-stone-600 transition-transform ${isActive ? "translate-x-1 text-blue-500" : "group-hover:translate-x-1"}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Curriculum panel (Col 7) */}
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
                  <Library className="w-5 h-5" />
                </span>
                <div>
                  <span className="font-mono text-[10px] text-blue-500 font-bold uppercase tracking-wider block">
                    {curriculums[activeTab].focus}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    {curriculums[activeTab].title}
                  </h3>
                </div>
              </div>

              <p className="text-stone-300 text-sm leading-relaxed">
                {curriculums[activeTab].description}
              </p>

              <div className="p-4 bg-[#060606] border border-stone-900 rounded">
                <span className="font-mono text-3xs text-[#2563EB] uppercase tracking-widest block mb-1.5 font-bold">
                  CURRICULUM INCLUSIONS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                  {curriculums[activeTab].components.map((comp, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-stone-400 text-xs">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-mono text-3xs text-stone-500 uppercase block mb-1.5 font-bold">
                  TRACK DEMONSTRATED OUTCOME
                </span>
                <span className="inline-block font-mono text-4xs bg-[#090909] border border-stone-850 text-stone-300 px-3 py-1 rounded">
                  {curriculums[activeTab].metrics}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-stone-900 flex items-center justify-between text-stone-600 font-mono text-[10px]">
            <span>SKARTO ACADEMIC GROUP v2.1</span>
            <span className="flex items-center gap-1.5 uppercase font-bold">
              <Landmark className="w-4 h-4 text-blue-500" /> University Standardized
            </span>
          </div>
        </div>
      </div>

      {/* Grid 2: Institutional Partnerships Story */}
      <div className="bg-[#020202] border border-stone-900/80 p-8 rounded-lg shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#080808_1px,transparent_1px),linear-gradient(to_bottom,#080808_1px,transparent_1px)] bg-[size:32px_32px] opacity-25" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Trust Narrative (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-widest block mb-2">
                ACADEMIC TRUST
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
                Empowering Campus Pools.
              </h3>
              <p className="text-stone-400 text-xs mt-2 font-normal leading-relaxed">
                We partner directly with leading universities, engineering campuses, and vocational colleges to restructure syllabus designs, integrate sandbox training labs, and secure premium employer syndicates.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 p-4 bg-stone-950/80 border border-stone-900 rounded">
                <Users className="w-8 h-8 text-blue-500 shrink-0" />
                <div>
                  <span className="font-mono text-2xs text-white uppercase block font-bold">120+ College Partnerships</span>
                  <p className="text-stone-500 text-3xs font-mono uppercase mt-1">Accelerating candidate placement rates across major industrial hubs.</p>
                </div>
              </div>
              
              <div className="flex gap-4 p-4 bg-stone-950/80 border border-stone-900 rounded">
                <Compass className="w-8 h-8 text-blue-500 shrink-0" />
                <div>
                  <span className="font-mono text-2xs text-white uppercase block font-bold">The SKARTO Internship Pipeline</span>
                  <p className="text-stone-500 text-3xs font-mono uppercase mt-1">Immersive 60-day real-world project experience under senior engineers.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Graphic layout of Placement track (Col 7) */}
          <div className="lg:col-span-7 bg-stone-950 border border-stone-900 rounded-lg p-8 relative overflow-hidden flex flex-col justify-between h-[360px] shadow-2xl">
            <div className="space-y-4">
              <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest block font-bold">
                CANDIDATE DISPATCH VELOCITY
              </span>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="p-4 bg-black/60 border border-stone-900 rounded text-center">
                  <span className="text-[#2563EB] font-sans text-2xl font-black block">1,200+</span>
                  <span className="text-stone-500 font-mono text-4xs uppercase tracking-wider mt-1 block">Candidates Placed</span>
                </div>
                <div className="p-4 bg-black/60 border border-stone-900 rounded text-center">
                  <span className="text-white font-sans text-2xl font-black block">94.2%</span>
                  <span className="text-stone-500 font-mono text-4xs uppercase tracking-wider mt-1 block">Placement Rate</span>
                </div>
                <div className="p-4 bg-black/60 border border-stone-900 rounded text-center">
                  <span className="text-white font-sans text-2xl font-black block">₹6.2 LPA</span>
                  <span className="text-stone-500 font-mono text-4xs uppercase tracking-wider mt-1 block">Average Base Package</span>
                </div>
                <div className="p-4 bg-black/60 border border-stone-900 rounded text-center">
                  <span className="text-emerald-500 font-sans text-2xl font-black block">₹24 LPA</span>
                  <span className="text-stone-500 font-mono text-4xs uppercase tracking-wider mt-1 block">Highest Package Secured</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-900/60 flex justify-between items-center text-stone-500 font-mono text-4xs uppercase">
              <span>SYSTEM: APPLICANT TRACKING ONLINE</span>
              <span>AUDITED YIELD: COMPLIANT WITH PLACEMENT SLA</span>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom CTA Block */}
      <div className="py-16 text-center space-y-6 relative overflow-hidden bg-stone-950/60 border border-stone-900 rounded-lg max-w-5xl mx-auto">
        <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
        <span className="font-mono text-3xs text-blue-500 uppercase tracking-widest block font-bold">
          ACADEMIC CO-CREATION
        </span>
        <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
          Establish Placement Core on Campus.
        </h2>
        <p className="text-stone-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
          Upgrade your institute's career metrics. Connect with SKARTO's managing directors to introduce custom training curriculum and invite tier-1 corporate hiring syndicates.
        </p>
        <div className="pt-4">
          <button className="group inline-flex items-center justify-center px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-2xs tracking-[0.15em] uppercase rounded-md transition-all duration-300 shadow-2xl shadow-blue-500/10 cursor-pointer">
            Partner with SKARTO Academic
            <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
