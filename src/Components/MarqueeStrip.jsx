import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";

const TEXT = "THE WORLD HAS ITS RULES, WE HAVE OUR RHYTHM";
const COPIES_PER_GROUP = 6; 
const SECONDS_PER_LOOP = 40; 

function Group({ hidden = false }) {
  return (
    <div
      className="flex shrink-0 items-center gap-[30px] pr-[30px] md:gap-[50px] md:pr-[50px]"
      aria-hidden={hidden || undefined}
    >
      {Array.from({ length: COPIES_PER_GROUP }).map((_, i) => (
        <Fragment key={i}>
          <p className="whitespace-nowrap font-['IBM_Plex_Mono'] text-[11px] font-semibold leading-[0.94] tracking-[-0.5px] text-white md:text-[20px] md:tracking-[-1px]">
            {TEXT}
          </p>
          <span className="h-1.5 w-1.5 shrink-0 bg-[#d9d9d9] md:h-2.5 md:w-2.5" />
        </Fragment>
      ))}
    </div>
  );
}

export default function MarqueeStrip() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex h-10 items-center overflow-hidden bg-[#eb1919] md:h-[67px]">
      <motion.div
        className="flex w-max"
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: SECONDS_PER_LOOP, ease: "linear", repeat: Infinity }}
      >
        <Group />
        <Group hidden />
      </motion.div>
    </div>
  );
}