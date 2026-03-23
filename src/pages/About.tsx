import SEO from "@/components/SEO";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import aboutImg from "@/assets/about-salon.png";
import galleryImg from "@/assets/gallery-3.jpg";
import { GiLotus } from "react-icons/gi";
import { FaHeart, FaLeaf, FaGem } from "react-icons/fa";

const values = [
  { icon: FaHeart, title: "Passion", desc: "We pour love into every treatment, ensuring you leave feeling your absolute best." },
  { icon: FaLeaf, title: "Natural", desc: "We use only premium, natural products that nourish and protect your beauty." },
  { icon: FaGem, title: "Excellence", desc: "Our team of experts delivers nothing short of perfection in every service." },
];

const About = () => {
  return (
    <div className="pt-20">
      <SEO
        title="About Us"
        description="Learn about Meza Beauty Parlour — founded by Janani with 5+ years of expertise in luxury beauty treatments in Kalarampatti, Salem, Tamil Nadu."
        keywords="about Meza Beauty Parlour, beauty salon Salem, Janani beautician, luxury beauty Salem"
        url="/about"
      />
      {/* Hero Banner */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <img src={aboutImg} alt="About Misa" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-5xl font-bold mb-2"
            style={{ color: "hsl(30, 33%, 97%)" }}
          >
            About Us
          </motion.h1>
          <p className="text-primary text-sm uppercase tracking-[0.3em]">Our Story</p>
        </div>
      </section>

      {/* Story */}
      <SectionWrapper>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-primary text-sm uppercase tracking-[0.3em] mb-2">Who We Are</p>
              <h2 className="section-heading mb-6">A Legacy of Beauty & Elegance</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Founded over a decade ago, Misa Beauty Salon has been the premier destination for beauty enthusiasts 
                seeking luxury treatments in a serene environment. Our expert team of stylists and beauty therapists 
                bring years of experience and passion to every service.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We believe that beauty is not just about appearance — it's about feeling confident, empowered, 
                and completely yourself. Every treatment is a personalized experience designed to enhance your 
                natural beauty.
              </p>
              <div className="flex items-center gap-3">
                <GiLotus className="text-3xl text-primary" />
                <span className="font-heading text-lg italic text-foreground/80">"Where beauty meets serenity"</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img src={galleryImg} alt="Salon interior" className="rounded-xl shadow-xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-xl bg-primary/10 border border-primary/20 -z-10" />
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* Mission */}
      <SectionWrapper className="bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary text-sm uppercase tracking-[0.3em] mb-2">Our Values</p>
            <h2 className="section-heading">What Drives Us</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-card p-8 text-center hover:shadow-xl transition-shadow duration-300"
              >
                <v.icon className="text-3xl text-primary mx-auto mb-4" />
                <h3 className="font-heading text-xl font-bold text-foreground mb-3">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Team */}
      <SectionWrapper>
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary text-sm uppercase tracking-[0.3em] mb-2">Our Team</p>
          <h2 className="section-heading mb-12">Meet Our Founder</h2>
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="founder-card group w-full max-w-sm p-8 rounded-2xl text-center"
            >
              <div className="founder-avatar w-28 h-28 rounded-full mx-auto mb-6 flex items-center justify-center">
                <GiLotus className="text-4xl text-white group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <h4 className="font-heading text-2xl font-bold mb-1 text-foreground">
             Janani
              </h4>
              <p className="text-sm font-medium uppercase tracking-widest mb-4 text-primary">
                Founder & Master Stylist
              </p>
              <div className="founder-divider w-12 h-px mx-auto mb-4" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                With over 5+ years of expertise in luxury beauty, Anita founded Misa Beauty Salon with a vision to bring world-class treatments and heartfelt care to every guest who walks through our doors.
              </p>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default About;
