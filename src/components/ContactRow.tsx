import CopyButton from "./CopyButton";

type ContactRowProps = {
  label: string;
  value: string;
  href: string;
  note?: string;
  copy?: string;
  external?: boolean;
};

/** Строка контакта: подпись, крупное значение-ссылка, копирование и стрелка. */
export default function ContactRow({ label, value, href, note, copy, external = false }: ContactRowProps) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <li className="border-b border-line py-7 md:py-9">
      <p className="text-[11px] uppercase tracking-[0.22em] text-muted">{label}</p>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <a
          href={href}
          {...externalProps}
          className="link-underline wrap-anywhere py-1.5 font-display text-[1.45rem] font-light leading-[1.05] min-[480px]:text-[1.8rem] md:text-[2.5rem]"
        >
          {value}
        </a>

        <div className="flex shrink-0 items-center gap-2">
          {copy ? <CopyButton text={copy} /> : null}
          <a
            href={href}
            {...externalProps}
            aria-label={`${label}: перейти`}
            className="grid size-10 place-items-center rounded-full border border-line text-ink-soft transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper-soft"
          >
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {note ? <p className="mt-2 text-[13px] text-muted">{note}</p> : null}
    </li>
  );
}
