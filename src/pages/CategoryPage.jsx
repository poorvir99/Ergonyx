// // src/pages/CategoryPage.jsx


// import { Link } from "react-router-dom";
// import ProductCard from "../Components/ProductCard";
// import { catalog } from "../data/catalog";

// const CategoryPage = ({ category, title }) => {
//   const items = catalog.filter((product) => product.category === category);

//   return (
  
//     <section className="bg-[#F9F8F6] px-6 py-16 text-[#4C4541] md:px-12 lg:px-16 lg:py-24">
//       <div className="mx-auto max-w-[1320px]">
//         <Link to="/" className="text-sm underline-offset-4 hover:underline">
//           ← Back to home
//         </Link>
//         <h1 className="mb-10 mt-4 border-b border-[#AEAC78]/50 pb-4 font-['Cormorant_Garamond'] text-4xl font-bold italic md:text-5xl">
//           {title}
//         </h1>

//         {items.length === 0 ? (
//           <p>No products here yet.</p>
//         ) : (
//           <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-3">
//             {items.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </ul>
//         )}
//       </div>
//     </section>
  
//   );
// };

// export default CategoryPage;

import { Link, useParams } from "react-router-dom";
import ProductCard from "../Components/ProductCard";
import { catalog } from "../data/catalog";

const titles = {
  lamps: "Lamps",
  statues: "Statues",
  organizers: "Organizers",
  figurines: "Figurines",
  corporate: "Corporate orders",
};

const CategoryPage = () => {
  const { category } = useParams();
  const items = catalog.filter((product) => product.category === category);

  return (
    <section className="bg-[#F9F8F6] px-6 py-16 text-[#4C4541] md:px-12 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-[1320px]">
        <Link to="/" className="text-sm underline-offset-4 hover:underline">
          ← Back to home
        </Link>
        <h1 className="mb-10 mt-4 border-b border-[#AEAC78]/50 pb-4 font-['Cormorant_Garamond'] text-4xl font-bold italic md:text-5xl">
          {titles[category] ?? "Category not found"}
        </h1>

        {items.length === 0 ? (
          <p>No products here yet.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-3">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default CategoryPage;