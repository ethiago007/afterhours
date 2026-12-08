// src/Hero/Hero2.jsx
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import TypewriterText, { SECONDS_PER_CHARACTER } from "./TypewriterText";
import "./Hero2.css";

const assets = import.meta.env.BASE_URL;
const SLIDES = [
  {
    id: "reason",
    photo: "1",
    label: "The reason we exist",
    headline: "We were never\nmade to fit the",
    headlineLabel: "We were never made to fit the routine.",
    artwork: { file: "Routine.webp", width: 1006, height: 360 },
  },
  {
    id: "sound",
    photo: "2",
    label: "The sound",
    headline: "Feel every .",
    headlineLabel: "Feel every frequency.",
    artwork: { file: "Frequency.webp", width: 1597, height: 470 },
    description: "From underground sounds to familiar favourites. The music sets the tone, you bring the energy.",
  },
  {
    id: "people",
    photo: "3",
    label: "The people",
    headline: "Your people",
    headlineLabel: "Find your people",
    artwork: { file: "Find.webp", width: 683, height: 472 },
    description: "Strangers become familiar faces. Connections happen without an introduction.",
  },
  {
    id: "freedom",
    photo: "4",
    label: "The freedom",
    headline: "Come as you",
    headlineLabel: "Come as you are",
    artwork: { file: "Are.webp", width: 821, height: 424 },
    description: "Express yourself. Own your energy. Leave the expectations outside.",
  },
];
const MARQUEE_TEXT = "THE WORLD HAS ITS RULES, WE HAVE OUR RHYTHM";
const AUTOPLAY_INTERVAL = 10000;
const ARTWORK_DURATION = 0.7;
const DRAG_START_DISTANCE = 8;
const SWIPE_DISTANCE = 40;
const TRACK_OFFSETS = Array.from({ length: SLIDES.length * 3 }, (_, i) => i - SLIDES.length);
const carouselPhotoSizes = "(width < 48rem) 86vw, (width < 72rem) 43vw, 442px";

function getSlideIndex(position) {
  return ((position % SLIDES.length) + SLIDES.length) % SLIDES.length;
}

