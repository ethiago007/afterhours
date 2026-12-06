import { motion } from "framer-motion";
import hourG from "../assets/Union.png";
import hero3ph from "../assets/hero3bg.png";
import calendar from "../assets/bi_calendar2-date-fill.png";
import location from "../assets/boxicons_location-alt-filled.png";
import time from "../assets/famicons_time-sharp.png";
import right from "../assets/akar-icons_arrow-up-right.png";
import PulseDot from "../Components/PulseDot";

const content = {
  title: "THE PILOTEPISODE",
  episode: "EP. 001",
  episodeTail: " — THE BEGINNING.",
  storyLight: "EVERY GREAT STORY STARTS SOMEWHERE.",
  storyBold: "OURS STARTS AFTER DARK.",
  buttons: [
    { label: "VIEW", href: "#events", primary: true },
    { label: "GET TICKETS", href: "#tickets", primary: false },
  ],
  details: [
    { icon: calendar, text: "19TH DEC. 2026" },
    { icon: location, text: "PALMS HOTEL, IJAPO ESTATE" },
    { icon: time, text: "9PM TILL SUNRISE" },
  ],
};

export default function Hero3() {
  return (
    <section
      id="hero-3"
      className="bg-[#eb1919] pb-12 pt-10 text-white md:pb-[81px] md:pt-[69px]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-5 md:gap-[72px] md:px-[50px]">
        {/* Header row: title block on the left, big white light badge on the right */}
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between">
          <header className="flex flex-col items-center gap-6 text-center md:w-[372px] md:items-start md:gap-9 md:text-left">
            <img
              src={hourG}
              alt=""
              className="h-[25px] w-[7px] md:h-10 md:w-3"
            />
            <div className="flex w-full flex-col items-center gap-3 md:items-start md:gap-[18px]">
              <h2 className="font-['Formula_Condensed','League_Gothic',Impact,sans-serif] text-[41px] font-bold leading-[0.94] tracking-[-0.41px] md:whitespace-nowrap md:text-[73px] md:tracking-[-0.73px]">
                {content.title}
              </h2>
              <p className="font-['IBM_Plex_Mono',ui-monospace,monospace] text-[11px] font-medium leading-[0.94] tracking-[-0.2px] md:text-[20px]">
                <span className="font-bold">{content.episode}</span>
                {content.episodeTail}
              </p>
            </div>
          </header>

          {/* 84px badge on desktop, small one in the corner on mobile */}
          <div className="hidden md:block">
            <PulseDot size="xl" tone="white" />
          </div>
          <div className="absolute right-0 top-0 md:hidden">
            <PulseDot size="sm" tone="white" />
          </div>
        </div>

        {/* Photo + details. Stacked on mobile, overlay bar on desktop */}
        <div className="flex flex-col gap-6 md:relative md:block md:h-[635px] md:gap-0 md:overflow-hidden">
          <div className="h-[450px] overflow-hidden md:absolute md:inset-0 md:h-full">
            <motion.img
              src={hero3ph}
              alt="Guests at an After Hours night in red-tinted sunglasses"
              className="h-full w-full object-cover object-[center_31%]"
              initial={{ scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="flex flex-col gap-6 md:absolute md:inset-x-0 md:bottom-0 md:gap-6 md:bg-black/30 md:p-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-4 md:gap-[26px] lg:w-[656px]">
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

            <div className="flex w-full gap-3 md:w-auto md:gap-5">
              {content.buttons.map((b) => (
                <motion.a
                  key={b.label}
                  href={b.href}
                  className={`flex h-[42px] flex-1 items-center justify-center gap-4 border-[0.5px] border-white px-5 font-['IBM_Plex_Mono',ui-monospace,monospace] text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:h-[55px] md:flex-none md:text-base ${
                    b.primary ? "bg-[#eb1919]" : "bg-[rgba(5,5,5,0.5)]"
                  }`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {b.label}
                  <img src={right} alt="" className="hidden h-6 w-6 md:block" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}