import { DIRECTIONS, LINKS, MODEL_CARD } from "@/content/site";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionLabel index="01" title="Обо мне" />

        <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-16 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-7">
            <Reveal as="h2" className="max-w-3xl font-display text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.01em]">
              Из Алтайского края — <span className="italic text-clay">на сцену</span>, в кадр и к людям.
            </Reveal>

            <div className="mt-10 grid max-w-2xl gap-6 text-[17px] leading-relaxed text-ink-soft md:text-lg">
              <Reveal as="p" delay={80}>
                Меня зовут Ольга, мне 30 лет. Я окончила Алтайский государственный университет, факультет
                искусств — очная форма обучения, 2014–2018.
              </Reveal>
              <Reveal as="p" delay={160}>
                В 2019 году работала в Китае, в отеле 5★: хостес и аниматор. Затем — школа, где я преподавала
                технологию, модельный контракт и съёмки: реклама, клипы, работа в кадре.
              </Reveal>
              <Reveal as="p" delay={240}>
                Сейчас снимаюсь и выступаю на выставках и форумах, в том числе в проектах «Движения первых».
                Люблю спорт, дисциплину и новые задачи — и открыта к сотрудничеству.
              </Reveal>
            </div>

            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2">
              {DIRECTIONS.map((direction, i) => (
                <Reveal
                  key={direction.title}
                  delay={i * 70}
                  className="group bg-paper-soft p-6 transition-colors duration-500 hover:bg-white md:p-8"
                >
                  <span className="text-[11px] uppercase tracking-[0.2em] text-clay">{direction.no}</span>
                  <h3 className="mt-4 font-display text-[1.9rem] font-light leading-none">{direction.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{direction.text}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Модельная карта */}
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <Reveal delay={120} className="lg:sticky lg:top-28">
              <div className="rounded-2xl border border-line bg-paper-soft p-7 md:p-8">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-muted">
                  <span>Model card</span>
                  <span>2026</span>
                </div>

                <dl className="mt-6">
                  {MODEL_CARD.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-5 border-b border-dashed border-line py-3 last:border-0"
                    >
                      <dt className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-muted">{row.label}</dt>
                      <dd className="text-right text-[15px] leading-snug">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <a
                  href={LINKS.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline mt-7 w-full text-[11px]!"
                >
                  Портфолио на Яндекс Диске <span className="btn-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
