import { Link } from "react-router-dom";
import { GiLotus } from "react-icons/gi";
import { FaInstagram,FaPhone } from "react-icons/fa";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className="footer-golden text-amber-100 border-t border-amber-700/40">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GiLotus className="text-3xl text-amber-400" />
              <span className="font-heading text-2xl font-bold text-amber-300">Meza</span>
            </div>
            <p className="text-sm leading-relaxed text-amber-200/70 mb-4">
              Premium beauty salon offering luxurious treatments to enhance your natural beauty.
            </p>
            <a
              href="tel:+91 87542 68232"
              className="inline-flex items-center gap-2 text-sm text-amber-400 font-semibold hover:text-amber-300 hover:underline mb-6 transition-colors duration-300"
            >
              <FaPhone size={13} />
              +91 87542 68232
            </a>
            <div className="flex gap-4">
              {[FaInstagram].map((Icon, i) => (
                <a
                  key={i}
                  href="https://www.instagram.com/meza_beautyparlour?igsh=MTh5b3Q3cTNhMWpjbA=="
                  className="w-10 h-10 rounded-full border border-amber-600/50 flex items-center justify-center
                           text-amber-300 hover:bg-amber-500 hover:border-amber-400 hover:text-amber-950 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-amber-300 mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {["Home", "About", "Services", "Gallery", "Book Appointment", "Contact"].map((link) => (
                <Link
                  key={link}
                  to={`/${link === "Home" ? "" : link === "Book Appointment" ? "book" : link.toLowerCase()}`}
                  className="text-sm text-amber-200/70 hover:text-amber-400 transition-colors duration-300"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-amber-300 mb-6">Opening Hours</h4>
            <div className="flex flex-col gap-3 text-sm text-amber-200/70">
              <div className="flex justify-between"><span>Monday - Friday</span><span className="text-amber-400">9:00 AM - 8:00 PM</span></div>
              <div className="flex justify-between"><span>Saturday</span><span className="text-amber-400">9:00 AM - 9:00 PM</span></div>
              <div className="flex justify-between"><span>Sunday</span><span className="text-amber-400">10:00 AM - 6:00 PM</span></div>
            </div>
          </div>

          {/* Newsletter */}

        </div>

        <div className="border-t border-amber-700/40 mt-12 pt-8 text-center text-sm text-amber-200/60">
          <p>© 2026 Misa Beauty Salon. All rights reserved by VGM Meridian  Groups Pvt Ltd .</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
