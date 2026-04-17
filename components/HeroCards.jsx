"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaBriefcase, FaPlane, FaFemale } from "react-icons/fa";

const CARDS = [
  { icon: <FaBriefcase size={36} />, title: "BUSINESS COURSES" },
  { icon: <FaPlane size={36} />, title: "TRAVEL & TOURISM" },
  { icon: <FaFemale size={36} />, title: "FASHION COURSES" },
];

export default function HeroCards() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 -mt-24 lg:-mt-28">
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-[2px]">
        {CARDS.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 * i + 0.6 }}
            className="group bg-black/60 backdrop-blur-md border border-white/5 px-6 py-8 flex items-center gap-6 cursor-pointer hover:bg-[#0F6CBD] transition-colors duration-300"
          >
            <div className="text-[#0F6CBD] group-hover:text-white group-hover:scale-110 transform transition-all duration-300 shrink-0">
              {card.icon}
            </div>
            <div>
              <h4 className="text-white font-bold text-sm lg:text-base tracking-widest mb-1 leading-tight">{card.title}</h4>
              <p className="text-white/60 text-[10px] sm:text-xs tracking-widest uppercase group-hover:text-white/90 transition-colors">
                Read More <span className="ml-1 text-[8px]">▶</span>
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
