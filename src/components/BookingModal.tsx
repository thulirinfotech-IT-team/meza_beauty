import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, User, Phone, Scissors } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService: string;
}

const BookingModal = ({ isOpen, onClose, selectedService }: BookingModalProps) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: selectedService,
    date: "",
    time: "",
  });

  // Sync service when selectedService changes
  if (form.service !== selectedService && isOpen) {
    setForm((prev) => ({ ...prev, service: selectedService }));
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello Meza Beauty Parlour,

New Appointment Request 💅

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Date: ${form.date}
Time: ${form.time}

Please confirm the appointment.`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/918754268232?text=${encoded}`, "_blank");
    onClose();
    setForm({ name: "", phone: "", service: selectedService, date: "", time: "" });
  };

  const services = [
    "HD Makeup",
    "Saree Draping Specialist",
    "Complete Beauty & Hair Services",
    "Bridal Makeup",
    "Party Makeup",
    "Engagement Makeup",
    "Eyebrow + Upper Lip",
    "Cleanup",
    "Glow Facial",
    "Skin Polish",
    "Even Skin Tone Treatment",
    "Gentle Face Scrub",
    "Face Steam & Mask",
    "Firming Treatment",
    "Glass Skin Routine",
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative bg-background border border-primary/30 rounded-2xl shadow-[0_25px_60px_rgba(201,162,39,0.25)] w-full max-w-md z-10 overflow-hidden"
          >
            {/* Gold top bar */}
            <div className="h-1.5 bg-gradient-to-r from-primary via-yellow-400 to-primary" />

            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-border">
              <div>
                <h2 className="font-heading text-xl font-bold text-foreground">Book Appointment</h2>
                <p className="text-muted-foreground text-xs mt-0.5">Meza Beauty Parlour</p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
              {/* Name */}
              <div className="relative">
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary text-sm text-foreground placeholder:text-muted-foreground transition-colors"
                />
              </div>

              {/* Phone */}
              <div className="relative">
                <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary text-sm text-foreground placeholder:text-muted-foreground transition-colors"
                />
              </div>

              {/* Service */}
              <div className="relative">
                <Scissors size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <select
                  name="service"
                  required
                  value={form.service}
                  onChange={handleChange}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary text-sm text-foreground appearance-none transition-colors"
                >
                  <option value="">Select Service</option>
                  {services.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div className="relative">
                <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <input
                  type="date"
                  name="date"
                  required
                  value={form.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary text-sm text-foreground transition-colors"
                />
              </div>

              {/* Time */}
              <div className="relative">
                <Clock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <input
                  type="time"
                  name="time"
                  required
                  value={form.time}
                  onChange={handleChange}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-muted border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary text-sm text-foreground transition-colors"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-yellow-500 text-primary-foreground font-semibold text-sm shadow-[0_4px_15px_rgba(201,162,39,0.4)] hover:shadow-[0_6px_20px_rgba(201,162,39,0.6)] transition-all duration-300 flex items-center justify-center gap-2"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Send via WhatsApp
              </motion.button>

              <p className="text-center text-xs text-muted-foreground">
                Your booking details will be sent to us on WhatsApp for confirmation.
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
