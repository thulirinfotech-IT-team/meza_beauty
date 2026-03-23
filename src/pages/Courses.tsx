import SEO from "@/components/SEO";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaGraduationCap, FaCheckCircle, FaWhatsapp, FaGift, FaCertificate, FaCamera, FaHandSparkles } from "react-icons/fa";
import SectionWrapper from "@/components/SectionWrapper";
import course1 from "../assets/course1.png";
import course2 from "../assets/course2.png";
import course3 from "../assets/course3.png";
import bgImage from "../assets/bg.png";

const coursesData = [
  {
    title: "6 Days Professional Makeup Artist Course",
    duration: "6 Days",
    image: course1,
    description: "Master the art of professional makeup, dynamic hairdos, and traditional embellishments in an intensive 6-day bootcamp.",
    modules: [
      "2 Types of Professional Makeup",
      "4 Types of Trendy Hairdo",
      "2 Types of Saree Pre-Pleating",
      "Box Folding & Angar Folding",
      "2 Types of Flower Making"
    ],
    bonuses: [
      { icon: FaCamera, text: "Portfolio Photoshoot Included" },
      { icon: FaCertificate, text: "Certificate Provided" }
    ],
    price: "₹1999",
    tagline: "Limited Seats Available",
    accent: "from-purple-500/20 to-pink-500/20",
    borderGlow: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] border-purple-500/30"
  },
  {
    title: "6 Days Professional Beautician Class",
    duration: "6 Days",
    image: course2,
    description: "A comprehensive kickstart to your beautician career covering all essential skin and hair treatments.",
    modules: [
      "Threading",
      "Basic Hair Cut",
      "Basic Facial",
      "Manicure & Pedicure",
      "Hair Spa & Hair Colour"
    ],
    bonuses: [
      { icon: FaHandSparkles, text: "Hands-on Practice Provided" },
      { icon: FaGift, text: "Practice Materials Provided" },
      { icon: FaCertificate, text: "Certificate Provided" }
    ],
    price: "₹1499",
    tagline: "Start Your Career",
    accent: "from-blue-500/20 to-cyan-500/20",
    borderGlow: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] border-blue-500/30"
  },
  {
    title: "3 Day Bridal Hairstyle Class",
    duration: "3 Days",
    image: course3,
    description: "Learn exclusive bridal hair styling techniques from preparation to finalizing perfect, stunning looks.",
    modules: [
      "Hair Preparation",
      "Product Knowledge",
      "10+ Bridal Hairstyles"
    ],
    bonuses: [
      { icon: FaCamera, text: "Portfolio Product Material & Photoshoot" },
      { icon: FaCertificate, text: "Certificate Provided" }
    ],
    price: "₹999",
    tagline: "Exclusive Masterclass",
    accent: "from-amber-500/20 to-orange-500/20",
    borderGlow: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] border-amber-500/30"
  },
  {
    title: "Saree Pre-Pleating Classes",
    duration: "Specialized Course",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
    description: "Become a draping expert! Master everything from ironing techniques to quick 1-minute draping.",
    modules: [
      "Measurement & Ironing Techniques",
      "Pre Pleating, Box & Hanger Folding",
      "Draping Method & Trend Fluffy Pleats",
      "1 Minute Fast Draping & 10 Pin Technique",
      "3 Types Of Different Drapes"
    ],
    bonuses: [
      { icon: FaCertificate, text: "Certificate Provided" }
    ],
    price: "₹499",
    tagline: "Most Popular",
    accent: "from-rose-500/20 to-red-500/20",
    borderGlow: "group-hover:shadow-[0_0_30px_rgba(244,63,94,0.4)] border-rose-500/30"
  },
  {
    title: "Nail Art Classes",
    duration: "Specialized Course",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80",
    description: "Dive into the creative world of nail art and extensions to offer premium nail services to your clients.",
    modules: [
      "Product Knowledge",
      "Nail Extension (2 Types)",
      "15+ Nail Art Works"
    ],
    bonuses: [
      { icon: FaCertificate, text: "Certificate Provided" }
    ],
    price: "₹1500",
    tagline: "Creative Skills",
    accent: "from-fuchsia-500/20 to-purple-500/20",
    borderGlow: "group-hover:shadow-[0_0_30px_rgba(217,70,239,0.4)] border-fuchsia-500/30"
  }
];

const WHATSAPP = "918754268232";
const enrollOnWhatsApp = (courseName: string) => {
  const text = `Hi Meza Beauty, I'm interested in enrolling for the "${courseName}". Please provide me with more details.`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
};

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0, 
    transition: { type: "spring" as const, stiffness: 100, damping: 15 }
  }
};

