"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Кнопка-обложка: <video> появляется только после клика и запускает воспроизведение.
 * Так ролик (≈5 МБ) не загружается вместе со страницей и не мешает LCP.
 */
export default function VideoPlayer() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!playing) return;
    const video = videoRef.current;
    if (!video) return;
    const attempt = video.play();
    if (attempt) {
      attempt.catch(() => {
        // Если браузер запретил звук при автозапуске — запускаем без звука.
        video.muted = true;
        void video.play().catch(() => undefined);
      });
    }
  }, [playing]);

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] bg-ink shadow-[0_60px_120px_-70px_rgba(23,20,15,0.7)]">
      <div className="relative aspect-video">
        {!playing ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/video-poster.webp"
              alt="Кадр из видеовизитки Ольги Вагнер: студия, светлый фон"
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/5 to-ink/10" />

            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Воспроизвести видеовизитку, 55 секунд"
              className="group absolute inset-0 flex flex-col items-center justify-center gap-5 text-white"
            >
              <span className="relative grid size-20 place-items-center rounded-full bg-paper-soft text-ink transition-transform duration-500 group-hover:scale-105 md:size-28">
                <span aria-hidden="true" className="pulse-ring absolute inset-0 rounded-full bg-paper-soft" />
                <svg viewBox="0 0 24 24" className="relative ml-1 size-7 md:size-9" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                </svg>
              </span>
              <span className="text-[11px] uppercase tracking-[0.28em]">Смотреть визитку · 0:55</span>
            </button>
          </>
        ) : (
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover"
            controls
            playsInline
            preload="metadata"
            poster="/images/video-poster.webp"
          >
            <source src="/video/vizitka.mp4" type="video/mp4" />
            Ваш браузер не поддерживает воспроизведение видео.
          </video>
        )}
      </div>
    </div>
  );
}
