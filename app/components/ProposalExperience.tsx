"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

/** Partner name (shown in hero, alts, question) */
const PARTNER_NAME = "Divya";

const HEART_SEEDS = [
  { left: "6%", delay: "0s", duration: "14s", size: 14, opacity: 0.35 },
  { left: "18%", delay: "2s", duration: "18s", size: 18, opacity: 0.4 },
  { left: "32%", delay: "1s", duration: "16s", size: 12, opacity: 0.3 },
  { left: "48%", delay: "4s", duration: "20s", size: 22, opacity: 0.45 },
  { left: "62%", delay: "0.5s", duration: "15s", size: 16, opacity: 0.38 },
  { left: "78%", delay: "3s", duration: "17s", size: 20, opacity: 0.42 },
  { left: "88%", delay: "1.5s", duration: "19s", size: 14, opacity: 0.33 },
  { left: "12%", delay: "5s", duration: "21s", size: 10, opacity: 0.28 },
  { left: "55%", delay: "2.5s", duration: "13s", size: 24, opacity: 0.5 },
  { left: "95%", delay: "6s", duration: "22s", size: 11, opacity: 0.32 },
];

const SPARKLE_SEEDS = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 23 + 7) % 100}%`,
  delay: `${(i % 8) * 0.4}s`,
  size: 2 + (i % 3),
}));

const NO_BUTTON_MESSAGES = [
  "Dil toh Yes bol raha hai na? 🥺",
  "Ek aur baar socho… main yahin hoon 💭",
  "Yeh button toh sirf maze ke liye tha 💕",
  "Meri taraf se hint: woh pink wala ✨",
  "Theek hai… par dil jaanta hai kya sahi hai 🌸",
] as const;

function subscribeReducedMotion(onStoreChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

function FloatingHearts({ reducedMotion }: { reducedMotion: boolean }) {
  if (reducedMotion) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {HEART_SEEDS.map((h, i) => (
        <span
          key={i}
          className="proposal-heart-float absolute bottom-[-10%] text-rose-300/90"
          style={
            {
              left: h.left,
              animationDelay: h.delay,
              animationDuration: h.duration,
              fontSize: h.size,
              "--heart-opacity": h.opacity,
            } as React.CSSProperties
          }
        >
          ♥
        </span>
      ))}
    </div>
  );
}

function SparkleField({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      {SPARKLE_SEEDS.map((s, i) => (
        <span
          key={i}
          className={`proposal-sparkle absolute rounded-full bg-white ${reducedMotion ? "opacity-20" : ""}`}
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: reducedMotion ? undefined : s.delay,
          }}
        />
      ))}
    </div>
  );
}

function Reveal({
  children,
  className = "",
  delayClass = "",
}: {
  children: React.ReactNode;
  className?: string;
  delayClass?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) setVisible(true);
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`proposal-reveal ${visible ? "proposal-reveal-visible" : ""} ${delayClass} ${className}`}
    >
      {children}
    </div>
  );
}

type ProposalExperienceProps = {
  partnerName?: string;
  images?: string[];
};

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

const POLAROID_CAPTIONS = [
  "yeh pal, meri duniya ♡",
  "tumhari hansi = meri sukoon",
  "dil tumhara, hamesha",
  "do dil, ek raasta",
  "bina tumhare adhoora",
  "sirf tum ✧",
] as const;

/** Romantic lines overlaid on each photo (cycles if you have many pictures) */
const PHOTO_ROMANTIC_WHISPERS = [
  "Tum ho to lagta hai ghar mil gaya ♥",
  "Har subah tumse thodi zyada pyaar",
  "Tumhare bina wale din soch bhi nahi sakta",
  "Meri khushi ka address — tum",
  "Waqt rukta hai jab tum hasti ho",
  "Tumse milne ke baad sab soft lagta hai",
  "Main tumhe choose karunga, baar baar",
  "Raat bhar baatein, tumhari awaaz — bas yahi chahiye",
  "Tum meri himmat ho, meri araam",
  "Zindagi ne likha hai tumhara naam har achhe page par 💗",
] as const;

const GALLERY_MINI_HEARTS = [
  { left: "4%", top: "12%", delay: "0s" },
  { left: "88%", top: "18%", delay: "1.2s" },
  { left: "12%", top: "78%", delay: "2.1s" },
  { left: "82%", top: "72%", delay: "0.6s" },
  { left: "48%", top: "8%", delay: "1.5s" },
] as const;

/** Parametric heart — place each photo along the curve so the collage reads as a ♥ */
function layoutPhotosOnHeart(count: number): { leftPct: number; topPct: number; z: number }[] {
  if (count <= 0) return [];
  if (count === 1) return [{ leftPct: 50, topPct: 50, z: 8 }];

  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * 2 * Math.PI + Math.PI / 2;
    const sx = Math.sin(t);
    const x = 16 * sx * sx * sx;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    pts.push({ x, y });
  }

  const minX = Math.min(...pts.map((p) => p.x));
  const maxX = Math.max(...pts.map((p) => p.x));
  const minY = Math.min(...pts.map((p) => p.y));
  const maxY = Math.max(...pts.map((p) => p.y));
  const rangeX = maxX - minX || 1;
  const rangeY = maxY - minY || 1;

  /* Keep centres inset so translate(-50%,-50%) polaroids don’t clip off narrow screens */
  return pts.map((p) => {
    const leftPct = 12 + ((p.x - minX) / rangeX) * 76;
    const topPct = 10 + ((maxY - p.y) / rangeY) * 80;
    const depth = (p.y - minY) / rangeY;
    const z = 4 + Math.round(depth * 14);
    return { leftPct, topPct, z };
  });
}

function LoversMark({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const a = `${uid}-g1`;
  const b = `${uid}-g2`;

  return (
    <svg
      className={`h-11 w-[4.5rem] shrink-0 sm:h-12 sm:w-[5.25rem] ${className}`}
      viewBox="0 0 64 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <g className="proposal-lovers-svg proposal-lovers-glow">
        <path
          d={HEART_PATH}
          fill={`url(#${a})`}
          transform="translate(1 3) scale(0.62)"
        />
        <path
          d={HEART_PATH}
          fill={`url(#${b})`}
          transform="translate(24 1) scale(0.7)"
          opacity={0.96}
        />
      </g>
      <defs>
        <linearGradient id={a} x1="2" y1="3" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fb7185" />
          <stop offset="1" stopColor="#f472b6" />
        </linearGradient>
        <linearGradient id={b} x1="2" y1="3" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e879f9" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function HeartCollageBackdrop() {
  const gid = useId().replace(/:/g, "");
  const gradId = `${gid}-heartOutline`;

  return (
    <svg
      className="proposal-heart-outline pointer-events-none absolute left-1/2 top-[42%] z-0 h-[88%] w-[92%] -translate-x-1/2 -translate-y-1/2 opacity-[0.14] sm:opacity-[0.18]"
      viewBox="0 0 100 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        className="proposal-heart-outline-path"
        d="M50 78 C20 58 8 42 8 28 C8 14 18 6 30 6 C40 6 47 12 50 18 C53 12 60 6 70 6 C82 6 92 14 92 28 C92 42 80 58 50 78Z"
        stroke={`url(#${gradId})`}
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
      <defs>
        <linearGradient id={gradId} x1="8" y1="6" x2="92" y2="78" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f472b6" />
          <stop offset="1" stopColor="#c084fc" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Gallery({ images, partnerName, reducedMotion }: { images: string[]; partnerName: string; reducedMotion: boolean }) {
  const heartSlots = useMemo(() => layoutPhotosOnHeart(images.length), [images.length]);

  if (images.length === 0) return null;

  return (
    <Reveal>
      <section className="proposal-gallery-wrap proposal-glass proposal-glass-alt relative overflow-hidden rounded-3xl p-3 pb-12 shadow-lg sm:overflow-visible sm:p-7 sm:pb-10">
        {!reducedMotion &&
          GALLERY_MINI_HEARTS.map((h, i) => (
            <span
              key={i}
              className="proposal-gallery-mini-heart"
              style={{ left: h.left, top: h.top, animationDelay: h.delay }}
              aria-hidden
            >
              ♥
            </span>
          ))}

        <div className="relative z-[1] flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-center sm:gap-5">
          <LoversMark />
          <div className="max-w-md">
            <p className="font-display text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-rose-400/90 sm:text-xs">
              Tum · Main · Hum
            </p>
            <h2 className="mt-1 font-handwriting text-2xl text-[#7c5cbf] sm:text-4xl">
              Jo pal tumhare saath guzre, woh meri jaib ki tasveerein
            </h2>
            <p className="mt-1.5 font-sans text-xs leading-relaxed text-violet-950/60 sm:text-sm">
              Har photo chup-chap kehti hai: tumhare bina main poora nahi. Tumhare saath main zyada real, zyada meetha,
              zyada zinda hoon.
            </p>
          </div>
          <LoversMark className="hidden sm:block sm:-scale-x-100" />
        </div>

        <div className="proposal-heart-collage-shell proposal-heart-collage-shell--mobile relative z-[1] mx-auto mt-6 w-full max-w-full px-0 sm:max-w-[28rem] sm:px-0">
          {!reducedMotion && <HeartCollageBackdrop />}

          <div
            className={`proposal-heart-collage-inner relative min-h-[clamp(23rem,88vw,26rem)] pb-6 sm:min-h-[340px] sm:pb-0 ${!reducedMotion ? "proposal-heart-cluster-breathe" : ""}`}
          >
            {images.map((src, i) => {
              const slot = heartSlots[i] ?? { leftPct: 50, topPct: 50, z: 5 };
              const tilt = i % 2 === 0 ? -3.5 : 3.5;
              const caption = POLAROID_CAPTIONS[i % POLAROID_CAPTIONS.length];
              const whisper = PHOTO_ROMANTIC_WHISPERS[i % PHOTO_ROMANTIC_WHISPERS.length];
              const heartStagger = i * 0.22;

              return (
                <div
                  key={src}
                  className="proposal-heart-slot absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${slot.leftPct}%`,
                    top: `${slot.topPct}%`,
                    zIndex: slot.z,
                  }}
                >
                  <div
                    className={
                      reducedMotion
                        ? "proposal-heart-slot-inner"
                        : "proposal-heart-slot-inner proposal-heart-slot-float"
                    }
                    style={
                      !reducedMotion
                        ? ({ animationDelay: `${i * 0.35}s` } as React.CSSProperties)
                        : undefined
                    }
                  >
                    <figure
                      className="proposal-divya-card proposal-polaroid proposal-polaroid-compact proposal-polaroid-in-heart proposal-polaroid-motion m-0 w-[clamp(5.5rem,30vw,7.5rem)] sm:w-[7.5rem]"
                      style={
                        {
                          "--photo-i": i,
                          "--tilt": `${tilt}deg`,
                        } as React.CSSProperties
                      }
                    >
                      <div className="proposal-polaroid-photo-wrap relative bg-rose-50/50">
                        <Image
                          src={src}
                          alt={`${partnerName} — a memory I treasure`}
                          fill
                          className="object-cover object-top origin-top transition duration-700 ease-out hover:scale-[1.04] active:scale-[1.06] sm:active:scale-100"
                          sizes="(max-width: 639px) min(34vw, 148px), 148px"
                        />
                        {!reducedMotion && (
                          <div className="proposal-photo-hearts-layer" aria-hidden>
                            <span
                              className="proposal-on-photo-heart proposal-on-photo-heart--a proposal-on-photo-heart--sm"
                              style={{ animationDelay: `${heartStagger}s` }}
                            >
                              ♥
                            </span>
                            <span
                              className="proposal-on-photo-heart proposal-on-photo-heart--b proposal-on-photo-heart--sm"
                              style={{ animationDelay: `${heartStagger + 0.35}s` }}
                            >
                              ♡
                            </span>
                            <span
                              className="proposal-on-photo-heart proposal-on-photo-heart--c proposal-on-photo-heart--sm"
                              style={{ animationDelay: `${heartStagger + 0.65}s` }}
                            >
                              ♥
                            </span>
                            <span
                              className="proposal-on-photo-heart proposal-on-photo-heart--d proposal-on-photo-heart--sm"
                              style={{ animationDelay: `${heartStagger + 0.12}s` }}
                            >
                              ♡
                            </span>
                          </div>
                        )}
                        <p className="proposal-photo-whisper proposal-photo-whisper--compact font-handwriting">
                          {whisper}
                        </p>
                        {!reducedMotion && <span className="proposal-photo-shine" aria-hidden />}
                        <span className="proposal-polaroid-corner proposal-polaroid-corner--sm" aria-hidden>
                          ♥
                        </span>
                      </div>
                      <figcaption className="proposal-polaroid-caption font-handwriting">{caption}</figcaption>
                    </figure>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default function ProposalExperience({ partnerName = "Divya", images = [] }: ProposalExperienceProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [noClicks, setNoClicks] = useState(0);
  const [saidYes, setSaidYes] = useState(false);

  const handleNo = useCallback(() => {
    setNoClicks((c) => Math.min(c + 1, NO_BUTTON_MESSAGES.length - 1));
  }, []);

  return (
    <div className="relative z-[1] min-h-[100dvh] w-full max-w-full overflow-x-clip">
      <FloatingHearts reducedMotion={reducedMotion} />
      <SparkleField reducedMotion={reducedMotion} />

      <main className="relative mx-auto flex w-full max-w-lg flex-col gap-8 overflow-x-clip px-3 pb-24 pt-14 sm:max-w-xl sm:gap-10 sm:px-6 sm:pt-20 md:max-w-2xl lg:max-w-3xl lg:gap-12 lg:px-8 lg:pt-24">
        <header
          className={`proposal-hero text-center ${reducedMotion ? "opacity-100" : ""}`}
        >
          <p className="font-display text-2xl text-rose-600/90 sm:text-3xl md:text-4xl">
            For {partnerName},
          </p>
          <h1 className="mt-3 font-handwriting text-4xl leading-tight text-[#6b4c7a] sm:text-5xl md:text-6xl lg:text-7xl">
            Tumhare saath har din ghar jaisa — sukoon wala, apna sa.
          </h1>
          <p className="mx-auto mt-5 max-w-md font-sans text-sm leading-relaxed text-violet-950/70 sm:text-base">
            Kuch baatein text pe fit nahi hoti. Isliye yeh chhota sa page — taaki tum dheere se padho, mehsoos karo,
            aur jaano ki tum mere liye sirf &quot;important&quot; nahi ho; tum meri pehli soch ho, aakhri bhi.
          </p>
        </header>

        <Gallery images={images} partnerName={partnerName} reducedMotion={reducedMotion} />

        <Reveal>
          <article className="proposal-glass rounded-3xl p-6 shadow-lg sm:p-8">
            <h2 className="font-handwriting text-2xl text-rose-700 sm:text-3xl">Woh chhoti baatein, jo badi lagti hain</h2>
            <ul className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-violet-950/75 sm:text-base">
              <li className="flex gap-2">
                <span className="text-rose-400" aria-hidden>
                  ✦
                </span>
                Roz-marra ki cheezein bhi roshan ho jaati hain jab tum paas hoti ho — chai, chuppi, sadak, sab.
              </li>
              <li className="flex gap-2">
                <span className="text-rose-400" aria-hidden>
                  ✦
                </span>
                Tumhari hansi: agar ek playlist hoti, main usi pe loop pe rehta.
              </li>
              <li className="flex gap-2">
                <span className="text-rose-400" aria-hidden>
                  ✦
                </span>
                Tumhare bagal mein mujhe mask nahi pehnna padta — main waise ka waise reh sakta hoon, bina darr ke.
              </li>
            </ul>
          </article>
        </Reveal>

        <Reveal delayClass="proposal-reveal-delay-1">
          <article className="proposal-glass proposal-glass-alt rounded-3xl p-6 shadow-lg sm:p-8">
            <h2 className="font-handwriting text-2xl text-[#7c5cbf] sm:text-3xl">Hum, teen hisson mein</h2>
            <ol className="mt-5 space-y-4 font-sans text-sm text-violet-950/75 sm:text-base">
              <li className="proposal-slide-in flex gap-3 border-l-2 border-rose-200/80 pl-4">
                <span className="font-display text-rose-500">01</span>
                <span>
                  Pehli mulaqat — tab pata nahi tha ki zindagi itni narm, itni full ho jaayegi. Tum mile, aur sab thoda
                  easy lagne laga.
                </span>
              </li>
              <li className="proposal-slide-in flex gap-3 border-l-2 border-violet-200/80 pl-4">
                <span className="font-display text-violet-500">02</span>
                <span>
                  Beech ke din: chhoti trips, raat ke 2 baje ki baatein, woh hassi jo sirf hum samajhte — sab kuch jo
                  ab sirf &quot;hamara&quot; lagta hai.
                </span>
              </li>
              <li className="proposal-slide-in flex gap-3 border-l-2 border-fuchsia-200/80 pl-4">
                <span className="font-display text-fuchsia-500">03</span>
                <span>
                  Aur aaj — dil khula, seedha, tumhare naam. Main chahta hoon ki &quot;hum&quot; sirf aaj tak na rahe;
                  poori zindagi tak rahe.
                </span>
              </li>
            </ol>
          </article>
        </Reveal>

        <Reveal delayClass="proposal-reveal-delay-2">
          <section className="proposal-glass rounded-3xl p-6 text-center shadow-xl sm:p-10">
            <p className="font-handwriting text-3xl sm:text-4xl md:text-5xl proposal-gradient-heading">
              {saidYes ? "Tumne haan kaha. Ab meri duniya official ho gayi. 💍✨" : "Kya tum meri zindagi ka hissa hamesha ke liye banogi?"}
            </p>
            {!saidYes && (
              <p className="mt-3 font-sans text-sm text-violet-950/65 sm:text-base">
                Jaldi nahi — jo jawab dil se aaye. Main yahin hoon, tumhare liye, jitna waqt chaho.
              </p>
            )}
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
              {!saidYes ? (
                <>
                  <button
                    type="button"
                    onClick={() => setSaidYes(true)}
                    className="proposal-btn-yes w-full rounded-full px-10 py-4 font-sans text-base font-semibold text-white shadow-lg transition hover:scale-[1.02] active:scale-[0.98] sm:w-auto sm:min-w-[200px]"
                  >
                    Haan — hazaar baar haan
                  </button>
                  <button
                    type="button"
                    onClick={handleNo}
                    className="proposal-btn-no w-full rounded-full border border-rose-200/60 bg-white/40 px-8 py-3.5 font-sans text-sm font-medium text-violet-900/80 backdrop-blur-sm transition hover:bg-white/55 active:scale-[0.98] sm:w-auto"
                  >
                    {NO_BUTTON_MESSAGES[noClicks]}
                  </button>
                </>
              ) : (
                <p className="font-handwriting text-2xl text-rose-600 sm:text-3xl">
                  Pyaar tumse, hamesha. Ab shuru hota hai woh hissa jisme sirf hum dono likhenge. 💕
                </p>
              )}
            </div>
          </section>
        </Reveal>

        <footer className="pb-8 text-center font-sans text-xs text-violet-950/45 sm:text-sm">
          Yeh page dher saare pyaar se bana hai · Ek sachchi &quot;haan&quot; se shuru hota hai sab kuch
        </footer>
      </main>
    </div>
  );
}
