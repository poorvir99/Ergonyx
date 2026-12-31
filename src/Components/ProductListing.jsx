// src/Components/CategoryProductListing.jsx

import { useParams } from "react-router-dom";


const ProductListing = () => {
  const { category } = useParams();



  return (
     <main>
      <h1>{category}</h1>
    </main>
  );
};

export default ProductListing;