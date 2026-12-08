import { motion, useReducedMotion } from "motion/react";
import Navbar from "../Navbar/Navbar";
import TypewriterText from "./TypewriterText";
import { fullscreenSizes, heroPhoto, portraitMedia } from "../fullscreenPhotos";
import "./Hero1.css";

const assets = import.meta.env.BASE_URL;
const tagline = "A space for the restless, the expressive and everyone who knows life happens beyond the ordinary.";
const logoFadeDuration = 0.65;

export default function Hero1({ isRevealed = true }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      inert={!isRevealed}
      className="experience"
    >
      <picture className="experience__backdrop">
        <source media={portraitMedia} srcSet={heroPhoto.portraitSrcSet} sizes={fullscreenSizes} />
        <motion.img
          src={heroPhoto.src}
          srcSet={heroPhoto.srcSet}
          sizes={fullscreenSizes}
          fetchPriority="high"
          decoding="async"
          alt=""
          width={3840}
          height={2706}
          className="experience__photo"
          initial={false}
          animate={{ scale: isRevealed || reduceMotion ? 1 : 1.08 }}
          transition={{ duration: reduceMotion ? 0 : 1.2, ease: "easeOut" }}
        />
      </picture>
      <Navbar />

      <div className="experience__content">
        <motion.h1
          className="experience__wordmark"
          initial={{ opacity: 0 }}
          animate={{ opacity: isRevealed ? 1 : 0 }}
          transition={{ duration: reduceMotion ? 0 : logoFadeDuration, ease: "easeOut" }}
        >
          <img
            src={`${assets}logo.webp`}
            alt="After Hours"
            width={546}
            height={117}
            decoding="async"
            className="h-auto w-full"
          />
        </motion.h1>
        <p className="experience__tagline">
          <TypewriterText text={tagline} isActive={isRevealed} delay={logoFadeDuration} />
        </p>
      </div>
    </section>
  );
}
