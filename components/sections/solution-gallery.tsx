import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { solutionStories } from "@/data/site-content";

export function SolutionGallery() {
  return (
    <section className="section-pad overflow-hidden bg-white" aria-labelledby="solutions-gallery-title">
      <div className="container-site">
        <Reveal>
          <div className="mx-auto max-w-5xl text-center">
            <p className="eyebrow">Solutions in action</p>
            <h2 id="solutions-gallery-title" className="display-title mt-5 text-4xl sm:text-6xl lg:text-7xl">
              Technology that moves the whole business forward.
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              Designed as connected systems, not isolated services, so every investment creates more momentum for the work that comes next.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5" aria-label="QPID solution areas">
            {solutionStories.map((story) => (
              <li key={story.title} className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy shadow-card">
                <Image src={story.image} alt="" fill sizes="(min-width: 640px) 25vw, 50vw" className="image-zoom object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/5 to-transparent" />
                <span className="absolute bottom-4 left-4 text-xs font-semibold uppercase tracking-[.14em] text-white">{story.services.join(" / ")}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-20 space-y-10 lg:mt-28 lg:space-y-16">
          {solutionStories.map((story, index) => (
            <Reveal key={story.title} delay={index * 0.05}>
              <article className="group grid overflow-hidden rounded-card border border-slate-200 bg-canvas shadow-card lg:grid-cols-2">
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <figure className="relative aspect-[16/11] overflow-hidden bg-navy lg:h-full lg:aspect-auto">
                    <Image src={story.image} alt={story.alt} fill sizes="(min-width: 1024px) 38rem, 100vw" className="image-zoom object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-navy/60 via-navy/5 to-transparent" />
                    <figcaption className="absolute left-6 top-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.16em] text-white">
                      <span className="grid size-8 place-items-center rounded-full border border-white/35 bg-navy/50 backdrop-blur">{story.number}</span>
                      {story.eyebrow}
                    </figcaption>
                  </figure>
                </div>
                <div className="flex min-h-[28rem] flex-col justify-end p-7 sm:p-10 lg:p-12">
                  <p className="eyebrow">{story.eyebrow}</p>
                  <h3 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-navy sm:text-4xl lg:text-5xl">{story.title}</h3>
                  <p className="mt-5 max-w-xl text-base leading-7 text-muted">{story.description}</p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2" aria-label={`${story.title} outcomes`}>
                    {story.outcomes.map((outcome) => (
                      <li key={outcome} className="flex gap-2 text-sm leading-6 text-slate-700">
                        <Check aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-green-600" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className="link-underline mt-9 inline-flex w-fit items-center gap-2 text-sm font-semibold text-navy">
                    Design your solution
                    <ArrowUpRight aria-hidden="true" size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
