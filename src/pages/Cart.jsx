// src/pages/Cart.jsx


import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, Truck } from "lucide-react";
import { useCart } from "../context/CartContext";
import { allProducts } from "../data/catalog";
import ProductCard from "../Components/ProductCard";


const WHATSAPP_NUMBER = "917892086718";
const FREE_SHIPPING_FROM = 999; // keep the same as in CartContext

const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;
const serif = "font-['Cormorant_Garamond'] font-bold italic";
const qtyButton = "flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#FCF0DA]";

const Cart = () => {
  const { items, count, subtotal, shipping, total, setQty } = useCart();

  const message = [
    "Hi ErgoNyx, I would like to order:",
    "",
    ...items.map(
      (i, n) =>
        `${n + 1}. ${i.product.name}${i.color ? ` (${i.color})` : ""} x ${i.qty} = ${rupees(i.product.price * i.qty)}
Image: ${new URL(i.product.image, window.location.origin).href}`
    ),
    "",
    `Subtotal: ${rupees(subtotal)}`,
    `Shipping: ${shipping ? rupees(shipping) : "Free"}`,
    `Total: ${rupees(total)}`,
  ].join("\n");

  // Up to four products that are not already in the cart
  const suggestions = allProducts
    .filter((p) => !items.some((i) => i.id === p.id))
    .slice(0, 4);

  const remaining = FREE_SHIPPING_FROM - subtotal;

  return (
   
      <main className="min-h-screen bg-[#F9F8F6] px-4 py-10 text-[#4C4541] sm:px-6 md:px-12">
        <div className="mx-auto max-w-[1150px]">
          <h1 className={`${serif} text-4xl md:text-5xl`}>Shopping cart</h1>
          <p className="mt-2 text-sm">{count} {count === 1 ? "item" : "items"}</p>

          {items.length === 0 ? (
            <div className="mt-8 rounded-3xl bg-white p-10 text-center">
              <p className="mb-6">Your cart is empty.</p>
              <Link to="/" className="inline-block rounded-full bg-[#4C4541] px-8 py-3 font-semibold text-[#FCF0DA]">
                Continue shopping
              </Link>
            </div>
          ) : (
            <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_360px]">
              <ul className="space-y-4">
                {items.map(({ id, color, qty, product }) => (
                  <li key={`${id}-${color}`} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm">
                    <Link to={`/product/${id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#FCF0DA] sm:h-32 sm:w-32">
                      <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-4">
                        <div>
                          <h2 className="font-semibold">{product.name}</h2>
                          <p className="text-sm opacity-75">
                            {color && `${color} · `}{rupees(product.price)} each
                          </p>
                        </div>
                        <p className="font-semibold">{rupees(product.price * qty)}</p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 rounded-full border border-[#4C4541]/20 p-1">
                          <button type="button" aria-label="Decrease quantity" className={qtyButton} onClick={() => setQty(id, color, qty - 1)}>
                            <Minus size={16} />
                          </button>
                          <span className="min-w-6 text-center">{qty}</span>
                          <button type="button" aria-label="Increase quantity" className={qtyButton} onClick={() => setQty(id, color, qty + 1)}>
                            <Plus size={16} />
                          </button>
                        </div>
                        <button type="button" className="flex items-center gap-1 text-sm hover:text-red-700" onClick={() => setQty(id, color, 0)}>
                          <Trash2 size={16} /> Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <aside className="rounded-3xl bg-[#FCF0DA] p-6 lg:sticky lg:top-6">
                <h2 className={`${serif} text-3xl`}>Order summary</h2>

                <div className="mt-5 text-sm">
                  <p className="flex items-center gap-2">
                    <Truck size={18} />
                    {remaining > 0 ? `Add ${rupees(remaining)} more for free shipping` : "You get free shipping"}
                  </p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-[#EDC92C] transition-all"
                      style={{ width: `${Math.min((subtotal / FREE_SHIPPING_FROM) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                <dl className="mt-6 space-y-3">
                  <div className="flex justify-between"><dt>Subtotal</dt><dd>{rupees(subtotal)}</dd></div>
                  <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping ? rupees(shipping) : "Free"}</dd></div>
                  <div className="flex justify-between border-t border-[#4C4541]/20 pt-3 text-xl font-bold"><dt>Total</dt><dd>{rupees(total)}</dd></div>
                </dl>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block rounded-full bg-[#4C4541] py-4 text-center font-semibold text-[#FCF0DA] hover:opacity-90"
                >
                  Order via WhatsApp
                </a>
                <Link to="/" className="mt-3 block text-center text-sm underline underline-offset-4">
                  Continue shopping
                </Link>
              </aside>
            </div>
          )}

          {suggestions.length > 0 && (
            <section className="mt-16">
              <h2 className={`${serif} mb-8 border-b border-[#AEAC78]/50 pb-4 text-3xl md:text-4xl`}>
                You may also like
              </h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
                {suggestions.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
   
  );
};

export default Cart;