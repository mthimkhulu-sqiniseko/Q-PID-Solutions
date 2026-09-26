"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CheckCircle2, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/animations/reveal";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  company: z.string().min(2, "Please enter your company."),
  message: z.string().min(20, "Please share a little more detail (20 characters minimum)."),
});

type ContactValues = z.infer<typeof contactSchema>;

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (values: ContactValues) => {
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      if (!response.ok) throw new Error();
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-pad bg-navy text-white" aria-labelledby="contact-heading">
      <div className="container-site grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal>
        <div>
          <p className="eyebrow !text-blue-200">Let’s get moving</p>
          <h2 id="contact-heading" className="display-title mt-4 text-4xl font-semibold sm:text-5xl">Make your technology work harder.</h2>
          <p className="mt-5 max-w-md leading-7 text-slate-300">Tell us what needs to work better. From connectivity and infrastructure planning to equipment, support and complete ICT projects, QPID is ready to help you move forward.</p>
          <div className="mt-10 space-y-4 text-sm text-slate-200">
            <p className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-white/10"><MapPin aria-hidden="true" size={17} /></span>{siteConfig.address}</p>
            <a href={`tel:${siteConfig.phone.replaceAll(" ", "")}`} className="footer-link flex w-fit items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-white/10"><Phone aria-hidden="true" size={17} /></span>{siteConfig.phone}</a>
            <a href={`mailto:${siteConfig.email}`} className="footer-link flex w-fit items-center gap-3 break-all"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10"><Mail aria-hidden="true" size={17} /></span>{siteConfig.email}</a>
            <a href={siteConfig.url} className="footer-link flex w-fit items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-white/10"><Globe2 aria-hidden="true" size={17} /></span>qpidsolutions.co.za</a>
          </div>
        </div>
        </Reveal>

        <Reveal delay={.1}><form onSubmit={handleSubmit(onSubmit)} className="rounded-card bg-white p-6 text-ink shadow-card sm:p-8" noValidate aria-label="Contact QPID Solutions">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="your-name" label="Your name" error={errors.name?.message}>
              <input id="your-name" {...register("name")} autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "your-name-error" : undefined} />
            </Field>
            <Field id="work-email" label="Work email" error={errors.email?.message}>
              <input id="work-email" {...register("email")} type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "work-email-error" : undefined} />
            </Field>
            <Field id="company" label="Company" error={errors.company?.message}>
              <input id="company" {...register("company")} autoComplete="organization" aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? "company-error" : undefined} />
            </Field>
            <div>
              <label className="mb-2 block text-sm font-medium" htmlFor="service">Primary interest</label>
              <select id="service" defaultValue="">
                <option value="" disabled>Select an area</option>
                <option>Internet, LTE or wireless connectivity</option>
                <option>Fibre, FTTH or GIS planning</option>
                <option>IT support or equipment</option>
                <option>VoIP, cybersecurity or ICT planning</option>
              </select>
            </div>
          </div>
          <Field id="how-can-we-help" label="What needs to work better?" error={errors.message?.message} className="mt-5">
            <textarea id="how-can-we-help" {...register("message")} rows={4} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "how-can-we-help-error" : undefined} />
          </Field>
          <button type="submit" disabled={status === "sending"} className="mt-6 inline-flex items-center justify-center rounded-full bg-signal px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-70">
            {status === "sending" ? "Sending..." : "Start my enquiry"}
          </button>
          <div className="mt-4" aria-live="polite">
            {status === "success" && <p className="flex items-center gap-2 text-sm text-growth"><CheckCircle2 aria-hidden="true" size={17} />Thank you—your enquiry is on its way to QPID.</p>}
            {status === "error" && <p className="text-sm text-red-600">We could not send that right now. Please try again shortly.</p>}
          </div>
          <p className="mt-4 text-xs text-muted">By sending this form, you agree that QPID Solutions may contact you about helping with your enquiry.</p>
        </form></Reveal>
      </div>
    </section>
  );
}

function Field({ id, label, error, children, className = "" }: { id: string; label: string; error?: string; children: React.ReactNode; className?: string }) {
  return <div className={className}><label className="mb-2 block text-sm font-medium" htmlFor={id}>{label}</label>{children}{error && <p id={`${id}-error`} className="mt-1 text-xs text-red-600" role="alert">{error}</p>}</div>;
}
