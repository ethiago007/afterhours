import { motion } from "motion/react";
import PulseDot from "../Components/PulseDot";
import frequencyHeading from "../assets/Frequency.svg"; 
import FEEL from "../assets/feel.webp";
import UNFILTERED from "../assets/unfiltered.webp";
import FIND from "../assets/find.webp";

const cards = [
  { src: FEEL },
  { src: UNFILTERED },
  { src: FIND },
];

export default function Hero4() {
  return (
    <section id="frequency" className="px-5 text-white md:px-[50px]">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-12 md:gap-[86px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="flex flex-col gap-8 md:gap-[51px]">
            {/* Red light badge with echo */}
            <PulseDot size="lg" className="self-start" />
            <h2>
              <img
                src={frequencyHeading}
                alt="Find your frequency"
                className="h-auto max-w-full"
              />
            </h2>
          </div>
          <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-base uppercase leading-[1.2] text-[#8a8a8a] md:max-w-[460px] md:text-justify">
            Different people. Different stories. Different energies. One space to
            experience it all.
          </p>
        </div>

        <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-7 md:overflow-visible">
          {cards.map((card) => (
            <motion.li
              key={card.src}
              className="group relative aspect-[375/570] min-w-[78%] snap-center overflow-hidden border border-[#525252] md:min-w-0"
            >
              <img
                src={card.src}
                loading="lazy"
                decoding="async"
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[158px] bg-gradient-to-t from-black/70 to-transparent" />
              {card.label && (
                <p className="absolute bottom-7 left-5 w-[110px] text-justify font-['IBM_Plex_Mono',ui-monospace,monospace] text-base font-bold leading-[1.15] text-white">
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