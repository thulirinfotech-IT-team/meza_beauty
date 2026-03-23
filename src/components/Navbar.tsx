import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/offers", label: "Offers" },
  { to: "/courses", label: "Courses" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
  { to: "/book", label: "Book Now" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(13,3,16,0.96)] backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.6)] border-b border-[rgba(212,175,55,0.18)]"
          : "bg-[rgba(13,3,16,0.85)] backdrop-blur-lg border-b border-[rgba(212,175,55,0.12)]"
      }`}
    >
      {/* Top gold shimmer line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-60" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* ── MEZA Logo ── */}
          <Link to="/" className="flex flex-col items-start group relative">
            {/* Glow behind logo */}
            <div className="absolute -inset-3 rounded-xl bg-[radial-gradient(ellipse,rgba(212,175,55,0.08),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="relative">
              {/* Monogram */}
              <span
                className="block font-heading text-[11px] tracking-[0.5em] uppercase mb-[-2px]"
                style={{
                  background: "linear-gradient(135deg, #D4AF37, #F5E4B0, #C9A227)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  letterSpacing: "0.4em",
                }}
              >
                ✦ &nbsp; ✦
              </span>
              {/* MEZA text */}
              <span
                className="block font-heading text-3xl font-bold tracking-[0.18em] leading-none"
                style={{
                  background: "linear-gradient(135deg, #D4AF37 0%, #F5E4B0 45%, #C9A227 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  textShadow: "none",
                  filter: "drop-shadow(0 0 12px rgba(212,175,55,0.45))",
                }}
              >
                MEZA
              </span>
              {/* Tagline */}
              <span
                className="block text-[9px] tracking-[0.35em] uppercase font-light mt-0.5"
                style={{ color: "rgba(245,228,176,0.6)" }}
              >
                Where Beauty Begins
              </span>
            </div>
          </Link>

          {/* ── Desktop Nav ── */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;
              const isBookNow = link.label === "Book Now";

              if (isBookNow) {
                return (
                  <Link key={link.to} to={link.to}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      className="ml-4 px-5 py-2 rounded-full text-[#0d0310] font-bold text-[13px] tracking-wide relative overflow-hidden"
                      style={{
                        background: "linear-gradient(135deg, #D4AF37 0%, #F5E4B0 50%, #C9A227 100%)",
                        boxShadow: "0 4px 16px rgba(212,175,55,0.4)",
                      }}
                    >
                      <span className="relative z-10">Book Now</span>
                      {/* Shimmer */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                        animate={{ x: ["-150%", "250%"] }}
                        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
                      />
                    </motion.div>
                  </Link>
                );
              }

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-3 py-2 font-body text-[13px] font-semibold tracking-[0.08em] uppercase transition-all duration-300 ${
                    isActive
                      ? "text-[#D4AF37]"
                      : "text-[rgba(245,228,176,0.65)] hover:text-[#F5E4B0]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute -bottom-0.5 left-3 right-3 h-px"
                      style={{
                        background: "linear-gradient(90deg, transparent, #D4AF37, transparent)",
                      }}
                    />
                  )}
                  {!isActive && (
                    <div className="absolute -bottom-0.5 left-3 right-3 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-0 hover:opacity-60 transition-opacity duration-300" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* ── Mobile Toggle ── */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden p-2 rounded-lg border border-[rgba(212,175,55,0.25)] text-[#D4AF37] hover:bg-[rgba(212,175,55,0.1)] transition-colors duration-300"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <FiX size={22} />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <FiMenu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-t border-[rgba(212,175,55,0.15)]"
            style={{ background: "rgba(10,2,13,0.97)", backdropFilter: "blur(20px)" }}
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => {
                const isActive = location.pathname === link.to;
                const isBookNow = link.label === "Book Now";
                return (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                  >
                    <Link
                      to={link.to}
                      className={`flex items-center gap-3 py-3 px-4 rounded-xl font-body text-[14px] tracking-wide font-semibold transition-all duration-300 ${
                        isBookNow
                          ? "text-[#0d0310] mt-2"
                          : isActive
                          ? "text-[#D4AF37] bg-[rgba(212,175,55,0.08)] border border-[rgba(212,175,55,0.2)]"
                          : "text-[rgba(245,228,176,0.7)] hover:text-[#F5E4B0] hover:bg-[rgba(212,175,55,0.06)]"
                      }`}
                      style={
                        isBookNow
                          ? {
                              background: "linear-gradient(135deg, #D4AF37, #C9A227)",
                              boxShadow: "0 4px 14px rgba(212,175,55,0.35)",
                            }
                          : undefined
                      }
                    >
                      {isActive && !isBookNow && (
                        <span className="w-1 h-4 rounded-full bg-[#D4AF37] flex-shrink-0" />
                      )}
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}

              {/* Gold divider */}
              <div className="mt-4 h-px bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.3)] to-transparent" />
              <p className="text-center text-[11px] tracking-[0.3em] uppercase mt-3 pb-2" style={{ color: "rgba(245,228,176,0.35)" }}>
                Meza &nbsp;·&nbsp; Where Beauty Begins
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
