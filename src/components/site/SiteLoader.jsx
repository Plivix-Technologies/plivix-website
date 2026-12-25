"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useLoading } from "@/components/LoadingContext";
import { useI18n } from "@/components/I18nProvider";
import { markIntroDone } from "@/lib/site/intro";

const SEEN_KEY = "plx_seen";
const MIN_MS = 1600; // first visit when the 3D logo can't play: long enough for the logo and the words
const MIN_MS_REPEAT = 650; // reloads in the same session: a quick beat, then the stairs
const INTRO_SRC = "/images/logo/plivix-intro.mp4"; // 3.4s, 90 KB, rendered on the loader's own black
const INTRO_START_MS = 1200; // not playing this long after play() (slow network): carry on without it
const INTRO_CAP_MS = 6000; // never hold the page longer than this
const COUNT_BEFORE_INTRO = 12; // the counter waits here for the 3D logo, then runs along with it

// The lockup image, with its P laid exactly over the P in the video.
// Clip to the P alone; shift that puts the P, or the whole lockup, in the middle.
const CLIP_MARK = "inset(0% 77% 0% 0%)";
const CLIP_FULL = "inset(0% 0% 0% 0%)";
const LOCKUP_X = -38.8; // % of the lockup's width
const LOCKUP_SCALE = 0.68;

const COLS = 10; // columns of the staircase exit

/**
 * Loader on every full page load:
 *  - first visit: the P plays its 3D shot (it drops into three balls, they
 *    turn into blocks and lock back into the P), then "livix" slides out of it,
 *  - reloads in the same session: the full logo simply rises out of a mask,
 *  - the process steps (Idea, Scope & plan, Design…) flick by beneath it,
 *  - a large counter in the corner follows the real loading progress,
 *  - then everything slides up and the screen leaves as a two-layer
 *    staircase: black columns lift from the left with a lavender layer
 *    lifting just behind them, as in the reference video.
 * Transform / opacity / clip-path only. Reduced motion: no loader.
 */
const SPLIT = (i, n) => (i < n - 1 ? -1 : 0); // 1px overlap so no seams show

function Columns({ color, attr }) {
  return (
    <div aria-hidden className="absolute inset-0 flex">
      {Array.from({ length: COLS }, (_, i) => (
        <span
          key={i}
          {...{ [attr]: "" }}
          className="relative block flex-1 self-start"
          // taller than the screen by the corner radius: the rounded corners
          // sit below the bottom edge until the column lifts
          style={{
            background: color,
            height: "calc(100% + 24px)",
            marginInlineEnd: SPLIT(i, COLS),
            borderBottomLeftRadius: 18,
            borderBottomRightRadius: 18,
            willChange: "transform",
          }}
        />
      ))}
    </div>
  );
}

