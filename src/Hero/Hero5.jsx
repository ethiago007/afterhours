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
          className="flex min-h-16 w-full items-center justify-center bg-ah-red px-6 py-4 text-center font-ibm-plex-mono text-xl font-bold uppercase leading-tight text-white hover:bg-[#c51616] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ah-black sm:w-auto sm:min-w-80 md:min-h-20 md:text-2xl"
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
