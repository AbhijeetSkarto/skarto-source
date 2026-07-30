import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CONSULTANTS } from "../data";
import { Consultant, BookingSlot } from "../types";
import { 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  FileText, 
  CheckCircle, 
  ChevronRight, 
  ShieldCheck, 
  ArrowRight,
  Info,
  CalendarDays,
  X,
  Trash2
} from "lucide-react";

const INITIAL_SLOTS: BookingSlot[] = [
  { id: "slot-1", time: "09:30 AM - 10:30 AM (UTC)", available: true },
  { id: "slot-2", time: "11:00 AM - 12:00 PM (UTC)", available: true },
  { id: "slot-3", time: "02:00 PM - 03:00 PM (UTC)", available: true },
  { id: "slot-4", time: "04:30 PM - 05:30 PM (UTC)", available: true },
];

interface SavedBooking {
  id: string;
  consultantName: string;
  consultantRole: string;
  date: string;
  timeSlot: string;
  clientName: string;
  clientEmail: string;
  businessName: string;
  notes: string;
  bookedAt: string;
}

export default function StrategySession() {
  const [selectedConsultant, setSelectedConsultant] = useState<Consultant>(CONSULTANTS[0]);
  const [selectedDate, setSelectedDate] = useState<string>("2026-06-29"); // Default to upcoming Monday
  const [selectedSlot, setSelectedSlot] = useState<BookingSlot | null>(null);
  
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [consultNotes, setConsultNotes] = useState("");

  const [activeBookings, setActiveBookings] = useState<SavedBooking[]>([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<SavedBooking | null>(null);

  // Load existing bookings from local storage
  useEffect(() => {
    const saved = localStorage.getItem("skarto_consultations");
    if (saved) {
      try {
        setActiveBookings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse consultations:", e);
      }
    }
  }, []);

  const handleBookSession = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) {
      alert("Please select an available consultation time slot.");
      return;
    }

    const newBooking: SavedBooking = {
      id: `booking-${Date.now()}`,
      consultantName: selectedConsultant.name,
      consultantRole: selectedConsultant.role,
      date: selectedDate,
      timeSlot: selectedSlot.time,
      clientName,
      clientEmail,
      businessName,
      notes: consultNotes,
      bookedAt: new Date().toISOString(),
    };

    const updated = [newBooking, ...activeBookings];
    setActiveBookings(updated);
    localStorage.setItem("skarto_consultations", JSON.stringify(updated));

    // Reset inputs
    setClientName("");
    setClientEmail("");
    setBusinessName("");
    setConsultNotes("");
    setSelectedSlot(null);

    // Show receipt
    setConfirmedBooking(newBooking);
    setShowConfirmation(true);
  };

  const handleCancelBooking = (bookingId: string) => {
    const updated = activeBookings.filter(b => b.id !== bookingId);
    setActiveBookings(updated);
    localStorage.setItem("skarto_consultations", JSON.stringify(updated));
  };

  return (
    <section id="booking" className="relative py-24 bg-stone-900 border-t border-stone-800 px-4 sm:px-6 lg:px-8">
      {/* Editorial architecture lines */}
      <div className="absolute inset-0 pointer-events-none flex justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-px h-full bg-stone-800/40" />
        <div className="w-px h-full bg-stone-800/40" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs font-bold text-[#2563EB] uppercase tracking-widest block mb-3">
            Section 07 // Strategic Co-creation Session
          </span>
          <h2 className="text-4xl sm:text-5xl font-sans font-black text-white tracking-tight mb-6 font-display">
            Book a Strategy Session.
          </h2>
          <p className="text-stone-400 text-base md:text-lg font-normal leading-relaxed">
            Reserve an interactive virtual advisory alignment session with our Principal Partners and Managing Directors to co-create your scaling pipeline.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Consultant Selection & Bio (Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            <span className="font-mono text-3xs text-stone-500 uppercase tracking-widest block mb-1">
              Select Lead Principal
            </span>
            <div className="space-y-3">
              {CONSULTANTS.map((cons) => (
                <button
                  key={cons.id}
                  onClick={() => {
                    setSelectedConsultant(cons);
                    setSelectedSlot(null);
                  }}
                  className={`w-full text-left p-4 rounded bg-stone-950 border flex items-center gap-4 cursor-pointer transition-all duration-300 ${
                    selectedConsultant.id === cons.id
                      ? "border-[#2563EB]/50 shadow-lg shadow-[#2563EB]/5"
                      : "border-stone-900 hover:border-stone-800 text-stone-400"
                  }`}
                >
                  <img
                    src={cons.avatar}
                    alt={cons.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover grayscale shrink-0 border border-stone-800"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white leading-none mb-1.5">{cons.name}</h4>
                    <span className="text-stone-400 font-mono text-4xs uppercase tracking-wide">{cons.role}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Consultant Detailed Information card */}
            <div className="bg-stone-950 border border-stone-900 p-5 rounded">
              <span className="font-mono text-3xs text-[#2563EB] uppercase tracking-widest block mb-2 font-bold">
                ADVISORY FOCUS
              </span>
              <p className="text-stone-300 text-xs leading-relaxed mb-4">
                {selectedConsultant.bio}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {selectedConsultant.focus.map((f, idx) => (
                  <span key={idx} className="text-4xs font-mono font-medium text-stone-300 bg-stone-900 border border-stone-800 px-2.5 py-0.5 rounded">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Calendar Slot & Booking Form (Span 8) */}
          <div className="lg:col-span-8 bg-stone-950 border border-stone-800 p-6 sm:p-8 rounded-lg shadow-2xl relative">
            
            <form onSubmit={handleBookSession} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Grid Col 1: Date & Time selector */}
              <div className="space-y-5">
                <div>
                  <label className="block text-2xs font-mono font-bold text-stone-400 uppercase tracking-wider mb-2">
                    1. Select Consultation Date
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-500">
                      <CalendarDays className="w-4 h-4" />
                    </span>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min="2026-06-25"
                      className="block w-full pl-10 pr-3 py-3 bg-stone-900 border border-stone-900 rounded text-stone-200 text-sm focus:border-[#2563EB] focus:outline-none font-sans cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-2xs font-mono font-bold text-stone-400 uppercase tracking-wider mb-2">
                    2. Select Available Time Slot
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {INITIAL_SLOTS.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`w-full text-left p-3.5 rounded text-xs font-mono transition-all duration-300 cursor-pointer border ${
                          selectedSlot?.id === slot.id
                            ? "bg-[#2563EB]/10 border-[#2563EB] text-[#2563EB] font-bold"
                            : "bg-stone-900 border-stone-900 hover:border-stone-800 text-stone-300"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                          <span>{slot.time}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Grid Col 2: Inbound parameters */}
              <div className="space-y-5">
                <span className="block text-2xs font-mono font-bold text-stone-400 uppercase tracking-wider mb-1">
                  3. Corporate Details
                </span>

                {/* Client Name */}
                <div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-500">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Principal Contact Name"
                      required
                      className="block w-full pl-10 pr-3 py-3 bg-stone-900 border border-stone-900 rounded text-stone-200 text-sm focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Corporate Email */}
                <div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-500">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="Corporate Email Address"
                      required
                      className="block w-full pl-10 pr-3 py-3 bg-stone-900 border border-stone-900 rounded text-stone-200 text-sm focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Corporate Name */}
                <div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-500">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Client Organization Name"
                      required
                      className="block w-full pl-10 pr-3 py-3 bg-stone-900 border border-stone-900 rounded text-stone-200 text-sm focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Brief Notes */}
                <div>
                  <textarea
                    value={consultNotes}
                    onChange={(e) => setConsultNotes(e.target.value)}
                    placeholder="Provide a brief background of the core problem or GTM goals (2-3 sentences)."
                    rows={3}
                    className="block w-full px-3 py-3 bg-stone-900 border border-stone-900 rounded text-stone-200 text-xs focus:border-[#2563EB] focus:outline-none font-sans resize-none"
                  />
                </div>

                {/* Action Submit */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center py-4 bg-[#2563EB] hover:bg-[#1d4ed8] text-white rounded font-mono font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:scale-101 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 mr-2" />
                  Lock In Consulting Slot
                </button>
              </div>

            </form>
          </div>

        </div>

        {/* Existing active consultations section if any */}
        {activeBookings.length > 0 && (
          <div className="mt-16 pt-12 border-t border-stone-800">
            <h4 className="font-mono text-3xs font-black tracking-widest text-stone-400 uppercase mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
              Your Booked Consulting Appointments
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeBookings.map((b) => (
                <div key={b.id} className="bg-stone-950 border border-stone-900 p-5 rounded relative overflow-hidden group">
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={() => handleCancelBooking(b.id)}
                      className="p-1.5 rounded hover:bg-stone-900 text-stone-500 hover:text-rose-500 transition-colors cursor-pointer"
                      title="Cancel Consultation Appointment"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="font-mono text-4xs bg-[#2563EB]/15 text-[#2563EB] border border-[#2563EB]/35 px-2 py-0.5 rounded uppercase block w-fit mb-3">
                    Confirmed Alignment
                  </span>
                  <h5 className="font-sans text-sm font-bold text-white mb-1">
                    {b.consultantName}
                  </h5>
                  <p className="text-stone-400 font-mono text-4xs uppercase tracking-wide mb-4">
                    {b.consultantRole}
                  </p>
                  
                  <div className="space-y-2 border-t border-stone-900/60 pt-3">
                    <div className="flex items-center gap-2.5 text-xs text-stone-300 font-medium">
                      <Calendar className="w-4 h-4 text-stone-500" />
                      <span>{b.date}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-stone-300 font-medium">
                      <Clock className="w-4 h-4 text-stone-500" />
                      <span className="font-mono text-2xs">{b.timeSlot}</span>
                    </div>
                    <div className="text-3xs text-stone-500 font-mono leading-relaxed mt-2 uppercase">
                      Client Org: {b.businessName} • Attending: {b.clientName}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal Receipt Popup */}
        <AnimatePresence>
          {showConfirmation && confirmedBooking && (
            <>
              {/* Backdrop */}
              <div className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm flex items-center justify-center p-4">
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  className="bg-stone-950 border border-stone-800 rounded-lg p-6 sm:p-8 max-w-md w-full relative overflow-hidden shadow-2xl"
                >
                  <button
                    onClick={() => setShowConfirmation(false)}
                    className="absolute top-4 right-4 p-1 rounded-full hover:bg-stone-900 text-stone-500 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>

                  <div className="text-center pb-6 border-b border-stone-900">
                    <div className="w-12 h-12 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/20 flex items-center justify-center text-[#2563EB] mx-auto mb-4">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-white uppercase tracking-wider font-sans">
                      Advisory slot Locked!
                    </h4>
                    <p className="text-stone-400 text-xs mt-1">
                      Your virtual strategy consultation is securely locked.
                    </p>
                  </div>

                  <div className="py-6 space-y-4">
                    <div className="flex justify-between items-baseline">
                      <span className="font-mono text-4xs text-stone-500 uppercase tracking-wider">Advisor</span>
                      <span className="text-stone-200 text-xs font-semibold font-sans">{confirmedBooking.consultantName}</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="font-mono text-4xs text-stone-500 uppercase tracking-wider">Date Scheduled</span>
                      <span className="text-stone-200 text-xs font-medium font-sans">{confirmedBooking.date}</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="font-mono text-4xs text-stone-500 uppercase tracking-wider">Session Time</span>
                      <span className="text-stone-200 text-xs font-mono">{confirmedBooking.timeSlot.split(" (")[0]}</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="font-mono text-4xs text-stone-500 uppercase tracking-wider">Client Venture</span>
                      <span className="text-stone-200 text-xs font-semibold font-sans">{confirmedBooking.businessName}</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-stone-900 bg-stone-900/40 p-4 rounded-lg flex items-start gap-3">
                    <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <p className="text-stone-400 text-3xs font-mono leading-relaxed uppercase">
                      A customized alignment calendar brief and secure video links have been simulated and dispatched to <span className="text-stone-200 font-bold">{confirmedBooking.clientEmail}</span>.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowConfirmation(false)}
                    className="w-full mt-6 py-3 bg-stone-900 hover:bg-stone-850 border border-stone-800 text-stone-200 rounded font-mono font-bold text-2xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
