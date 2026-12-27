"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const services = [
  { key: "audit",        href: "/audit" },
  { key: "fertilizer",  href: "/fertilizer-recipe" },
  { key: "climate",     href: "/climate-plan" },
  { key: "pestDisease", href: "/pest-disease" },
  { key: "irrigation",  href: "/irrigation-plan" },
  { key: "training",    href: "/training" },
  { key: "packages",    href: "/packages" },
  { key: "fullControl", href: "/full-control" },
] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Services() {
  const t  = useTranslations("home.services");
  const cta = useTranslations("common.cta");
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative z-10 -mt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={prefersReduced ? undefined : container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white"
          style={{ boxShadow: "0 2px 40px rgba(0,0,0,0.12)" }}
        >
          {services.map((service, index) => (
            <motion.div key={service.key} variants={prefersReduced ? undefined : item}>
              <Link
                href={service.href}
                className="group flex flex-col h-full bg-white border-r border-b border-[#e4e4e4] hover:bg-[#fafafa] transition-colors duration-300"
                style={{ borderRight: (index + 1) % 4 === 0 ? "none" : undefined }}
              >
                {/* Top — service name, two-tier StarGrow style */}
                <div className="px-7 pt-7 pb-5">
                  {/* Small label — sentence case, NOT uppercase */}
                  <p className="text-sm font-bold text-[var(--brand-primary)] mb-2 leading-snug">
                    {t(`${service.key}.tagline`)}
                  </p>
                  {/* Large light service name — the dominant visual element */}
                  <h3 className="text-[1.9rem] leading-tight font-light text-[#333]">
                    {t(`${service.key}.name`)}
                  </h3>
                </div>

                <div className="mx-7 h-px bg-[#e4e4e4]" />

                {/* Bottom — description + link */}
                <div className="flex flex-col flex-1 px-7 pt-5 pb-7">
                  <p className="text-[0.95rem] text-[#666] leading-relaxed flex-1">
                    {t(`${service.key}.description`)}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[var(--brand-primary)] group-hover:gap-3 transition-all duration-300">
                    {cta("learnMore")}
                    <ArrowRight className="h-3.5 w-3.5" />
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
