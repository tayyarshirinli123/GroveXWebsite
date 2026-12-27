"use client";

import { useTranslations } from "next-intl";
import { Award, Globe, Building2, Languages } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const reasons = [
  { key: "experience", icon: Award },
  { key: "network", icon: Globe },
  { key: "ownGreenhouse", icon: Building2 },
  { key: "noBarrier", icon: Languages },
] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function WhyGroveX() {
  const t = useTranslations("home.whyGrovex");
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-white border-t border-[var(--border-light)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-start">
          {/* Left: heading */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12 lg:mb-0"
          >
            <div className="inline-block h-[3px] w-10 bg-[var(--brand-primary)] mb-4 rounded-full" />
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-tight">
              {t("title")}
            </h2>
            </motion.div>

          {/* Right: reasons */}
          <motion.div
            variants={prefersReduced ? undefined : container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-8"
          >
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <motion.div key={reason.key} variants={prefersReduced ? undefined : item}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg bg-[var(--brand-primary-bg)] text-[var(--brand-primary)]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">
                        {t(`${reason.key}.title`)}
                      </h3>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                        {t(`${reason.key}.text`)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
