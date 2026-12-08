import { useEffect, useEffectEvent, useState } from "react";
import { fullscreenSizes, portraitMedia, splashPhoto } from "../fullscreenPhotos";
import "./Splash.css";

const assets = import.meta.env.BASE_URL;
const hourglassDurationMs = 3750;
const reducedHourglassDurationMs = 650;
const exitDurationMs = 450;

// While the splash is up the page behind it must not scroll,
// otherwise people can scroll first and land mid-site after pressing the button.
function setScrollLocked(locked) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  document.body.style.overflow = locked ? "hidden" : "";
}

export default function Splash({ sceneRef, mainReady, onInteract, onEnter, onReveal, onFinish }) {
  const [hourglassDuration, setHourglassDuration] = useState(null);
  const [hourglassFinished, setHourglassFinished] = useState(false);
  const isEntering = hourglassDuration !== null;
  const isExiting = hourglassFinished && mainReady;
  const finish = useEffectEvent(() => onFinish?.());

  useEffect(() => {
    const previousRestoration = history.scrollRestoration;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    setScrollLocked(true);

    return () => {
      setScrollLocked(false);
      if ("scrollRestoration" in history) history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    if (hourglassDuration === null) return;
    const timeout = window.setTimeout(() => setHourglassFinished(true), hourglassDuration);
    return () => window.clearTimeout(timeout);
  }, [hourglassDuration]);

  useEffect(() => {
    if (!isExiting) return;
    const timeout = window.setTimeout(() => {
      setScrollLocked(false);
      finish();
    }, exitDurationMs);
    return () => window.clearTimeout(timeout);
  }, [isExiting]);

  function enterSite(event) {
    event.stopPropagation();
    window.scrollTo(0, 0);
    onEnter?.();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setHourglassDuration(reduceMotion ? reducedHourglassDurationMs : hourglassDurationMs);
  }

  function handleAnimationStart(event) {
    if (event.target === event.currentTarget && event.animationName === "splash-exit") {
      onReveal?.();
    }
  }

  return (
    <div
      className={`splash${isEntering ? "" : " splash--idle"}${isExiting ? " splash--exiting" : ""}`}
      onClick={isEntering ? undefined : onInteract}
      onAnimationStart={handleAnimationStart}
      style={{
        touchAction: "none",
        ...(isEntering && {
          "--splash-hourglass-duration": `${hourglassDuration}ms`,
          "--splash-exit-duration": `${exitDurationMs}ms`,
        }),
      }}
    >
      <span className="sr-only" role="status">
        {isEntering && "Entering After Hours"}
      </span>
      <div className="splash__scene" ref={sceneRef}>
        <picture className="splash__backdrop">
          <source media={portraitMedia} srcSet={splashPhoto.portraitSrcSet} sizes={fullscreenSizes} />
          <img
            className="splash__background"
            src={splashPhoto.src}
            srcSet={splashPhoto.srcSet}
            sizes={fullscreenSizes}
            fetchPriority="high"
            decoding="async"
            alt=""
          />
        </picture>

        {!isEntering ? (
          <div className="splash__content">
            <h1 className="splash__headline">
              <span className="splash__line">
                <span>The</span>{" "}
                <span>world</span>{" "}
                <span>has</span>
              </span>{" "}
              <span className="splash__line">
                <span>its rules,</span>{" "}
                <span>we have</span>
              </span>{" "}
              <span className="splash__line">our</span>{" "}
              <img
                className="splash__rhythm"
                src={`${assets}Rhythm..webp`}
                srcSet={`${assets}Rhythm.-640.webp 640w, ${assets}Rhythm..webp 1675w`}
                sizes="(max-aspect-ratio: 1/1) 67vw, min(44vw, 67vh)"
                width={1675}
                height={597}
                decoding="async"
                alt="Rhythm."
              />
            </h1>
            <button
              className="splash__enter"
              data-cursor-color="white"
              type="button"
              onClick={enterSite}
            >
              Get into the hour
              <span className="splash__arrow" aria-hidden="true">↗</span>
            </button>
            <a
              href={`${assets}events/the-pilot-episode.html`}
              className="mt-3 font-mono text-xs text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              The Pilot Episode · Akure event details
            </a>
          </div>
        ) : (
          <div className="splash__hourglass" aria-hidden="true">
            <span className="splash__hourglass-chamber splash__hourglass-chamber--upper" />
            <span className="splash__hourglass-chamber splash__hourglass-chamber--lower" />
          </div>
        )}
      </div>
    </div>
  );
}
