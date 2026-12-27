"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  const t = useTranslations("home.finalCta");
  const cta = useTranslations("common.cta");
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-[var(--brand-primary)]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5 font-[family-name:var(--font-playfair)]">
            {t("title")}
          </h2>
          <p className="text-base text-white/70 leading-relaxed mb-9">
            {t("text")}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-[var(--brand-primary)] bg-white hover:bg-gray-50 rounded-lg transition-colors duration-200"
          >
            {cta("getConsultation")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
