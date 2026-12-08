import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import "./CountdownBox.css";

const EVENT_DATE = new Date("2026-12-19T22:00:00+01:00");
const GET_TICKETS_URL = "https://harpen.in/after-hours";

function useCountdown(target) {
  const [remaining, setRemaining] = useState(() => target.getTime() - Date.now());

  useEffect(() => {
    const id = setInterval(() => setRemaining(target.getTime() - Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);

  const totalSeconds = Math.max(0, Math.floor(remaining / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor(totalSeconds / 3600) % 24,
    minutes: Math.floor(totalSeconds / 60) % 60,
    seconds: totalSeconds % 60,
  };
}

export default function CountdownBox({ className = "", isRevealed = true }) {
  const timerRef = useRef(null);
  const isInView = useInView(timerRef, { once: true, margin: "0px 0px -32px" });
  const reduceMotion = useReducedMotion();
  const [introValues, setIntroValues] = useState([0, 0, 0]);
  const { days, hours, minutes, seconds } = useCountdown(EVENT_DATE);
  const isFinished = days + hours + minutes + seconds === 0;
  const time = days > 0
    ? [[days, "day"], [hours, "hour"], [minutes, "minute"]]
    : [[hours, "hour"], [minutes, "minute"], [seconds, "second"]];
  const [smallestValue] = time.at(-1);
  const sandCycle = days > 0 ? `${days}d-${hours}h` : `${hours}h-${minutes}m`;

  const startCountUp = useEffectEvent(() => {
    const targets = time.map(([value]) => value);
    const frameCount = Math.max(30, ...targets);
    let frame = 0;
    const interval = window.setInterval(() => {
      frame += 1;
      if (frame === frameCount) {
        window.clearInterval(interval);
        setIntroValues(null);
      } else {
        setIntroValues(targets.map((value) => Math.floor(value * frame / frameCount)));
      }
    }, 32);
    return () => window.clearInterval(interval);
  });

  useEffect(() => {
    if (!isInView || reduceMotion) return;
    return startCountUp();
  }, [isInView, reduceMotion]);

  return (
    <div className={`countdown ${className}`}>
      <div className="countdown__panel" data-cursor-color="white">
        <span
          className="countdown__hourglass"
          aria-hidden="true"
          style={{ "--sand-remaining": smallestValue / 60 }}
        >
          <span key={sandCycle} className="countdown__sand">
            {!isFinished && <span className="countdown__sand-stream" />}
          </span>
        </span>
        <p className="countdown__label">Countdown to next event</p>
        <p
          ref={isRevealed ? timerRef : null}
          className="countdown__time"
          role="timer"
          aria-label={time.map(([value, unit]) => `${value} ${unit}${value === 1 ? "" : "s"}`).join(", ")}
        >
          {time.map(([value, unit], index) => {
            const displayedValue = reduceMotion ? value : (introValues?.[index] ?? value);
            return <span key={unit} aria-hidden="true">{String(displayedValue).padStart(2, "0")}</span>;
          })}
        </p>
        {GET_TICKETS_URL ? (
          <a className="countdown__tickets" href={GET_TICKETS_URL}>Get tickets</a>
        ) : (
          <button className="countdown__tickets" type="button" disabled>Get tickets</button>
        )}
      </div>
    </div>
  );
}
