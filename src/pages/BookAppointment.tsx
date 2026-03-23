import SEO from "@/components/SEO";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { FaWhatsapp } from "react-icons/fa";
import {
  CalendarDays,
  Clock,
  User,
  Phone,
  Layers,
  Sparkles,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { servicesData, findCategory } from "@/data/servicesData";

// ── Config ────────────────────────────────────────────────────────────────────
const WHATSAPP = "918754268232";

const TIME_SLOTS = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
  "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM",
];

// ── Floating label input ──────────────────────────────────────────────────────
interface FloatInputProps {
  label: string;
  icon: React.ReactNode;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  placeholder?: string;
  error?: string;
}

const FloatInput = ({
  label, icon, type = "text", value, onChange, required, error,
}: FloatInputProps) => {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  return (
    <div className="relative">
      <div
        className={cn(
          "relative flex items-center border rounded-xl transition-all duration-200 bg-background",
          focused
            ? "border-primary shadow-[0_0_0_3px_rgba(201,162,39,0.15)]"
            : error
            ? "border-red-400"
            : "border-border hover:border-primary/50"
        )}
      >
        {/* icon */}
        <span className={cn("pl-4 flex-shrink-0 transition-colors duration-200",
          focused ? "text-primary" : "text-muted-foreground"
        )}>
          {icon}
        </span>

        {/* floating label */}
        <label
          className={cn(
            "absolute left-11 transition-all duration-200 pointer-events-none select-none",
            lifted
              ? "top-1.5 text-[10px] font-semibold tracking-wide text-primary"
              : "top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
          )}
        >
          {label}{required && " *"}
        </label>

        <input
          type={type}
          value={value}
          required={required}
          title={label}
          placeholder=" "
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-3 pr-4 pt-6 pb-2 bg-transparent text-sm text-foreground outline-none rounded-xl placeholder:opacity-0"
        />
      </div>
      {error && (
        <p className="text-red-500 text-xs mt-1 ml-1">{error}</p>
      )}
    </div>
  );
};

// ── Floating label select ─────────────────────────────────────────────────────
interface FloatSelectProps {
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
}

const FloatSelect = ({
  label, icon, value, onChange, options, required, disabled, error,
}: FloatSelectProps) => {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  return (
    <div className="relative">
      <div
        className={cn(
          "relative flex items-center border rounded-xl transition-all duration-200 bg-background",
          disabled
            ? "opacity-50 cursor-not-allowed border-border"
            : focused
            ? "border-primary shadow-[0_0_0_3px_rgba(201,162,39,0.15)]"
            : error
            ? "border-red-400"
            : "border-border hover:border-primary/50"
        )}
      >
        <span className={cn("pl-4 flex-shrink-0 transition-colors duration-200",
          focused ? "text-primary" : "text-muted-foreground"
        )}>
          {icon}
        </span>

        <label
          className={cn(
            "absolute left-11 transition-all duration-200 pointer-events-none select-none",
            lifted
              ? "top-1.5 text-[10px] font-semibold tracking-wide text-primary"
              : "top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
          )}
        >
          {label}{required && " *"}
        </label>

        <select
          value={value}
          required={required}
          disabled={disabled}
          title={label}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-3 pr-8 pt-6 pb-2 bg-background text-sm text-foreground outline-none rounded-xl appearance-none cursor-pointer disabled:cursor-not-allowed"
        >
          <option value="" />
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>

        <ChevronDown size={14} className="absolute right-3 text-muted-foreground pointer-events-none flex-shrink-0" />
      </div>
      {error && (
        <p className="text-red-500 text-xs mt-1 ml-1">{error}</p>
      )}
    </div>
  );
};

// ── Main Page ─────────────────────────────────────────────────────────────────
interface FormState {
  name: string;
  phone: string;
  category: string;
  service: string;
  time: string;
}

const EMPTY_FORM: FormState = {
  name: "", phone: "", category: "", service: "", time: "",
};

