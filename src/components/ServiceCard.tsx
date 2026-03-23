import { motion } from "framer-motion";

interface ServiceCardProps {
  image: string;
  title: string;
  description: string;
  price?: string;
  index: number;
  onBook?: (serviceName: string) => void;
}

const ServiceCard = ({ image, title, description, price, index, onBook }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.08, 0.6) }}
      whileHover={{ y: -10 }}
      className="glass-card group overflow-hidden hover:shadow-[0_20px_40px_rgba(201,162,39,0.3)] transition-all duration-500 border-2 border-transparent hover:border-primary/30 flex flex-col"
    >
      <div className="relative overflow-hidden h-56 flex-shrink-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {price && (
          <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
            {price}
          </div>
        )}
        {/* Glow effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent" />
        </div>
      </div>

      <div className="p-6 relative flex flex-col flex-1">
        <h3 className="font-heading text-xl font-bold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">{description}</p>
        <button
          onClick={() => onBook?.(title)}
          className="btn-gold text-sm py-2 px-6 inline-block text-center w-full cursor-pointer"
        >
          Book Appointment
        </button>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
