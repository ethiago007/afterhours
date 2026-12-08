import { motion } from "motion/react";
import PulseDot from "../Components/PulseDot";
import frequencyHeading from "../assets/Frequency.svg"; 
import FEEL from "../assets/feel.webp";
import UNFILTERED from "../assets/unfiltered.webp";
import FIND from "../assets/find.webp";
import feelSmall from "../assets/feel-800.webp";
import unfilteredSmall from "../assets/unfiltered-800.webp";
import findSmall from "../assets/find-800.webp";

const cards = [
  { src: FEEL, small: feelSmall },
  { src: UNFILTERED, small: unfilteredSmall },
  { src: FIND, small: findSmall },
];

export default function Hero4() {
  return (
    <section id="frequency" className="px-5 text-white md:px-12.5">
      <div className="mx-auto flex max-w-295 flex-col gap-12 md:gap-21.5">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="flex flex-col gap-8 md:gap-12.75">
            {/* Red light badge with echo */}
            <PulseDot size="lg" className="self-start" />
            <h2>
              <img
                src={frequencyHeading}
                alt="Find your frequency"
                width={399}
                height={159}
                loading="lazy"
                decoding="async"
                className="h-auto max-w-full"
              />
            </h2>
          </div>
          <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-base uppercase leading-[1.2] text-[#8a8a8a] md:max-w-115 md:text-justify">
            Different people. Different stories. Different energies. One space to
            experience it all.
          </p>
        </div>

        <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto scrollbar-none md:grid md:grid-cols-3 md:gap-7 md:overflow-visible">
          {cards.map((card) => (
            <motion.li
              key={card.src}
              className="group relative aspect-375/570 min-w-[78%] snap-center overflow-hidden border border-[#525252] md:min-w-0"
            >
              <img
                src={card.src}
                srcSet={`${card.small} 800w, ${card.src} 1126w`}
                sizes="(width < 48rem) 77vw, (width < 80rem) 30vw, 376px"
                loading="lazy"
                decoding="async"
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-39.5 bg-linear-to-t from-black/70 to-transparent" />
              {card.label && (
                <p className="absolute bottom-7 left-5 w-27.5 text-justify font-['IBM_Plex_Mono',ui-monospace,monospace] text-base font-bold leading-[1.15] text-white">
                  {card.label}
                </p>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
