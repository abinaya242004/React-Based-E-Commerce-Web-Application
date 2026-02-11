import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import axios from "axios";


import Header from "./components/Header";
import ProductList from "./components/ProductList";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 1000]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then(res => {
      setProducts(res.data);
      const prices = res.data.map(p => p.price);
      setPriceRange([0, Math.max(...prices)]);
    });
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <div>
      <Header
        products={products}
        setSearch={setSearch}
        setSelectedCategory={setSelectedCategory}
        setPriceRange={setPriceRange}
      />
      <Routes>
        <Route path="/" element={<ProductList products={filteredProducts} />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetails />} />

      </Routes>
    </div>
    
  );
}


export default App;
