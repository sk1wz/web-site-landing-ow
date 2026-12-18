import { CONTACTS, LINKS } from "@/content/site";
import ContactRow from "./ContactRow";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-line bg-paper-soft py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionLabel index="06" title="Контакты" />

        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-16 lg:gap-x-10">
          <div className="col-span-12 lg:col-span-5">
            <Reveal as="h2" className="font-display text-[clamp(2.9rem,6.4vw,5.8rem)] font-light leading-[0.95] tracking-[-0.02em]">
              Готова к <span className="italic text-clay">сотрудничеству</span>
            </Reveal>

            <Reveal as="p" delay={100} className="mt-8 max-w-md text-[17px] leading-relaxed text-ink-soft md:text-lg">
              Съёмки, реклама, клипы, мероприятия, кастинги и проекты. Напишите или позвоните — отвечу и подскажу,
              что подойдёт для вашей задачи.
            </Reveal>

            <Reveal delay={180} className="mt-9 flex flex-wrap items-center gap-3">
              <a href={CONTACTS.phoneHref} className="btn-dark">
                Позвонить
              </a>
              <a
                href={LINKS.visitka}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Визитка 2026 · PDF <span className="btn-arrow" aria-hidden="true">↗</span>
              </a>
            </Reveal>

            <Reveal as="p" delay={240} className="mt-8 text-[13px] text-muted">
              Открыта к съёмкам, мероприятиям и долгосрочному сотрудничеству.
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Reveal delay={80}>
              <ul className="border-t border-line">
                <ContactRow
                  label="Телефон"
                  value={CONTACTS.phoneDisplay}
                  href={CONTACTS.phoneHref}
                  note="Звонок или сообщение"
                  copy={CONTACTS.phoneDisplay}
                />
                <ContactRow
                  label="Telegram"
                  value={CONTACTS.telegramDisplay}
                  href={CONTACTS.telegramHref}
                  note={CONTACTS.telegramNote}
                  external
                />
                <ContactRow
                  label="Почта"
                  value={CONTACTS.email}
                  href={CONTACTS.emailHref}
                  note="Для заявок и предложений"
                  copy={CONTACTS.email}
                />
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
