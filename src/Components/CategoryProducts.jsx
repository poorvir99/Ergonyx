// src/Components/CategoryProducts.jsx

import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Lamps", image: "/Images/Lamps/lamp.jpg", link: "/products/lamps" },
  { name: "Statues", image: "/Images/Statues/statue.jpeg", link: "/products/statues" },
  { name: "Organizers", image: "/Images/Organizers/organizer.jpeg", link: "/products/organizers" },
];

const customOrders = [
  { name: "Figurines", image: "/Images/Figurines/figurine.jpg", link: "/custom-orders/figurines" },
  { name: "Corporate orders", image: "/Images/Corporate_Orders/Corporate_gift.jpeg", link: "/custom-orders/corporate" },
];

const imageClass =
  "h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105";

const CategoryCard = ({ item }) => (
  <Link
    to={item.link}
    className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4C4541]"
  >
    <div className="aspect-[4/5] overflow-hidden rounded-b-xl rounded-t-full bg-[#FCF0DA]">
      <img src={item.image} alt="" loading="lazy" className={imageClass} />
    </div>

    <div className="mt-4 flex items-center justify-between gap-3">
      <h3 className="font-['Cormorant_Garamond'] text-2xl font-medium md:text-3xl">
        {item.name}
      </h3>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#4C4541]/40 transition-colors group-hover:border-[#EDC92C] group-hover:bg-[#EDC92C]">
        <ArrowUpRight size={19} />
      </span>
    </div>
  </Link>
);

const CustomCard = ({ item }) => (
  <Link
    to={item.link}
    className="group grid grid-cols-1 overflow-hidden rounded-2xl bg-[#FCF0DA] text-[#4C4541] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EDC92C] sm:grid-cols-2"
  >
    <div className="aspect-square overflow-hidden">
      <img src={item.image} alt="" loading="lazy" className={imageClass} />
    </div>

    <div className="flex flex-col justify-between gap-6 p-6">
      <h3 className="font-['Cormorant_Garamond'] text-3xl font-bold italic">
        {item.name}
      </h3>
      <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#EDC92C] px-5 py-3 text-sm font-semibold">
        Start an order
        <ArrowUpRight size={17} />
      </span>
    </div>
  </Link>
);

const CategoryProducts = ({ variant = "home" }) => {
  const isProductsPage = variant === "products";

  return (
    <section id="collections" className="bg-[#F9F8F6] px-6 py-16 text-[#4C4541] md:px-12 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-[1320px]">
        {/* Categories */}
        <h2
          className={`mb-10 border-b border-[#AEAC78]/50 pb-4 font-['Cormorant_Garamond'] text-4xl font-bold italic ${
            isProductsPage ? "md:text-6xl" : "md:text-5xl"
          }`}
        >
          {isProductsPage ? "Product categories" : "Shop by category"}
        </h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((item) => (
            <CategoryCard key={item.name} item={item} />
          ))}
        </div>

        {/* Customised orders */}
        <div className="mt-20 rounded-3xl bg-[#C9B59C] p-6 text-[#4C4541] md:p-12">
          <h2 className="font-['Cormorant_Garamond'] text-4xl font-bold italic md:text-5xl">
            {isProductsPage ? "Custom orders" : "Customised orders"}
          </h2>
          <p className="mt-3 max-w-md">Have something in mind? We can 3D print it for you.</p>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {customOrders.map((item) => (
              <CustomCard key={item.name} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryProducts;