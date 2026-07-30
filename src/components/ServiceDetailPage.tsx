import { motion } from "motion/react";
import { SERVICES } from "../data";
import { CheckCircle2, ArrowRight, Shield, Zap, Users, Star } from "lucide-react";

interface ServiceDetailPageProps {
  serviceId: string;
  onNavigate: (pageId: string) => void;
}

export default function ServiceDetailPage({ serviceId, onNavigate }: ServiceDetailPageProps) {
  const service = SERVICES.find(s => s.id === serviceId);
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-stone-400">Service not found</p>
      </div>
    );
  }

  const pricingTiers = service.pricing;

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 space-y-24">
      {/* Header */}
      <div className="pb-8 border-b border-stone-900 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-black text-[#2563EB] uppercase tracking-widest block mb-3">
            {service.subtitle}
          </span>
          <h2 className="text-4xl md:text-6xl font-sans font-black text-white tracking-tight font-display">
            {service.title}
          </h2>
        </div>
        <p className="text-stone-400 text-sm max-w-md md:text-right font-sans">
          {service.shortDescription}
        </p>
      </div>

      {/* Description & Framework */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-stone-300 text-base leading-relaxed">
            {service.longDescription}
          </p>

          <div className="bg-stone-950 border border-stone-900 p-6 rounded space-y-4">
            <span className="font-mono text-3xs text-[#2563EB] uppercase tracking-widest block font-bold">
              Proprietary Framework
            </span>
            <h4 className="text-lg font-bold text-white">{service.frameworkName}</h4>
            <p className="text-stone-400 text-sm">{service.frameworkSummary}</p>
            <div className="space-y-3 pt-2">
              {service.frameworkSteps.map((step, idx) => (
                <div key={idx} className="flex gap-3">
                  <span className="font-mono text-xs text-[#2563EB] font-black shrink-0">0{idx + 1}</span>
                  <p className="text-stone-300 text-sm">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-stone-950 border border-stone-900 p-6 rounded space-y-4">
            <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest block font-bold">
              Capabilities
            </span>
            <div className="space-y-3">
              {service.capabilities.map((cap, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span className="text-stone-300 text-sm">{cap}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate("contact")}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-xs tracking-widest uppercase rounded transition-colors cursor-pointer"
          >
            Book a Consultation
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="space-y-12">
        <div className="pb-8 border-b border-stone-900">
          <span className="font-mono text-xs font-black text-[#2563EB] uppercase tracking-widest block mb-3">
            Investment
          </span>
          <h3 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight font-display">
            Transparent Pricing.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingTiers.map((tier, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative bg-[#090909] border p-8 rounded flex flex-col ${
                tier.popular ? "border-blue-500/60" : "border-stone-900"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 text-white text-4xs font-mono font-bold uppercase tracking-widest rounded-full">
                  Most Popular
                </div>
              )}
              <div className="mb-6">
                <h4 className="text-lg font-bold text-white mb-1">{tier.name}</h4>
                <p className="text-stone-400 text-xs mb-4">{tier.desc}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">{tier.price}</span>
                  <span className="text-stone-500 text-xs font-mono uppercase">/{tier.period}</span>
                </div>
              </div>
              <div className="space-y-3 mb-8 flex-grow">
                {tier.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2">
                    <Star className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                    <span className="text-stone-300 text-xs">{feat}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onNavigate("contact")}
                className={`w-full py-3 rounded font-mono font-bold text-xs tracking-widest uppercase transition-colors cursor-pointer ${
                  tier.popular
                    ? "bg-blue-600 hover:bg-blue-700 text-white"
                    : "bg-stone-900 hover:bg-stone-800 text-stone-300"
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>

        <div className="bg-stone-950 border border-stone-900/80 rounded-lg p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-[#2563EB]" />
            <div>
              <span className="font-mono text-xs font-bold text-white block">Not sure which tier fits?</span>
              <p className="text-stone-400 text-xs mt-1">Book a free 15-minute discovery call with our team.</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate("contact")}
            className="sm:ml-auto inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-2xs tracking-widest uppercase rounded transition-colors cursor-pointer shrink-0"
          >
            Book Free Call
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
