import { CONTACTS } from "@/content/site";
import Monogram from "./Monogram";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper py-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-10">
        <a href="#top" className="group flex w-fit items-center gap-3" aria-label="Ольга Вагнер — в начало страницы">
          <Monogram className="transition-colors duration-300 group-hover:bg-ink group-hover:text-paper-soft" />
          <span className="leading-tight">
            <span className="block font-display text-[19px] leading-none">Ольга Вагнер</span>
            <span className="mt-1.5 block text-[9px] uppercase tracking-[0.26em] text-muted">
              модель · актриса · ведущая
            </span>
          </span>
        </a>

        <p className="text-[13px] text-muted">© 2026 Ольга Вагнер. Сайт-визитка.</p>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-soft">
          <a href={CONTACTS.phoneHref} className="link-underline py-2">
            {CONTACTS.phoneDisplay}
          </a>
          <a href={CONTACTS.emailHref} className="link-underline py-2 break-all">
            {CONTACTS.email}
          </a>
          <a href="#top" className="link-underline py-2">
            Наверх ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
