"use client";

import { useEffect, useState } from "react";
import { CONTACTS, NAV } from "@/content/site";
import Monogram from "./Monogram";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Прячем шапку при скролле вниз, показываем при скролле вверх.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        setScrolled(y > 24);
        setHidden(y > last && y > 360 && !open);
        last = y;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [open]);

  // Мобильное меню: блокируем прокрутку и закрываем по Escape.
  useEffect(() => {
    const root = document.documentElement;
    if (open) root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`border-b transition-colors duration-500 ${
            scrolled || open ? "border-line bg-paper/85 backdrop-blur-md" : "border-transparent bg-transparent"
          }`}
        >
          <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10">
            <a
              href="#top"
              className="group flex items-center gap-3"
              onClick={() => setOpen(false)}
              aria-label="Ольга Вагнер — в начало страницы"
            >
              <Monogram className="transition-colors duration-300 group-hover:bg-ink group-hover:text-paper-soft" />
              <span className="hidden leading-tight sm:block">
                <span className="block font-display text-[19px] leading-none">Ольга Вагнер</span>
                <span className="mt-1.5 block text-[9px] uppercase tracking-[0.26em] text-muted">
                  модель · актриса
                </span>
              </span>
            </a>

            <nav className="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="link-underline py-2 text-[12px] uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a href="#contact" className="btn-dark hidden px-5! py-2.5! md:inline-flex">
                Сотрудничество
              </a>
              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Закрыть меню" : "Открыть меню"}
                className="relative grid size-11 place-items-center rounded-full border border-ink/15 lg:hidden"
              >
                <span
                  aria-hidden="true"
                  className={`absolute h-px w-5 bg-ink transition-transform duration-300 ${
                    open ? "translate-y-0 rotate-45" : "-translate-y-1"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute h-px w-5 bg-ink transition-transform duration-300 ${
                    open ? "translate-y-0 -rotate-45" : "translate-y-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Полноэкранное меню на мобильных */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 bg-paper transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-between overflow-y-auto px-5 pb-10 pt-24 md:px-10">
          <nav aria-label="Мобильная навигация" className="border-t border-line">
            {NAV.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-line py-4 transition-transform duration-500 hover:translate-x-1.5"
              >
                <span className="text-[11px] tracking-[0.2em] text-clay">0{i + 1}</span>
                <span className="font-display text-[2.2rem] font-light leading-tight">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="mt-8 space-y-2 text-[15px] text-ink-soft">
            <a href={CONTACTS.phoneHref} className="link-underline block w-fit py-2 text-[17px]">
              {CONTACTS.phoneDisplay}
            </a>
            <a href={CONTACTS.emailHref} className="link-underline block w-fit break-all py-2 text-[17px]">
              {CONTACTS.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
