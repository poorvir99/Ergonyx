// src/Components/NewReleases.jsx

import { Link } from "react-router-dom";
import { newReleases as products } from "../data/products";
import { ArrowRight } from "lucide-react";

const NewReleases = () => (
  <section id="new-releases" className="bg-[#F9F8F6] px-6 py-16 text-[#4C4541] md:px-12 lg:px-16 lg:py-24">
    <div className="mx-auto max-w-[1320px]">
      <div className="mb-10 flex items-end justify-between gap-4 border-b border-[#AEAC78]/50 pb-4">
        <h2 className="font-['Cormorant_Garamond'] text-4xl font-bold italic md:text-5xl">
          New releases
        </h2>
        <a href="/products" className="group flex shrink-0 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline">
          View all
          <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-3">
        {products.map((product) => (
         <li key={product.id}>
  <Link to={`/product/${product.id}`} className="group block">
    <div className="aspect-[4/5] overflow-hidden rounded-b-xl rounded-t-full bg-[#FCF0DA]">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
      />
    </div>
  </Link>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-medium md:text-lg">{product.name}</h3>
            <p className="mt-1 text-sm md:text-base">₹{product.price.toLocaleString("en-IN")}</p>
          </div>

          <Link
            to={`/product/${product.id}`}
            aria-label={`View ${product.name}`}
            className="shrink-0 rounded-full border border-[#4C4541] px-5 py-2 text-center text-sm font-medium transition-colors hover:bg-[#EDC92C] hover:border-[#EDC92C] hover:text-[#4C4541]"
          >
            View
          </Link>
        </div>
      </li>
        ))}
      </ul>
    </div>
  </section>
);

export default NewReleases;