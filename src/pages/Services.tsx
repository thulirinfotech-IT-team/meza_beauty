import SEO from "@/components/SEO";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { useNavigate, useSearchParams } from "react-router-dom";

// ── Image imports ─────────────────────────────────────────────────────────────
import bleach1 from "../assets/bleach1.jpg";
import bleach2 from "../assets/bleach2.jpeg";
import feet from "../assets/feet.jpeg";
import hand from "../assets/hand.jpg";

import ucutImg from "../assets/u cut.jpeg";
import vcutimg from "../assets/v cut.jpeg";
import haircuthome from "../assets/haircuthome.jpg";
import haircolor from "../assets/haircolor.jpg";

import facial from "../assets/silverfacial.jpeg";
import evenSkin from "../assets/evenskin.jpeg";
import firming from "../assets/firming.jpg";
import golden from "../assets/goldenfacia.jpeg"

import hoilhome from "../assets/hoilhome.jpg";
import hands from "../assets/handmassage.jpg";
import foot from "../assets/footmassage.jpg";

import hdMakeup from "../assets/HD makeup.jpg";
import bridal from "../assets/bridal.jpg";
import partyImg from "../assets/party.png";
import serviceBridal from "../assets/service-bridal.jpg";

import hairtreathome from "../assets/hairtreathome.jpg";
import serviceHairspa from "../assets/service-hairspa.jpg";
import hairstyle from "../assets/hairstyle.jpg";

import onehand from "../assets/onehand.jpg";
import fullhand from "../assets/fullhand.jpg";
import polishinghome from "../assets/polishinghome.jpg";
import glass from "../assets/glass.webp";

import saree from "../assets/saree.jpeg";
import sareedrapping from "../assets/saree drapping.jpg";
import ear from "../assets/ear.jpeg";
import flower from "../assets/flower.jpeg";

import nailhome from "../assets/nailhome.jpg";
import menicure from "../assets/menicure.jpg";
import nailart from "../assets/nailart.jpeg";

import messy from "../assets/messy.jpeg";
import muhurtham from "../assets/muhurtham.jpeg";
import curls from "../assets/curls.jpg";

import handwax from "../assets/handwax.jpg";
import legwax from "../assets/legwax.jpg";
import underarmwax from "../assets/underarm wax.jpg";
import pedicure from "../assets/pedicure.jpg";


import facesteam from "../assets/face steam.jpg";

import threadinghome from "../assets/threadinghome.jpg";

import completebeauty from "../assets/completebeauty.jpg";
import aboutsalon from "../assets/about-salon.jpg";
// ── WhatsApp (footer CTA only) ────────────────────────────────────────────────
const WHATSAPP = "918754268232";
const chatOnWhatsApp = () => {
  const text = "Hi, I'd like to enquire about your services.";
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
};

// ── Types ─────────────────────────────────────────────────────────────────────
interface ServiceItem {
  name: string;
  desc: string;
}
interface Category {
  id: string;
  label: string;
  emoji: string;
  accent: string;
  images: string[];
  services: ServiceItem[];
}

