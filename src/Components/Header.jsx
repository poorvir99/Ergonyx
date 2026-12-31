// src/Components/Header.jsx

import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Menu, X, ShoppingBag } from "lucide-react";




const ANNOUNCEMENT = "Free delivery across India on orders above ₹999";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
];

const linkClass = ({ isActive }) =>
  `border-b-2 font-['Montserrat'] font-medium text-[#4C4541] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4C4541] ${
    isActive ? "border-[#EDC92C]" : "border-transparent hover:border-[#AEAC78]"
  }`;

  
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#AEAC78]/30 bg-[#F9F8F6]">
      {/* Announcement bar */}
      <p className="bg-[#4C4541] px-4 py-2 text-center font-['Montserrat'] text-xs font-medium text-[#FCF0DA] sm:text-sm">
        {ANNOUNCEMENT}
      </p>

      <nav className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 md:h-20 md:px-12 lg:px-16">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="font-['Cardo'] text-2xl tracking-wide text-[#4C4541] sm:text-3xl lg:text-4xl"
        >
          ErgoNyx<span className="text-[#EDC92C]">.</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex lg:gap-12">
          {navLinks.map((link) => (
            <NavLink key={link.name} to={link.href} className={(s) => `${linkClass(s)} py-1 text-base lg:text-lg`}>
              {link.name}
            </NavLink>
          ))}
        </div>


                <Link
            to="/cart"
            onClick={() => setMenuOpen(false)}
            aria-label={`Cart, ${count} items`}
            className="relative ml-auto mr-2 flex h-11 w-11 items-center justify-center text-[#4C4541] md:ml-0 md:mr-0"
          >
            <ShoppingBag size={24} />
            {count > 0 && (
              <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#EDC92C] px-1 text-xs font-bold">
                {count}
              </span>
            )}
          </Link>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="-mr-2 flex h-11 w-11 items-center justify-center text-[#4C4541] md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="absolute left-0 top-full flex w-full flex-col items-start border-b border-[#AEAC78]/30 bg-[#F9F8F6] px-5 pb-4 shadow-lg md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              onClick={() => setMenuOpen(false)}
              className={(s) => `${linkClass(s)} my-1 py-3 text-lg`}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;