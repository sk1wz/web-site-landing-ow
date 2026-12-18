import { EXPERIENCE } from "@/content/site";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-line bg-paper-soft py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionLabel index="02" title="Опыт и проекты" />

        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-6 md:mt-14">
          <Reveal as="h2" className="col-span-12 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.01em] lg:col-span-6">
            Опыт <span className="italic text-clay">и проекты</span>
          </Reveal>
          <Reveal as="p" delay={100} className="col-span-12 mt-1 max-w-md self-end text-[15px] leading-relaxed text-ink-soft md:text-base lg:col-span-5 lg:col-start-8">
            Отель в Китае, школа, модельный контракт, съёмки рекламы и клипов, выставки и проекты 2026 года —
            коротко о том, где я работала и снималась.
          </Reveal>
        </div>

        <ol className="mt-14 border-b border-line md:mt-20">
          {EXPERIENCE.map((item) => (
            <Reveal as="li" key={`${item.year}-${item.title}`} className="group border-t border-line">
              <div className="grid grid-cols-12 gap-x-4 gap-y-2 py-7 transition-[padding] duration-500 md:gap-x-8 md:py-9 md:group-hover:pl-3">
                <div className="col-span-4 md:col-span-2">
                  <span className="font-display text-[1.7rem] font-light italic leading-none text-clay md:text-[2rem]">
                    {item.year}
                  </span>
                </div>

                <div className="col-span-12 md:col-span-7">
                  <h3 className="text-xl font-medium tracking-tight md:text-[1.45rem] md:leading-snug">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.place}</p>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{item.text}</p>
                </div>

                <div className="col-span-12 md:col-span-3 md:col-start-10 md:text-right">
                  <span className="inline-flex rounded-full border border-line px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                    {item.tag}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
