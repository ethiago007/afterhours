import { motion } from "motion/react";
import hourG from "../assets/Union.webp";
import hero3ph from "../assets/hero3bg.webp";
import hero3Small from "../assets/hero3bg-960.webp";
import calendar from "../assets/bi_calendar2-date-fill.webp";
import location from "../assets/boxicons_location-alt-filled.webp";
import time from "../assets/famicons_time-sharp.webp";
import right from "../assets/akar-icons_arrow-up-right.webp";
import PulseDot from "../Components/PulseDot";

const content = {
  title: "THE PILOTEPISODE",
  episode: "EP. 001",
  episodeTail: " — THE BEGINNING.",
  storyLight: "EVERY GREAT STORY STARTS SOMEWHERE.",
  storyBold: "OURS STARTS AFTER DARK.",
  buttons: [
    { label: "GET TICKETS", href: "https://Harpen.in/after-hours", primary: true },
    { label: "VIEW", href: `${import.meta.env.BASE_URL}events/the-pilot-episode.html`, ariaLabel: "View The Pilot Episode event details", primary: false },
  ],
  details: [
    { icon: calendar, text: "19TH DEC. 2026" },
    { icon: location, text: "PALMS HOTEL, IJAPO ESTATE" },
    { icon: time, text: "10PM TILL SUNRISE" },
  ],
};

export default function Hero3() {
  return (
    <section
      id="events"
      aria-labelledby="events-title"
      tabIndex={-1}
      className="bg-[#eb1919] pb-12 pt-10 text-white md:pb-20.25 md:pt-17.25"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:gap-18 md:px-12.5">
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between">
          <header className="flex flex-col items-center gap-6 text-center md:w-93 md:items-start md:gap-9 md:text-left">
            <img
              src={hourG}
              alt=""
              className="h-6.25 w-1.75 md:h-10 md:w-3"
            />
            <div className="flex w-full flex-col items-center gap-3 md:items-start md:gap-4.5">
              <h2
                id="events-title"
                className="font-['Formula_Condensed','League_Gothic',Impact,sans-serif] text-[41px] font-bold leading-[0.94] tracking-[-0.41px] md:whitespace-nowrap md:text-[73px] md:tracking-[-0.73px]"
              >
                {content.title}
              </h2>
              <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-[11px] font-medium leading-[0.94] tracking-[-0.2px] md:text-[20px]">
                <span className="font-bold">{content.episode}</span>
                {content.episodeTail}
              </p>
            </div>
          </header>

          <div className="hidden md:block">
            <PulseDot size="xl" tone="white" />
          </div>
          <div className="absolute right-0 top-0 md:hidden">
            <PulseDot size="sm" tone="white" />
          </div>
        </div>

        <div className="flex flex-col gap-6 md:relative md:block md:h-158.75 md:gap-0 md:overflow-hidden">
          <div className="h-112.5 overflow-hidden md:absolute md:inset-0 md:h-full">
            <motion.img
              src={hero3ph}
              srcSet={`${hero3Small} 960w, ${hero3ph} 2000w`}
              sizes="(width < 48rem) calc(100vw - 40px), (width < 80rem) calc(100vw - 100px), 1180px"
              loading="lazy"
              decoding="async"
              alt="Guests at an After Hours night in red-tinted sunglasses"
              className="h-full w-full object-cover object-[center_31%]"
              initial={{ scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="flex flex-col gap-6 md:absolute md:inset-x-0 md:bottom-0 md:gap-6 md:bg-black/30 md:p-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-4 md:gap-6.5 lg:w-164">
              <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-[18px] leading-[0.94] tracking-[-0.24px] md:text-justify md:text-[24px]">
                <span>{content.storyLight}</span>{" "}
                <span className="font-bold">{content.storyBold}</span>
              </p>
              <ul className="flex flex-wrap items-center gap-x-3.5 gap-y-3">
                {content.details.map((d) => (
                  <li key={d.text} className="flex items-center gap-2.5 md:gap-3">
                    <img src={d.icon} alt="" className="h-3.5 w-3.5 md:h-5 md:w-5" />
                    <span className="whitespace-nowrap font-['IBM_Plex_Mono',ui-monospace,monospace] text-[10px] font-bold leading-[0.94] tracking-[-0.16px] md:text-base">
                      {d.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:shrink-0 sm:flex-row sm:items-center md:gap-5">
              {content.buttons.map((button) => (
                <motion.a
                  key={button.label}
                  href={button.href}
                  aria-label={button.ariaLabel}
                  className={`flex items-center justify-center gap-3 border-white font-ibm-plex-mono font-bold leading-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                    button.primary
                      ? "min-h-16 border-2 bg-white px-6 py-4 text-xl text-ah-black hover:bg-ah-grey sm:min-w-64 md:min-h-20 md:min-w-72 md:text-2xl"
                      : "min-h-11 self-start border bg-black/50 px-5 text-sm text-white sm:self-auto md:min-h-13.75 md:text-base"
                  }`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {button.label}
                  <img src={right} alt="" className={`size-6 shrink-0 ${button.primary ? "brightness-0" : "hidden md:block"}`} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
