import SEO from "@/components/SEO";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import TestimonialSlider from "@/components/TestimonialSlider";
import TextType from "@/components/TextType";
import heroImg from "@/assets/homebg.png";
import bleachhomeImg from "@/assets/bleachhome.jpg";
import { GiLotus, GiScissors, GiComb, GiFlowerPot } from "react-icons/gi";
import { FaStar, FaInstagram, FaPhone } from "react-icons/fa";
import haircut from "@/assets/haircuthome.jpg";
import facial from "@/assets/facialhome.jpg";
import hotoil from "@/assets/hoilhome.jpg";
import makeup from "@/assets/HD makeup.jpg";
import hairtreatment from "@/assets/hairtreathome.jpg";
import haircolor from "@/assets/haircolor.jpg";
import mehandhi from "@/assets/mehandhihome.jpg";
import polishing from "@/assets/polishinghome.jpg";
import saree from "@/assets/sareehome.jpg";
import nail from "@/assets/nailhome.jpg";
import hairstyle from "@/assets/hairstyle.jpg";
import waxing from "@/assets/waxinghome.jpg";
import pedicure from "@/assets/pedicure.jpg";
import facecare from "@/assets/facecarehome.jpg";
import threading from "@/assets/threadinghome.jpg";
import manicure from "@/assets/menicure.jpg";

const categories = [
  { id: "bleach",        name: "Bleach Services",      image: bleachhomeImg },
  { id: "facial",        name: "Facial Services",       image: facial        },
  { id: "massage",       name: "Hot Oil Massage",       image: hotoil        },
  { id: "hair",          name: "Hair Cut & Colouring",  image: haircut       },
  { id: "makeup",        name: "Makeup",                image: makeup        },
  { id: "hairtreatment", name: "Hair Treatment",        image: hairtreatment },
  { id: "mehandi",       name: "Mehandi",               image: mehandhi      },
  { id: "polishing",     name: "Polishing",             image: polishing     },
  { id: "saree",         name: "Saree Services",        image: saree         },
  { id: "nailart",       name: "Nail Art",              image: nail          },
  { id: "hairstyle",     name: "Hair Style",            image: hairstyle     },
  { id: "waxing",        name: "Waxing",                image: waxing        },
  { id: "pedicure",      name: "Pedicure",              image: pedicure      },
  { id: "facecare",      name: "Face Care",             image: facecare      },
  { id: "threading",     name: "Threading",             image: threading     },
  { id: "manicure",      name: "Manicure",              image: manicure      },
];

const stats = [
  { icon: GiLotus,     value: "5+",   label: "Years Experience" },
  { icon: GiScissors,  value: "20K+", label: "Happy Clients"    },
  { icon: GiComb,      value: "50+",  label: "Services"         },
  { icon: GiFlowerPot, value: "10+",  label: "Treatments"       },
];

const marqueeServices = [
  "Haircut", "Bridal Makeup", "Hair Spa", "Facial Treatment", "Manicure",
  "Pedicure", "Even Skin Tone", "Party Makeup", "Head Massage", "Skin Care", "Saree Draping",
];

const masonryHeights = [
  "h-56","h-40","h-64","h-44","h-52",
  "h-36","h-60","h-48","h-56","h-40",
  "h-44","h-60","h-36","h-52","h-48","h-64","h-40",
];

// ── Sparkle positions for hero ─────────────────────────────────────────────
const heroSparkles = [
  { top: "15%", left: "8%",  size: 14, delay: 0    },
  { top: "25%", left: "88%", size: 10, delay: 0.8  },
  { top: "65%", left: "5%",  size: 12, delay: 1.6  },
  { top: "75%", left: "92%", size: 8,  delay: 0.4  },
  { top: "45%", left: "95%", size: 16, delay: 1.2  },
  { top: "10%", left: "50%", size: 9,  delay: 2.0  },
  { top: "80%", left: "40%", size: 11, delay: 1.0  },
  { top: "35%", left: "3%",  size: 13, delay: 1.8  },
];

// ── CategoryCard ───────────────────────────────────────────────────────────
interface CategoryCardProps { id: string; name: string; image: string; index: number; }