const BookAppointment = () => {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [date, setDate] = useState<Date>();
  const [errors, setErrors] = useState<Partial<FormState & { date: string }>>({});
  const [submitted, setSubmitted] = useState(false);

  // ── Auto-fill from query params ────────────────────────────────────────────
  useEffect(() => {
    const cat = searchParams.get("category") ?? "";
    const svc = searchParams.get("service") ?? "";
    if (cat || svc) {
      setForm((prev) => ({
        ...prev,
        category: cat,
        service: svc,
      }));
    }
  }, [searchParams]);

  // ── Derived services list from selected category ───────────────────────────
  const categoryEntry = findCategory(form.category);
  const serviceOptions = categoryEntry ? categoryEntry.services : [];

  // Reset service when category changes (unless it was just auto-filled)
  const handleCategoryChange = (val: string) => {
    setForm((prev) => ({ ...prev, category: val, service: "" }));
    setErrors((prev) => ({ ...prev, category: "", service: "" }));
  };

  const handleServiceChange = (val: string) => {
    setForm((prev) => ({ ...prev, service: val }));
    setErrors((prev) => ({ ...prev, service: "" }));
  };

  // ── Validation ─────────────────────────────────────────────────────────────
  const validate = (): boolean => {
    const e: Partial<FormState & { date: string }> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = "Enter a valid 10-digit mobile number";
    if (!form.category) e.category = "Please select a category";
    if (!form.service) e.service = "Please select a service";
    if (!date) e.date = "Please pick a date";
    if (!form.time) e.time = "Please choose a time slot";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ── Submit → WhatsApp ──────────────────────────────────────────────────────
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const dateStr = date ? format(date, "EEEE, MMMM d yyyy") : "";
    const msg =
      `Hi Meza Beauty Parlour! 👋\n\n` +
      `I'd like to book an appointment:\n\n` +
      `👤 Name: ${form.name}\n` +
      `📞 Phone: ${form.phone}\n` +
      `💆 Category: ${form.category}\n` +
      `✨ Service: ${form.service}\n` +
      `📅 Date: ${dateStr}\n` +
      `🕐 Time: ${form.time}\n\n` +
      `Please confirm my appointment. Thank you!`;

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
    setSubmitted(true);
  };

  const reset = () => {
    setForm(EMPTY_FORM);
    setDate(undefined);
    setErrors({});
    setSubmitted(false);
  };

  // ── Category options list ──────────────────────────────────────────────────
  const categoryOptions = servicesData.map((e) => e.category);

  return (
    <div className="pt-20 min-h-screen bg-background">
      <SEO
        title="Book Appointment"
        description="Book your beauty appointment at Meza Beauty Parlour, Salem. Choose your service, pick a date and time — we confirm via WhatsApp instantly."
        keywords="book beauty appointment Salem, salon booking Salem, WhatsApp appointment beauty parlour Salem"
        url="/book"
      />

      {/* ── Hero ── */}
      <section className="relative h-[32vh] flex items-center justify-center overflow-hidden bg-muted">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 pointer-events-none" />
        <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-12 -right-12 w-80 h-80 rounded-full bg-primary/8 blur-3xl" />

        <div className="relative text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-primary text-xs uppercase tracking-[0.35em] mb-2 font-semibold"
          >
            Meza Beauty Parlour
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-3"
          >
            Book Appointment
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="h-0.5 w-20 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-3"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-muted-foreground text-sm"
          >
            Fill in the details and we'll confirm via WhatsApp
          </motion.p>
        </div>
      </section>

      {/* ── Form / Success ── */}
      <section className="container mx-auto px-4 py-12 max-w-2xl">
        <AnimatePresence mode="wait">

          {/* ── Success Screen ── */}
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ type: "spring", damping: 25, stiffness: 280 }}
              className="bg-background border border-border rounded-3xl p-10 text-center shadow-[0_20px_60px_rgba(201,162,39,0.15)]"
            >
              {/* Gold top bar */}
              <div className="h-1 rounded-full bg-gradient-to-r from-primary via-yellow-400 to-primary mb-8 mx-auto w-32" />

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 260 }}
                className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/30 mx-auto mb-6 flex items-center justify-center"
              >
                <CheckCircle2 className="text-primary" size={36} />
              </motion.div>

              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
                Booking Sent! 🎉
              </h2>
              <p className="text-muted-foreground text-sm mb-2">
                Your WhatsApp has been opened with your booking details.
              </p>
              <p className="text-muted-foreground text-sm mb-8">
                Our team will confirm your appointment shortly.
              </p>

              {/* Summary pill */}
              <div className="inline-flex flex-col items-start gap-1.5 bg-muted rounded-2xl px-6 py-4 text-left mb-8 text-sm">
                <span className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Service:</span> {form.service}
                </span>
                <span className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Date:</span>{" "}
                  {date ? format(date, "MMMM d, yyyy") : "—"}
                </span>
                <span className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Time:</span> {form.time}
                </span>
              </div>

              <div className="flex gap-3 justify-center flex-wrap">
                <button
                  type="button"
                  onClick={reset}
                  className="btn-gold-outline text-sm px-8 py-2.5"
                >
                  Book Another
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-200"
                >
                  <FaWhatsapp size={15} />
                  Open WhatsApp
                </a>
              </div>
            </motion.div>

          ) : (

            /* ── Booking Form ── */
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="bg-background border border-border rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(201,162,39,0.12)]"
            >
              {/* Gold top bar */}
              <div className="h-1 bg-gradient-to-r from-primary via-yellow-400 to-primary" />

              <form onSubmit={handleSubmit} className="p-6 md:p-10 space-y-5" noValidate>

                {/* Header */}
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold mb-1">
                    Step 1 of 1
                  </p>
                  <h2 className="font-heading text-xl font-bold text-foreground">
                    Fill Your Details
                  </h2>
                  {(searchParams.get("service")) && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mt-3 flex items-center gap-2 text-xs bg-primary/10 border border-primary/20 rounded-xl px-4 py-2.5 text-primary font-medium"
                    >
                      <Sparkles size={13} />
                      Auto-filled from your service selection
                    </motion.div>
                  )}
                </div>

                {/* ── Personal Info ── */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <FloatInput
                    label="Full Name"
                    icon={<User size={16} />}
                    value={form.name}
                    onChange={(v) => { setForm((p) => ({ ...p, name: v })); setErrors((p) => ({ ...p, name: "" })); }}
                    required
                    error={errors.name}
                  />
                  <FloatInput
                    label="Phone Number"
                    icon={<Phone size={16} />}
                    type="tel"
                    value={form.phone}
                    onChange={(v) => { setForm((p) => ({ ...p, phone: v })); setErrors((p) => ({ ...p, phone: "" })); }}
                    required
                    error={errors.phone}
                  />
                </div>

                {/* ── Category & Service ── */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <FloatSelect
                    label="Category"
                    icon={<Layers size={16} />}
                    value={form.category}
                    onChange={handleCategoryChange}
                    options={categoryOptions}
                    required
                    error={errors.category}
                  />
                  <FloatSelect
                    label="Service"
                    icon={<Sparkles size={16} />}
                    value={form.service}
                    onChange={handleServiceChange}
                    options={serviceOptions}
                    required
                    disabled={!form.category}
                    error={errors.service}
                  />
                </div>

                {/* ── Date Picker ── */}
                <div>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        className={cn(
                          "w-full flex items-center gap-3 border rounded-xl px-4 pt-6 pb-2 text-sm transition-all duration-200 bg-background text-left relative",
                          errors.date
                            ? "border-red-400"
                            : date
                            ? "border-primary shadow-[0_0_0_3px_rgba(201,162,39,0.15)]"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <CalendarDays
                          size={16}
                          className={cn(date ? "text-primary" : "text-muted-foreground")}
                        />
                        <label
                          className={cn(
                            "absolute left-11 transition-all duration-200 pointer-events-none select-none",
                            date
                              ? "top-1.5 text-[10px] font-semibold tracking-wide text-primary"
                              : "top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
                          )}
                        >
                          Appointment Date *
                        </label>
                        <span className={cn("mt-1", !date && "opacity-0")}>
                          {date ? format(date, "EEEE, MMMM d yyyy") : "Pick"}
                        </span>
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 border-primary/20 shadow-xl" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(d) => { setDate(d); setErrors((p) => ({ ...p, date: "" })); }}
                        disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                        initialFocus
                        className="p-3 pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                  {errors.date && (
                    <p className="text-red-500 text-xs mt-1 ml-1">{errors.date}</p>
                  )}
                </div>

                {/* ── Time Slot Grid ── */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock size={15} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">
                      Time Slot <span className="text-red-400">*</span>
                    </span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => { setForm((p) => ({ ...p, time: slot })); setErrors((p) => ({ ...p, time: "" })); }}
                        className={cn(
                          "py-2 px-3 rounded-xl text-xs font-semibold border transition-all duration-200",
                          form.time === slot
                            ? "bg-primary text-primary-foreground border-primary shadow-[0_4px_12px_rgba(201,162,39,0.35)]"
                            : "bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  {errors.time && (
                    <p className="text-red-500 text-xs mt-2 ml-1">{errors.time}</p>
                  )}
                </div>

                {/* ── Submit ── */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-primary via-yellow-500 to-primary text-primary-foreground font-bold py-4 rounded-2xl text-sm shadow-[0_6px_20px_rgba(201,162,39,0.4)] hover:shadow-[0_8px_28px_rgba(201,162,39,0.55)] transition-all duration-300 mt-2"
                >
                  <FaWhatsapp size={18} />
                  Confirm Booking via WhatsApp
                </motion.button>

                <p className="text-center text-xs text-muted-foreground">
                  Your booking details will be sent to us on WhatsApp for confirmation.
                </p>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};

export default BookAppointment;
