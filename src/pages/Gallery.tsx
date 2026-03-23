import SEO from "@/components/SEO";
import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import heroImg from "@/assets/hero-salon.jpg";
import haircutImg from "@/assets/service-haircut.jpg";
import bridalImg from "@/assets/service-bridal.jpg";
import hairspaImg from "@/assets/service-hairspa.jpg";
import coloringImg from "@/assets/service-coloring.jpg";
import facialImg from "@/assets/service-facial.jpg";

const images = [
  { src: gallery1, title: "Hair Transformation" },
  { src: gallery2, title: "Salon Interior" },
  { src: gallery3, title: "Spa Treatment Room" },
  { src: heroImg, title: "Our Premium Space" },
  { src: haircutImg, title: "Expert Styling" },
  { src: bridalImg, title: "Bridal Beauty" },
  { src: hairspaImg, title: "Hair Spa Session" },
  { src: coloringImg, title: "Color Magic" },
  { src: facialImg, title: "Skincare Products" },
];

const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="pt-20">
      <SEO
        title="Gallery"
        description="Browse the Meza Beauty Parlour photo gallery — see our salon interior, bridal makeovers, hair transformations and beauty treatments in Salem."
        keywords="beauty parlour gallery Salem, bridal makeover photos, salon interior Salem, hair transformation Salem"
        url="/gallery"
      />
      <section className="relative h-[30vh] flex items-center justify-center bg-muted">
        <div className="text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-heading mb-2">
            Our Gallery
          </motion.h1>
          <p className="text-primary text-sm uppercase tracking-[0.3em]">Before & After Transformations</p>
        </div>
      </section>

      <SectionWrapper>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square"
                onClick={() => setSelected(i)}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-all duration-500 
                              flex items-center justify-center">
                  <p className="font-heading text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ color: "hsl(30, 33%, 97%)" }}>
                    {img.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Lightbox */}
      {selected !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] bg-foreground/90 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelected(null)}
        >
          <motion.img
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            src={images[selected].src}
            alt={images[selected].title}
            className="max-w-full max-h-[85vh] rounded-xl shadow-2xl object-contain"
          />
        </motion.div>
      )}
    </div>
  );
};

export default Gallery;
