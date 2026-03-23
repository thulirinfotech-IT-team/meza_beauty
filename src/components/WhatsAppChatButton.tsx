import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

const WhatsAppChatButton = () => {
  return (
    <motion.a
      href="https://wa.me/918754268232?text=Hi! I'd like to book an appointment"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center 
                 shadow-lg hover:scale-110 transition-transform duration-300 animate-pulse-glow"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring" }}
      style={{ boxShadow: "0 0 20px rgba(37, 211, 102, 0.4)" }}
    >
      <FaWhatsapp className="text-3xl" style={{ color: "white" }} />
    </motion.a>
  );
};

export default WhatsAppChatButton;