// ── Service Data (JSON) ───────────────────────────────────────────────────────
const serviceCategories: Category[] = [
  {
    id: "bleach",
    label: "Bleach Services",
    emoji: "💆‍♀️",
    accent: "from-amber-400 to-yellow-300",
    images: [bleach1, bleach2, feet,hand],
    services: [
      { name: "Face Bleach", desc: "Gentle brightening bleach for instant facial glow" },
      { name: "Face with Neck", desc: "Extended brightening for face and neck area" },
      { name: "Face with Blouse Length", desc: "Complete bleach for face and blouse coverage" },
      { name: "Full Hand & Leg", desc: "Full-length bleach for both hands and legs" },
      { name: "Half Hand & Leg", desc: "Half-length coverage for arms and legs" },
      { name: "Feet Bleach", desc: "Brightening bleach for soft and glowing feet" },
      { name: "Under Arms Bleach", desc: "Underarm skin brightening and whitening treatment" },
      { name: "Full Body Bleach", desc: "Head-to-toe full body brightening bleach" },
    ],
  },
  {
    id: "hair",
    label: "Hair Cut & Colouring",
    emoji: "✂️",
    accent: "from-rose-400 to-pink-300",
    images: [haircuthome, ucutImg, vcutimg, haircolor],
    services: [
      { name: "Straight Cut", desc: "Classic clean and sleek straight haircut" },
      { name: "U Cut", desc: "Soft U-shaped layered cut for volume" },
      { name: "Deep U Cut", desc: "Dramatic deep U-shape for bold styling" },
      { name: "V Cut", desc: "Elegant V-shaped precision cut for definition" },
      { name: "Deep V Cut", desc: "Bold deep V-cut for a striking silhouette" },
      { name: "One Strip Hair Colour", desc: "Single highlight strip for a trendy pop of colour" },
      { name: "Block Professional Hair Colour", desc: "Full block colouring with professional grade dye" },
    ],
  },
  {
    id: "facial",
    label: "Facial Services",
    emoji: "🌸",
    accent: "from-pink-400 to-fuchsia-300",
    images: [facial, evenSkin, firming,golden],
    services: [
      { name: "Herbal Facial", desc: "Natural herbal extracts for pure skin nourishment" },
      { name: "Facial", desc: "Classic deep-cleansing facial for refreshed skin" },
      { name: "Instant Glow", desc: "Quick radiance-boosting treatment for luminous skin" },
      { name: "Aroma Magic", desc: "Aromatherapy-infused relaxing and soothing facial" },
      { name: "Oxy Glow", desc: "Oxygen-infused brightening facial for fresh skin" },
      { name: "Wine Facial", desc: "Antioxidant-rich wine grape extract facial" },
      { name: "Silver Facial", desc: "Silver ions for anti-bacterial glowing skin" },
      { name: "Pearl Facial", desc: "Pearl extract facial for a luminous complexion" },
      { name: "Gold Facial", desc: "Luxurious 24K gold anti-ageing glow facial" },
      { name: "Diamond Facial", desc: "Diamond dust microdermabrasion for flawless skin" },
      { name: "Platinum Facial", desc: "Ultra-premium platinum rejuvenating facial" },
      { name: "Whitening Facial", desc: "Brightening treatment for even and radiant skin" },
      { name: "D-Tan Facial", desc: "Deep de-tan removal for sun-damaged skin" },
    ],
  },
  {
    id: "massage",
    label: "Hot Oil Massage",
    emoji: "💆",
    accent: "from-orange-400 to-amber-300",
    images: [hoilhome, hands, foot],
    services: [
      { name: "Head Massage", desc: "Warm oil scalp massage for stress relief" },
      { name: "Foot Massage", desc: "Relaxing hot oil foot massage for tired feet" },
      { name: "Hand Massage", desc: "Soothing warm oil hand and palm massage" },
    ],
  },
  {
    id: "makeup",
    label: "Makeup Services",
    emoji: "💄",
    accent: "from-fuchsia-400 to-purple-300",
    images: [hdMakeup, bridal, partyImg, serviceBridal],
    services: [
      { name: "Light Makeup", desc: "Fresh natural everyday look with soft tones" },
      { name: "Party Makeup", desc: "Bold and glamorous look for celebrations" },
      { name: "Normal Bridal Makeup", desc: "Classic bridal transformation for your big day" },
      { name: "HD Bridal Makeup", desc: "Camera-ready HD makeup for flawless bridal look" },
      { name: "Pro HD Bridal Makeup", desc: "Professional-grade HD bridal transformation" },
      { name: "Shoot Makeup", desc: "Studio-quality makeup for photoshoots and films" },
    ],
  },
  {
    id: "hairtreatment",
    label: "Hair Treatment",
    emoji: "💇‍♀️",
    accent: "from-violet-400 to-indigo-300",
    images: [hairtreathome, serviceHairspa, hairstyle, haircolor],
    services: [
      { name: "Hair Spa", desc: "Deep conditioning hair spa for silky tresses" },
      { name: "Hair Keratin", desc: "Keratin smoothing for frizz-free shiny hair" },
      { name: "Hair Straightening", desc: "Permanent hair straightening for sleek look" },
      { name: "Hair Smoothing", desc: "Smoothing treatment to tame frizz and add shine" },
    ],
  },
  {
    id: "mehandi",
    label: "Mehandi",
    emoji: "🌿",
    accent: "from-green-400 to-emerald-300",
    images: [onehand, fullhand],
    services: [
      { name: "₹100 Palm Length (One Side)", desc: "Simple and elegant palm-length henna design" },
      { name: "₹100 Palm Length (Both Sides)", desc: "Beautiful palm henna on both hands" },
      { name: "₹300 Up to Palm Length (One / Both)", desc: "Detailed henna design up to palm length" },
      { name: "Bangle Length Mehandi", desc: "Intricate bangle-length henna patterns" },
      { name: "Full Hand Mehandi", desc: "Elaborate full-hand bridal mehandi design" },
      { name: "Half Hand Mehandi", desc: "Delicate half-hand traditional henna patterns" },
      { name: "Elbow Length Mehandi", desc: "Flowing henna design extending to elbow" },
      { name: "Above Elbow Mehandi", desc: "Full bridal henna above the elbow" },
    ],
  },
  {
    id: "polishing",
    label: "Polishing",
    emoji: "✨",
    accent: "from-yellow-400 to-amber-300",
    images: [polishinghome, glass],
    services: [
      { name: "Face Polishing", desc: "Exfoliating face polish for a radiant glow" },
      { name: "Hand Polishing", desc: "Polish treatment for silky smooth hands" },
      { name: "Leg Polishing", desc: "Full leg exfoliation and polishing treatment" },
      { name: "Full Body Polishing", desc: "Head-to-toe body exfoliation and polishing" },
    ],
  },
  {
    id: "saree",
    label: "Saree Services",
    emoji: "👗",
    accent: "from-red-400 to-rose-300",
    images: [saree, sareedrapping, ear, flower],
    services: [
      { name: "Saree Pre-Pleating", desc: "Pre-stitched neat pleats for easy draping" },
      { name: "Saree Fluffy Pleats", desc: "Voluminous fluffy pleat draping style" },
      { name: "Saree Draping", desc: "Expert draping in various regional styles" },
      { name: "Ear Piercing (One Ear)", desc: "Safe and hygienic professional ear piercing" },
      { name: "Flower Making (Per Day)", desc: "Fresh flower hair accessories and decorations" },
      { name: "Wart Removal (Per Piece)", desc: "Safe professional wart removal treatment" },
    ],
  },
  {
    id: "nailart",
    label: "Nail Art",
    emoji: "💅",
    accent: "from-pink-400 to-rose-300",
    images: [nailhome, menicure,nailart],
    services: [
      { name: "Normal Nail (Per Hand)", desc: "Classic nail colour and finish per hand" },
      { name: "Nail Extension + Nail Art", desc: "Extended nails with custom artistic designs" },
      { name: "Temporary Nails", desc: "Press-on temporary nail sets for quick glam" },
      { name: "Acrylic Nail Extension", desc: "Durable acrylic nail extensions for length" },
    ],
  },
  {
    id: "hairstyle",
    label: "Hair Style",
    emoji: "💇‍♀️",
    accent: "from-fuchsia-400 to-pink-300",
    images: [messy,muhurtham,curls],
    services: [
      { name: "Mukurtham Hairstyle", desc: "Traditional ceremonial hairstyle for auspicious occasions" },
      { name: "Messy Hairstyle", desc: "Trendy effortless tousled messy look" },
      { name: "Curls Hairstyle", desc: "Bouncy and beautiful curls for any occasion" },
      { name: "Advanced Hairstyle", desc: "Custom advanced styling for special events" },
    ],
  },
  {
    id: "waxing",
    label: "Waxing",
    emoji: "🍯",
    accent: "from-amber-400 to-orange-300",
    images: [handwax, legwax,underarmwax],
    services: [
      { name: "Full Hand Wax", desc: "Complete hand waxing for smooth hairless arms" },
      { name: "Half Hand Wax", desc: "Half arm waxing from wrist to elbow" },
      { name: "3/4 Hand Wax", desc: "Three-quarter arm waxing treatment" },
      { name: "Full Leg Wax", desc: "Complete leg waxing for silky smooth legs" },
      { name: "Half Leg Wax", desc: "Half leg waxing below the knee" },
      { name: "3/4 Leg Wax", desc: "Three-quarter leg waxing treatment" },
      { name: "Under Arms Wax", desc: "Smooth underarm waxing for clean finish" },
      { name: "Full Body Wax", desc: "Complete full body waxing for silky skin" },
    ],
  },
  {
    id: "additional",
    label: "Additional Services",
    emoji: "🦶",
    accent: "from-teal-400 to-cyan-300",
    images: [ pedicure, menicure],
    services: [
      { name: "Only Fingers", desc: "Waxing and care for individual fingers" },
      { name: "Top Foot", desc: "Top of foot waxing and care treatment" },
      { name: "Ankle", desc: "Ankle area waxing and skin care" },
      { name: "Above Ankle", desc: "Above ankle treatment for smooth skin" },
      { name: "Half Leg (Additional)", desc: "Half leg care and treatment service" },
      { name: "3/4 Leg (Additional)", desc: "Three-quarter leg care treatment" },
      { name: "Full Leg (Additional)", desc: "Complete full leg additional care service" },
    ],
  },
  {
    id: "pedicure",
    label: "Pedicure",
    emoji: "🦶",
    accent: "from-lime-400 to-green-300",
    images: [pedicure, menicure],
    services: [
      { name: "Normal Pedicure", desc: "Classic foot care with nail trim and polish" },
      { name: "Spa Pedicure", desc: "Luxurious spa foot soak and care treatment" },
      { name: "Polishing Pedicure", desc: "Polish and buff treatment for glowing feet" },
      { name: "Peel Pedicure", desc: "Exfoliating peel pedicure for baby-soft feet" },
    ],
  },
  {
    id: "facecare",
    label: "Face Care",
    emoji: "🧖",
    accent: "from-rose-400 to-pink-300",
    images: [ facesteam,  evenSkin],
    services: [
      { name: "Clean Up", desc: "Refreshing deep pore cleansing facial treatment" },
      { name: "Clean Up & D-Tan", desc: "Deep cleansing combined with de-tan removal" },
    ],
  },
  {
    id: "threading",
    label: "Threading",
    emoji: "🪡",
    accent: "from-indigo-400 to-blue-300",
    images: [threadinghome,  facesteam, firming],
    services: [
      { name: "Eyebrow Threading", desc: "Precise eyebrow shaping and definition" },
      { name: "Upper Lip Threading", desc: "Clean and painless upper lip hair removal" },
      { name: "Chin Threading", desc: "Smooth chin hair removal threading" },
      { name: "Forehead Threading", desc: "Neat forehead hairline threading and shaping" },
      { name: "Side Locks Threading", desc: "Side lock shaping and hair removal" },
      { name: "Full Face Threading", desc: "Complete face threading for flawless look" },
    ],
  },
  {
    id: "manicure",
    label: "Manicure",
    emoji: "💅",
    accent: "from-purple-400 to-violet-300",
    images: [menicure, ],
    services: [
      { name: "Normal Manicure", desc: "Classic hand and nail care treatment" },
      { name: "Spa Manicure", desc: "Luxury spa hand soak and nail treatment" },
      { name: "Polishing Manicure", desc: "Polish and buff finish for beautiful nails" },
    ],
  },
];