const CategoryCard = ({ id, name, image, index }: CategoryCardProps) => {
  const navigate = useNavigate();
  const h = masonryHeights[index % masonryHeights.length];
  const floatDuration = 3.2 + (index % 5) * 0.45;
  const floatDelay = (index % 7) * 0.32;

  return (
    <motion.div
      initial={{ opacity: 0, y: 45, scale: 0.88 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: Math.min(index * 0.055, 0.5), duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      onClick={() => navigate(`/services?category=${id}`)}
      className="group relative cursor-pointer"
    >
      {/* Gold glow border on hover */}
      <div className="absolute -inset-[2px] rounded-[22px] bg-gradient-to-br from-[#D4AF37] via-[#F5E4B0] to-[#C9A227] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[1px]" />

      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut", delay: floatDelay }}
        className={`relative overflow-hidden rounded-[18px] ${h} w-full
                    shadow-[0_6px_24px_rgba(0,0,0,0.5)]
                    group-hover:shadow-[0_18px_48px_rgba(212,175,55,0.35)]
                    transition-shadow duration-500`}
      >
        <img
          src={image} alt={name} loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.12]"
        />

        {/* Dark maroon gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0310]/85 via-[#1a0a20]/20 to-transparent" />

        {/* Gold spotlight glow on hover */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.2),transparent_65%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Shimmer sweep */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/12 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[750ms] ease-in-out" />

        {/* Category info */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
          <p className="font-heading text-sm font-bold text-white leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] group-hover:text-[#F5E4B0] transition-colors duration-300">
            {name}
          </p>
          <div className="flex items-center gap-1.5 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-350">
            <motion.div
              className="h-px bg-gradient-to-r from-[#D4AF37] to-transparent flex-1"
              initial={{ width: 0 }} whileInView={{ width: "100%" }} transition={{ duration: 0.4 }}
            />
            <span className="text-[10px] text-[#D4AF37] font-semibold uppercase tracking-widest whitespace-nowrap">Explore →</span>
          </div>
        </div>

        {/* Corner sparkle */}
        <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-[#D4AF37] opacity-0 group-hover:opacity-90 scale-0 group-hover:scale-100 transition-all duration-300 shadow-[0_0_8px_#D4AF37]" />
      </motion.div>
    </motion.div>
  );
};

// ── Bokeh circle component ─────────────────────────────────────────────────
const BokehCircle = ({ size, top, left, color, delay }: { size: number; top: string; left: string; color: string; delay: number }) => (
  <motion.div
    animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
    transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    className="absolute rounded-full pointer-events-none"
    style={{ width: size, height: size, top, left, background: color, filter: `blur(${size * 0.4}px)` }}
  />
);

// ── Home Page ──────────────────────────────────────────────────────────────
const Home = () => {
  return (
    <div>
      <SEO
        title="Home"
        description="Meza Beauty Parlour in Kalarampatti, Salem — premium facial, bridal makeup, hair treatment, nail art, waxing and spa services. Book your appointment via WhatsApp."
        keywords="beauty parlour Salem, facial Salem, bridal makeup Salem, hair treatment Kalarampatti, nail art Salem, waxing Salem, spa Salem"
        url="/"
      />

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* HERO SECTION */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img src={heroImg} alt="Meza Beauty Salon" className="w-full h-full object-cover object-center" />
          {/* Rich maroon-purple overlay 
          <div className="absolute inset-0"
            style={{
              background: "linear-gradient(135deg, rgba(13,3,16,0.92) 0%, rgba(30,7,32,0.80) 40%, rgba(74,10,64,0.65) 70%, rgba(13,3,16,0.88) 100%)"
            }}
          />*/}
          {/* Bokeh glow effects */}
          <BokehCircle size={300} top="10%" left="70%" color="rgba(139,20,55,0.25)" delay={0} />
          <BokehCircle size={250} top="60%" left="15%" color="rgba(74,10,64,0.3)" delay={1.5} />
          <BokehCircle size={200} top="20%" left="30%" color="rgba(212,175,55,0.07)" delay={0.8} />
          <BokehCircle size={180} top="75%" left="80%" color="rgba(80,10,70,0.25)" delay={2.2} />
        </div>

        {/* Animated sparkle particles */}
        {heroSparkles.map((s, i) => (
          <motion.span
            key={i}
            animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
            className="absolute pointer-events-none select-none"
            style={{
              top: s.top, left: s.left,
              fontSize: s.size,
              color: "#D4AF37",
              textShadow: "0 0 10px rgba(212,175,55,0.8), 0 0 20px rgba(212,175,55,0.4)",
            }}
          >
            ✦
          </motion.span>
        ))}

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-2xl"
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-3 mb-5"
            >
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <span className="text-[#D4AF37] font-body text-[11px] uppercase tracking-[0.4em] font-semibold">
                Welcome to Meza Beauty
              </span>
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-heading font-bold leading-[1.08] mb-3"
            >
              <span
                className="block text-5xl md:text-6xl lg:text-7xl"
                style={{
                  background: "linear-gradient(135deg, #D4AF37 0%, #F5E4B0 50%, #C9A227 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 20px rgba(212,175,55,0.4))",
                }}
              >
                Where Beauty
              </span>
              <span
                className="block text-5xl md:text-6xl lg:text-7xl mt-1"
                style={{
                  background: "linear-gradient(135deg, #F5E4B0 0%, #D4AF37 50%, #F5E4B0 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 20px rgba(212,175,55,0.3))",
                }}
              >
                Begins
              </span>
            </motion.h1>

            {/* Typing text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mb-6"
            >
              <TextType
                text={[
                  "Premium Bridal Makeup",
                  "Luxury Hair Treatments",
                  "Royal Skin Care",
                  "Elegant Nail Art",
                  "Exquisite Saree Draping",
                ]}
                typingSpeed={75}
                deletingSpeed={38}
                pauseDuration={2200}
                showCursor
                cursorCharacter="|"
                loop
                className="font-heading text-2xl md:text-3xl font-semibold text-[rgba(245,228,176,0.75)]"
              />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-base md:text-lg mb-10 leading-relaxed max-w-xl"
              style={{ color: "rgba(245,228,176,0.65)" }}
            >
              Indulge in luxurious treatments curated for the modern woman.
              Experience the art of beauty with a royal, bridal-focused touch.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/book">
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-gold animate-pulse-glow text-[15px] px-9 py-3.5"
                >
                  ✦ Book Now
                </motion.button>
              </Link>
              <Link to="/services">
                <motion.button
                  whileHover={{ scale: 1.04, borderColor: "rgba(212,175,55,0.7)" }}
                  whileTap={{ scale: 0.96 }}
                  className="px-9 py-3.5 rounded-full font-semibold text-[15px] border transition-all duration-300"
                  style={{
                    borderColor: "rgba(212,175,55,0.4)",
                    color: "#F5E4B0",
                    background: "rgba(212,175,55,0.07)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  Explore Services
                </motion.button>
              </Link>
            </motion.div>

            {/* Rating badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex items-center gap-5 mt-10"
            >
              <div className="flex items-center gap-1.5">
                {[1,2,3,4,5].map(s => (
                  <FaStar key={s} className="text-[#D4AF37] text-sm" style={{ filter: "drop-shadow(0 0 4px rgba(212,175,55,0.6))" }} />
                ))}
              </div>
              <span className="text-sm font-semibold" style={{ color: "rgba(245,228,176,0.7)" }}>
                5.0 · <span style={{ color: "#D4AF37" }}>Trusted by 20K+</span> Happy Clients
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating lotus ornament */}
        <motion.div
          animate={{ y: [0, -18, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-24 right-16 hidden lg:block"
        >
          <GiLotus
            className="text-8xl"
            style={{
              color: "rgba(212,175,55,0.2)",
              filter: "drop-shadow(0 0 20px rgba(212,175,55,0.2))",
            }}
          />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: "rgba(212,175,55,0.45)" }}>Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#D4AF37]/50 to-transparent" />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* MARQUEE BANNER */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <div
        className="py-4 overflow-hidden relative"
        style={{
          background: "linear-gradient(90deg, #0d0310 0%, #1e0720 50%, #0d0310 100%)",
          borderTop: "1px solid rgba(212,175,55,0.15)",
          borderBottom: "1px solid rgba(212,175,55,0.15)",
        }}
      >
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0d0310] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0d0310] to-transparent z-10" />
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 28, ease: "linear" } }}
        >
          {[...marqueeServices, ...marqueeServices].map((s, i) => (
            <span key={i} className="mx-8 text-base font-semibold tracking-[0.08em] flex items-center gap-3"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #F5E4B0, #C9A227)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {s} <span style={{ WebkitTextFillColor: "rgba(212,175,55,0.5)" }}>✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* STATS SECTION */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, rgba(25,6,20,0.8) 0%, rgba(15,4,20,0.9) 100%)"
          }}
        />
        {/* Subtle gold top line */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.3)] to-transparent" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.12 } } }}
          className="container mx-auto px-4 relative z-10"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
                className="text-center group"
              >
                <div
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 mx-auto transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "rgba(25,6,20,0.8)",
                    border: "1px solid rgba(212,175,55,0.25)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                  }}
                >
                  <stat.icon
                    className="text-3xl"
                    style={{
                      color: "#D4AF37",
                      filter: "drop-shadow(0 0 8px rgba(212,175,55,0.5))",
                    }}
                  />
                </div>
                <div
                  className="font-heading text-3xl md:text-4xl font-bold mb-1"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #F5E4B0)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    filter: "drop-shadow(0 0 10px rgba(212,175,55,0.3))",
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-sm uppercase tracking-[0.12em]" style={{ color: "rgba(245,228,176,0.5)" }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.2)] to-transparent" />
      </section>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* CATEGORIES SECTION */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section className="w-full py-20 px-4 relative overflow-hidden home-cat-bg">

        {/* Decorative blobs */}
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 12, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-10 w-48 h-48 rounded-full pointer-events-none"
          style={{ background: "rgba(139,20,55,0.12)", filter: "blur(60px)" }}
        />
        <motion.div
          animate={{ y: [0, 18, 0], x: [0, -14, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-10 right-10 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: "rgba(74,10,64,0.15)", filter: "blur(80px)" }}
        />
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "rgba(212,175,55,0.04)", filter: "blur(100px)" }}
        />

        <div className="container mx-auto relative z-10">

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              whileInView={{ opacity: 1, letterSpacing: "0.38em" }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-[#D4AF37] text-[11px] uppercase tracking-[0.38em] font-semibold mb-4"
            >
              ✦ &nbsp;What We Offer&nbsp; ✦
            </motion.p>

            <h2
              className="font-heading text-3xl md:text-5xl font-bold mb-4 leading-tight"
              style={{
                background: "linear-gradient(135deg, #D4AF37 0%, #F5E4B0 45%, #C9A227 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 0 20px rgba(212,175,55,0.3))",
              }}
            >
              Our Premium Services
            </h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="h-px w-28 mx-auto mb-8 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full"
            />

            {/* Mini stats */}
            <div className="flex items-center justify-center gap-10 mb-8 flex-wrap">
              {[{ val: "18+", label: "Categories" }, { val: "100+", label: "Services" }, { val: "5★", label: "Rated" }].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.12 }}
                  className="text-center"
                >
                  <div
                    className="font-heading text-xl font-bold"
                    style={{
                      background: "linear-gradient(135deg, #D4AF37, #F5E4B0)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {s.val}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider" style={{ color: "rgba(245,228,176,0.5)" }}>
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Book Now CTA */}
            <Link to="/book">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="btn-gold text-[14px] px-8 py-3"
              >
                ✦ &nbsp;BOOK NOW
              </motion.button>
            </Link>
          </motion.div>

          {/* Masonry grid */}
          <div className="columns-2 sm:columns-3 md:columns-4 gap-3">
            {categories.map((cat, i) => (
              <div key={cat.id} className="break-inside-avoid mb-3">
                <CategoryCard {...cat} index={i} />
              </div>
            ))}
          </div>

          {/* View all CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-14"
          >
            <Link to="/services">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 font-bold px-10 py-3.5 rounded-full cursor-pointer transition-all duration-300 text-[14px]"
                style={{
                  border: "2px solid rgba(212,175,55,0.4)",
                  color: "#F5E4B0",
                  background: "rgba(212,175,55,0.07)",
                }}
              >
                View All Services
                <span className="text-sm text-[#D4AF37]">↗</span>
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* SPECIAL OFFER BANNER */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #1a0510 0%, #2d0a25 50%, #1a0520 100%)",
          }}
        />
        {/* Decorative gold sparkles */}
        {[15, 35, 55, 75, 90].map((left, i) => (
          <motion.span
            key={i}
            animate={{ opacity: [0, 0.8, 0], scale: [0, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.6 }}
            className="absolute text-[#D4AF37] pointer-events-none text-xl"
            style={{
              top: `${20 + (i % 3) * 25}%`,
              left: `${left}%`,
              textShadow: "0 0 10px rgba(212,175,55,0.7)",
            }}
          >
            ✦
          </motion.span>
        ))}

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            {/* Gold badge */}
            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #C9A227)",
                boxShadow: "0 4px 20px rgba(212,175,55,0.4)",
              }}
            >
              <span className="text-[#0d0310] font-bold text-xs tracking-[0.15em] uppercase">🎁 Today's Special Offer</span>
            </motion.div>

            <h2
              className="font-heading text-4xl md:text-6xl font-bold mb-3"
              style={{
                background: "linear-gradient(135deg, #D4AF37 0%, #F5E4B0 50%, #C9A227 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Saree Pre-Pleating
            </h2>

            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="font-heading text-6xl md:text-8xl font-bold"
                style={{
                  background: "linear-gradient(135deg, #D4AF37, #F5E4B0)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 20px rgba(212,175,55,0.5))",
                }}
              >
                ₹99
              </span>
              <div className="text-left">
                <p className="text-base font-semibold line-through" style={{ color: "rgba(245,228,176,0.4)" }}>₹299</p>
                <p className="text-sm font-bold text-green-400">Save ₹200!</p>
              </div>
            </div>

            <div
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8 text-sm font-semibold"
              style={{
                border: "1px solid rgba(212,175,55,0.3)",
                color: "#D4AF37",
                background: "rgba(212,175,55,0.08)",
              }}
            >
              🎁 FREE: Safety Pin Fixing included
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/book">
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-gold px-10 py-3.5 text-[15px]"
                >
                  Book This Offer
                </motion.button>
              </Link>
              <Link to="/offers">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-gold-outline px-10 py-3.5 text-[15px]"
                >
                  View All Offers
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* TESTIMONIALS SECTION */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, rgba(15,4,18,0.95) 0%, rgba(20,5,22,0.98) 100%)"
          }}
        />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.25)] to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container mx-auto px-4 relative z-10"
        >
          <div className="text-center mb-14">
            <p className="text-[#D4AF37] text-[11px] uppercase tracking-[0.38em] font-semibold mb-4">
              ✦ &nbsp;Client Love&nbsp; ✦
            </p>
            <h2
              className="font-heading text-3xl md:text-4xl font-bold mb-4"
              style={{
                background: "linear-gradient(135deg, #D4AF37 0%, #F5E4B0 45%, #C9A227 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              What Our Clients Say
            </h2>
            <div className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          </div>

          <TestimonialSlider />
        </motion.div>
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.2)] to-transparent" />
      </section>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* INSTAGRAM / GALLERY CTA */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 relative overflow-hidden">
        <div className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #0d0310 0%, #1a0818 100%)",
            borderTop: "1px solid rgba(212,175,55,0.15)",
            borderBottom: "1px solid rgba(212,175,55,0.15)",
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container mx-auto px-4 relative z-10 text-center"
        >
          <FaInstagram
            className="text-4xl mx-auto mb-4"
            style={{ color: "#D4AF37", filter: "drop-shadow(0 0 10px rgba(212,175,55,0.5))" }}
          />
          <h3
            className="font-heading text-2xl md:text-3xl font-bold mb-3"
            style={{
              background: "linear-gradient(135deg, #D4AF37, #F5E4B0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Follow Our Journey
          </h3>
          <p className="text-sm mb-6" style={{ color: "rgba(245,228,176,0.55)" }}>
            @meza_beautyparlour · See our latest transformations
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://www.instagram.com/meza_beautyparlour?igsh=MTh5b3Q3cTNhMWpjbA=="
              target="_blank" rel="noopener noreferrer"
            >
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="btn-gold px-8 py-3 text-[14px] flex items-center gap-2"
              >
                <FaInstagram /> Follow on Instagram
              </motion.button>
            </a>
            <Link to="/gallery">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="btn-gold-outline px-8 py-3 text-[14px]"
              >
                View Gallery ↗
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* FINAL BOOK NOW BANNER */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #1e0720 0%, #2d0a2a 40%, #1a0820 100%)",
          }}
        />
        {/* Gold bokeh */}
        <BokehCircle size={400} top="30%" left="5%" color="rgba(139,20,55,0.15)" delay={0} />
        <BokehCircle size={350} top="20%" left="75%" color="rgba(74,10,64,0.18)" delay={1} />
        <BokehCircle size={200} top="60%" left="50%" color="rgba(212,175,55,0.04)" delay={2} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container mx-auto px-4 relative z-10 text-center"
        >
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#D4AF37] text-[11px] uppercase tracking-[0.4em] font-semibold mb-5"
          >
            ✦ &nbsp;Ready to Transform?&nbsp; ✦
          </motion.p>

          <h2
            className="font-heading text-3xl md:text-5xl font-bold mb-5 leading-tight"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #F5E4B0 50%, #C9A227 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Your Royal Beauty<br />Awaits You
          </h2>

          <p className="text-base mb-10 max-w-lg mx-auto" style={{ color: "rgba(245,228,176,0.6)" }}>
            Book your appointment today and experience the luxury of Meza Beauty Parlour.
          </p>

          <div className="flex flex-wrap gap-5 justify-center items-center">
            <Link to="/book">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="btn-gold px-12 py-4 text-[16px] animate-pulse-glow"
              >
                ✦ &nbsp;Book Appointment
              </motion.button>
            </Link>
            <a href="tel:+918754268232">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2.5 px-10 py-4 rounded-full font-semibold text-[14px] transition-all duration-300"
                style={{
                  border: "1px solid rgba(212,175,55,0.35)",
                  color: "#F5E4B0",
                  background: "rgba(212,175,55,0.07)",
                }}
              >
                <FaPhone className="text-[#D4AF37]" /> +91 87542 68232
              </motion.button>
            </a>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Home;
