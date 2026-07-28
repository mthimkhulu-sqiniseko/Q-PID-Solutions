import { Bot, Cloud, Code2, Headphones, Network, PhoneCall, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";

export type Service = { title: string; description: string; icon: LucideIcon; tag: string };

export const services: Service[] = [
  { title: "Networking", description: "Resilient connectivity that turns every branch, device and person into a reliable part of one operating environment.", icon: Network, tag: "Connected foundations" },
  { title: "Software development", description: "Purpose-built applications and integrations that remove distance between an operational problem and a better decision.", icon: Code2, tag: "Digital products" },
  { title: "Cloud solutions", description: "Secure cloud environments that give teams room to scale while keeping cost, control and continuity in view.", icon: Cloud, tag: "Scalable platforms" },
  { title: "Cybersecurity", description: "Practical cyber resilience that protects identity, infrastructure and trust without getting in the way of progress.", icon: ShieldCheck, tag: "Confidence by design" },
  { title: "Managed IT", description: "Proactive, accountable support that keeps your organisation moving and turns technology into a managed advantage.", icon: Headphones, tag: "Always on" },
  { title: "Voice solutions", description: "Modern business communication that makes every client interaction clearer, faster and easier to manage.", icon: PhoneCall, tag: "Better conversations" },
  { title: "Business automation", description: "Intelligent workflows that reduce repetition and make the work people do every day visibly more valuable.", icon: Bot, tag: "Work without friction" },
  { title: "ICT consulting", description: "Straight-talking technology direction that connects investment decisions to the outcomes your business needs next.", icon: Workflow, tag: "Clarity to act" },
];

export const projects = [
  { category: "Enterprise connectivity", title: "A connected campus built to keep moving", impact: "99.99% target availability across a multi-site operation.", technologies: ["SD-WAN", "Secure Wi-Fi", "Monitoring"], image: "/images/project-network-operations.png", alt: "Secure network operations infrastructure" },
  { category: "Operations automation", title: "One source of truth for field service", impact: "Reduced handoff time and created real-time visibility for leadership.", technologies: ["Workflow", "Mobile", "Integrations"], image: "/images/qpid-hero-infrastructure.png", alt: "Digital infrastructure overlooking Johannesburg" },
  { category: "Cloud modernisation", title: "A secure foundation for growth", impact: "A scalable cloud landing zone with governance from day one.", technologies: ["Cloud", "IAM", "Backups"], image: "/images/project-network-operations.png", alt: "Cloud-ready network operations infrastructure" },
];

export const process = ["Discover", "Plan", "Architect", "Build", "Validate", "Launch", "Support"];

export const faqs = [
  ["What types of businesses do you work with?", "We partner with growing and established organisations that need dependable technology, from an individual strategic engagement to a long-term managed relationship."],
  ["Can QPID support existing infrastructure?", "Yes. We assess what is in place, document risks and opportunities, then create a practical roadmap that protects today’s investment while preparing for what is next."],
  ["How do you approach cybersecurity?", "Security is embedded from discovery onward: identity, network controls, resilience, monitoring and staff awareness are designed together—not bolted on later."],
  ["Do you provide ongoing support?", "Yes. Our support model is designed around accountable ownership, proactive monitoring and a clear escalation path for your team."],
];