// ── Filter tabs ───────────────────────────────────────────────────────────────
const TABS = [
  { id: "all", label: "✦ All" },
  ...serviceCategories.map((c) => ({ id: c.id, label: `${c.emoji} ${c.label}` })),
];

// ── Floating Image Layout ─────────────────────────────────────────────────────

const FloatingImages = ({ images, label }: { images: string[]; label: string }) => (
  <div className="grid grid-cols-2 gap-3 w-full">
    {images.slice(0, 4).map((src, i) => (
      <motion.div
        key={i}
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.3 }}
        className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-white/80 aspect-[4/3]"
      >
        <img
          src={src}
          alt={`${label} ${i + 1}`}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20 pointer-events-none" />
      </motion.div>
    ))}
  </div>
);

// ── Category Section ──────────────────────────────────────────────────────────
const CategorySection = ({ category }: { category: Category }) => {
  const navigate = useNavigate();

  const handleBook = () => {
    navigate(`/book?category=${encodeURIComponent(category.label)}`);
  };

  const images = category.images;

  return (
    <motion.section
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="py-10"
    >
      {/* Split layout */}
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

        {/* ── LEFT: Floating Images (50%) ── */}
        <div className="w-full lg:w-1/2 flex-shrink-0 px-4 lg:px-0">
          <FloatingImages images={images} label={category.label} />
        </div>

        {/* ── RIGHT: Services List (50%) ── */}
        <div className="w-full lg:w-1/2 px-4 lg:px-0">

          {/* Category header */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6"
          >
            <p className="svc-gold-text text-xs uppercase tracking-[0.32em] font-semibold mb-1">
              {category.services.length} Services Available
            </p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2 mb-2">
              <span>{category.emoji}</span>
              {category.label}
            </h2>
            <div className="svc-gold-divider h-0.5 w-14 rounded-full" />
          </motion.div>

          {/* Services list — <ul> with proper <li> children */}
          <ul className="space-y-1 mb-8">
            {category.services.map((service, i) => (
              <li key={service.name}>
                <motion.div
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(i * 0.045, 0.4), duration: 0.38 }}
                  className="flex items-center gap-3 py-2 px-3 rounded-xl cursor-default group transition-all duration-300 hover:bg-[#D4AF37]/10"
                >
                  <span className="svc-gold-text flex-shrink-0 text-sm transition-transform duration-200 group-hover:scale-125">
                    ✨
                  </span>
                  <span className="text-sm font-medium text-foreground transition-colors duration-300 group-hover:text-[#D4AF37]">
                    {service.name}
                  </span>
                </motion.div>
              </li>
            ))}
          </ul>

          {/* Single Book Now button */}
          <motion.button
            type="button"
            onClick={handleBook}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="svc-book-btn inline-flex items-center gap-2 font-semibold px-8 py-3.5 rounded-full text-sm transition-all duration-300"
          >
            Book Now
            <span className="text-base leading-none">→</span>
          </motion.button>
        </div>
      </div>

      {/* Section divider */}
      <div className="mt-12 flex items-center gap-4">
        <div className="svc-divider flex-1 h-px" />
        <span className="svc-divider-star text-sm">✦</span>
        <div className="svc-divider flex-1 h-px" />
      </div>
    </motion.section>
  );
};

