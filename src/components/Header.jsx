import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import "../styles/header.css";

const Header = ({
  products,
  setSearch,
  setSelectedCategory,
  setPriceRange,
}) => {
  const { cart } = useContext(CartContext);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      setCategories(["all", ...new Set(products.map((p) => p.category))]);
      const prices = products.map((p) => p.price);
      setPriceRange([0, Math.max(...prices)]);
    }
  }, [products, setPriceRange]);

  return (
    <header className="header">
      {/* ===== TOP ROW ===== */}
      <div className="header-top">
        <div className="logo">
          <Link to="/">Abi's-Shop</Link>
        </div>

        <div className="header-search">
          <input
            type="text"
            placeholder="Search products..."
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Link to="/cart" className="cart-icon">
          <FontAwesomeIcon icon={faShoppingCart} />
          {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
        </Link>
      </div>

      {/* ===== FILTER ROW ===== */}
      <div className="header-filters">
        <select onChange={(e) => setSelectedCategory(e.target.value)}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.toUpperCase()}
            </option>
          ))}
        </select>

        <div className="price-filter">
          <input
            type="number"
            placeholder="Min"
            onChange={(e) =>
              setPriceRange((prev) => [Number(e.target.value), prev[1]])
            }
          />
          <input
            type="number"
            placeholder="Max"
            onChange={(e) =>
              setPriceRange((prev) => [prev[0], Number(e.target.value)])
            }
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
