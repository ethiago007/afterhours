import { useEffect, useState } from "react";
import { animate, useReducedMotion } from "motion/react";

export const SECONDS_PER_CHARACTER = 0.032;

export default function TypewriterText({ text, isActive, delay = 0 }) {
  const reduceMotion = useReducedMotion();
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    if (!isActive || reduceMotion) return;

    const typing = animate(0, text.length, {
      delay,
      duration: text.length * SECONDS_PER_CHARACTER,
      ease: "linear",
      onUpdate: (length) => setTypedLength(Math.floor(length)),
    });

    return () => typing.stop();
  }, [delay, isActive, reduceMotion, text]);

  const visibleLength = reduceMotion && isActive ? text.length : typedLength;
  const isTyping = visibleLength > 0 && visibleLength < text.length;

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, visibleLength)}
        {isTyping && <span className="absolute mt-[0.2em] h-[1em] w-0.5 bg-ah-red" />}
        <span className="invisible">{text.slice(visibleLength)}</span>
      </span>
    </>
  );
}
