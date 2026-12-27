"use client";

import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Stats() {
  const t = useTranslations("home.stats");
  const prefersReduced = useReducedMotion();

  const stats = [
    { value: t("yield"), label: t("yieldLabel") },
    { value: t("grade"), label: t("gradeLabel") },
    { value: t("caliber5"), label: t("caliber5Label") },
    { value: t("caliber4"), label: t("caliber4Label") },
    { value: t("brix"), label: t("brixLabel") },
  ];

  return (
    <section className="bg-[var(--bg-dark)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={prefersReduced ? undefined : container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-12"
        >
          {stats.map((stat, i) => (
            <motion.div key={i} variants={prefersReduced ? undefined : item} className="text-center">
              <div className="text-3xl sm:text-[2rem] font-bold text-white tracking-tight">
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-gray-400 leading-snug">
                {stat.label}
              </div>
              <div className="mx-auto mt-4 h-px w-8 bg-[var(--brand-primary)]/40" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
