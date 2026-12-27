"use client";

import { useReducedMotion } from "framer-motion";
import { motion } from "framer-motion";

export default function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden" style={{ height: "62vh", minHeight: "420px" }}>
      {/* Full-width video — the entire hero is just the visual */}
      <motion.div
        initial={prefersReduced ? false : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute inset-0"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        >
          <source src="/TomatoHeroVideo.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* Subtle overlay — lighter than before so the image reads clearly */}
      <div className="absolute inset-0 bg-black/30" />
    </section>
  );
}
