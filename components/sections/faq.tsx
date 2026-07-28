"use client";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { faqs } from "@/data/site-content";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
export function FAQ() { const [open, setOpen] = useState(0); return <section className="section-pad bg-canvas"><div className="container-site grid gap-10 lg:grid-cols-[.75fr_1.25fr]"><Reveal><SectionHeading eyebrow="Questions, answered" title="A straightforward start." description="A few useful answers before we speak."/></Reveal><div>{faqs.map(([question, answer], index) => <Reveal key={question} delay={index * .05}><div className="border-b"><h3><button onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index} className="flex w-full items-center justify-between gap-6 py-5 text-left font-semibold"><span>{question}</span>{open === index ? <Minus size={18} className="shrink-0 text-signal"/> : <Plus size={18} className="shrink-0"/>}</button></h3>{open === index && <p className="-mt-1 max-w-2xl pb-5 text-sm leading-6 text-muted">{answer}</p>}</div></Reveal>)}</div></div></section>; }
