"use client";

import { motion, useReducedMotion } from "framer-motion";

export function KineticShapes({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const reduced = useReducedMotion();
  const movement = (values: number[], duration: number, delay = 0) => reduced ? undefined : ({ y: values, rotate: values.map((value) => value / 4) });
  const shapes = [
    { className: "kinetic-orb kinetic-orb--large", animation: movement([-22, 24, -22], 12), duration: 12 },
    { className: "kinetic-pill kinetic-pill--wide", animation: movement([16, -24, 16], 15, 1), duration: 15, delay: 1 },
    { className: "kinetic-orb kinetic-orb--medium", animation: movement([22, -18, 22], 10, .5), duration: 10, delay: .5 },
    { className: "kinetic-blob", animation: movement([-14, 28, -14], 14, 2), duration: 14, delay: 2 },
    { className: "kinetic-dot", animation: movement([8, -18, 8], 6), duration: 6 },
    { className: "kinetic-pill kinetic-pill--small", animation: movement([14, -10, 14], 8, 1), duration: 8, delay: 1 },
  ];
  return <div aria-hidden className={`kinetic-field kinetic-field--${tone} ${className}`}>{shapes.map((shape, index) => <motion.span key={shape.className} className={`${shape.className} kinetic-item-${index + 1}`} animate={shape.animation} transition={{ duration: shape.duration, delay: shape.delay, repeat: Infinity, ease: "easeInOut" }} />)}</div>;
}