export default function Hero2({ children, isRevealed = true }) {
  const carouselRef = useRef(null);
  const swipeRef = useRef(null);
  const isInView = useInView(carouselRef, { margin: "0px 0px -32px" });
  const hasBeenInView = useInView(carouselRef, { once: true, margin: "0px 0px -32px" });
  const reduceMotion = useReducedMotion();
  const [position, setPosition] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const index = getSlideIndex(position);
  const slide = SLIDES[index];
  const showCopy = isRevealed && (hasBeenInView || reduceMotion);
  const headlineDelay = slide.label.length * SECONDS_PER_CHARACTER;
  const headlineEnd = headlineDelay + slide.headline.length * SECONDS_PER_CHARACTER;
  const artworkAbove = slide.id === "people";
  const artworkOffset = artworkAbove ? -32 : 32;
  const artworkDelay = artworkAbove ? headlineDelay : headlineEnd;
  const descriptionDelay = Math.max(headlineEnd, artworkDelay + ARTWORK_DURATION);

  useEffect(() => {
    if (!isRevealed || !isInView || reduceMotion || isHovered || isFocused || isTouching) return;

    const autoplay = window.setTimeout(() => {
      setPosition((current) => current + 1);
    }, AUTOPLAY_INTERVAL);

    return () => window.clearTimeout(autoplay);
  }, [isFocused, isHovered, isInView, isRevealed, isTouching, position, reduceMotion]);

  function handleBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsFocused(false);
    }
  }

  function moveSlide(direction) {
    setPosition((current) => current + direction);
  }

  function goToSlide(slideIndex) {
    setPosition((current) => {
      const steps = getSlideIndex(slideIndex - current);
      return current + (steps > SLIDES.length / 2 ? steps - SLIDES.length : steps);
    });
  }

  function startSwipe(event) {
    if (event.pointerType !== "touch" || !event.isPrimary) return;

    swipeRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      dragLimit: event.currentTarget.clientWidth * 0.15,
      isDragging: false,
    };
    setIsTouching(true);
  }

  function dragSwipe(event) {
    const swipe = swipeRef.current;
    if (swipe?.pointerId !== event.pointerId) return;

    const x = event.clientX - swipe.x;
    const y = event.clientY - swipe.y;
    const track = event.currentTarget;

    if (!swipe.isDragging) {
      if (Math.abs(x) < DRAG_START_DISTANCE || Math.abs(x) <= Math.abs(y)) return;

      swipe.isDragging = true;
      track.setPointerCapture(event.pointerId);
      track.dataset.swiping = "true";
    }

    const offset = Math.max(-swipe.dragLimit, Math.min(swipe.dragLimit, x));
    track.style.setProperty("--swipe-offset", `${offset}px`);
  }

  function finishSwipe(event) {
    const swipe = swipeRef.current;
    if (swipe?.pointerId !== event.pointerId) return;

    swipeRef.current = null;
    delete event.currentTarget.dataset.swiping;
    event.currentTarget.style.removeProperty("--swipe-offset");
    setIsTouching(false);

    if (event.type !== "pointerup" || !swipe.isDragging) return;

    const x = event.clientX - swipe.x;
    const y = event.clientY - swipe.y;
    if (Math.abs(x) >= SWIPE_DISTANCE && Math.abs(x) > Math.abs(y)) {
      moveSlide(x < 0 ? 1 : -1);
    }
  }

  return (
    <section id="experience" className="story" tabIndex={-1}>
      {children}
      <div
        ref={carouselRef}
        className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 pt-12 sm:px-10 sm:pt-26 md:grid-cols-2 md:gap-16"
        role="group"
        aria-label="After Hours carousel"
        inert={!isRevealed}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setIsHovered(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setIsHovered(false);
        }}
        onFocus={() => setIsFocused(true)}
        onBlur={handleBlur}
      >
        <div className="story__copy">
          <div key={slide.id} className="story__slide-copy" data-slide={slide.id}>
            <div className="story__label">
              <span className="text-ah-white">{String(index + 1).padStart(2, "0")}</span>
              <span className="story__marker" aria-hidden="true" />
              <span className="relative">
                <TypewriterText text={slide.label} isActive={showCopy} />
              </span>
            </div>
            <h2 className="story__headline" aria-label={slide.headlineLabel}>
              <span className="story__headline-text" aria-hidden="true">
                <TypewriterText text={slide.headline} isActive={showCopy} delay={headlineDelay} />
              </span>
              <motion.img
                src={`${assets}carousel/${slide.artwork.file}`}
                loading="lazy"
                decoding="async"
                alt=""
                width={slide.artwork.width}
                height={slide.artwork.height}
                className="story__artwork"
                initial={reduceMotion ? false : { opacity: 0, y: artworkOffset }}
                animate={{ opacity: showCopy ? 1 : 0, y: showCopy ? 0 : artworkOffset }}
                transition={reduceMotion ? { duration: 0 } : {
                  delay: artworkDelay,
                  duration: ARTWORK_DURATION,
                  ease: "easeOut",
                }}
              />
            </h2>
            {slide.description && (
              <p className="story__description">
                <TypewriterText text={slide.description} isActive={showCopy} delay={descriptionDelay} />
              </p>
            )}
          </div>
        </div>

        <div className="story__carousel">
          <div
            className="story__carousel-track"
            style={{ "--preview-count": SLIDES.length - 1 }}
            onPointerDown={startSwipe}
            onPointerMove={dragSwipe}
            onPointerUp={finishSwipe}
            onPointerCancel={finishSwipe}
            onLostPointerCapture={(event) => {
              if (event.target === event.currentTarget) finishSwipe(event);
            }}
          >
            {TRACK_OFFSETS.map((offset) => {
              const slidePosition = position + offset;
              const slideIndex = getSlideIndex(slidePosition);
              const { photo, label } = SLIDES[slideIndex];
              const isPreview = offset > 0 && offset < SLIDES.length;

              return (
                <button
                  key={slidePosition}
                  type="button"
                  className="story__carousel-slide"
                  data-active={offset === 0}
                  style={{ "--slide-offset": offset, "--after-active": Number(offset > 0) }}
                  aria-label={`Show slide ${slideIndex + 1}: ${label}`}
                  aria-hidden={!isPreview}
                  disabled={!isPreview}
                  onClick={() => setPosition(slidePosition)}
                >
                  <img
                    src={`${assets}carousel/${photo}.webp`}
                    srcSet={`${assets}carousel/${photo}-768.webp 768w, ${assets}carousel/${photo}.webp 1200w`}
                    sizes={carouselPhotoSizes}
                    loading="lazy"
                    decoding="async"
                    alt=""
                    className="story__carousel-image"
                  />
                </button>
              );
            })}
          </div>

          <div className="story__carousel-controls">
            <button
              type="button"
              className="story__carousel-arrow"
              aria-label="Previous slide"
              onClick={() => moveSlide(-1)}
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>

            <div className="story__carousel-pagination">
              {SLIDES.map(({ id, label }, i) => (
                <button
                  key={id}
                  type="button"
                  className="story__carousel-page"
                  aria-label={`Go to slide ${i + 1}: ${label}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => goToSlide(i)}
                />
              ))}
            </div>

            <button
              type="button"
              className="story__carousel-arrow"
              aria-label="Next slide"
              onClick={() => moveSlide(1)}
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-16 overflow-hidden bg-ah-red py-3" data-cursor-color="white">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, groupIdx) => (
            <span key={groupIdx} className="flex items-center">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="mx-4 flex items-center text-sm font-semibold uppercase tracking-wide text-ah-white">
                  {MARQUEE_TEXT}
                  <span className="mx-4 h-2 w-2 bg-ah-white" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