export default function SiteLoader() {
  const { progress, isComplete } = useLoading();
  const { t } = useI18n();
  const root = useRef(null);
  const logo = useRef(null);
  const lockup = useRef(null);
  const video = useRef(null);
  const word = useRef(null);
  const count = useRef(null);
  const bar = useRef(null);
  const meta = useRef(null);
  const shown = useRef({ v: 0 });
  const flickRef = useRef(0);
  const [gone, setGone] = useState(false);
  const [skip, setSkip] = useState(false);
  const startedAt = useRef(0);
  const minMs = useRef(MIN_MS);
  const countDriven = useRef(false); // the counter is following the 3D logo
  const [introOver, setIntroOver] = useState(false); // 3D logo finished, or not shown
  const [firstVisit, setFirstVisit] = useState(false);

  const steps = t("processV2.steps");
  const words = Array.isArray(steps) ? steps.map((s) => s.t) : ["Idea", "Design", "Build", "Launch"];

  const paintCount = () => {
    const v = Math.round(shown.current.v);
    if (count.current) count.current.textContent = String(v).padStart(3, "0");
    if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
  };

  // entrance + flicking words
  useEffect(() => {
    startedAt.current = performance.now();
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(SEEN_KEY);
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSkip(true);
      setGone(true);
      markIntroDone();
      return;
    }
    setFirstVisit(!seen);

    // 3D logo, first visit only. The still P hands over to the video on its
    // first frame and takes over again on its last one.
    const v = video.current;
    let startTimer = 0;
    let capTimer = 0;
    let over = false;
    const finish = () => {
      if (over) return;
      over = true;
      clearTimeout(startTimer);
      clearTimeout(capTimer);
      v.pause();
      gsap.set(lockup.current, { autoAlpha: 1 });
      gsap.set(v, { autoAlpha: 0 });
      setIntroOver(true);
    };
    const onPlaying = () => {
      if (over || countDriven.current) return;
      countDriven.current = true;
      clearTimeout(startTimer);
      gsap.set(v, { autoAlpha: 1 });
      gsap.set(lockup.current, { autoAlpha: 0 });
      gsap.to(shown.current, { v: 99, duration: v.duration || 3.4, ease: "none", overwrite: true, onUpdate: paintCount });
    };
    const start = () => {
      v.play().catch(finish);
      // While the page below sets up its 3D hero the main thread can be busy, so
      // this can run before a "playing" event that is already due: ask the video.
      startTimer = setTimeout(() => (!v.paused && v.readyState > 2 ? onPlaying() : finish()), INTRO_START_MS);
      capTimer = setTimeout(finish, INTRO_CAP_MS);
    };
    if (seen) {
      minMs.current = MIN_MS_REPEAT;
      gsap.set(lockup.current, { clipPath: CLIP_FULL, xPercent: LOCKUP_X, scale: LOCKUP_SCALE });
      setIntroOver(true);
    } else {
      gsap.set(lockup.current, { clipPath: CLIP_MARK, xPercent: 0, scale: 1 });
      v.muted = true; // React leaves the attribute out of the server HTML
      v.addEventListener("playing", onPlaying);
      v.addEventListener("ended", finish);
    }

    const tl = gsap.timeline();
    if (!seen) tl.call(start, null, 0.5);
    tl.fromTo(logo.current, { autoAlpha: 1, clipPath: "inset(100% -100% 0% -100%)", yPercent: 20 }, { clipPath: "inset(0% -100% 0% -100%)", yPercent: 0, duration: 0.7, ease: "expo.out" }, 0)
      .fromTo([word.current, meta.current], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.05 }, 0.25);

    let i = 0;
    const flick = (flickRef.current = setInterval(() => {
      i = (i + 1) % words.length;
      if (!word.current) return;
      gsap.fromTo(word.current, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.35, ease: "power3.out" });
      word.current.textContent = words[i];
    }, 300));
    return () => {
      clearInterval(flick);
      clearTimeout(startTimer);
      clearTimeout(capTimer);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("ended", finish);
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // counter + bar follow the real progress
  useEffect(() => {
    if (countDriven.current) return;
    gsap.to(shown.current, {
      v: Math.min(progress, firstVisit && !introOver ? COUNT_BEFORE_INTRO : 100),
      duration: 0.6,
      ease: "power2.out",
      overwrite: true,
      onUpdate: paintCount,
    });
  }, [progress, firstVisit, introOver]);

  // exit
  useEffect(() => {
    if (!isComplete || !introOver || gone || skip || !root.current) return;
    const wait = Math.max(0, minMs.current - (performance.now() - startedAt.current)) / 1000;
    const black = root.current.querySelectorAll("[data-col]");
    const lav = root.current.querySelectorAll("[data-col2]");
    const tl = gsap.timeline({ delay: wait, onComplete: () => setGone(true) });
    tl.call(() => clearInterval(flickRef.current)) // stop the words before they leave
      .to(shown.current, {
      v: 100,
      duration: 0.35,
      ease: "power2.out",
      onUpdate: paintCount,
    });
    if (firstVisit) {
      // the P steps aside and the rest of the name comes out from behind it
      tl.to(lockup.current, { xPercent: LOCKUP_X, scale: LOCKUP_SCALE, clipPath: CLIP_FULL, duration: 0.7, ease: "expo.inOut" }, "<")
        .to({}, { duration: 0.35 });
    }
    tl.to([logo.current, word.current], { yPercent: -60, autoAlpha: 0, duration: 0.45, ease: "power3.in", stagger: 0.04 })
      .to([meta.current, count.current.parentNode], { autoAlpha: 0, duration: 0.3 }, "<")
      // the page's own entrance (hero, nav) starts as the stairs begin to
      // lift, so they reveal it coming in rather than an empty screen
      .call(markIntroDone, null, "-=0.1")
      .to(black, { yPercent: -101, duration: 0.6, ease: "power3.inOut", stagger: 0.045 }, "<")
      .to(lav, { yPercent: -101, duration: 0.6, ease: "power3.inOut", stagger: 0.045 }, "<0.12");
    return () => tl.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isComplete, introOver, gone, skip]);

  if (gone) return null;

  return (
    <div ref={root} data-loader role="status" aria-label="Loading Plivix" className="fixed inset-0 z-[9999] overflow-hidden">
      {/* lavender layer behind, black layer in front */}
      <Columns color="#d4cbff" attr="data-col2" />
      <Columns color="#0c0c0e" attr="data-col" />

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white">
        <div ref={logo} dir="ltr" className="relative aspect-square w-[clamp(220px,40vmin,360px)]" style={{ opacity: 0 }}>
          <video
            ref={video}
            src={INTRO_SRC}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden
            tabIndex={-1}
            className="absolute inset-0 h-full w-full"
            style={{ visibility: "hidden" }}
          />
          {/* 1033 x 438 image; its P is 60% of the video's height, dead centre */}
          <div
            ref={lockup}
            className="absolute left-[34.15%] top-[20%] h-[60%]"
            style={{ aspectRatio: "1033 / 438" }}
          >
            <Image src="/images/logo/logo-full-dark-theme.png" alt="Plivix" fill priority sizes="520px" className="object-contain" />
          </div>
        </div>
        <div className="h-5 overflow-hidden">
          <span ref={word} className="block font-mono text-[12px] uppercase tracking-[0.22em] text-[#d4cbff]" style={{ opacity: 0 }}>
            {words[0]}
          </span>
        </div>
      </div>

      {/* corners: studio line and the counter */}
      <div
        ref={meta}
        className="absolute bottom-[clamp(20px,4vh,40px)] start-[clamp(20px,4vw,56px)] z-10 font-mono text-[11px] uppercase tracking-[0.16em] text-white/45"
        style={{ opacity: 0 }}
      >
        Plivix Technologies — United Kingdom
      </div>
      <div className="absolute bottom-[clamp(14px,3vh,32px)] end-[clamp(20px,4vw,56px)] z-10 text-end text-white">
        <span ref={count} dir="ltr" className="block font-[family-name:var(--font-heading)] text-[clamp(56px,9vw,128px)] font-semibold leading-none tracking-[-0.05em] tabular-nums">
          000
        </span>
        <span className="mt-3 block h-px w-full overflow-hidden bg-white/15">
          <span ref={bar} className="block h-full w-full origin-left bg-[#d4cbff]" style={{ transform: "scaleX(0)" }} />
        </span>
      </div>
    </div>
  );
}
