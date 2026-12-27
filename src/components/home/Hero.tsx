"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

export default function Hero() {
  const t = useTranslations("home.hero");
  const cta = useTranslations("common.cta");
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.65], [0, 50]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section ref={ref} className="relative min-h-[80vh] sm:min-h-[88vh] flex items-center overflow-hidden">
      {/* Background video */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 5, ease: [0.25, 0.1, 0.25, 1] }}
        style={prefersReduced ? {} : { scale: videoScale }}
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

      {/* Overlay — left-dominant gradient so right side shows the image */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/15" />

      {/* Thin brand-color line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[var(--brand-primary)]" />

      {/* Content */}
      <motion.div
        style={prefersReduced ? {} : { opacity: heroOpacity, y: heroY }}
        className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-24 sm:py-32"
      >
        <div className="max-w-xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease }}
            className="text-sm font-semibold uppercase tracking-widest text-[var(--brand-primary-light)] mb-5"
          >
            GroveX Consulting
          </motion.p>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease }}
            className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-[1.1] font-[family-name:var(--font-playfair)]"
          >
            {t("title")}
          </motion.h1>

          {/* Divider line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.65, ease }}
            className="mt-7 h-px w-16 bg-[var(--brand-primary)] origin-left"
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease }}
            className="mt-6 text-lg text-white/75 leading-relaxed"
          >
            {t("subtitle")}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75, ease }}
            className="mt-9 flex flex-col sm:flex-row gap-3"
          >
            <Link
              href="/contact"
              className="inline-flex justify-center items-center px-7 py-3.5 text-sm font-semibold text-white bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] rounded-lg transition-colors duration-200"
            >
              {cta("getConsultation")}
            </Link>
            <Link
              href="/packages"
              className="inline-flex justify-center items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white/90 hover:text-white border border-white/30 hover:border-white/60 rounded-lg transition-colors duration-200"
            >
              {cta("viewServices")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
