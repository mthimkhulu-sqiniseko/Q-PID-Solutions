"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const commitments = [
  { quote: "Your organisation deserves technology that is designed around the way it really works.", name: "Reliable by design", organisation: "A QPID quality commitment" },
  { quote: "The right support does more than fix issues—it gives your people confidence to keep moving.", name: "Support that stays close", organisation: "A QPID quality commitment" },
];

export function Testimonials() {
  const [active, setActive] = useState(0);
  const current = commitments[active];
  const change = (increment: number) => setActive((active + increment + commitments.length) % commitments.length);

  return <section className="section-pad bg-white" aria-labelledby="testimonials-heading"><div className="container-site grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><Reveal><SectionHeading id="testimonials-heading" eyebrow="Our commitment" title="Technology support should feel like a business advantage." description="That means quality workmanship, real customer care, dependable security, cost efficiency, scalability and documentation that keeps you in control."/></Reveal><Reveal delay={.1}><figure className="rounded-card bg-navy p-7 text-white sm:p-10"><div className="flex gap-1 text-yellow-300" role="img" aria-label="QPID quality commitment">{Array.from({ length: 5 }, (_, i) => <Star aria-hidden="true" key={i} size={16} fill="currentColor"/>)}</div><blockquote className="display-title mt-6 text-2xl leading-tight sm:text-3xl" aria-live="polite">{current.quote}</blockquote><figcaption className="mt-8 flex items-end justify-between"><div><p className="font-semibold">{current.name}</p><p className="mt-1 text-sm text-slate-300">{current.organisation}</p></div><div className="flex gap-2"><button type="button" aria-label="Previous commitment" onClick={() => change(-1)} className="grid size-9 place-items-center rounded-full border border-white/25 hover:bg-white/10"><ChevronLeft aria-hidden="true" size={16}/></button><button type="button" aria-label="Next commitment" onClick={() => change(1)} className="grid size-9 place-items-center rounded-full border border-white/25 hover:bg-white/10"><ChevronRight aria-hidden="true" size={16}/></button></div></figcaption></figure></Reveal></div></section>;
}
