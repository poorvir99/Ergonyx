// src/data/products.js

const DIR = "/Images/NewReleases";
const colors = [
  { name: "Matte Black", hex: "#2B2B2B" },
  { name: "Ivory", hex: "#E8DAB8" },
  { name: "Mustard", hex: "#E5B924" },
  { name: "Sage", hex: "#AEAC78" },
];

// Sample colours: change them per product to what's really available
export const newReleases = [
  { id: "modern-lamp", name: "Modern Lamp", price: 1199, image: `${DIR}/modern_lamp.jpeg`, colors },
  { id: "red-vase", name: "Red Vase", price: 899, image: `${DIR}/Red_vase.jpeg`, colors },
  { id: "retro-lamp", name: "Retro Lamp", price: 1099, image: `${DIR}/retro_lamp.jpeg`, colors },
  { id: "mold-3", name: "Silicone Mold 3", price: 699, image: `${DIR}/silicone_mold_3.jpeg`, colors },
  { id: "mold-6", name: "Silicone Mold 6", price: 999, image: `${DIR}/silicone_mold_6.jpeg`, colors },
  { id: "textured-vase", name: "Textured Vase", price: 799, image: `${DIR}/White_textured_vase.jpeg`, colors },
];