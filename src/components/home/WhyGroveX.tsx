"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const reasons = [
  { key: "experience" },
  { key: "network" },
  { key: "ownGreenhouse" },
  { key: "noBarrier" },
] as const;

export default function WhyGroveX() {
  const t = useTranslations("home.whyGrovex");
  const cta = useTranslations("common.cta");
  const positioning = useTranslations("home.positioning");
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-5 lg:gap-16">

          {/* Left column — editorial heading + intro */}
          <motion.div
            className="lg:col-span-3 mb-14 lg:mb-0"
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Large light heading — StarGrow editorial style */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[var(--text-primary)] leading-tight mb-8">
              {t("title")}
            </h2>

            {/* Bold intro paragraph — StarGrow's heavy lead paragraph */}
            <p className="text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-relaxed mb-6">
              {positioning("text")}
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-[var(--brand-primary)] hover:gap-3 transition-all duration-300"
            >
              {cta("learnMore")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Right column — additional points */}
          <motion.div
            className="lg:col-span-2"
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Star-like decorative element mirroring StarGrow's visual */}
            <div className="mb-8 h-px w-full bg-[#e0e0e0]" />

            <div className="space-y-6">
              {reasons.map((r) => (
                <div key={r.key} className="border-b border-[#f0f0f0] pb-6 last:border-b-0">
                  <h4 className="text-sm font-bold text-[var(--brand-primary)] uppercase tracking-wider mb-1.5">
                    {t(`${r.key}.title`)}
                  </h4>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {t(`${r.key}.text`)}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
