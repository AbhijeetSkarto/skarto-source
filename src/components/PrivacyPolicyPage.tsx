import React from "react";
import { Shield, Lock, Eye, FileText, ArrowRight } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10 space-y-16">
      {/* Page Title */}
      <div className="pb-8 border-b border-stone-900">
        <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-[0.25em] block mb-3">
          LEGAL & COMPLIANCE // DOCUMENT 01
        </span>
        <h1 className="text-4xl md:text-6xl font-sans font-black text-white tracking-tighter leading-none font-display">
          Privacy Policy.
        </h1>
        <p className="text-stone-500 font-mono text-3xs uppercase tracking-widest mt-4">
          Last updated: June 25, 2026 • Sovereign Encrypted Storage
        </p>
      </div>

      {/* Body content using pristine typography */}
      <div className="prose prose-invert max-w-none text-stone-400 text-sm leading-relaxed space-y-8 font-sans">
        
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white tracking-tight uppercase font-mono">
            1. Scope & Sovereign Protection
          </h2>
          <p>
            SKARTO ("we", "us", "our") manages client data under strict institutional security standards. We operate as a high-tier consulting and technology co-builder. When you utilize our platform, request an executive strategic audit, or interact with our automated agentic pilots, your behavioral metrics and corporate data assets are protected under AES-256 secure protocols.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white tracking-tight uppercase font-mono">
            2. Collected Corporate Telemetry
          </h2>
          <p>
            We compile the following diagnostic data elements to score your GTM penetration efficiency and operational cost leakages:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-stone-500">
            <li><strong className="text-stone-300">Operational Metrics:</strong> Corporate structures, technology stack characteristics, and team parameters provided via GTM diagnostic forms.</li>
            <li><strong className="text-stone-300">Diagnostic Interactions:</strong> Intent logs and queries submitted into the SKARTO Reasoning Core consoles.</li>
            <li><strong className="text-stone-300">Technical Attributes:</strong> edge-cached client browser configurations, and encrypted telemetry cookies.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white tracking-tight uppercase font-mono">
            3. Grounding & Data Isolated Isolation
          </h2>
          <p>
            Any corporate documentation uploaded to ground custom AI agent loops or vector indexing structures is processed within private, VPC-isolated environments. We strictly prohibit the use of client intellectual property, database telemetry, or strategic plans for public LLM training cycles.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white tracking-tight uppercase font-mono">
            4. Disclosures & Administrative Standards
          </h2>
          <p>
            Client data is strictly guarded. We do not sell or license your strategic files or contact profiles. We only disclose metrics to comply with government statutory requirements or when explicitly requested by your board of directors under legal NDA parameters.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white tracking-tight uppercase font-mono">
            5. Security Contacts & Deletion Rights
          </h2>
          <p>
            You retain the right to request immediate deletion of all sandbox trace files, diagnostic logs, and platform session metrics. For secure compliance requests, connect directly with our sovereign data controller: <span className="text-[#2563EB] font-mono">compliance@skarto.com</span>.
          </p>
        </section>

      </div>

      {/* Decorative Footer box */}
      <div className="p-6 bg-stone-950 border border-stone-900 rounded flex gap-4 items-center max-w-xl">
        <Shield className="w-8 h-8 text-blue-500 shrink-0" />
        <div>
          <span className="font-mono text-2xs text-white uppercase block font-bold">
            Sovereign Trust Guarantee
          </span>
          <p className="text-stone-500 text-3xs font-mono uppercase tracking-wide mt-1">
            Certified ISO 27001 compliance standards. All files purged within 30 days of project conclusion.
          </p>
        </div>
      </div>
    </div>
  );
}
