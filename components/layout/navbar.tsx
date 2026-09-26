"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  return <motion.header initial={reduced ? false : { opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-x-0 top-0 z-50"><nav className="container-site mt-4 flex h-16 items-center justify-between rounded-2xl border border-navy/10 bg-white/85 px-4 text-navy shadow-lg shadow-navy/10 backdrop-blur-xl sm:px-5" aria-label="Main navigation">
    <Link href="#top" className="brand-wordmark shrink-0" aria-label="QPD Solutions home"><Image src="/brand/qpd-logo.png" alt="QPD Solutions" fill priority sizes="168px" className="object-cover" /></Link>
    <div className="hidden items-center gap-6 md:flex">{siteConfig.navigation.map((item) => <Link className="text-sm text-slate-600 transition hover:text-navy" href={item.href} key={item.href}>{item.label}</Link>)}<Button href="#contact" variant="primary">Start a conversation</Button></div>
    <button className="grid size-10 place-items-center rounded-lg md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-controls="mobile-navigation" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
  </nav><AnimatePresence>{open && <motion.div id="mobile-navigation" initial={reduced ? false : { opacity: 0, y: -10, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduced ? undefined : { opacity: 0, y: -8, scale: .98 }} transition={{ duration: .22, ease: "easeOut" }} className="container-site mt-2 rounded-2xl border border-navy/10 bg-white p-4 shadow-xl md:hidden"><div className="flex flex-col gap-1">{siteConfig.navigation.map((item) => <Link onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-slate-700 transition hover:bg-slate-100" href={item.href} key={item.href}>{item.label}</Link>)}<Link onClick={() => setOpen(false)} href="#contact" className="mt-2 rounded-2xl bg-signal px-5 py-3 text-center text-[.7rem] font-bold uppercase tracking-[.14em] text-white transition hover:bg-blue-500">Start a conversation</Link></div></motion.div>}</AnimatePresence></motion.header>;
}
