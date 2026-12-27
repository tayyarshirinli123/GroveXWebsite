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
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-x divide-white/10"
        >
          {stats.map((stat, i) => (
            <motion.div key={i} variants={prefersReduced ? undefined : item} className="text-center px-6 py-10">
              <div className="text-3xl sm:text-4xl font-light text-white">
                {stat.value}
              </div>
              <div className="mt-2 text-xs text-white/40 uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
