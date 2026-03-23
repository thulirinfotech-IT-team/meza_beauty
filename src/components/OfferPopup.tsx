import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import { Link } from "react-router-dom";

const OfferPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("offerSeen")) return;
    const timer = setTimeout(() => {
      setShow(true);
      sessionStorage.setItem("offerSeen", "1");
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/50 backdrop-blur-sm p-4"
          onClick={() => setShow(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card bg-background/95 max-w-md w-full p-8 text-center relative overflow-hidden"
          >
            <button
              onClick={() => setShow(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <FiX size={24} />
            </button>

            <div className="text-4xl mb-4">🎉</div>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Weekend Special Offer!</h3>
            <div className="space-y-2 mb-6">
              <p className="text-lg font-semibold text-primary">20% Off Hair Spa</p>
              <p className="text-lg font-semibold text-primary">15% Off Facial</p>
            </div>
            <p className="text-muted-foreground text-sm mb-6">Limited time offer. Book your appointment now!</p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/book" onClick={() => setShow(false)} className="btn-gold text-center">
                Book Now
              </Link>
              <button onClick={() => setShow(false)} className="btn-gold-outline">
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OfferPopup;
