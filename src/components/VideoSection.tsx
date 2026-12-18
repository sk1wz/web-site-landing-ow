import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import VideoPlayer from "./VideoPlayer";

export default function VideoSection() {
  return (
    <section id="video" className="scroll-mt-24 border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionLabel index="03" title="Видеовизитка" />

        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 md:mt-14">
          <Reveal as="h2" className="font-display text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] tracking-[-0.01em]">
            Пятьдесят пять секунд <span className="italic text-clay">о себе</span>
          </Reveal>
          <Reveal as="p" delay={100} className="max-w-sm text-[15px] leading-relaxed text-ink-soft md:text-base">
            Живая речь без монтажа: рассказываю, как пришла в профессию, и показываю, как держусь в кадре.
          </Reveal>
        </div>

        <Reveal y={40} className="mt-12 md:mt-16">
          <VideoPlayer />
        </Reveal>
      </div>
    </section>
  );
}