const Courses = () => {
  return (
    <div className="pt-20 min-h-screen bg-background overflow-hidden relative">
      <SEO
        title="Beauty Courses"
        description="Join Meza Beauty Academy in Salem — professional courses in makeup, beautician, bridal hairstyle, saree draping and nail art. Enrol via WhatsApp today."
        keywords="beauty courses Salem, makeup artist course Salem, beautician course Salem, nail art course, bridal hairstyle course Salem"
        url="/courses"
      />
      
      {/* Background Animated Blobs */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 40, 0], x: [0, -30, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-40 right-10 w-[30rem] h-[30rem] rounded-full bg-[#C9A227]/5 blur-[140px] pointer-events-none"
      />

      {/* ── Hero Section ── */}
      <section className="relative h-[45vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          {/* Parallax effect on image */}
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={bgImage}
            alt="Academy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="flex justify-center mb-6"
            >
              <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-[#D4AF37]/30 opacity-75" />
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C9A227] flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.6)]">
                  <FaGraduationCap className="text-4xl text-white" />
                </div>
              </div>
            </motion.div>
            
            <p className="text-[#F5E4B0] text-sm uppercase tracking-[0.4em] font-bold mb-4 drop-shadow-md">
              ✦ Meza Beauty Academy ✦
            </p>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg leading-tight">
              Professional <span className="gold-gradient-text">Courses</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── Courses Grid ── */}
      <SectionWrapper className="relative z-10 -mt-10">
        <div className="container mx-auto px-4 lg:px-8">
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
          >
            {coursesData.map((course, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className={`group flex flex-col bg-card/60 backdrop-blur-md rounded-[28px] overflow-hidden border transition-all duration-500 hover:-translate-y-2 ${course.borderGlow}`}
              >
                {/* Image Header */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.15]"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t via-black/30 to-transparent from-black/90`} />
                  <div className={`absolute inset-0 bg-gradient-to-br ${course.accent} mix-blend-overlay`} />
                  
                  {/* Tagline Badge */}
                  <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 shadow-lg">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">{course.tagline}</span>
                  </div>

                  {/* Title Area */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-heading text-2xl font-bold text-white leading-tight drop-shadow-lg group-hover:text-[#F5E4B0] transition-colors duration-300">
                      {course.title}
                    </h3>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 md:p-8 flex flex-col flex-grow relative">
                  
                  {/* Price Bubble Floating */}
                  <motion.div 
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                    className="absolute -top-12 right-6 bg-gradient-to-br from-[#D4AF37] to-[#A38320] w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-[0_8px_24px_rgba(212,175,55,0.6)] border-4 border-card z-20 group-hover:scale-110 transition-transform duration-300"
                  >
                    <span className="text-[10px] text-white/90 font-bold uppercase leading-none mt-1">Only</span>
                    <span className="text-xl text-white font-extrabold leading-tight">{course.price}</span>
                  </motion.div>

                  <p className="text-sm text-muted-foreground mb-6 pr-14 leading-relaxed font-medium">
                    {course.description}
                  </p>

                  <div className="mb-6 flex-grow">
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-4">
                      <span className="w-4 h-px bg-[#D4AF37]"></span>
                      Course Syllabus
                    </h4>
                    <ul className="space-y-2.5">
                      {course.modules.map((module, j) => (
                        <li key={j} className="flex items-start gap-3 group/item">
                          <FaCheckCircle className="text-[#D4AF37]/70 mt-0.5 shrink-0 transition-colors duration-300 group-hover/item:text-[#D4AF37]" size={14} />
                          <span className="text-sm text-foreground/80 font-medium group-hover/item:text-foreground transition-colors duration-300">{module}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bonuses Section */}
                  <div className="mb-8 p-4 rounded-xl bg-muted/50 border border-border/50">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-3 flex items-center gap-2">
                      <FaGift className="text-[#D4AF37]" /> Included Bonuses
                    </h4>
                    <ul className="space-y-2">
                      {course.bonuses.map((bonus, j) => (
                        <li key={j} className="flex items-center gap-2">
                          <bonus.icon className="text-[#D4AF37] shrink-0" size={12} />
                          <span className="text-xs font-semibold text-muted-foreground">{bonus.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="mt-auto">
                    <button
                      onClick={() => enrollOnWhatsApp(course.title)}
                      className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#2C1F0E] to-[#1A1208] text-[#EDD59A] font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-md group-hover:shadow-[0_8px_24px_rgba(44,31,14,0.4)] group-hover:-translate-y-1 relative overflow-hidden"
                    >
                      {/* Shine effect */}
                      <div className="absolute inset-0 w-1/4 h-full bg-white/10 skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                      <FaWhatsapp size={20} className="text-[#25D366]" />
                      Enroll via WhatsApp
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </SectionWrapper>
    </div>
  );
};

export default Courses;
