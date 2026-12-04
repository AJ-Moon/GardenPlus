"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const slides = [
  {
    src: "/gardenplus-work/creative/hero-garden.webp",
    alt: "GardenPlus residential landscape with a timber gazebo, lawn and mature planting",
    position: "center center",
  },
  {
    src: "/gardenplus-work/development.jpg",
    alt: "Completed GardenPlus lawn with mature trees and landscape planting",
    position: "center center",
  },
  {
    src: "/gardenplus-work/creative/fountain-garden.webp",
    alt: "GardenPlus fountain garden with flowering borders and mature planting",
    position: "center center",
  },
] as const;

const motionQuery = "(prefers-reduced-motion: reduce)";
const portraitQuery = "(max-aspect-ratio: 4/5)";

const heroWide = getImageProps({
  src: slides[0].src,
  alt: slides[0].alt,
  fill: true,
  sizes: "100vw",
  loading: "eager",
  className: "animate-hero-zoom object-cover",
}).props;

const heroPortrait = getImageProps({
  src: "/gardenplus-work/creative/hero-portrait.webp",
  alt: slides[0].alt,
  fill: true,
  sizes: "100vw",
}).props;

function subscribeToMotion(notify: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [mounted, setMounted] = useState([0]);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [hovering, setHovering] = useState(false);
  const decoded = useRef(new Set<number>([0]));
  const requested = useRef(0);
  const carousel = useRef<HTMLElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
  const isPlaying = playing ?? !reducedMotion;

  const showSlide = useCallback((index: number) => {
    requested.current = index;
    setMounted((previous) => previous.includes(index) ? previous : [...previous, index]);
    if (decoded.current.has(index)) setActiveSlide(index);
  }, []);

  useEffect(() => {
    if (!isPlaying || (hovering && playing !== true)) return;
    const element = carousel.current;
    let inView = typeof IntersectionObserver === "undefined";
    let timer: number | undefined;
    function schedule() {
      window.clearInterval(timer);
      if (inView && !document.hidden) {
        timer = window.setInterval(() => showSlide((activeSlide + 1) % slides.length), 6500);
      }
    }
    const observer = element && typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          schedule();
        })
      : undefined;
    if (observer && element) observer.observe(element);
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearInterval(timer);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [activeSlide, hovering, isPlaying, playing, showSlide]);

  function goTo(index: number) {
    setPlaying(false);
    showSlide(index);
  }

  function imageLoaded(index: number) {
    decoded.current.add(index);
    if (requested.current === index) setActiveSlide(index);
  }

  return (
    <section
      ref={carousel}
      className="relative h-[100dvh] min-h-[560px] w-full overflow-hidden bg-black"
      aria-roledescription="carousel"
      aria-label="GardenPlus project highlights"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible") && !event.currentTarget.contains(event.relatedTarget)) {
          setPlaying(false);
        }
      }}
    >
      <link rel="preload" as="image" media={portraitQuery} imageSrcSet={heroPortrait.srcSet} imageSizes={heroPortrait.sizes} />
      <link rel="preload" as="image" media={`not all and ${portraitQuery}`} imageSrcSet={heroWide.srcSet} imageSizes={heroWide.sizes} />
      <div className="absolute inset-0" aria-live={isPlaying ? "off" : "polite"}>
        {slides.map((slide, index) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === activeSlide ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={index !== activeSlide}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
          >
            {index === 0 && (
              <picture>
                <source media={portraitQuery} srcSet={heroPortrait.srcSet} sizes={heroPortrait.sizes} />
                <img {...heroWide} alt={index === activeSlide ? slide.alt : ""} />
              </picture>
            )}
            {index !== 0 && mounted.includes(index) && (
              <Image
                src={slide.src}
                alt={index === activeSlide ? slide.alt : ""}
                fill
                sizes="100vw"
                loading="eager"
                onLoad={() => imageLoaded(index)}
                onError={() => {
                  if (index !== activeSlide) setMounted((previous) => previous.filter((slide) => slide !== index));
                }}
                style={{ objectPosition: slide.position }}
                className="animate-hero-zoom object-cover"
              />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
      </div>

      <div className="gp-hero-controls" data-gp-js role="group" aria-label="Slideshow controls">
        <button
          type="button"
          onClick={() => setPlaying(!isPlaying)}
          className="gp-hero-rotation gp-hero-button"
          aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
        >
          {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={() => goTo((requested.current - 1 + slides.length) % slides.length)}
          className="gp-hero-prev gp-hero-button"
          aria-label="Show previous project image"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="gp-hero-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(index)}
              className="flex h-11 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label={`Show slide ${index + 1}`}
              aria-current={index === activeSlide ? "true" : undefined}
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${index === activeSlide ? "w-7 bg-white" : "w-2 bg-white/55"}`}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo((requested.current + 1) % slides.length)}
          className="gp-hero-next gp-hero-button"
          aria-label="Show next project image"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="gp-hero-content relative z-10 flex h-full items-center justify-center px-6">
        <div className="max-w-4xl text-center">
          {/* SEO 2026-11: the H1 names the business and what it does; the
              slogan keeps its visual treatment as a paragraph. */}
          <h1 className="mb-4 animate-rise-in-visible text-sm font-medium uppercase tracking-[0.3em] text-white/80 [animation-delay:80ms]">
            GardenPlus: Landscaping Company in Lahore, Pakistan
          </h1>

          <p className="animate-rise-in-visible font-serif text-5xl font-light leading-tight tracking-tight text-white [animation-delay:160ms] md:text-6xl lg:text-7xl">
            <span className="block">Grow Beautiful.</span>
            <span className="mt-2 block italic font-normal">Live Green.</span>
          </p>

          <p className="mx-auto mt-8 max-w-2xl animate-rise-in-visible text-lg leading-relaxed text-white/80 [animation-delay:320ms] md:text-xl">
            From landscape planning and civil works to planting, irrigation and
            maintenance, GardenPlus delivers complete outdoor projects across
            Pakistan.
          </p>

          <div className="mt-12 flex animate-rise-in flex-col items-center justify-center gap-4 [animation-delay:480ms] sm:flex-row">
            <Link
              href="/contact"
              prefetch={false}
              className="bg-white px-8 py-4 font-medium tracking-wide text-foreground transition-all hover:bg-accent hover:shadow-xl hover:shadow-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/portfolio"
              prefetch={false}
              className="border border-white/40 px-8 py-4 font-medium tracking-wide text-white transition-all hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </div>

    </section>
  );
}
