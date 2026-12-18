"use client";

import { useId } from "react";

/**
 * Круглый бейдж с вращающимся текстом по окружности.
 * Текст должен быть не длиннее ~45 символов при 13px — иначе не влезет в окружность.
 */
export default function RotatingBadge({
  className = "",
  text = "открыта к предложениям · съёмки · кастинги · ",
}: {
  className?: string;
  text?: string;
}) {
  const pathId = `badge-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div className={`pointer-events-none size-32 select-none md:size-40 ${className}`} aria-hidden="true">
      <div className="relative grid size-full place-items-center rounded-full bg-paper-soft ring-1 ring-line shadow-[0_24px_60px_-30px_rgba(23,20,15,0.55)]">
        <svg viewBox="0 0 200 200" className="spin-slow size-full">
          <defs>
            <path id={pathId} d="M100,100 m-75,0 a75,75 0 1,1 150,0 a75,75 0 1,1 -150,0" />
          </defs>
          <text
            className="fill-ink"
            style={{ fontSize: "13.2px", fontWeight: 500, letterSpacing: "0.15em" }}
          >
            <textPath href={`#${pathId}`} startOffset="0">
              {text}
            </textPath>
          </text>
        </svg>
        <span className="absolute size-2.5 rounded-full bg-clay" />
      </div>
    </div>
  );
}
