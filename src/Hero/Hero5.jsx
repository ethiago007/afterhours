import { motion } from "motion/react";
import right from "../assets/teeth.webp";
import rightSmall from "../assets/teeth-800.webp";

export default function Hero5() {
  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-title"
      tabIndex={-1}
      className="grid bg-white md:min-h-[477px] md:grid-cols-[913fr_367fr]"
    >
      <div className="flex flex-col items-start justify-center gap-10 px-5 py-14 md:gap-[50px] md:px-[50px] md:py-10">
        <div className="flex w-full flex-col gap-5">
          <h2
            id="waitlist-title"
            className="font-['Formula_Condensed','League_Gothic',Impact,sans-serif] text-[44px] font-bold leading-[normal] text-[#eb1919] md:text-[64px] lg:text-[96px]"
          >
            DON'T JUST HEAR ABOUT IT.
          </h2>
          <p className="max-w-[647px] font-['IBM_Plex_Mono',ui-monospace,monospace] text-sm uppercase leading-[1.2] text-[#262626] md:text-justify md:text-[18px]">
            <strong className="font-bold">Get on the list. </strong>
            Planning a night out with friends from FUTA in Akure, Elizade
            University in Ilara-Mokin, ABUAD in Ado-Ekiti or Achievers University
            in Owo? Get the next After Hours date and ticket news here.
          </p>
        </div>

        <motion.a
          href="https://Harpen.in/after-hours"
          className="flex items-center justify-center bg-[#eb1919] p-5 font-['IBM_Plex_Mono',ui-monospace,monospace] text-sm font-bold uppercase leading-[1.2] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#eb1919]"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          JOIN WAITLIST
        </motion.a>
      </div>

      <div className="h-[420px] md:h-auto">
        <img
          src={right}
          srcSet={`${rightSmall} 800w, ${right} 1101w`}
          sizes="(width < 48rem) 100vw, 29vw"
          loading="lazy"
          decoding="async"
          alt="Guest smiling in red sunglasses at an After Hours night"
          className="h-full w-full object-cover"
        />
      </div>
    </section>
  );
}
