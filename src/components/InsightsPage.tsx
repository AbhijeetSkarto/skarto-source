import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Calendar, Clock, Filter, Search, ArrowRight, X, Sparkles, Download, CheckCircle, Share2 } from "lucide-react";

interface Article {
  id: string;
  title: string;
  category: "Whitepaper" | "Playbook" | "Report";
  date: string;
  readTime: string;
  summary: string;
  author: string;
  authorRole: string;
  content: string[];
  keyHighlights: string[];
  downloadable: boolean;
}

export default function InsightsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [articleProgress, setArticleProgress] = useState(0);

  const handleArticleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const totalHeight = target.scrollHeight - target.clientHeight;
    if (totalHeight > 0) {
      const progress = (target.scrollTop / totalHeight) * 100;
      setArticleProgress(progress);
    } else {
      setArticleProgress(0);
    }
  };

  const handleSelectArticle = (art: Article | null) => {
    setSelectedArticle(art);
    setArticleProgress(0);
  };

  const articles: Article[] = [
    {
      id: "ai-first-enterprise",
      title: "The AI-First Enterprise Playbook: Embedding Cognitive Workflows.",
      category: "Playbook",
      date: "June 15, 2026",
      readTime: "12 min read",
      summary: "A blueprint for legacy companies to deploy server-side LLMs and vector database context layers to automate customer intent resolution and triple internal throughput.",
      author: "Siddharth Pathak",
      authorRole: "Principal Director, SKARTO",
      keyHighlights: [
        "Unlocking 60% operational efficiency by substituting standard manual triage with semantic LLM routers.",
        "Why standard fine-tuning is cost-prohibitive compared to well-architected Retrieval-Augmented Generation (RAG).",
        "Framework for scaling HIPAA/GDPR compliant internal knowledge databases."
      ],
      content: [
        "Modern enterprise scaling is no longer defined by headcount, but by cognitive leverage. Legacy architectures rely heavily on manual triage nodes—customer service, lead qualification, manual invoice matching—that bottleneck growth and balloon operating costs.",
        "The solution is not to write custom models from scratch, which costs millions. Instead, smart enterprises deploy server-side context layers using Gemini 3.5 series models paired with secure Vector Databases. This structure acts as a high-speed semantic router, intercepting user intents and matching them to internal databases with 99.4% accuracy.",
        "To implement an AI-first workflow, companies must adhere to a 3-step ingestion framework: First, audit database silos and convert unstructured logs into semantic embeddings. Second, deploy a server-side gateway to handle LLM calls without exposing proprietary API keys to client browsers. Third, embed strict feedback loops where senior supervisors confirm and grade AI operations, reinforcing reliability."
      ],
      downloadable: true
    },
    {
      id: "decacorn-blueprint",
      title: "Unit Economics: The Decacorn Blueprint for EBITDA Optimization.",
      category: "Whitepaper",
      date: "May 28, 2026",
      readTime: "15 min read",
      summary: "An analytical study modeling the exact LTV to CAC parameters required to survive early cash burns and transition into a ₹1,000 Crore+ EBITDA engine.",
      author: "Aditi Rao",
      authorRole: "Senior FinTech Advisory Partner",
      keyHighlights: [
        "Determining the critical point where sales-led CAC becomes dilutive.",
        "Formulating tiered pricing matrices that encourage organic negative churn.",
        "How to model and secure high-ticket Enterprise pilot NDAs."
      ],
      content: [
        "In a high-interest capital market, the old playbook of 'growth-at-all-costs' is dead. Investors now prioritize path-to-profitability (EBITDA margin) above raw top-line expansion. To build a resilient decacorn, founders must design unit economics from day one.",
        "The cornerstone of healthy unit economics is the LTV-to-CAC ratio. Any venture aiming for a ₹1 Crore+ consulting engagement should maintain an LTV-to-CAC index above 4.5x. If your customer acquisition cost is ₹1,00,000, your net customer life value must exceed ₹4,500,000.",
        "To achieve negative churn, we recommend embedding multi-tiered value traps into SaaS products. Instead of flat seats, tie pricing tiers directly to core value metrics (e.g. storage consumed, invoices generated, API calls executed). As your client scales, their subscription scales automatically without sales team intervention."
      ],
      downloadable: true
    },
    {
      id: "gtm-velocity-india",
      title: "GTM Velocity 2026: Navigating Metro vs Tier 2 Penetration.",
      category: "Report",
      date: "April 10, 2026",
      readTime: "18 min read",
      summary: "A localized study detailing how Indian consumer behavior shifts outside of Tier 1 metros, and how to scale marketing models to capture high regional density.",
      author: "Rohan Deshmukh",
      authorRole: "GTM Practice Principal",
      keyHighlights: [
        "Mapping the rapid rise of local-language digital transactions outside Mumbai and Bangalore.",
        "Why omnichannel strategies beat pure digital-only strategies by 2.2x outside metros.",
        "How to leverage micro-distribution hubs and local MSME networks."
      ],
      content: [
        "India's next wave of startup growth is exploding outside of traditional Tier 1 metros. While Bangalore and Mumbai remain critical centers, Tier 2 hubs like Pune, Jaipur, and Indore represent massive, untapped consumer purchasing power.",
        "However, applying Tier 1 digital-only growth playbooks to Tier 2 markets is a recipe for high-burn failure. Regional consumers require localized trust markers. Omnichannel structures, local-language checkout nodes, and WhatsApp-driven commerce channels outpace standard web checkouts by over 180%.",
        "We recommend deploying a 'Localized Hub' model: partner directly with localized MSME retail networks to serve as regional pickup/trust kiosks, while managing back-end logistics via centralized digital portals. This cuts delivery times, builds localized social proof, and drives down customer acquisition costs by 45%."
      ],
      downloadable: false
    }
  ];

  const filteredArticles = articles.filter((art) => {
    const matchesSearch = art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          art.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || art.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 space-y-12">
      {/* Page Title */}
      <div className="pb-8 border-b border-stone-900 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-black text-[#2563EB] uppercase tracking-widest block mb-3">
            Section 07 // Strategic Publishing
          </span>
          <h2 className="text-4xl md:text-6xl font-sans font-black text-white tracking-tight font-display">
            SKARTO Insights.
          </h2>
        </div>
        <p className="text-stone-400 text-sm max-w-md md:text-right font-sans">
          Deep-dive reports, tactical blueprints, and rigorous economic analyses generated by our active practice leaders.
        </p>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-6 border-b border-stone-900">
        {/* Category Tabs */}
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {["All", "Whitepaper", "Playbook", "Report"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded text-xs font-mono font-bold uppercase transition-all duration-300 cursor-pointer border ${
                activeCategory === cat
                  ? "bg-[#2563EB]/10 text-white border-[#2563EB]"
                  : "bg-stone-900 border-stone-900 text-stone-400 hover:text-stone-200 hover:border-stone-800"
              }`}
            >
              {cat}s
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-600" />
          <input
            type="text"
            placeholder="Search publications..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-stone-950 border border-stone-900 focus:border-[#2563EB] focus:outline-none rounded text-xs pl-10 pr-4 py-2.5 text-stone-300 font-mono uppercase"
          />
        </div>
      </div>

      {/* Publications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles.map((art) => (
          <div
            key={art.id}
            className="bg-stone-950 border border-stone-900 hover:border-[#2563EB]/40 p-6 rounded flex flex-col justify-between transition-all duration-300 group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-5xs font-bold text-[#2563EB] uppercase px-2 py-0.5 bg-[#2563EB]/5 border border-[#2563EB]/10 rounded">
                  {art.category}
                </span>
                <span className="font-mono text-5xs text-stone-500 uppercase">
                  {art.readTime}
                </span>
              </div>

              <h3 className="text-sm font-bold text-white tracking-tight leading-snug group-hover:text-[#2563EB] transition-colors cursor-pointer" onClick={() => handleSelectArticle(art)}>
                {art.title}
              </h3>

              <p className="text-stone-400 text-xs leading-relaxed line-clamp-3">
                {art.summary}
              </p>
            </div>

            <div className="pt-6 border-t border-stone-900 mt-6 flex items-center justify-between">
              <div>
                <span className="text-stone-300 font-sans text-3xs font-semibold block leading-none">
                  {art.author}
                </span>
                <span className="text-stone-500 font-mono text-5xs uppercase tracking-wide block mt-1">
                  {art.authorRole}
                </span>
              </div>

              <button
                onClick={() => handleSelectArticle(art)}
                className="p-2 rounded bg-stone-900 border border-stone-850 hover:border-[#2563EB]/50 text-[#2563EB] transition-colors cursor-pointer"
                title="Read publication"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {filteredArticles.length === 0 && (
          <div className="col-span-full py-16 text-center border border-dashed border-stone-900 rounded bg-stone-950">
            <BookOpen className="w-8 h-8 text-stone-700 mx-auto mb-3" />
            <span className="font-mono text-2xs text-stone-500 uppercase tracking-widest block">
              No matching publications located.
            </span>
          </div>
        )}
      </div>

      {/* Slide-Over Article Reader Canvas */}
      <AnimatePresence>
        {selectedArticle && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => handleSelectArticle(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Slide over */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onScroll={handleArticleScroll}
              className="fixed right-0 top-0 h-full w-full max-w-2xl bg-stone-950 border-l border-stone-900 z-50 p-6 sm:p-10 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              {/* Dynamic Reading Progress Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-stone-900 z-50">
                <div 
                  className="h-full bg-blue-500 transition-all duration-100 ease-out"
                  style={{ width: `${articleProgress}%` }}
                />
              </div>

              <div>
                {/* Header Actions */}
                <div className="flex items-center justify-between pb-4 border-b border-stone-900 mb-8">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-xs font-bold text-[#2563EB] uppercase">
                      {selectedArticle.category} // ARCHIVE READ
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-stone-500 uppercase">
                        Progress: {Math.round(articleProgress)}%
                      </span>
                      {parseInt(selectedArticle.readTime) > 0 && (
                        <span className="font-mono text-[10px] text-blue-500 font-semibold uppercase">
                          ~{Math.max(1, Math.ceil(parseInt(selectedArticle.readTime) * (1 - articleProgress / 100)))} min left
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleSelectArticle(null)}
                    className="p-1.5 rounded bg-stone-900 border border-stone-850 text-stone-400 hover:text-white hover:bg-stone-850 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Article Meta */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4 text-4xs font-mono text-stone-500 uppercase">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {selectedArticle.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {selectedArticle.readTime}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight font-display">
                    {selectedArticle.title}
                  </h3>

                  <p className="text-stone-400 text-sm italic border-l-2 border-[#2563EB] pl-4">
                    {selectedArticle.summary}
                  </p>
                </div>

                {/* Highlights Callout */}
                <div className="p-5 bg-stone-900/40 border border-stone-900 rounded space-y-3 mb-8">
                  <span className="font-mono text-3xs text-white uppercase font-black flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                    KEY ADVISORY TAKEWAYS
                  </span>
                  <ul className="space-y-2">
                    {selectedArticle.keyHighlights.map((hl, i) => (
                      <li key={i} className="flex gap-2.5 text-xs text-stone-300">
                        <CheckCircle className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Article Content Paragraphs */}
                <div className="space-y-6 text-stone-300 text-sm leading-relaxed font-sans">
                  {selectedArticle.content.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-8 border-t border-stone-900 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 bg-stone-950 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-stone-900 border border-stone-850 flex items-center justify-center">
                    <span className="text-[#2563EB] font-mono text-2xs font-bold">SK</span>
                  </div>
                  <div>
                    <span className="text-white text-xs font-bold block">{selectedArticle.author}</span>
                    <span className="text-stone-500 font-mono text-4xs uppercase block">{selectedArticle.authorRole}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="px-4 py-2 border border-stone-900 hover:border-stone-800 text-xs font-mono font-bold uppercase rounded text-stone-400 hover:text-white transition-colors flex items-center gap-2 cursor-pointer">
                    <Share2 className="w-3.5 h-3.5" /> Share
                  </button>
                  {selectedArticle.downloadable && (
                    <button className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-mono font-bold uppercase rounded transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-[#2563EB]/15">
                      <Download className="w-3.5 h-3.5" /> PDF BRIEF
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
