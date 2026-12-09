
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const products = [
  {
    name: "Decor",
    image: "/products/decor.webp",
    position: "product-decor",
    link: "#decor",
    delay: 0,
  },
  {
    name: "Lamps",
    image: "/products/lamp.webp",
    position: "product-lamp",
    link: "#lamps",
    delay: 0.2,
  },
  {
    name: "Figurines",
    image: "/products/figurine.webp",
    position: "product-figurine",
    link: "#figurines",
    delay: 0.4,
  },
  {
    name: "Silicone Molds",
    image: "/products/silicone-mold.webp",
    position: "product-mold",
    link: "#silicone-molds",
    delay: 0.6,
  },
  {
    name: "Handcraft",
    image: "/products/handcraft.webp",
    position: "product-handcraft",
    link: "#handcraft",
    delay: 0.8,
  },
  
    {
    name: "vase",
    image: "/products/vase.webp",
    position: "product-vase",
    link: "#vase",
    delay: 0.4,
  },
];

const Hero =()=>{
    return(
       <section
      id="home"
      className="hero-section relative flex min-h-screen items-center justify-center overflow-hidden px-5"
    >
      {/* Floating product images */}
      {products.map((product) => (
        <motion.a
          key={product.name}
          href={product.link}
          className={`floating-product ${product.position}`}
          aria-label={`Explore ${product.name}`}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: product.delay,
            ease: "easeOut",
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
          />
        </motion.a>
      ))}

      {/* Main hero content */}
      <div className="hero-content relative z-10 mx-auto max-w-5xl text-center">
        <motion.p
          className="mb-5 text-xs font-medium uppercase tracking-[0.35em] text-[#829B94] md:text-sm"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Creative 3D Printing Studio
        </motion.p>

        <motion.h1
          className="hero-title text-[#303B3D]"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Ideas take shape.
          <br />
          <span className="hero-title-accent">
            Art meets innovation.
          </span>
        </motion.h1>
{/* 
        <motion.p
          className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#687572] md:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Transforming imagination into tangible creations
          through the art of 3D printing.
        </motion.p> */}

        <motion.a
          href="#collections"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#303B3D] px-7 py-3.5 text-sm text-white transition-all duration-300 hover:bg-[#829B94]"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Explore Creations
          <ArrowUpRight size={16} />
        </motion.a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#303B3D]/70">
        <span className="text-[10px] uppercase tracking-[0.25em]">
          Scroll to explore
        </span>
        <ArrowDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}

export default Hero;
