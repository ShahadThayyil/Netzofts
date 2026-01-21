import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const Vision = () => {
  const containerRef = useRef(null);
  
  // Scroll progress for the text opacity effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "start 0.25"]
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.1, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return (
    <section className="bg-[#e6e6e6] text-black py-32 px-6 relative overflow-hidden font-outfit">
      
      {/* Background Noise Texture (Optional: adds that grainy look from screenshot) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }} 
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Label */}
        <motion.h3 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-bold mb-12 tracking-tight"
        >
          Our Vision
        </motion.h3>

        {/* Main Text Reveal */}
        <div ref={containerRef} className="relative">
          <motion.p 
            style={{ opacity, y }}
            className="text-5xl md:text-7xl lg:text-8xl font-medium leading-[1.1] tracking-tight max-w-6xl"
          >
            We aim to be the <span className="font-extrabold">NEXT</span> driving force 
            behind your digital success, seamlessly merging the realms of 
            <span className="text-gray-400"> web development, digital marketing, SEO, video editing...</span>
          </motion.p>
        </div>

      </div>
    </section>
  );
};

export default Vision;