import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Solutions, TrustedBy, Work } from "@/components/sections/showcase";
import { Process, TechnologyStack } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { Statement } from "@/components/sections/statement";

export default function Home() {
  return <div className="page-shell"><Navbar/><main><Hero/><TrustedBy/><About/><Statement/><Services/><Solutions/><Work/><TechnologyStack/><Process/><Testimonials/><FAQ/><Contact/></main><Footer/></div>;
}
