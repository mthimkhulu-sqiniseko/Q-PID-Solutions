import { cn } from "@/lib/utils";
export function SectionHeading({ eyebrow, title, description, inverse = false, className, id }: { eyebrow: string; title: string; description?: string; inverse?: boolean; className?: string; id?: string }) {
  return <div className={cn("max-w-2xl", className)}><p className="eyebrow">{eyebrow}</p><h2 id={id} className={cn("display-title mt-4 text-4xl font-semibold tracking-tight sm:text-5xl", inverse ? "qpid-gradient-text" : "qpid-gradient-ink")}>{title}</h2>{description && <p className={cn("mt-5 text-base leading-7 sm:text-lg", inverse ? "text-slate-300" : "text-muted")}>{description}</p>}</div>;
}
