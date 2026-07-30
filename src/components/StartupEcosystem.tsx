import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Rocket, 
  CheckSquare, 
  HelpCircle, 
  Lightbulb, 
  Award, 
  ArrowUpRight, 
  Check, 
  Sparkles, 
  ArrowRight,
  BookOpen
} from "lucide-react";

interface ChecklistItem {
  id: string;
  category: "foundations" | "product" | "growth";
  label: string;
  weight: number;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  // Foundations
  { id: "icp", category: "foundations", label: "ICP & High-LTV cohorts clearly mapped", weight: 10 },
  { id: "comp", category: "foundations", label: "Competitor positioning catalogued & MECE audit done", weight: 10 },
  { id: "model", category: "foundations", label: "LTV/CAC and pricing tier metrics modeled", weight: 15 },
  // Product Core
  { id: "monolith", category: "product", label: "Core API endpoints decoupled from monolith hurdles", weight: 15 },
  { id: "ai", category: "product", label: "Vector database & LLM groundings structured", weight: 15 },
  { id: "scale", category: "product", label: "Cloud-native infrastructure load-tested", weight: 10 },
  // Growth
  { id: "attrib", category: "growth", label: "Closed-loop multi-touch attribution setups active", weight: 10 },
  { id: "funnel", category: "growth", label: "Multi-channel sales funnel copy & CRO optimized", weight: 10 },
  { id: "press", category: "growth", label: "Launch referral loop & PR campaigns synchronized", weight: 5 },
];

const FOUNDER_STORIES = [
  {
    quote: "SKARTO and IISA took us from a brittle, monolithic MVP to an institutional-grade fintech engine. Their GTM playbook cut our customer acquisition costs by half within our first quarter.",
    founder: "Mateo Silva",
    company: "PayNova (Y-C Alum)",
    metric: "$4.2M Seed Raised",
    logo: "PN",
  },
  {
    quote: "The GTM diagnostic gave us clear, structured milestones we had completely overlooked. Their design-thinking workshops restructured our entire executive alignment.",
    founder: "Anya Kova",
    company: "HoloCloud",
    metric: "4.8x Conversion Lift",
    logo: "HC",
  }
];

