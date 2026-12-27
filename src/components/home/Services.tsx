"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  ClipboardCheck,
  FlaskConical,
  Thermometer,
  Bug,
  Droplets,
  GraduationCap,
  Package,
  Shield,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";

const services = [
  { key: "audit", href: "/audit", icon: ClipboardCheck, ctaKey: "learnMore" },
  { key: "fertilizer", href: "/fertilizer-recipe", icon: FlaskConical, ctaKey: "learnMore" },
  { key: "climate", href: "/climate-plan", icon: Thermometer, ctaKey: "learnMore" },
  { key: "pestDisease", href: "/pest-disease", icon: Bug, ctaKey: "learnMore" },
  { key: "irrigation", href: "/irrigation-plan", icon: Droplets, ctaKey: "learnMore" },
  { key: "training", href: "/training", icon: GraduationCap, ctaKey: "learnMore" },
  { key: "packages", href: "/packages", icon: Package, ctaKey: "viewPackages" },
  { key: "fullControl", href: "/full-control", icon: Shield, ctaKey: "learnMore" },
] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Services() {
  const t = useTranslations("home.services");
  const cta = useTranslations("common.cta");
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <div className="inline-block h-[3px] w-10 bg-[var(--brand-primary)] mb-4 rounded-full" />
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] max-w-xl leading-tight">
            {t("title")}
          </h2>
          <p className="mt-4 text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={prefersReduced ? undefined : container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border-light)]"
          style={{ border: "1px solid var(--border-light)" }}
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div key={service.key} variants={prefersReduced ? undefined : item}>
                <Link
                  href={service.href}
                  className="group flex flex-col h-full bg-white p-7 transition-colors duration-300 hover:bg-[var(--bg-light)]"
                >
                  {/* Icon */}
                  <div className="mb-5">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-[var(--brand-primary-bg)] text-[var(--brand-primary)] rounded-lg group-hover:bg-[var(--brand-primary)] group-hover:text-white transition-all duration-300">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-[var(--text-primary)] leading-snug mb-1">
                      {t(`${service.key}.name`)}
                    </h3>
                    <p className="text-xs font-medium text-[var(--brand-primary)] mb-3 opacity-70">
                      {t(`${service.key}.tagline`)}
                    </p>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                      {t(`${service.key}.description`)}
                    </p>
                  </div>

                  {/* Link */}
                  <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-[var(--brand-primary)]">
                    {cta(service.ctaKey)}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
