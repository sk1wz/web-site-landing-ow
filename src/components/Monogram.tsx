export default function Monogram({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 font-display text-[19px] leading-none tracking-tight ${className}`}
    >
      ОВ
    </span>
  );
}
