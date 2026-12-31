// src/Components/GalleryCarousel.jsx

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const SLIDE_MS = 6000;
const IMAGE_PATH = "/Images/Carousel_Images";

// Replace each alt text with a description of what is in your photo
const galleryImages = [
  "3D printed lamp",
  "Decorative statue",
  "Desk organizer",
].map((alt, i) => ({
  alt,
  mobile: `${IMAGE_PATH}/carousel_${i + 1}_mobile.jpeg`, // 1080 x 960
  tablet: `${IMAGE_PATH}/carousel_${i + 1}_tablet.png`, // 1600 x 1200
  desktop: `${IMAGE_PATH}/carousel_${i + 1}_desktop.png`, // 2400 x 900
}));

const GalleryCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Restarts whenever the slide changes, so clicking a dot gives a full turn
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    }, SLIDE_MS);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <section id="gallery" className="bg-transparent">
      {/* Heading */}
      <div className="mb-8 flex items-center gap-5 px-6 md:px-12 lg:px-16">
        <h2 className="shrink-0 font-['Cormorant_Garamond'] text-3xl font-bold text-[#4C4541] md:text-4xl">
          Our Gallery
        </h2>
        <div className="h-px flex-1 bg-[#AEAC78]/50" />
      </div>

      {/* Full-width slider: its shape matches the image for each screen size */}
      <div className="relative aspect-[9/8] w-full overflow-hidden sm:aspect-[4/3] lg:aspect-[8/3]">
        {galleryImages.map((item, index) => (
          <picture
            key={item.desktop}
            aria-hidden={index !== currentIndex}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <source media="(min-width: 1024px)" srcSet={item.desktop} />
            <source media="(min-width: 640px)" srcSet={item.tablet} />
            <img
              src={item.mobile}
              alt={item.alt}
              className="h-full w-full object-cover"
            />
          </picture>
        ))}

        {/* Soft shade so the white dots show on bright photos */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/45 to-transparent" />

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-6 md:bottom-10">
          {galleryImages.map((item, index) => (
            <button
              key={item.desktop}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show slide ${index + 1}`}
              aria-current={index === currentIndex}
              className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {index === currentIndex ? (
                <svg viewBox="0 0 20 20" className="h-5 w-5 -rotate-90">
                  <motion.circle
                    cx="10"
                    cy="10"
                    r="7"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                  />
                </svg>
              ) : (
                <span className="h-3 w-3 rounded-full bg-white" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryCarousel;