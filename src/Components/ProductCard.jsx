// src/Components/ProductCard.jsx
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const url = `/product/${product.id}`;

  return (
    <li>
      <Link to={url} className="group block">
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
          to={url}
          aria-label={`View ${product.name}`}
          className="shrink-0 rounded-full border border-[#4C4541] px-5 py-2 text-center text-sm font-medium transition-colors hover:bg-[#4C4541] hover:text-white"
        >
          View
        </Link>
      </div>
    </li>
  );
};

export default ProductCard;