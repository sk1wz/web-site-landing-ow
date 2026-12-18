"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { GALLERY, LINKS } from "@/content/site";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Portfolio() {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const isOpen = index !== null;

  const open = (i: number, opener: HTMLButtonElement | null) => {
    openerRef.current = opener;
    setIndex(i);
  };

  const close = useCallback(() => {
    setIndex(null);
    openerRef.current?.focus({ preventScroll: true });
  }, []);

  const step = useCallback((delta: number) => {
    setIndex((current) => (current === null ? current : (current + delta + GALLERY.length) % GALLERY.length));
  }, []);

  // Клавиатура, блокировка прокрутки и фокус на кнопке закрытия, пока открыт просмотр.
  useEffect(() => {
    if (!isOpen) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = previousOverflow;
    };
  }, [isOpen, close, step]);

  const item = index !== null ? GALLERY[index] : null;

  return (
    <section id="portfolio" className="scroll-mt-24 border-t border-line bg-paper-soft py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionLabel index="04" title="Портфолио" />

        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 md:mt-14">
          <Reveal as="h2" className="font-display text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.01em]">
            Кадры и <span className="italic text-clay">образы</span>
          </Reveal>
          <Reveal delay={100} className="flex flex-col items-start gap-4 sm:items-end">
            <p className="max-w-sm text-[15px] leading-relaxed text-ink-soft sm:text-right md:text-base">
              Портреты, студийные съёмки и кадры из видеовизитки. Нажмите на фото, чтобы открыть крупнее.
            </p>
            <a
              href={LINKS.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-2 py-2 text-[12px] uppercase tracking-[0.18em] text-ink-soft hover:text-ink"
            >
              Полное портфолио на Яндекс Диске <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 md:mt-16">
          {GALLERY.map((photo, i) => (
            <Reveal key={photo.src} delay={(i % 3) * 90} className="mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={(event) => open(i, event.currentTarget)}
                aria-label={`Открыть фото: ${photo.alt}`}
                aria-haspopup="dialog"
                className="group relative block w-full overflow-hidden rounded-2xl bg-line text-left"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 92vw"
                  className="h-auto w-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-transparent opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100"
                />
                <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white transition-transform duration-500 md:translate-y-2 md:group-hover:translate-y-0">
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-white/80">{photo.tag}</span>
                    <span className="mt-1 block font-display text-[1.6rem] font-light leading-none">{photo.caption}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15 text-lg backdrop-blur-sm"
                  >
                    ↗
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Просмотр фотографий */}
      {isOpen && item ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Просмотр фото: ${item.alt}`}
          className="fixed inset-0 z-[100] flex flex-col bg-paper/97 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-10">
            <span className="text-[11px] uppercase tracking-[0.24em] text-muted" aria-live="polite">
              {(index ?? 0) + 1} / {GALLERY.length}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="rounded-full border border-line bg-paper-soft px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-ink-soft transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper-soft"
            >
              Закрыть ✕
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-24"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const start = touchStartX.current;
              const end = event.changedTouches[0]?.clientX ?? null;
              touchStartX.current = null;
              if (start === null || end === null) return;
              if (Math.abs(end - start) > 48) step(end < start ? 1 : -1);
            }}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Предыдущее фото"
              className="absolute left-2 z-10 grid size-11 place-items-center rounded-full border border-line bg-paper-soft/85 text-lg backdrop-blur transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper-soft md:left-7"
            >
              ←
            </button>

            <figure className="relative max-h-full" onClick={(event) => event.stopPropagation()}>
              <Image
                key={item.src}
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 768px) 70vw, 92vw"
                className="mx-auto max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-[0_40px_90px_-50px_rgba(23,20,15,0.6)]"
              />
              <figcaption className="mt-4 text-center text-sm text-ink-soft">
                {item.caption} <span className="text-muted">· {item.tag}</span>
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Следующее фото"
              className="absolute right-2 z-10 grid size-11 place-items-center rounded-full border border-line bg-paper-soft/85 text-lg backdrop-blur transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper-soft md:right-7"
            >
              →
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
