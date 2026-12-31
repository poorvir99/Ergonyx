// src/Components/Hero.jsx
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const products = [
  { name: "Lamp", image: "/products/lamp.webp", description: "Lighting, reimagined." },
  { name: "Decor", image: "/products/decor.webp", description: "Sculptures with character." },
  { name: "Figurine", image: "/products/figurine.webp", description: "Ideas made tangible." },
  { name: "Vase", image: "/products/vase.webp", description: "Form meets function." },
];

const headingLines = [
  { key: "ideas", content: <span className="font-light">Ideas take shape.</span> },
  {
    key: "design",
    content: (
      <span className="font-bold italic">
        Design comes to{" "}
        <span className="bg-[linear-gradient(transparent_66%,#F2C46A_66%,#F2C46A_90%,transparent_90%)] px-1">
          life.
        </span>
      </span>
    ),
  },
];

// How long one "print" takes, in seconds
const PRINT = { duration: 1.1, ease: [0.4, 0, 0.2, 1] };

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const product = products[activeIndex];

  return (
    <section id="home" className="bg-[#F9F8F6] px-6 py-12 text-[#4C4541] md:px-12 lg:px-16 lg:py-20">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 md:grid-cols-[1.1fr_1fr] lg:gap-24">
        {/* Text */}
        <div className="text-center md:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#AEAC78]/60 bg-[#FCF0DA] px-4 py-2 font-['Montserrat'] text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-[#EDC92C]" />
            3D printing studio in Bengaluru
          </p>

          <h1 className="mt-6 font-['Cormorant_Garamond'] text-[clamp(3rem,13vw,4.5rem)] leading-[0.98] tracking-[-0.02em] md:text-[clamp(3.25rem,6.5vw,6.5rem)]">
            {headingLines.map((line, i) => (
              <motion.span
                key={line.key}
                className="block"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
              >
                {line.content}
              </motion.span>
            ))}
          </h1>

          <p className="mx-auto mt-6 max-w-md font-['Montserrat'] text-sm leading-7 text-[#4C4541]/85 md:mx-0 md:text-base md:leading-8">
            From a sketch to something you can hold. We craft{" "}
            <strong className="font-semibold text-[#4C4541]">lamps, sculptures, figurines and vases</strong>,
            layer by layer.
          </p>

          <div className="mt-8 flex flex-col gap-3 font-['Montserrat'] sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#collections"
              className="rounded-full bg-[#4C4541] px-8 py-4 text-center text-sm font-semibold text-[#FCF0DA] transition-colors hover:bg-[#EDC92C] hover:text-[#4C4541] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4C4541]"
            >
              Explore collection
            </a>
            <a
              href="https://wa.me/919739346227"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#4C4541]/40 px-8 py-4 text-center text-sm font-semibold transition-colors hover:border-[#4C4541] hover:bg-[#FCF0DA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4C4541]"
            >
              Order something custom
            </a>
          </div>
        </div>

        {/* Showcase */}
        <div className="mx-auto w-full max-w-[520px]">
          {/* Arched stage */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-b-2xl rounded-t-full bg-[#FCF0DA]">
            {/* Print bed */}
            <div className="absolute inset-x-8 bottom-10 h-px bg-[#4C4541]/30" />

            {/* Product builds from the bottom up */}
            <motion.div
              key={product.name}
              initial={reduceMotion ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={PRINT}
              className="absolute inset-x-0 bottom-10 top-14 flex items-end justify-center px-10"
            >
              <img
                src={product.image}
                alt={`3D printed ${product.name.toLowerCase()}`}
                className="max-h-full max-w-full object-contain drop-shadow-[0_16px_14px_rgba(76,69,65,0.2)]"
              />
            </motion.div>

            {/* Print head line, follows the build */}
            {!reduceMotion && (
              <div className="pointer-events-none absolute inset-x-0 bottom-10 top-14">
                <motion.div
                  key={product.name}
                  initial={{ top: "100%", opacity: 1 }}
                  animate={{ top: "0%", opacity: [1, 1, 0] }}
                  transition={{ top: PRINT, opacity: { duration: PRINT.duration, times: [0, 0.85, 1] } }}
                  className="absolute inset-x-8 h-0.5 bg-[#EDC92C]"
                />
              </div>
            )}
          </div>

          {/* Selector */}
          <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-3">
            {products.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={activeIndex === index}
                className={`flex flex-col items-center gap-1 rounded-xl border-2 p-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C4541] sm:text-sm ${
                  activeIndex === index
                    ? "border-[#4C4541] bg-[#FCF0DA] font-semibold"
                    : "border-transparent hover:border-[#AEAC78]"
                }`}
              >
                <img src={item.image} alt="" className="h-12 w-full object-contain sm:h-16" />
                {item.name}
              </button>
            ))}
          </div>

          <p className="mt-4 text-center font-['Cormorant_Garamond'] text-2xl" aria-live="polite">
            {product.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;