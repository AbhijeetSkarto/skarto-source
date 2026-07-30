import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight, Zap, ChevronDown, Briefcase, Cpu, Brain, GraduationCap, Rocket, Sparkles, TrendingUp } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

  const capabilities = [
    { id: "digital-marketing", label: "Digital Marketing", desc: "Performance & Brand Growth", icon: <Sparkles className="w-4 h-4 text-blue-500" /> },
    { id: "marketing", label: "Marketing", desc: "Brand Strategy & Positioning", icon: <TrendingUp className="w-4 h-4 text-blue-500" /> },
    { id: "business-consultancy", label: "Business Consultancy", desc: "Startup Strategy & Operations", icon: <Briefcase className="w-4 h-4 text-blue-500" /> },
    { id: "sales", label: "Sales", desc: "Revenue Acceleration & Sales Process", icon: <Rocket className="w-4 h-4 text-blue-500" /> },
    { id: "business-coaching", label: "Business Coaching", desc: "Leadership & Strategic Execution", icon: <GraduationCap className="w-4 h-4 text-blue-500" /> }
  ];

  const mainNavItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "capabilities", label: "Services", isDropdown: true },
    { id: "case-studies", label: "Case Studies" },
    { id: "contact", label: "Contact" }
  ];

  return (
    <nav id="skarto-navbar" className="fixed top-0 left-0 w-full z-50 bg-stone-950/85 backdrop-blur-md border-b border-stone-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick("home")}>
            <img src="/assets/logo.svg" alt="SKARTO" className="w-12 h-12 object-contain" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {mainNavItems.map((item) => {
              if (item.isDropdown) {
                const isCapabilityActive = capabilities.some(cap => cap.id === activeSection);
                return (
                  <div key={item.id} className="relative" onMouseEnter={() => setIsDropdownOpen(true)} onMouseLeave={() => setIsDropdownOpen(false)}>
                    <button
                      className={`flex items-center gap-1.5 py-2 text-sm font-medium tracking-wide transition-colors duration-300 cursor-pointer ${
                        isCapabilityActive || isDropdownOpen ? "text-white" : "text-stone-400 hover:text-stone-200"
                      }`}
                    >
                      {item.label}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isDropdownOpen ? "rotate-180 text-blue-500" : "text-stone-500"}`} />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.98 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-1/2 -translate-x-1/2 mt-3 w-80 bg-stone-950 border border-stone-900 rounded-lg shadow-2xl p-4 space-y-1.5"
                        >
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-2 h-2 rotate-45 bg-stone-950 border-t border-l border-stone-900" />
                          <span className="font-mono text-5xs text-stone-500 uppercase tracking-widest block pb-2 border-b border-stone-900 mb-2">
                            Practice Domains
                          </span>
                          {capabilities.map((cap) => {
                            const isCapActive = activeSection === cap.id;
                            return (
                              <button
                                key={cap.id}
                                onClick={() => handleNavClick(cap.id)}
                                className={`w-full text-left p-3 rounded-md transition-all duration-250 flex items-start gap-3 cursor-pointer ${
                                  isCapActive ? "bg-stone-900 border border-stone-850" : "hover:bg-stone-900/60 border border-transparent"
                                }`}
                              >
                                <span className="p-1.5 rounded bg-stone-900 border border-stone-850 shrink-0">
                                  {cap.icon}
                                </span>
                                <div>
                                  <span className={`text-xs font-bold block ${isCapActive ? "text-[#2563EB]" : "text-white"}`}>
                                    {cap.label}
                                  </span>
                                  <span className="text-[10px] text-stone-500 block">
                                    {cap.desc}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 text-sm font-medium tracking-wide transition-colors duration-300 cursor-pointer ${
                    activeSection === item.id ? "text-white" : "text-stone-400 hover:text-stone-200"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Call to Action */}
          <div className="hidden lg:block">
            <button
              onClick={() => handleNavClick("contact")}
              className="group relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-mono font-bold tracking-widest text-white uppercase bg-stone-900 border border-stone-800 hover:border-[#2563EB]/50 transition-all duration-300 overflow-hidden rounded-md cursor-pointer"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#2563EB]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Zap className="w-3.5 h-3.5 mr-2 text-[#2563EB] group-hover:animate-pulse" />
              Free Startup Audit
              <ArrowUpRight className="w-3.5 h-3.5 ml-2 text-stone-500 group-hover:text-[#2563EB] transition-colors duration-300" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-stone-400 hover:text-white hover:bg-stone-900 focus:outline-none cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-stone-950 border-b border-stone-900"
          >
            <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 max-h-[80vh] overflow-y-auto">
              {/* Main links */}
              {mainNavItems.map((item) => {
                if (item.isDropdown) {
                  return (
                    <div key={item.id} className="space-y-1">
                      <span className="block px-4 py-2 font-mono text-5xs text-stone-500 uppercase tracking-widest border-b border-stone-900 mb-1">
                        Capabilities Practice
                      </span>
                      {capabilities.map((cap) => (
                        <button
                          key={cap.id}
                          onClick={() => handleNavClick(cap.id)}
                          className={`flex items-center gap-3 w-full text-left px-6 py-2.5 rounded-md text-sm font-medium transition-colors ${
                            activeSection === cap.id
                              ? "text-[#2563EB] bg-stone-900 border-l-2 border-[#2563EB]"
                              : "text-stone-400 hover:text-white hover:bg-stone-900"
                          }`}
                        >
                          {cap.icon}
                          <div>
                            <span className="block text-xs font-bold">{cap.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  );
                }

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-3 rounded-md text-base font-medium transition-colors ${
                      activeSection === item.id
                        ? "text-white bg-stone-900 border-l-2 border-[#2563EB]"
                        : "text-stone-400 hover:text-white hover:bg-stone-900"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 px-4">
                <button
                  onClick={() => handleNavClick("contact")}
                  className="w-full flex items-center justify-center px-4 py-3 border border-[#2563EB]/40 rounded-md text-sm font-mono font-bold tracking-widest text-[#2563EB] uppercase hover:bg-[#2563EB]/10 transition-colors cursor-pointer"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Free Startup Audit
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
