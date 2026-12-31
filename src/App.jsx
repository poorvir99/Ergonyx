import "./App.css";
import { Routes, Route } from "react-router-dom";
import Layout from "./Components/Layout";
import Home from "./Components/Home";
import Products from "./Components/Products";
import About from "./Components/About";
import ProductDetails from "./Components/ProductDetails";
import Cart from "./pages/Cart";
import CategoryPage from "./pages/CategoryPage";

const App = () => (
  <Routes>
    {/* Every page inside Layout gets the header and footer */}
    <Route element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:category" element={<CategoryPage />} />
      <Route path="/custom-orders/:category" element={<CategoryPage />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/about" element={<About />} />
    </Route>
  </Routes>
);

export default App;