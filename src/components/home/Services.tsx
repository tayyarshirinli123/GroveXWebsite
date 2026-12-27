"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const services = [
  { key: "audit",       href: "/audit",            ctaKey: "learnMore" },
  { key: "fertilizer", href: "/fertilizer-recipe", ctaKey: "learnMore" },
  { key: "climate",    href: "/climate-plan",       ctaKey: "learnMore" },
  { key: "pestDisease",href: "/pest-disease",       ctaKey: "learnMore" },
  { key: "irrigation", href: "/irrigation-plan",    ctaKey: "learnMore" },
  { key: "training",   href: "/training",           ctaKey: "learnMore" },
  { key: "packages",   href: "/packages",           ctaKey: "viewPackages" },
  { key: "fullControl",href: "/full-control",       ctaKey: "learnMore" },
] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Services() {
  const t = useTranslations("home.services");
  const cta = useTranslations("common.cta");
  const prefersReduced = useReducedMotion();

  return (
    /*
     * Negative margin pulls the grid up over the hero — the StarGrow signature.
     * z-10 keeps cards above the video overlay.
     */
    <section className="relative z-10 -mt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 4-column grid, 2 rows = 8 services */}
        <motion.div
          variants={prefersReduced ? undefined : container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ boxShadow: "0 4px 32px rgba(0,0,0,0.10)" }}
        >
          {services.map((service, index) => (
            <motion.div key={service.key} variants={prefersReduced ? undefined : item}>
              <Link
                href={service.href}
                className="group flex flex-col h-full bg-white border-r border-b border-[#e0e0e0] last:border-r-0 transition-colors duration-300 hover:bg-[#faf8f8]"
                style={{
                  /* Remove right border on the 4th column */
                  borderRight: (index + 1) % 4 === 0 ? "none" : undefined,
                }}
              >
                {/* Upper card zone — StarGrow two-tier heading */}
                <div className="px-6 pt-6 pb-4">
                  {/* Category label — small bold burgundy */}
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--brand-primary)] mb-2">
                    {t(`${service.key}.tagline`)}
                  </p>
                  {/* Service name — large, light weight */}
                  <h3 className="text-2xl sm:text-3xl font-light text-[#444] leading-tight">
                    {t(`${service.key}.name`)}
                  </h3>
                </div>

                {/* Divider */}
                <div className="mx-6 h-px bg-[#e0e0e0]" />

                {/* Lower card zone — description + link */}
                <div className="flex flex-col flex-1 px-6 pt-5 pb-6">
                  <p className="text-sm text-[#666] leading-relaxed flex-1">
                    {t(`${service.key}.description`)}
                  </p>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)] group-hover:gap-2.5 transition-all duration-300">
                    {cta(service.ctaKey)}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
