"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const COURSES = [
  {
    title: "Master Of Business Administration (CMI)",
    desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis...",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80"
  },
  {
    title: "Human Resource Management",
    desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis...",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
  },
  {
    title: "MSc Telecommunications Management",
    desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis...",
    image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&q=80"
  }
];

export default function FeaturedCourses() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-24 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COURSES.map((course, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="group flex flex-col items-start"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden mb-6">
                <Image 
                  src={course.image} 
                  alt={course.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-[#0A4275] text-lg font-bold leading-snug mb-3">
                {course.title}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-6">
                {course.desc}
              </p>
              <motion.a 
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-auto bg-[#0F6CBD] text-white px-5 py-2.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider hover:bg-[#0A4275] transition-colors"
              >
                Learn More <span className="ml-1 text-[8px]">▶</span>
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
