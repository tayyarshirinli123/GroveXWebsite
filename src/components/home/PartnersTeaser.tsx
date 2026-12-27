"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function PartnersTeaser() {
  const t = useTranslations("home.partnersTeaser");
  const cta = useTranslations("common.cta");
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-16 sm:py-20 border-t border-[var(--border-light)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
        >
          <div>
            <h2 className="text-xl font-bold text-[var(--text-primary)] mb-1">
              {t("title")}
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              {t("names")}
            </p>
          </div>
          <Link
            href="/partners"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)] hover:gap-3 transition-all duration-300 whitespace-nowrap"
          >
            {cta("aboutPartners")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
