import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const SIZES = {
  // Ring + dot sizes match the Figma badges
  xl: { ring: "h-[84px] w-[84px] border-2", dot: "h-10 w-10", maxScale: 1.9 }, // hero 3
  lg: { ring: "h-[42px] w-[42px] border", dot: "h-5 w-5", maxScale: 2.6 }, // hero 4
  sm: { ring: "h-5 w-5 border-[0.5px]", dot: "h-2.5 w-2.5", maxScale: 2.4 }, // footer
};

const TONES = {
  red: { border: "border-[#eb1919]", fill: "bg-[#eb1919]", echo: "bg-[#eb1919]/20" },
  white: { border: "border-white", fill: "bg-white", echo: "bg-white/20" },
};

export default function PulseDot({
  size = "lg",
  tone = "red",
  echoes = 2,
  duration = 2.8,
  className = "",
}) {
  const badgeRef = useRef(null);
  const isInView = useInView(badgeRef);
  const reduceMotion = useReducedMotion();
  const s = SIZES[size];
  const t = TONES[tone];

  return (
    <span
      ref={badgeRef}
      className={`relative flex shrink-0 items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {/* Echo rings: expand outward and fade, staggered so one is always travelling */}
      {!reduceMotion && isInView &&
        Array.from({ length: echoes }).map((_, i) => (
          <motion.span
            key={i}
            className={`absolute rounded-full ${t.border} ${t.echo} ${s.ring}`}
            initial={{ opacity: 0 }}
            animate={{ scale: [1, s.maxScale], opacity: [0.55, 0] }}
            transition={{
              duration,
              ease: "easeOut",
              repeat: Infinity,
              delay: (i * duration) / echoes,
            }}
          />
        ))}

      {/* The badge itself */}
      <span
        className={`relative flex items-center justify-center rounded-full ${t.border} ${s.ring}`}
      >
        <span className={`rounded-full ${t.fill} ${s.dot}`} />
      </span>
    </span>
  );
}
