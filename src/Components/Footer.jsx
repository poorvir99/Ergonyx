// src/Components/Footer.jsx

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faLocationDot, faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const linkGroups = [
  {
    title: "Quick links",
    links: [
      ["Home", "/"],
      ["Products", "/products"],
      ["About", "/about"],
    ],
  },
  {
    title: "Categories",
    links: [
      ["Lamps", "/products/lamps"],
      ["Statues", "/products/statues"],
      ["Organizers", "/products/organizers"],
      ["Figurines", "/custom-orders/figurines"],
      ["Corporate orders", "/custom-orders/corporate"],
    ],
  },
];

const socials = [
  ["Instagram", "https://www.instagram.com/ergonyx.in/", faInstagram],
  ["WhatsApp", "https://wa.me/919739346227", faWhatsapp],
];

const hover =
  "transition-colors hover:text-[#EDC92C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDC92C]";
const heading = "mb-3 text-base font-semibold text-[#F2C46A]";

const Footer = () => (
  <footer className="bg-[#4C4541] px-5 py-12 text-[#F9F8F6] md:px-12 lg:px-16 lg:py-16">
    <div className="mx-auto max-w-[1320px]">
      <div className="grid grid-cols-1 gap-10 text-left md:grid-cols-3 md:gap-x-6 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        {/* Brand */}
        <div className="md:col-span-3 lg:col-span-1">
          <Link to="/" className={`font-['Cardo'] text-4xl tracking-wide lg:text-5xl ${hover}`}>
            ErgoNyx<span className="text-[#EDC92C]">.</span>
          </Link>
          <p className="mt-3 text-sm text-[#F9F8F6]/80">Where innovation meets tradition</p>
        </div>

        {linkGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h3 className={heading}>{group.title}</h3>
            <ul className="text-sm">
              {group.links.map(([name, to]) => (
                <li key={name}>
                  <Link to={to} className={`inline-block py-2 ${hover}`}>{name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Contact */}
        <div className="text-sm">
          <h3 className={heading}>Contact us</h3>
          <a href="tel:+919739346227" className={`flex items-center gap-3 py-2 ${hover}`}>
            <FontAwesomeIcon icon={faPhone} fixedWidth />
            +91 97393 46227
          </a>
          <a href="mailto:ergonyxin@gmail.com" className={`flex items-center gap-3 break-all py-2 ${hover}`}>
            <FontAwesomeIcon icon={faEnvelope} fixedWidth />
            ergonyxin@gmail.com
          </a>
          <p className="flex items-center gap-3 py-2">
            <FontAwesomeIcon icon={faLocationDot} fixedWidth />
            Bengaluru, Karnataka, India
          </p>

          <div className="mt-4 flex gap-3">
            {socials.map(([name, href, icon]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-[#F9F8F6]/30 text-xl hover:border-[#EDC92C] ${hover}`}
              >
                <FontAwesomeIcon icon={icon} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-10 border-t border-[#F9F8F6]/20 pt-6 text-center text-xs text-[#F9F8F6]/70 sm:text-sm md:text-center">
        © {new Date().getFullYear()} ErgoNyx. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;