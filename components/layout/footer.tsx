"use client";

import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";

const footerGroups = [
  {
    heading: "Explore",
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Solutions", href: "#solutions" },
      { label: "Featured projects", href: "#work" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Our approach", href: "#about" },
      { label: "How we deliver", href: "#work" },
      { label: "Quality commitment", href: "#testimonials-heading" },
      { label: "Talk to QPID", href: "#contact" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  const reduced = useReducedMotion();

  return (
    <motion.footer initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ duration: .65, ease: [0.22, 1, 0.36, 1] }} className="relative isolate overflow-hidden bg-navy text-white" aria-label="Site footer">
      <Image
        src="/images/qpid-hero-infrastructure.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[65%_center] opacity-50"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_26_61_/_0.88)_0%,rgb(7_26_61_/_0.83)_38%,rgb(4_12_31_/_0.97)_100%)]" />
      <div className="noise pointer-events-none absolute inset-0 opacity-20" />

      <div className="container-site relative z-10 py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_.7fr_.7fr] lg:gap-8">
          <address className="not-italic">
            <a href="#top" className="brand-wordmark brand-wordmark--footer" aria-label="QPD Solutions home">
              <Image src="/brand/qpd-logo.png" alt="QPD Solutions" fill sizes="176px" className="object-cover" />
            </a>
            <p className="eyebrow !text-blue-200">Connect</p>
            <div className="mt-6 space-y-3 text-sm font-medium leading-5 text-slate-100">
              <a href={`tel:${siteConfig.phone.replaceAll(" ", "")}`} className="footer-link flex w-fit max-w-full items-center gap-2"><Phone aria-hidden="true" size={15} className="shrink-0 text-blue-300" />{siteConfig.phone}</a>
              <a href={`mailto:${siteConfig.email}`} className="footer-link flex w-fit max-w-full items-center gap-2 break-all"><Mail aria-hidden="true" size={15} className="shrink-0 text-blue-300" />{siteConfig.email}</a>
            </div>
            <p className="mt-6 flex max-w-xs items-start gap-2 text-sm leading-6 text-slate-300"><MapPin aria-hidden="true" size={16} className="mt-1 shrink-0 text-blue-300" />{siteConfig.address}</p>
          </address>

          {footerGroups.map((group) => (
            <nav key={group.heading} aria-label={`${group.heading} links`}>
              <p className="eyebrow !text-blue-200">{group.heading}</p>
              <ul className="mt-6 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}><a href={link.href} className="footer-link text-sm font-medium text-slate-100">{link.label}</a></li>
                ))}
              </ul>
            </nav>
          ))}

        </div>

        <div className="relative pt-16 sm:pt-24">
          <div aria-hidden="true" className="mt-7 space-y-5 sm:space-y-7">
            <p className="footer-display text-[#f7f4ee]">BUILD</p>
            <p className="footer-display footer-display-outline">FORWARD.</p>
          </div>
          <a href="#contact" className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-white">
            Start a conversation
            <span className="grid size-11 place-items-center rounded-full border border-white/30 bg-white/5 transition duration-300 group-hover:scale-110 group-hover:border-blue-300 group-hover:bg-blue-400 group-hover:text-navy"><ArrowRight aria-hidden="true" size={17} /></span>
          </a>
        </div>

        <div className="flex flex-col gap-4 pt-14 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>(c) {year} QPID Solutions (Pty) Ltd. All rights reserved.</p>
          <p>Connecting people, businesses and technology</p>
        </div>
      </div>
    </motion.footer>
  );
}
