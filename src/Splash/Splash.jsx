import { useEffect, useEffectEvent, useState } from "react";
import "./Splash.css";

const assets = import.meta.env.BASE_URL;
const hourglassDurationMs = 3750;
const reducedHourglassDurationMs = 650;
const exitDurationMs = 450;

export default function Splash({ onEnter, onReveal, onFinish }) {
  const [hourglassDuration, setHourglassDuration] = useState(null);
  const isEntering = hourglassDuration !== null;
  const finish = useEffectEvent(() => onFinish?.());

  useEffect(() => {
    if (hourglassDuration === null) return;

    const timeout = window.setTimeout(() => finish(), hourglassDuration + exitDurationMs);
    return () => window.clearTimeout(timeout);
  }, [hourglassDuration]);

  function enterSite() {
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
      style={isEntering ? {
        "--splash-hourglass-duration": `${hourglassDuration}ms`,
        "--splash-exit-duration": `${exitDurationMs}ms`,
      } : undefined}
    >
      <span className="sr-only" role="status">
        {isEntering && "Entering After Hours"}
      </span>
      <div className="splash__scene">
        <img className="splash__background" src={`${assets}splashpagebg.png`} alt="" />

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
              <img className="splash__rhythm" src={`${assets}Rhythm..png`} alt="Rhythm." />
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
