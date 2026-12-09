

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Collections", href: "#collections" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];



const Header =()=>{

     const [menuOpen, setMenuOpen] = useState(false);

return(
   <header className="absolute top-0 left-0 z-50 w-full px-6 md:px-12 lg:px-16">
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between py-6">

        {/* Logo */}
         <a
            href="#home"
            className="font-['Cardo'] text-3xl font-normal tracking-wide text-[#303B3D]"
            >
            ERGONYX<span className="text-[#f3c50b]">.</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xl text-[#596663] transition-colors duration-300 hover:text-[#829B94] font-[Montserrat] font-medium"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Contact button */}
        {/* <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-[#303B3D]/30 px-5 py-2.5 text-sm text-[#303B3D] transition-all duration-300 hover:bg-[#303B3D] hover:text-white md:flex"
        >
          Let's Talk <ArrowUpRight size={16} />
        </a> */}

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#303B3D] md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="absolute left-0 top-full w-full border-t border-[#303B3D]/10 bg-[#F3F5F4] px-6 py-6 shadow-lg md:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-[#303B3D]"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;