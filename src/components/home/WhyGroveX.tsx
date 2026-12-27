"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const reasons = ["experience", "network", "ownGreenhouse", "noBarrier"] as const;

export default function WhyGroveX() {
  const t           = useTranslations("home.whyGrovex");
  const positioning = useTranslations("home.positioning");
  const cta         = useTranslations("common.cta");
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Large editorial heading — like StarGrow's h2 */}
        <motion.h2
          className="text-[2.4rem] sm:text-[3.2rem] lg:text-[3.8rem] font-light text-[#222] leading-tight mb-10 max-w-3xl"
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {t("title")}
        </motion.h2>

        <div className="lg:grid lg:grid-cols-5 lg:gap-20">

          {/* Left — bold lead paragraph + link */}
          <motion.div
            className="lg:col-span-3 mb-16 lg:mb-0"
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[1.1rem] font-bold text-[#222] leading-relaxed mb-8">
              {positioning("text")}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-[0.95rem] font-bold text-[var(--brand-primary)] hover:gap-3 transition-all duration-300"
            >
              {cta("learnMore")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Right — four reasons as simple text rows */}
          <motion.div
            className="lg:col-span-2"
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="border-t border-[#e0e0e0]">
              {reasons.map((key) => (
                <div key={key} className="border-b border-[#e0e0e0] py-5">
                  <p className="text-[0.78rem] font-bold text-[var(--brand-primary)] mb-1">
                    {t(`${key}.title`)}
                  </p>
                  <p className="text-[0.95rem] text-[#555] leading-relaxed">
                    {t(`${key}.text`)}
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
