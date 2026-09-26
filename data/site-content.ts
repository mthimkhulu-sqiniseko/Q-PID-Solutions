import { Bot, Cloud, Code2, Headphones, Megaphone, Network, PhoneCall, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";

export type Service = { title: string; description: string; icon: LucideIcon; tag: string };

export const services: Service[] = [
  { title: "Internet & LTE connectivity", description: "Keep your people, customers and operations online with business internet, LTE, Wi-Fi, hotspots, rural connectivity and monitoring shaped around your environment.", icon: Network, tag: "Keep moving" },
  { title: "Fibre & FTTH planning", description: "Turn fibre ambition into a buildable plan—routes, ODN design, cabinets, splitters, BOQs, GIS mapping and documentation that make the next step clear.", icon: Code2, tag: "Plan with confidence" },
  { title: "Wireless networking", description: "Reach beyond the cable. We design point-to-point links, public and business Wi-Fi, hotspots, bridges and optimised wireless coverage for the places that matter.", icon: Cloud, tag: "Extend your reach" },
  { title: "IT support & technical services", description: "When technology slows your day down, QPID helps you get moving again with repairs, troubleshooting, maintenance and responsive remote or on-site support.", icon: Headphones, tag: "Support that stays close" },
  { title: "Hardware & network equipment", description: "Get the right technology, properly configured—from routers, switches and access points to computers, UPS systems and structured cabling—without the guesswork.", icon: Workflow, tag: "Ready to perform" },
  { title: "VoIP & business communication", description: "Make every conversation easier to manage with VoIP, IP phones, business telephone systems, SIP services and communications infrastructure built for modern work.", icon: PhoneCall, tag: "Make every call count" },
  { title: "Cybersecurity & backup planning", description: "Protect the systems your organisation depends on with practical security assessments, firewall and secure Wi-Fi guidance, access control, backup planning and awareness.", icon: ShieldCheck, tag: "Protect what matters" },
  { title: "ICT infrastructure planning", description: "Start with a smarter blueprint. From assessments and network design to equipment selection, BOQs and deployment planning, we turn technical decisions into clear action.", icon: Bot, tag: "Make the next move clear" },
  { title: "Branding, advertising & digital marketing", description: "Turn attention into opportunity with a clear brand, compelling advertising and digital marketing that helps the right people discover, trust and choose your business.", icon: Megaphone, tag: "Grow your reach" },
];

export const projects = [
  { category: "End-to-end delivery", title: "From “we need help” to a solution that works", impact: "Bring QPID in at the start and move forward with one clear path: requirements, assessment, design, supply, installation, testing, documentation and ongoing support.", technologies: ["Assessment", "Design", "Deployment", "Support"], image: "/images/project-network-operations.png", alt: "Secure network operations infrastructure" },
  { category: "Fibre & network planning", title: "Build the network growth deserves", impact: "Make confident infrastructure decisions with fibre routes, coverage, ODN, cabinet and splitter planning, GIS mapping and BOQs designed for scale and maintainability.", technologies: ["FTTH", "GIS mapping", "ODN", "BOQs"], image: "/images/qpid-hero-infrastructure.png", alt: "Digital infrastructure overlooking Johannesburg" },
  { category: "Integrated ICT solutions", title: "One partner. Less complexity. More momentum.", impact: "Connectivity, networking, IT support, equipment and planning come together around your operational priorities and budget—not a one-size-fits-all product list.", technologies: ["Connectivity", "Equipment", "Support", "Planning"], image: "/images/project-network-operations.png", alt: "Network operations infrastructure" },
];

export const solutionStories = [
  {
    number: "01",
    eyebrow: "Connected operations",
    title: "Internet, LTE & wireless networking",
    description: "From a busy office to a growing community, the right connection changes what is possible. QPID brings LTE, wireless links, Wi-Fi, hotspots and practical planning together to keep people online and opportunities open.",
    outcomes: ["Business, guest and public Wi-Fi built around the way people connect", "Monitoring and optimisation that helps keep access dependable"],
    services: ["Connectivity", "Wireless"],
    image: "/images/solution-networking-voice.png",
    alt: "Blue network cables connected to enterprise infrastructure with a business headset",
  },
  {
    number: "02",
    eyebrow: "Network foundations",
    title: "Fibre, FTTH & GIS planning",
    description: "Great fibre networks begin long before the first cable is installed. QPID turns routes, coverage, properties, ODN, cabinets, splitters and budgets into a practical deployment blueprint.",
    outcomes: ["A clear view of the network you are planning to build", "Infrastructure designed to grow without losing control"],
    services: ["Fibre planning", "GIS"],
    image: "/images/solution-cloud-managed-it.png",
    alt: "Cloud infrastructure visualisation beside enterprise servers and a laptop",
  },
  {
    number: "03",
    eyebrow: "Secure, supported systems",
    title: "IT support, equipment & cybersecurity",
    description: "Technology should help your team perform, not create another queue of problems. QPID combines equipment, support, secure Wi-Fi, firewall guidance and backup planning to keep essentials working hard for you.",
    outcomes: ["Practical help delivered remotely or on site when you need it", "Security and continuity measures built around everyday operations"],
    services: ["IT support", "Security"],
    image: "/images/solution-cybersecurity-consulting.png",
    alt: "Cybersecurity shield visual reflected in a secure server environment",
  },
  {
    number: "04",
    eyebrow: "Clear implementation",
    title: "VoIP & ICT project delivery",
    description: "Clearer communication starts with the right foundations. From IP phones and VoIP to technical design, equipment selection and deployment, QPID makes complex projects feel manageable from day one.",
    outcomes: ["Business communication systems that support better service", "A documented delivery path from first assessment to support"],
    services: ["VoIP", "ICT planning"],
    image: "/images/solution-software-automation.png",
    alt: "Workflow planning visual on a modern technical workstation",
  },
];

export const targetMarkets = [
  { title: "Businesses & SMEs", description: "Give small and medium businesses, corporate offices, retailers and professional services the technology to serve, sell and scale with confidence." },
  { title: "Education", description: "Help schools, training centres, internet cafés, labs and learning institutions keep access to knowledge open and dependable." },
  { title: "Public sector", description: "Support municipalities, government departments, public facilities and community projects with practical infrastructure that serves people better." },
  { title: "Telecommunications", description: "Give ISPs, wireless operators, fibre contractors and infrastructure companies the planning and technical support to deliver with precision." },
  { title: "Residential & community", description: "Bring better connectivity to homes, residential developments, rural communities and community Wi-Fi projects where it can make the biggest difference." },
  { title: "Branding & digital marketing", description: "Help your business stand out with brand-building, advertising and digital marketing designed to reach the people who matter most." },
];

export const process = ["Requirements analysis", "Site assessment", "Technical design", "Bill of quantities", "Deployment", "Testing", "Documentation", "Support"];

export const faqs = [
  ["What business challenge can QPID help solve?", "Whether you need better internet and LTE connectivity, fibre or FTTH planning, wireless networking, IT support and repairs, network equipment, VoIP, cybersecurity, GIS planning or a complete ICT project, we help turn technology friction into forward progress."],
  ["Who does QPID serve?", "We help businesses and SMEs, schools and training centres, public-sector organisations, ISPs and infrastructure companies, homes, residential developments, rural communities and community Wi-Fi projects make more of what connectivity can unlock."],
  ["What happens once we start a project?", "You get a clear, practical path through requirements analysis, site assessment, technical design, a bill of quantities, deployment, testing, documentation and support—so the technical, operational and budget picture stays visible at every stage."],
  ["Where is QPID headed?", "QPID is expanding its fibre deployment, ISP and connectivity, LTE reseller, community and managed Wi-Fi, VoIP, cybersecurity, cloud, network-monitoring, ICT and government-project, telecommunications-infrastructure and smart-community capabilities. We welcome strategic partnerships and joint ventures with internet cafés, ISPs, telecommunications companies, fibre contractors, hardware and software suppliers, construction and electrical contractors, IT companies, government contractors, community organisations and property developers."],
];
