"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { HERO_STATS } from "@/content/site";
import Marquee from "./Marquee";
import RotatingBadge from "./RotatingBadge";

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Лёгкий параллакс портрета: фото смещается на ±26px при прокрутке.
  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
      const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      const offset = Math.max(-26, Math.min(26, progress * -44));
      el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-12 px-5 pb-12 pt-28 md:px-10 md:pb-16 md:pt-36 lg:gap-x-10 lg:pt-40">
        {/* Левая колонка: имя, текст, кнопки, параметры */}
        <div className="col-span-12 flex flex-col justify-between lg:col-span-7">
          <div>
            <p
              className="hero-in flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-ink-soft"
              style={{ animationDelay: "0.05s" }}
            >
              <span className="h-px w-8 bg-clay" aria-hidden="true" />
              Модель · Актриса · Ведущая
            </p>

            <h1 className="mt-7 font-display text-[clamp(4.3rem,14.5vw,11.5rem)] font-light leading-[0.86] tracking-[-0.02em] md:mt-9">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="hero-line block">Ольга</span>
              </span>
              {/* запас снизу под выносные элементы курсивной «р», отрицательный отступ возвращает плотный ритм */}
              <span className="-mb-[0.18em] block overflow-hidden pb-[0.25em]">
                <span className="hero-line block pr-4 italic text-clay" style={{ animationDelay: "0.12s" }}>
                  Вагнер
                </span>
              </span>
            </h1>

            <p
              className="hero-in mt-8 max-w-xl text-[17px] leading-relaxed text-ink-soft md:text-lg"
              style={{ animationDelay: "0.45s" }}
            >
              Снимаюсь в рекламе и клипах, работаю актрисой на выставках и форумах, встречаю гостей на событиях.
              Открыта к новым проектам.
            </p>
          </div>

          <div className="hero-in mt-10" style={{ animationDelay: "0.62s" }}>
            <div className="flex flex-wrap items-center gap-3">
              <a href="#portfolio" className="btn-dark">
                Смотреть портфолио <span className="btn-arrow" aria-hidden="true">↗</span>
              </a>
              <a href="#contact" className="btn-outline">
                Написать мне
              </a>
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-6">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2">
                  <dt className="order-2 text-[10px] uppercase tracking-[0.2em] text-muted">{stat.label}</dt>
                  <dd className="order-1 font-display text-[2rem] leading-none tracking-tight">
                    {stat.value}
                    {stat.unit ? (
                      <span className="ml-1 font-sans text-[13px] uppercase tracking-[0.12em] text-ink-soft">
                        {stat.unit}
                      </span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Правая колонка: портрет */}
        <div className="col-span-12 lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[480px] lg:max-w-none">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2.2rem] border border-line md:-inset-4" />

            <figure className="relative aspect-[4/5] overflow-hidden rounded-[1.9rem] bg-clay-soft">
              <div ref={parallaxRef} className="hero-in absolute inset-x-0 -top-[7%] -bottom-[7%] will-change-transform" style={{ animationDelay: "0.15s" }}>
                <Image
                  src="/images/portrait.webp"
                  alt="Ольга Вагнер — портрет в коричневой кожаной куртке"
                  fill
                  priority
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  className="object-cover object-[50%_18%]"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-6 bottom-5 flex items-end justify-between text-[10px] uppercase tracking-[0.22em] text-white/85">
                <span>Портфолио · 2026</span>
                <span>Ольга Вагнер</span>
              </figcaption>
            </figure>

            <RotatingBadge className="absolute -bottom-10 -left-5 md:-left-12" />
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
