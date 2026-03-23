import SEO from "@/components/SEO";
import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import BookingModal from "@/components/BookingModal";

// Reuse existing assets
import glowFacialImg from "@/assets/service-facial.jpg";
import bridalImg from "@/assets/bridal.jpg";
import partyImg from "@/assets/party.png";
import skinPolishImg from "@/assets/Skin.webp";
import cleanupImg from "@/assets/facesrub.jpg";
import heroImg from "@/assets/about-salon.png";

// ── Offers data ──────────────────────────────────────────────────────────────
const offers = [
  {
    title: "Glow Facial",
    image: glowFacialImg,
    original: "₹1,200",
    price: "₹899",
    badge: "25% OFF",
    description: "Vitamin-rich glow facial that restores radiance and evens out skin texture.",
    expiry: "Ends 31 Mar",
    slots: "Only 5 slots left",
    includes: ["Deep cleanse", "Vitamin C serum", "Glow mask"],
  },
  {
    title: "Bridal Makeup",
    image: bridalImg,
    original: "₹8,000",
    price: "₹6,500",
    badge: "20% OFF",
    description: "Stunning HD bridal look tailored to your skin tone and wedding theme.",
    expiry: "Ends 15 Apr",
    slots: "Only 3 slots left",
    includes: ["HD foundation", "Eye styling", "Long-wear finish"],
  },
  {
    title: "Party Makeup",
    image: partyImg,
    original: "₹3,500",
    price: "₹2,700",
    badge: "23% OFF",
    description: "Bold, glamorous party look crafted to make you shine at any celebration.",
    expiry: "Ends 28 Mar",
    slots: "Only 6 slots left",
    includes: ["Smokey eyes", "Contouring", "Setting spray"],
  },
  {
    title: "Skin Polish",
    image: skinPolishImg,
    original: "₹2,000",
    price: "₹1,500",
    badge: "25% OFF",
    description: "Exfoliating treatment that buffs away dullness for smoother, luminous skin.",
    expiry: "Ends 5 Apr",
    slots: "Only 8 slots left",
    includes: ["Scrub exfoliation", "Brightening pack", "Moisturising"],
  },
  {
    title: "Cleanup + Eyebrow Combo",
    image: cleanupImg,
    original: "₹350",
    price: "₹299",
    badge: "Weekend Special",
    description: "Deep-cleansing cleanup paired with precise eyebrow shaping — best weekend combo.",
    expiry: "Sat & Sun only",
    slots: "Limited walk-ins",
    includes: ["Deep cleanup", "Eyebrow shaping", "Face pack"],
  },
];
// ─────────────────────────────────────────────────────────────────────────────

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: Math.min(i * 0.1, 0.5), duration: 0.5, ease: "easeOut" as const },
  }),
};

