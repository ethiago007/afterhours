import { useEffect, useEffectEvent, useState } from "react";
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

export default function Splash({ onEnter, onReveal, onFinish }) {
  const [hourglassDuration, setHourglassDuration] = useState(null);
  const isEntering = hourglassDuration !== null;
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

    const timeout = window.setTimeout(() => {
      setScrollLocked(false);
      finish();
    }, hourglassDuration + exitDurationMs);
    return () => window.clearTimeout(timeout);
  }, [hourglassDuration]);

  function enterSite() {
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
      className={`splash splash--${isEntering ? "entering" : "idle"}`}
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
      <div className="splash__scene">
        <img
          className="splash__background"
          src={`${assets}splashpagebg-1920.webp`}
          srcSet={`${assets}splashpagebg-1280.webp 1280w, ${assets}splashpagebg-1920.webp 1920w, ${assets}splashpagebg-2560.webp 2560w`}
          sizes="100vw"
          fetchPriority="high"
          decoding="async"
          alt=""
        />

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
              <img className="splash__rhythm" src={`${assets}Rhythm..webp`} decoding="async" alt="Rhythm." />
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