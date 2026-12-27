"use client";

import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

export default function Positioning() {
  const t = useTranslations("home.positioning");
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-16 sm:py-20 bg-[var(--bg-light)] border-t border-[var(--border-light)] border-b">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed"
        >
          {t("text")}
        </motion.p>
      </div>
    </section>
  );
}
