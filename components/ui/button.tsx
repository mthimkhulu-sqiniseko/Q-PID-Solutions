import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-[.7rem] font-bold uppercase tracking-[.14em] transition duration-300 hover:-translate-y-0.5 hover:scale-[1.025] active:translate-y-0 active:scale-[.98] focus-visible:outline-none", {
  variants: { variant: { primary: "bg-signal text-white hover:bg-blue-500", light: "bg-white text-navy hover:bg-blue-50", outline: "border border-white/35 text-white hover:bg-white/10", ink: "bg-navy text-white hover:bg-navy-2" }, size: { default: "px-5 py-3", lg: "px-6 py-3.5" } },
  defaultVariants: { variant: "primary", size: "default" },
});
type ButtonProps = VariantProps<typeof buttonVariants> & { href: string; children: React.ReactNode; className?: string; arrow?: boolean };
export function Button({ href, children, className, variant, size, arrow = false }: ButtonProps) {
  return <a href={href} className={cn(buttonVariants({ variant, size }), className)}>{children}{arrow && <ArrowUpRight size={16} aria-hidden />}</a>;
}
