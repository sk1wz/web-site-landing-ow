import type { ReactNode } from "react";

/** Строка-разделитель раздела: «01 ————— Обо мне». */
export default function SectionLabel({
  index,
  title,
  className = "",
}: {
  index: string;
  title: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-4 md:gap-6 ${className}`}>
      <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-clay">{index}</span>
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
      <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-ink-soft">{title}</span>
    </div>
  );
}
