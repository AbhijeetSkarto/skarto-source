import React from "react";
import { FileText, ShieldAlert, Scale, Handshake } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10 space-y-16">
      {/* Page Title */}
      <div className="pb-8 border-b border-stone-900">
        <span className="font-mono text-xs font-black text-blue-500 uppercase tracking-[0.25em] block mb-3">
          LEGAL & COMPLIANCE // DOCUMENT 02
        </span>
        <h1 className="text-4xl md:text-6xl font-sans font-black text-white tracking-tighter leading-none font-display">
          Terms of Service.
        </h1>
        <p className="text-stone-500 font-mono text-3xs uppercase tracking-widest mt-4">
          Last updated: June 25, 2026 • Board-Level Governance
        </p>
      </div>

      {/* Body content using pristine typography */}
      <div className="prose prose-invert max-w-none text-stone-400 text-sm leading-relaxed space-y-8 font-sans">
        
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white tracking-tight uppercase font-mono">
            1. Agreement & Platform Use
          </h2>
          <p>
            By accessing SKARTO's platforms, executive dashboards, or interactive simulation engines, you agree to comply with our commercial terms and operational frameworks. These terms govern all diagnostic requests, sandbox interactions, and consultative bookings initiated by your organization.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white tracking-tight uppercase font-mono">
            2. Proprietary Intellectual Property
          </h2>
          <p>
            All systems, code structures, MECE framework steps, custom 3D spheres, diagnostic calculators, and visual components rendered on this website are protected under sovereign copyright laws. We do not transfer ownership of our core strategic frameworks, custom agent controllers, or training materials under standard platform usage.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white tracking-tight uppercase font-mono">
            3. Disclaimer & Strategic Performance
          </h2>
          <p>
            While SKARTO designs high-yielding commercial campaigns and modern server-side LLM cores, ultimate success is dependent on your organization's direct execution. All historical case-study metrics, EBITDA margins, and placement packages are reported truthfully, but do not constitute a literal future commercial guarantee.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white tracking-tight uppercase font-mono">
            4. Limitation of Operational Liability
          </h2>
          <p>
            To the maximum extent permitted by applicable laws, SKARTO ADVISORY is not liable for any lost revenue, server downtime during tech stack migrations, or administrative delays in startup accelerator evaluations.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white tracking-tight uppercase font-mono">
            5. Jurisdictional & Arbitration Rules
          </h2>
          <p>
            These terms are governed and construed in compliance with regional statutory laws. Any dispute arising from these terms or strategic partnerships shall be resolved via confidential arbitration before final jurisdictional boards.
          </p>
        </section>

      </div>

      {/* Decorative Footer box */}
      <div className="p-6 bg-stone-950 border border-stone-900 rounded flex gap-4 items-center max-w-xl">
        <Scale className="w-8 h-8 text-blue-500 shrink-0" />
        <div>
          <span className="font-mono text-2xs text-white uppercase block font-bold">
            Standard Governance Frame
          </span>
          <p className="text-stone-500 text-3xs font-mono uppercase tracking-wide mt-1">
            Subject to localized NDA riders. Disputes evaluated under Singapore & Silicon Valley jurisdictions.
          </p>
        </div>
      </div>
    </div>
  );
}
