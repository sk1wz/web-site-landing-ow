"use client";

import { useEffect, useRef, useState } from "react";

/** Кнопка «Копировать» с подтверждением на 1,8 секунды. */
export default function CopyButton({ text, label = "Копировать" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Запасной путь для старых браузеров и небезопасного контекста.
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
      } catch {
        /* игнорируем — пользователь скопирует вручную */
      }
      document.body.removeChild(area);
    }

    setDone(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-full border border-line px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-ink-soft transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper-soft"
    >
      <span aria-live="polite">{done ? "Скопировано ✓" : label}</span>
    </button>
  );
}
