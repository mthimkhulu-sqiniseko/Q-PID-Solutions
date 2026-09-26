import { Reveal } from "@/components/animations/reveal";

export function Statement() {
  return <section className="relative overflow-hidden bg-canvas py-[clamp(7rem,15vw,13rem)]"><div className="grid-backdrop absolute inset-0 opacity-[.035]"/><div className="container-site relative z-10"><Reveal><p className="eyebrow text-center">The QPID point of view</p><h2 className="statement-display qpid-gradient-ink mx-auto mt-6 max-w-6xl text-center">Better technology does more than connect devices. It helps people, businesses and communities <span className="statement-pill">move</span> forward.</h2></Reveal></div></section>;
}
