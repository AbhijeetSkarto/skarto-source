import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Download, FileText, BarChart3, HelpCircle, Check, Loader2, Sparkles, Database, Settings } from "lucide-react";
import ROICalculator from "./ROICalculator";

interface PremiumResource {
  id: string;
  title: string;
  type: string;
  size: string;
  desc: string;
  downloads: string;
  category: string;
}

export default function ResourcesPage() {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);

  const resources: PremiumResource[] = [
    {
      id: "mece-audit",
      title: "The Sovereign MECE Audit Protocol Worksheet",
      type: "Excel Model (.xlsx)",
      size: "2.4 MB",
      desc: "An executive-grade financial and operational audit spreadsheet designed to isolate cost overlaps and model core EBITDA margins without overlapping parameters.",
      downloads: "14,820",
      category: "Operations"
    },
    {
      id: "decoupling-diagram",
      title: "Modular Microservice Transition Map",
      type: "Vector Blueprint (PDF)",
      size: "4.8 MB",
      desc: "A clean architectural blueprint detailing the step-by-step decoupling sequence from brittle monolith servers to serverless microservice networks.",
      downloads: "9,140",
      category: "Technology"
    },
    {
      id: "gtm-funnel",
      title: "The Scientific GTM Multi-Touch Funnel Playbook",
      type: "Executive Whitepaper (PDF)",
      size: "1.6 MB",
      desc: "Our complete closed-loop acquisition manual, outlining specific programmatic media buying rules and multi-touch attribution setup blueprints.",
      downloads: "18,450",
      category: "Growth"
    }
  ];

  const handleDownload = (id: string) => {
    if (downloadedIds.includes(id) || downloadingId) return;
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
      setDownloadedIds((prev) => [...prev, id]);
    }, 1800);
  };

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 space-y-24">
      {/* Title */}
      <div className="pb-8 border-b border-stone-900 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-[0.25em] block mb-3">
            SECTION 09 // INTELLECTUAL PROPERTY
          </span>
          <h2 className="text-4xl md:text-6xl font-sans font-black text-white tracking-tighter font-display">
            Resources & Tools.
          </h2>
        </div>
        <p className="text-stone-400 text-sm max-w-md md:text-right font-sans">
          Access the exact quantitative audit frameworks and interactive simulators deployed by our board-level advisors globally.
        </p>
      </div>

      {/* Centerpiece: ROI Growth Modeler */}
      <div className="space-y-6">
        <div>
          <span className="font-mono text-3xs font-black text-stone-500 uppercase tracking-[0.25em] block mb-2">
            PROPRIETARY QUANTITATIVE MODELER
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
            EBITDA Catalyst Simulator.
          </h3>
        </div>
        <ROICalculator />
      </div>

      {/* Grid: Downloadable Frameworks */}
      <div className="space-y-12">
        <div>
          <span className="font-mono text-3xs font-black text-stone-500 uppercase tracking-[0.25em] block mb-2">
            PREMIUM ADVISORY DOWNLOADS
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
            Sovereign Blueprints & Playbooks.
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {resources.map((res) => {
            const isDownloading = downloadingId === res.id;
            const isDownloaded = downloadedIds.includes(res.id);

            return (
              <div
                key={res.id}
                className="bg-stone-950 border border-stone-900 p-6 rounded-lg flex flex-col justify-between h-80 relative overflow-hidden group shadow-xl hover:border-blue-500/30 transition-all duration-300"
              >
                {/* Visual Accent bar */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-stone-800 to-transparent group-hover:via-blue-500 transition-all duration-500" />
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-stone-900">
                    <span className="font-mono text-4xs bg-stone-900 border border-stone-800/80 px-2.5 py-1 text-stone-400 rounded uppercase">
                      {res.type}
                    </span>
                    <span className="font-mono text-[9px] text-stone-500 uppercase">
                      {res.size}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono line-clamp-2">
                    {res.title}
                  </h4>

                  <p className="text-stone-400 text-xs leading-relaxed line-clamp-3">
                    {res.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-900/60 flex items-center justify-between">
                  <div className="font-mono text-[9px] text-stone-500 uppercase">
                    Downloaded: <span className="text-stone-300 font-bold">{res.downloads} times</span>
                  </div>

                  <button
                    onClick={() => handleDownload(res.id)}
                    className={`px-3.5 py-2 rounded font-mono text-3xs font-bold uppercase tracking-widest flex items-center gap-2 cursor-pointer transition-colors ${
                      isDownloaded
                        ? "bg-emerald-950/40 border border-emerald-500/30 text-emerald-500"
                        : isDownloading
                        ? "bg-stone-900 border border-stone-800 text-stone-500 cursor-not-allowed"
                        : "bg-stone-900 hover:bg-stone-850 border border-stone-800 text-white hover:text-blue-500"
                    }`}
                    disabled={isDownloading || isDownloaded}
                  >
                    {isDownloaded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Ready</span>
                      </>
                    ) : isDownloading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Fetching</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>Get</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
