const WORDS = ["Модель", "Актриса", "Ведущая", "Аниматор", "Учитель"];

/**
 * Бегущая строка с ролями. Две одинаковые группы по 24 слова:
 * лента сдвигается на 50% и бесконечно повторяется без рывка.
 */
export default function Marquee() {
  const row = [...WORDS, ...WORDS, ...WORDS, ...WORDS];

  return (
    <div
      className="marquee-wrap marquee-mask overflow-hidden border-y border-line bg-paper-soft py-4 md:py-5"
      aria-hidden="true"
    >
      <div className="marquee flex w-max items-center">
        {[0, 1].map((group) => (
          <div key={group} className="flex items-center">
            {row.map((word, i) => (
              <span
                key={`${group}-${i}`}
                className="flex items-center gap-7 pr-7 md:gap-10 md:pr-10"
              >
                <span className="font-display text-[1.6rem] font-light italic leading-none md:text-[2.1rem]">
                  {word}
                </span>
                <span className="size-1.5 rounded-full bg-clay" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
