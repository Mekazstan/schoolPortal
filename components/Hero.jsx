"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full h-[600px] lg:h-[700px] flex items-center bg-gray-900 overflow-hidden">
      {/* Background Image */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0 opacity-70"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 w-full mb-16 lg:mb-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2, delayChildren: 0.3 }
            }
          }}
          className="max-w-3xl"
        >
          <motion.h3 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-white/90 text-sm md:text-base font-bold tracking-widest uppercase mb-4"
          >
            Do you need any help?
          </motion.h3>
          
          <motion.h1 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
            className="text-white text-5xl lg:text-7xl font-black mb-8 leading-tight drop-shadow-2xl"
          >
            WELCOME TO OUR <br className="hidden sm:block" /> UNIVERSITY
          </motion.h1>

          <motion.a 
            href="#more"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="inline-flex items-center gap-2 bg-[#0F6CBD] text-white px-8 py-3 text-xs lg:text-sm font-bold uppercase tracking-wider hover:bg-[#0A4275] transition-colors shadow-lg"
          >
            READ MORE 
            <span className="ml-1 opacity-80">▶</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
