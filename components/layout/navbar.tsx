"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50"><nav className="container-site mt-4 flex h-16 items-center justify-between rounded-2xl border border-white/15 bg-navy/70 px-4 text-white shadow-lg shadow-navy/15 backdrop-blur-xl sm:px-5" aria-label="Main navigation">
    <Link href="#top" className="flex items-center gap-2 font-semibold tracking-tight" aria-label="QPID Solutions home"><span className="grid size-8 place-items-center rounded-lg bg-growth text-sm font-bold">Q</span><span>QPID <span className="font-normal text-blue-200">Solutions</span></span></Link>
    <div className="hidden items-center gap-6 md:flex">{siteConfig.navigation.map((item) => <Link className="text-sm text-slate-200 transition hover:text-white" href={item.href} key={item.href}>{item.label}</Link>)}<Button href="#contact" variant="light">Start a conversation</Button></div>
    <button className="grid size-10 place-items-center rounded-lg md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
  </nav>{open && <div className="container-site mt-2 rounded-2xl border border-white/10 bg-navy p-4 shadow-xl md:hidden"><div className="flex flex-col gap-1">{siteConfig.navigation.map((item) => <Link onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-slate-100 hover:bg-white/10" href={item.href} key={item.href}>{item.label}</Link>)}<Button href="#contact" className="mt-2" variant="primary">Start a conversation</Button></div></div>}</header>;
}
