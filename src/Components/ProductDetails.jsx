// src/Components/ProductDetails.jsx

import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Truck, Undo2, ShieldCheck } from "lucide-react";
import { useCart } from "../context/CartContext";
import { allProducts } from "../data/catalog";

const policies = [
  [Truck, "Shipping", "Free shipping above 999"],
  [Undo2, "Returns", "7 day return policy"],
  [ShieldCheck, "Warranty", "1 Year Warranty"],
];

const Details = ({ product }) => {
  const { addItem } = useCart();
  const colors = product.colors ?? []; // some products have no colours
  const [color, setColor] = useState(colors[0]?.name);
  const [added, setAdded] = useState(false);

  const addToCart = () => {
    addItem(product.id, color);
    setAdded(true);
  };

  return (
    <div className="mx-auto grid max-w-[1200px] gap-8 md:grid-cols-[1.2fr_1fr] md:gap-14">
      <div className="aspect-square overflow-hidden rounded-2xl bg-white">
        <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
      </div>

      <div className="font-['Montserrat']">
        <h1 className="font-['Cormorant_Garamond'] text-4xl font-bold lg:text-5xl">{product.name}</h1>
        <p className="mt-3 text-2xl">₹{product.price.toLocaleString("en-IN")}</p>

        {colors.length > 0 && (
          <>
            <p className="mt-8 text-sm">Colour: {color}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => { setColor(c.name); setAdded(false); }}
                  aria-label={c.name}
                  aria-pressed={color === c.name}
                  className={`h-11 w-11 rounded-full border-2 p-1 ${color === c.name ? "border-[#4C4541]" : "border-[#4C4541]/20"}`}
                >
                  <span className="block h-full w-full rounded-full" style={{ backgroundColor: c.hex }} />
                </button>
              ))}
            </div>
          </>
        )}

        <button
          type="button"
          onClick={addToCart}
          className="mt-8 w-full rounded-full bg-[#4C4541] py-4 text-sm font-semibold text-[#FCF0DA] hover:bg-[#EDC92C] hover:text-[#4C4541]"
        >
          {added ? "Added to cart ✓" : "Add to cart"}
        </button>

        {added && (
          <Link to="/cart" className="mt-3 block text-center text-sm underline">
            View cart
          </Link>
        )}

        <div className="mt-10 grid grid-cols-3 gap-3 text-center">
          {policies.map(([Icon, title, text]) => (
            <div key={title} className="flex flex-col items-center gap-2">
              <Icon size={28} strokeWidth={1.5} />
              <h2 className="text-sm font-semibold">{title}</h2>
              <p className="text-xs">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const product = allProducts.find((p) => String(p.id) === id);

  return (
  
      <main className="min-h-screen bg-[#F9F8F6] px-6 py-10 text-[#4C4541] md:px-12">
        {product ? (
          <Details key={product.id} product={product} />
        ) : (
          <p className="text-center">
            Product not found. <Link to="/" className="underline">Go home</Link>
          </p>
        )}
      </main>
    
  );
};

export default ProductDetails;