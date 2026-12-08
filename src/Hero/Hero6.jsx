import { motion } from "motion/react";
import lifeHappens from "../assets/After-Dark.svg";
import x from "../assets/bi_twitter-x.webp";
import tiktok from "../assets/akar-icons_tiktok-fill.webp";
import whatsapp from "../assets/akar-icons_whatsapp-fill.webp";
import instagram from "../assets/ant-design_instagram-filled.webp";
import snapchat from "../assets/akar-icons_snapchat-fill.webp";

const exploreLinks = [
  { label: "ABOUT US", href: "https://Harpen.in/after-hours" },
  { label: "UPCOMING EVENTS", href: "https://Harpen.in/after-hours" },
  { label: "THE COMMUNITY", href: "https://chat.whatsapp.com/LxqTr5jtYgx5y7YveI4c4S?s=cl&p=i&iam=2" },
];

const socials = [
  { name: "Snapchat", href: "https://snapchat.com/t/awri5cm5", src: snapchat },
  { name: "Instagram", href: "https://www.instagram.com/reel/DgkVW59ocV_/?avpt=MXcybjBwcThycThxaQ==", src: instagram },
  { name: "X", href: "https://x.com/aftr_hours8?s=11", src: x },
  { name: "WhatsApp", href: "https://chat.whatsapp.com/LxqTr5jtYgx5y7YveI4c4S?s=cl&p=i&iam=2", src: whatsapp },
  { name: "TikTok", href: "https://www.tiktok.com/@aftr_hours8?_r=1&_t=ZS-9ByUjI20k5c", src: tiktok },
];

const mono = "font-['IBM_Plex_Mono',ui-monospace,monospace]";

export default function Hero6() {
  return (
    <section id="community" className="px-5 text-white md:mt-[53px] md:px-[50px]">
      <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-y-[61px] lg:grid-cols-[auto_1fr] lg:gap-x-[clamp(40px,8.8vw,112px)] lg:gap-y-[155px]">
        {/* Explore */}
        <nav
          aria-label="Explore"
          className="col-start-1 row-start-1 -ml-2.5 flex flex-col gap-3 lg:ml-0 lg:mt-[9px]"
        >
          <p
            className={`${mono} px-5 py-2.5 text-xs font-bold leading-4 text-[#eb1919] lg:text-base lg:leading-normal lg:text-[#525252]`}
          >
            EXPLORE
          </p>
          <ul className="flex flex-col gap-[7px] lg:gap-5">
            {exploreLinks.map((link) => (
              <li key={link.label} className="flex">
                {/* Hover: red glow rising from the bottom + red underline (from Figma) */}
                <a
                  href={link.href}
                  className={`${mono} relative inline-flex h-[38px] w-fit items-center border-b-2 border-transparent px-5 py-2.5 text-sm font-medium uppercase text-white transition-colors duration-300 before:absolute before:inset-0 before:bg-gradient-to-b before:from-transparent before:to-[#eb1919]/40 before:opacity-0 before:transition-opacity before:duration-300 hover:border-[#eb1919] hover:before:opacity-100 focus-visible:border-[#eb1919] focus-visible:outline-none focus-visible:before:opacity-100 lg:h-[46px] lg:text-xl`}
                >
                  <span className="relative">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Follow the night */}
        <div className="col-start-2 row-start-1 -mr-2.5 flex w-[116px] flex-col gap-[22px] justify-self-end lg:col-span-2 lg:row-start-2 lg:mr-0 lg:w-auto lg:items-center lg:gap-[25px] lg:justify-self-center">
          <p
            className={`${mono} whitespace-nowrap text-xs font-bold leading-4 text-[#eb1919] lg:text-center lg:text-base lg:leading-normal lg:text-[#525252]`}
          >
            FOLLOW THE NIGHT
          </p>
          <ul className="grid w-[92px] grid-cols-2 gap-x-5 gap-y-[11px] self-end lg:flex lg:w-auto lg:items-center lg:gap-10 lg:self-auto">
            {socials.map((s) => (
              <li key={s.name}>
                <motion.a
                  href={s.href}
                  aria-label={s.name}
                  className="flex h-9 w-9 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#eb1919] lg:h-6 lg:w-6"
                  whileHover={{ y: -3 }}
                >
                  <img src={s.src} alt="" className="h-4 w-4 lg:h-6 lg:w-6" />
                </motion.a>
              </li>
            ))}
          </ul>
        </div>

        {/* Heading: the exact Figma artwork, scales with the space it has */}
        <h2 className="col-span-2 row-start-2 min-w-0 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:max-w-[855px]">
          <img
            src={lifeHappens}
            alt="Life happens after dark"
            width={871}
            height={250}
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
        </h2>
      </div>
    </section>
  );
}
