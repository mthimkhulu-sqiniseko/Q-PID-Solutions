import { KineticShapes } from "@/components/animations/kinetic-shapes";
import { Reveal } from "@/components/animations/reveal";

export function Statement() {
  return <section className="relative overflow-hidden bg-canvas py-[clamp(7rem,15vw,13rem)]"><KineticShapes className="opacity-80"/><div className="container-site relative z-10"><Reveal><p className="eyebrow text-center">The QPID point of view</p><h2 className="statement-display qpid-gradient-ink mx-auto mt-6 max-w-6xl text-center">We build digital foundations that make ambitious businesses <span className="statement-pill">ready</span> for what comes next.</h2></Reveal></div></section>;
}
