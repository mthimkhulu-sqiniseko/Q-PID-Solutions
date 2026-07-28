"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const reduced = useReducedMotion();
  const entry = (delay: number, y = 24) => ({ initial: reduced ? false : { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: .8, delay, ease: "easeOut" as const } });
  return <section id="top" className="relative isolate flex min-h-screen items-end overflow-hidden bg-white pb-10 pt-28 text-navy sm:items-center sm:pb-0"><div className="hero-reference-media"><Image src="/images/qpid-hero-infrastructure.png" alt="Telecommunications infrastructure overlooking Johannesburg" priority fill sizes="(min-width: 1024px) 67vw, 100vw" className="hero-reference-image hero-reference-image--active object-cover object-[63%_center]"/></div><div className="container-site relative z-10"><div className="max-w-4xl"><motion.p {...entry(.05, 12)} className="eyebrow">Technology engineering · South Africa</motion.p><motion.h1 {...entry(.12, 32)} className="precision-display mt-6 text-5xl sm:text-7xl lg:text-[7rem] xl:text-[8.5rem]">ENGINEER<br/><span className="qpid-gradient-ink">FOR WHAT’S</span><br/>NEXT.</motion.h1><motion.p {...entry(.26, 20)} className="mt-8 max-w-xl text-base font-medium leading-7 text-slate-600 sm:text-lg">Secure, intelligent digital infrastructure that gives ambitious South African businesses the confidence to modernise and grow.</motion.p><motion.div {...entry(.36, 18)} className="mt-9 flex flex-wrap gap-3"><Button href="#contact" variant="primary" size="lg" arrow>Talk to an engineer</Button><Button href="#services" variant="ink" size="lg">Explore our expertise</Button></motion.div></div><motion.div {...entry(.47, 18)} className="mt-12 grid max-w-2xl grid-cols-3 border-t border-navy/15 sm:mt-16"><Stat value="24/7" label="Infrastructure support"/><Stat value="100%" label="Built for your business"/><Stat value="ZA" label="Proudly local expertise"/></motion.div></div><a href="#about" className="absolute bottom-5 right-6 z-10 hidden items-center gap-2 text-xs font-semibold text-navy/70 sm:flex" aria-label="Scroll to introduction"><span className="grid size-8 place-items-center rounded-full border border-navy/20"><ArrowDown size={14}/></span>Scroll to explore</a></section>;
}

function Stat({ value, label }: { value: string; label: string }) { return <div className="metric-panel border-r border-navy/15 p-4 first:pl-0 last:border-r-0 sm:p-5 sm:first:pl-0"><p className="text-2xl font-bold tracking-tighter sm:text-3xl">{value}</p><p className="mt-1 text-xs text-slate-500">{label}</p></div>; }
