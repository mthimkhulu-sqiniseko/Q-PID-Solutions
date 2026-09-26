"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const reduced = useReducedMotion();
  const entry = (delay: number, y = 24) => ({
    initial: reduced ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: "easeOut" as const },
  });

  return (
    <section id="top" className="relative isolate flex min-h-screen items-end overflow-hidden bg-white pb-10 pt-28 text-navy sm:items-center sm:pb-0">
      <div className="hero-reference-media">
        <Image
          src="/images/qpid-hero-infrastructure.png"
          alt="Telecommunications infrastructure overlooking Johannesburg"
          priority
          fill
          sizes="(min-width: 1024px) 67vw, 100vw"
          className="hero-reference-image hero-reference-image--active object-cover object-[63%_center]"
        />
      </div>

      <div className="container-site relative z-10">
        <div className="max-w-4xl">
          <motion.p {...entry(0.05, 12)} className="eyebrow">
            ICT infrastructure &middot; connectivity &middot; South Africa
          </motion.p>
          <motion.h1 {...entry(0.12, 32)} className="precision-display mt-6 text-5xl sm:text-7xl lg:text-[7rem] xl:text-[8.5rem]">
            ENGINEER<br />
            <span className="qpid-gradient-ink">FOR WHAT&rsquo;S</span>
            <br />NEXT.
          </motion.h1>
          <motion.p {...entry(0.26, 20)} className="mt-8 max-w-xl text-base font-medium leading-7 text-slate-600 sm:text-lg">
            When your connectivity works, your whole organisation moves with more confidence. QPID delivers practical, scalable ICT solutions that keep South African businesses and communities connected to what matters.
          </motion.p>
          <motion.div {...entry(0.36, 18)} className="mt-9 flex flex-wrap gap-3">
            <Button href="#contact" variant="primary" size="lg" arrow>Get connected</Button>
            <Button href="#services" variant="ink" size="lg">See what we solve</Button>
          </motion.div>
        </div>

        <motion.div {...entry(0.47, 18)} className="mt-12 grid max-w-2xl grid-cols-3 border-t border-navy/15 sm:mt-16">
          <Stat value="Better connected" label="for work that keeps moving" />
          <Stat value="Locally grounded" label="for South African realities" />
          <Stat value="Built to grow" label="for what comes next" />
        </motion.div>
      </div>

      <a
        href="#about"
        className="group absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/30 bg-navy/90 px-2.5 py-2 text-xs font-bold text-white shadow-lg shadow-navy/25 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:bottom-5 sm:right-6"
        aria-label="Explore QPID"
      >
        <span className="grid size-8 place-items-center rounded-full border border-white/35 bg-white/10">
          <ArrowDown aria-hidden="true" size={14} className="transition-transform duration-300 group-hover:translate-y-0.5" />
        </span>
        <span className="pr-1">Explore QPID</span>
      </a>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="metric-panel border-r border-navy/15 p-4 first:pl-0 last:border-r-0 sm:p-5 sm:first:pl-0">
      <p className="text-2xl font-bold tracking-tighter sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{label}</p>
    </div>
  );
}