const Offers = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const handleBook = (service: string) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  return (
    <div className="pt-20">
      <SEO
        title="Special Offers"
        description="Exclusive beauty offers at Meza Beauty Parlour Salem — discounts on glow facial, bridal makeup, party makeup, skin polish and more. Limited time deals!"
        keywords="beauty offers Salem, facial discount Salem, bridal makeup offer, skin polish offer Salem"
        url="/offers"
      />

      {/* ── HERO BANNER ─────────────────────────────────────────────────────── */}
      <section className="relative h-[50vh] min-h-[340px] flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <img
          src={heroImg}
          alt="Meza Beauty Parlour offers"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        {/* Dark + gold overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        {/* Subtle gold sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#C9A227]/20 via-transparent to-[#E6D3A3]/10" />

        {/* Floating sparkles */}
        {["✦", "✧", "✦", "✧", "✦"].map((_s, i) => (
          <span
            key={i}
            className="absolute text-[#E6D3A3] pointer-events-none animate-floating"
            style={{
              left: `${10 + i * 20}%`,
              top: `${15 + (i % 3) * 25}%`,
              fontSize: `${0.6 + (i % 3) * 0.3}rem`,
              animationDelay: `${i * 0.8}s`,
              opacity: 0.7,
            }}
          />
        ))}

        <div className="relative z-10 text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[#E6D3A3] text-xs uppercase tracking-[0.4em] mb-3 font-semibold"
          >
            Limited Time Deals
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-4xl md:text-6xl font-bold mb-4 gold-gradient-text drop-shadow-lg"
          >
            Exclusive Beauty Offers
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="h-px w-32 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent mx-auto mb-4"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="text-[#E6D3A3]/90 text-sm md:text-base tracking-wider"
          >
            Meza Beauty Parlour – Weekend &amp; Special Deals
          </motion.p>
        </div>
      </section>

      {/* ── OFFERS GRID ─────────────────────────────────────────────────────── */}
      <SectionWrapper>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary text-xs uppercase tracking-[0.3em] font-semibold">
              Savings just for you
            </span>
            <h2 className="section-heading mt-2 mb-3">Current Offers</h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              Book any service at a special discounted price. Hurry — offers are available for a limited time only!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {offers.map((offer, i) => (
              <motion.div
                key={offer.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -8, boxShadow: "0 24px 50px rgba(212,175,55,0.18), 0 0 0 1px rgba(212,175,55,0.4)" }}
                className="group royal-card flex flex-col transition-all duration-500"
              >
                {/* Gold top accent bar */}
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

                {/* Image with ribbon badge */}
                <div className="relative overflow-hidden h-52 flex-shrink-0">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Dark vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Ribbon badge — top-right corner */}
                  <div className="absolute top-0 right-0 overflow-hidden w-24 h-24 pointer-events-none">
                    <div className="absolute top-4 -right-6 w-28 py-1.5 text-center text-[#1a0510] text-[11px] font-bold tracking-wide shadow-lg bg-gradient-to-r from-[#D4AF37] to-[#F5E4B0] rotate-45">
                      {offer.badge}
                    </div>
                  </div>

                  {/* Expiry pill — bottom left */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm border border-[#D4AF37]/30 rounded-full px-2.5 py-1">
                    <span className="text-[#D4AF37] text-[10px]">⏳</span>
                    <span className="text-[#F5E4B0] text-[10px] font-semibold tracking-wide">{offer.expiry}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="px-5 pt-4 pb-5 flex flex-col flex-1">
                  {/* Service name */}
                  <h3 className="font-heading text-lg font-bold text-[#F5E4B0] mb-1 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {offer.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#c8a96e]/70 text-sm mb-3 line-clamp-2 leading-relaxed">
                    {offer.description}
                  </p>

                  {/* Includes list */}
                  <ul className="mb-3 space-y-1">
                    {offer.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-[11px] text-[#F5E4B0]/65">
                        <span className="text-[#D4AF37] text-[9px]">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Slots warning */}
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                    <span className="text-red-400 text-[11px] font-semibold">{offer.slots}</span>
                  </div>

                  {/* Gold divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent mb-4" />

                  {/* Pricing row */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-col">
                      <span className="text-[#c8a96e]/50 text-xs line-through leading-none mb-0.5">
                        MRP {offer.original}
                      </span>
                      <span className="font-heading text-2xl font-bold text-[#D4AF37] leading-none">
                        {offer.price}
                      </span>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5E4B0] text-[#1a0510] shadow-[0_0_12px_rgba(212,175,55,0.4)]">
                      {offer.badge}
                    </span>
                  </div>

                  {/* CTA */}
                  <button
                    type="button"
                    onClick={() => handleBook(offer.title)}
                    className="btn-gold w-full py-2.5 text-sm"
                  >
                    Book Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── WEEKEND SPECIAL BANNER ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-20 my-8">
        {/* Dark royal background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0520] via-[#0d0310] to-[#180618]" />
        {/* Maroon + plum radial glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-0 top-0 w-[60%] h-full bg-[radial-gradient(ellipse_at_20%_40%,rgba(139,20,55,0.25)_0%,transparent_65%)]" />
          <div className="absolute right-0 bottom-0 w-[60%] h-full bg-[radial-gradient(ellipse_at_80%_60%,rgba(74,10,64,0.28)_0%,transparent_65%)]" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[rgba(212,175,55,0.05)] animate-pulse-glow" />
        </div>
        {/* Top + bottom gold border lines */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />

        {/* Floating sparkles */}
        {["✦", "✧", "✦", "✧", "✦", "✧"].map((_s, i) => (
          <span
            key={i}
            className="absolute text-[#D4AF37] pointer-events-none animate-floating"
            style={{
              left: `${5 + i * 17}%`,
              top: `${20 + (i % 2) * 50}%`,
              fontSize: `${0.5 + (i % 3) * 0.25}rem`,
              animationDelay: `${i * 0.6}s`,
              opacity: 0.5,
            }}
          />
        ))}

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary text-xs uppercase tracking-[0.4em] font-semibold mb-3">
              This Weekend Only
            </p>

            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              <span className="gold-gradient-text">Weekend Special Offer</span>
            </h2>

            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xl font-bold animate-pulse-glow">✦</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>

            {/* Glass card wrapping the offer text */}
            <div className="glass-card inline-block mx-auto px-8 py-6 mb-8 max-w-xl w-full">
              <p className="text-[#F5E4B0] text-xl md:text-3xl font-semibold mb-2">
                Flat{" "}
                <span className="inline-block bg-gradient-to-r from-[#D4AF37] to-[#F5E4B0] text-[#1a0510] font-bold px-4 py-1 rounded-full text-2xl md:text-3xl mx-1 shadow-lg">
                  30% OFF
                </span>{" "}
                on Selected Facials
              </p>
              <p className="text-[#c8a96e]/80 text-sm mt-3">
                Walk in or book ahead — valid Saturday &amp; Sunday only. Limited slots available.
              </p>
            </div>

            <br />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleBook("Glow Facial")}
              className="btn-gold text-base px-10 py-3 inline-block"
            >
              Grab This Deal
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ── BOOKING MODAL ───────────────────────────────────────────────────── */}
      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedService={selectedService}
      />
    </div>
  );
};

export default Offers;