// ── Page ──────────────────────────────────────────────────────────────────────
const Services = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState("all");

  // Auto-select tab from ?category=<id> URL param (set by Home page)
  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) {
      const match = serviceCategories.find((c) => c.id === cat);
      if (match) setActiveTab(match.id);
    }
  }, [searchParams]);

  const filtered =
    activeTab === "all"
      ? serviceCategories
      : serviceCategories.filter((c) => c.id === activeTab);

  return (
    <div className="svc-page-bg pt-20 min-h-screen">
      <SEO
        title="Services"
        description="Explore 100+ beauty services at Meza Beauty Parlour Salem — facial, bleach, hair cut & colouring, bridal makeup, waxing, nail art, mehandi, pedicure, manicure and more."
        keywords="beauty services Salem, facial Salem, hair cut Salem, bridal makeup Salem, waxing Salem, nail art Salem, mehandi Salem, pedicure Salem, manicure Salem"
        url="/services"
      />

      {/* ── Hero ── */}
      <section className="svc-hero-bg relative h-[38vh] flex items-center justify-center overflow-hidden">
        <div className="svc-hero-overlay absolute inset-0 pointer-events-none" />
        <div className="svc-hero-glow-l absolute -top-16 -left-16 w-72 h-72 rounded-full blur-3xl" />
        <div className="svc-hero-glow-r absolute -bottom-16 -right-16 w-80 h-80 rounded-full blur-3xl" />

        <div className="relative text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="svc-gold-text text-xs uppercase tracking-[0.35em] mb-2 font-semibold"
          >
            Welcome to Meza Beauty
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3"
          >
            Our Premium Services
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="svc-hero-line h-0.5 w-24 mx-auto mb-3"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-muted-foreground text-sm md:text-base max-w-md mx-auto"
          >
            Enhance your beauty with our expert care
          </motion.p>
        </div>
      </section>

      {/* ── Sticky Filter Tabs ── */}
      <div className="svc-tabs-bar sticky top-20 z-30 border-b shadow-sm">
        <div className="container mx-auto px-4 py-3 flex gap-2 overflow-x-auto tabs-scroll-hide">
          {TABS.map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-250 border whitespace-nowrap ${
                activeTab === tab.id ? "svc-tab-active" : "svc-tab-inactive"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="container mx-auto px-4 py-12">

        {/* Section label */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-center mb-12"
          >
            {activeTab === "all" ? (
              <>
                <span className="svc-gold-text text-xs uppercase tracking-[0.3em] font-semibold">
                  {serviceCategories.length} Categories ·{" "}
                  {serviceCategories.reduce((a, c) => a + c.services.length, 0)} Services
                </span>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mt-1">
                  Browse All Services
                </h2>
                <p className="text-muted-foreground text-sm mt-2 max-w-xl mx-auto">
                  Select a category or explore all our premium beauty services below.
                </p>
              </>
            ) : (
              (() => {
                const cat = serviceCategories.find((c) => c.id === activeTab);
                return cat ? (
                  <>
                    <span className="svc-gold-text text-xs uppercase tracking-[0.3em] font-semibold">
                      {cat.services.length} Services
                    </span>
                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mt-1">
                      {cat.emoji} {cat.label}
                    </h2>
                  </>
                ) : null;
              })()
            )}
          </motion.div>
        </AnimatePresence>

        {/* Category sections */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {filtered.map((cat) => (
              <CategorySection key={cat.id} category={cat} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <div className="svc-cta-box inline-block rounded-2xl px-8 py-6 border">
            <p className="text-muted-foreground text-sm mb-1">
              Can't find what you're looking for?
            </p>
            <p className="font-heading text-lg font-semibold text-foreground mb-4">
              Chat with us for custom services
            </p>
            <button
              type="button"
              onClick={chatOnWhatsApp}
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-7 py-3 rounded-full transition-all duration-200 hover:shadow-[0_6px_20px_rgba(37,211,102,0.45)] hover:scale-105 active:scale-95"
            >
              <FaWhatsapp size={18} />
              Chat on WhatsApp
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
