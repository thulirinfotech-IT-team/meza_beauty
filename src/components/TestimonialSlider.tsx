import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Priya Sharma",
    text: "Absolutely amazing experience! The bridal makeup was flawless and the team was so professional.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    service: "Bridal Makeup",
  },
  {
    name: "Ananya Reddy",
    text: "Best hair spa in town! My hair has never felt so soft and healthy. Will definitely come back.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    service: "Hair Spa",
  },
  {
    name: "Meera Patel",
    text: "The facial treatment was heavenly. The ambiance is so relaxing and the staff is incredibly skilled.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    service: "Glow Facial",
  },
  {
    name: "Riya Kapoor",
    text: "Love the manicure and pedicure services. They use premium products and the results last for weeks!",
    rating: 4,
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    service: "Manicure & Pedicure",
  },
  {
    name: "Sneha Iyer",
    text: "Got my hair colored here and it turned out exactly as I wanted. Highly recommend this salon!",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face",
    service: "Hair Coloring",
  },
  {
    name: "Divya Nair",
    text: "The glass skin routine is absolutely magical. My skin glowed for days after the treatment!",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    service: "Glass Skin Routine",
  },
];

// Duplicate for seamless infinite loop
const track = [...testimonials, ...testimonials];

const TestimonialSlider = () => {
  return (
    <div className="overflow-hidden -mx-4 px-4">
      <motion.div
        className="flex gap-6"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 28,
            ease: "linear",
          },
        }}
        // Pause on hover
        whileHover={{ animationPlayState: "paused" } as never}
      >
        {track.map((t, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[320px] md:w-[360px] glass-card p-6 relative overflow-hidden group
                       border-2 border-transparent hover:border-primary/30
                       hover:shadow-[0_12px_32px_rgba(201,162,39,0.2)]
                       transition-all duration-500"
          >
            {/* Background glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Quote icon */}
            <FaQuoteLeft className="text-primary/20 text-3xl mb-4" />

            {/* Stars */}
            <div className="flex gap-1 mb-3">
              {Array.from({ length: t.rating }).map((_, j) => (
                <FaStar key={j} className="text-primary text-sm" />
              ))}
              {Array.from({ length: 5 - t.rating }).map((_, j) => (
                <FaStar key={j} className="text-muted-foreground/30 text-sm" />
              ))}
            </div>

            {/* Review text */}
            <p className="text-foreground/75 text-sm leading-relaxed italic mb-5 line-clamp-3">
              "{t.text}"
            </p>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-4" />

            {/* Author row */}
            <div className="flex items-center gap-3">
              <img
                src={t.photo}
                alt={t.name}
                className="w-11 h-11 rounded-full object-cover border-2 border-primary/40 shadow-sm flex-shrink-0"
              />
              <div>
                <p className="font-heading text-sm font-semibold text-foreground">{t.name}</p>
                <p className="text-primary text-xs">{t.service}</p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default TestimonialSlider;
