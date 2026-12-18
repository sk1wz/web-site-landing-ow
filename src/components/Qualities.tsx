import { QUALITIES } from "@/content/site";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Qualities() {
  return (
    <section id="qualities" className="scroll-mt-24 border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionLabel index="05" title="Личные качества и навыки" />

        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-6 md:mt-14">
          <Reveal as="h2" className="col-span-12 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.01em] lg:col-span-6">
            Что я <span className="italic text-clay">приношу</span> в работу
          </Reveal>
          <Reveal as="p" delay={100} className="col-span-12 mt-1 max-w-md self-end text-[15px] leading-relaxed text-ink-soft md:text-base lg:col-span-5 lg:col-start-8">
            Навыки, которые остаются с вами и после съёмочного дня: организованность, дисциплина и спокойное
            отношение к новым задачам.
          </Reveal>
        </div>

        <ul className="mt-12 border-t border-line md:mt-16">
          {QUALITIES.map((quality, i) => (
            <Reveal as="li" key={quality.title} delay={i * 60} className="group border-b border-line">
              <div className="flex items-baseline gap-5 py-6 md:gap-10 md:py-7">
                <span className="shrink-0 text-[11px] uppercase tracking-[0.2em] text-clay md:w-10">
                  0{i + 1}
                </span>

                <div className="flex-1">
                  <h3 className="font-display text-[1.65rem] font-light leading-[1.1] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 md:text-[2.1rem]">
                    {quality.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-ink-soft md:text-[15px]">
                    {quality.note}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden text-2xl text-muted transition-all duration-500 group-hover:translate-x-1 group-hover:text-clay md:block"
                >
                  →
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
