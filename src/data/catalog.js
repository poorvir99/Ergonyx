// src/data/catalog.js

import { newReleases } from "./products";

export const catalog = [
  { id: "lamp-spiral", category: "lamps", name: "Spiral Lamp", price: 1499, image: "/Images/Lamps/lamp.jpg" },
  { id: "statue-classic", category: "statues", name: "Classic Statue", price: 899, image: "/Images/Statues/statue.jpeg" },
  { id: "organizer-desk", category: "organizers", name: "Desk Organizer", price: 599, image: "/Images/Organizers/organizer.jpeg" },
  { id: "figurine-mini", category: "figurines", name: "Mini Figurine", price: 799, image: "/Images/Figurines/figurine.jpg" },
  { id: "corporate-gift", category: "corporate", name: "Corporate Gift", price: 999, image: "/Images/Corporate_Orders/Corporate_gift.jpeg" },
];

// ProductDetails searches this, so every id must be unique
export const allProducts = [...newReleases, ...catalog];