export default function StartupEcosystem() {
  const [selectedItems, setSelectedItems] = useState<string[]>(["icp", "monolith"]);
  const [activeStory, setActiveStory] = useState(0);

  const toggleItem = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Calculate score based on weights
  const currentScore = CHECKLIST_ITEMS.reduce((acc, item) => {
    return acc + (selectedItems.includes(item.id) ? item.weight : 0);
  }, 0);

  const getReadinessFeedback = (score: number) => {
    if (score < 40) return {
      title: "Foundation & Validation Phase Required",
      text: "Focus heavily on mapping your high-LTV cohorts and building solid unit economics. Defer major marketing spend until pricing models are strictly validated.",
      action: "Book a strategic GTM workshop with Marcus Vance."
    };
    if (score < 75) return {
      title: "Core Technology Decoupling & Integration",
      text: "Your foundations are structured, but legacy monolith hurdles or lack of structured AI grounding may create scaling bottlenecks. Establish clean APIs and vector storage first.",
      action: "Formulate an architectural roadmap in our Tech Diagnostic suite."
    };
    return {
      title: "Ready for High-Velocity Scale-out!",
      text: "Your venture exhibits excellent organizational alignment and product readiness. Initiate multi-touch growth campaigns and scale programmatic channels aggressively.",
      action: "Inquire about IISA Seed Capital placement program."
    };
  };

  const feedback = getReadinessFeedback(currentScore);

  return (
    <section id="ecosystem" className="relative py-32 bg-[#020202] border-t border-stone-900/60 px-4 sm:px-6 lg:px-8">
      {/* Editorial Grid lines */}
      <div className="absolute inset-0 pointer-events-none flex justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-px h-full bg-stone-900/10" />
        <div className="w-px h-full bg-stone-900/10" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs font-bold text-blue-500 uppercase tracking-[0.25em] block mb-3">
            SECTION 05 // GLOBAL INCUBATION SUITE
          </span>
          <h2 className="text-4xl sm:text-5xl font-sans font-black text-white tracking-tighter mb-6 font-display">
            The Startup Community.
          </h2>
          <p className="text-stone-400 text-base md:text-lg font-normal leading-relaxed">
            The International Incubator & Startup Academy (IISA) is SKARTO's proprietary capital and acceleration hub, bridging the gap between innovative founders and enterprise-scale resources.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Interactive GTM Scorecard (Span 7) */}
          <div className="lg:col-span-7 bg-[#060606]/45 border border-stone-900 p-6 sm:p-8 rounded-lg shadow-2xl relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-blue-600" />
            
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-stone-900">
              <div className="flex items-center gap-2">
                <Rocket className="w-4.5 h-4.5 text-blue-500" />
                <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                  GTM Launch Scorecard & Checklist
                </span>
              </div>
              <span className="font-mono text-2xs bg-stone-950 border border-stone-900 px-2.5 py-1 text-stone-400 rounded-md">
                Self-Appraisal
              </span>
            </div>

            <p className="text-stone-400 text-xs leading-relaxed mb-6">
              Grade your current venture parameters. Toggle your completed milestones across Foundations, Tech Core, and Growth to calculate your launch readiness score.
            </p>

            {/* Checklist Categories */}
            <div className="space-y-6">
              
              {/* Foundations */}
              <div>
                <h4 className="font-mono text-3xs text-stone-500 uppercase tracking-widest block mb-3 font-bold">
                  01. COMMERCIAL FOUNDATIONS
                </h4>
                <div className="space-y-2.5">
                  {CHECKLIST_ITEMS.filter(i => i.category === "foundations").map(item => (
                    <button
                      key={item.id}
                      onClick={() => toggleItem(item.id)}
                      className="w-full text-left p-3.5 rounded bg-stone-950 hover:bg-stone-900/40 border border-stone-900 hover:border-stone-850 flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          selectedItems.includes(item.id)
                            ? "bg-blue-600 border-blue-600 text-white"
                            : "border-stone-800 text-transparent"
                        }`}>
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="text-stone-300 text-xs font-medium leading-tight">{item.label}</span>
                      </div>
                      <span className="font-mono text-3xs text-stone-500">+{item.weight}%</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tech Core */}
              <div>
                <h4 className="font-mono text-3xs text-stone-500 uppercase tracking-widest block mb-3 font-bold">
                  02. TECHNOLOGY CORE & AI ADOPTION
                </h4>
                <div className="space-y-2.5">
                  {CHECKLIST_ITEMS.filter(i => i.category === "product").map(item => (
                    <button
                      key={item.id}
                      onClick={() => toggleItem(item.id)}
                      className="w-full text-left p-3.5 rounded bg-stone-950 hover:bg-stone-900/40 border border-stone-900 hover:border-stone-850 flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          selectedItems.includes(item.id)
                            ? "bg-blue-600 border-blue-600 text-white"
                            : "border-stone-800 text-transparent"
                        }`}>
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="text-stone-300 text-xs font-medium leading-tight">{item.label}</span>
                      </div>
                      <span className="font-mono text-3xs text-stone-500">+{item.weight}%</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Growth Funnel */}
              <div>
                <h4 className="font-mono text-3xs text-stone-500 uppercase tracking-widest block mb-3 font-bold">
                  03. ACQUISITION & GROWTH FUNNELS
                </h4>
                <div className="space-y-2.5">
                  {CHECKLIST_ITEMS.filter(i => i.category === "growth").map(item => (
                    <button
                      key={item.id}
                      onClick={() => toggleItem(item.id)}
                      className="w-full text-left p-3.5 rounded bg-stone-950 hover:bg-stone-900/40 border border-stone-900 hover:border-stone-850 flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          selectedItems.includes(item.id)
                            ? "bg-blue-600 border-blue-600 text-white"
                            : "border-stone-800 text-transparent"
                        }`}>
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="text-stone-300 text-xs font-medium leading-tight">{item.label}</span>
                      </div>
                      <span className="font-mono text-3xs text-stone-500">+{item.weight}%</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Feedback & Story Board (Span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full">
            
            {/* Dynamic Readiness Scorecard Result */}
            <div className="bg-stone-950 border border-stone-900 p-6 rounded-lg relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-transparent rounded-bl-full pointer-events-none" />
              
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-stone-900">
                <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest">
                  READINESS EVALUATION INDEX
                </span>
                <Sparkles className="w-4 h-4 text-blue-500" />
              </div>

              {/* Big Score representation */}
              <div className="flex items-baseline gap-2.5 mb-6">
                <span className="text-5xl font-mono font-black text-white">{currentScore}</span>
                <span className="text-stone-600 font-mono text-sm">/ 100 PTS</span>
              </div>

              <div className="p-4 bg-stone-900/30 border border-stone-900 rounded mb-6">
                <h5 className="font-sans text-xs font-bold text-white uppercase tracking-wider mb-1">
                  {feedback.title}
                </h5>
                <p className="text-[#D1D5DB]/75 text-xs leading-relaxed">
                  {feedback.text}
                </p>
              </div>

              <div className="flex items-center justify-between bg-stone-900/40 border border-stone-900 p-4 rounded">
                <p className="text-2xs font-mono font-medium text-blue-500">
                  {feedback.action}
                </p>
                <ArrowRight className="w-4 h-4 text-blue-500" />
              </div>
            </div>

            {/* Founder Stories (IDEO human centric focus) */}
            <div className="bg-stone-950 border border-stone-900 p-6 rounded-lg shadow-2xl relative">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-900">
                <div className="flex items-center gap-2">
                  <Award className="w-4.5 h-4.5 text-blue-500" />
                  <span className="font-mono text-3xs text-white uppercase tracking-widest font-black">
                    IISA Incubation Alumni Stories
                  </span>
                </div>
              </div>

              <div className="min-h-40 flex flex-col justify-between">
                <p className="text-stone-300 text-xs leading-relaxed italic mb-6">
                  "{FOUNDER_STORIES[activeStory].quote}"
                </p>

                <div className="flex items-center justify-between border-t border-stone-900/80 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded bg-blue-500/10 border border-blue-500/20 text-blue-500 font-mono font-black text-sm flex items-center justify-center">
                      {FOUNDER_STORIES[activeStory].logo}
                    </div>
                    <div>
                      <h5 className="text-stone-200 text-xs font-bold leading-none">
                        {FOUNDER_STORIES[activeStory].founder}
                      </h5>
                      <span className="text-stone-500 text-4xs font-mono uppercase">
                        {FOUNDER_STORIES[activeStory].company}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-3xs bg-blue-500/15 text-blue-500 border border-blue-500/30 px-2 py-0.5 rounded uppercase">
                    {FOUNDER_STORIES[activeStory].metric}
                  </span>
                </div>
              </div>

              {/* Story navigation controls */}
              <div className="flex justify-end gap-1.5 mt-4">
                {FOUNDER_STORIES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStory(idx)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      activeStory === idx ? "bg-blue-500 w-3" : "bg-stone-800"
                    }`}
                  />
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
