import ProductCard from "./ProductCard";
import "../styles/productList.css";

const ProductList = ({ products }) => {
  if (!products || products.length === 0) return <p style={{textAlign:'center'}}>No products found.</p>;

  return (
    <div className="product-list">
      {products.map((p, idx) => <ProductCard key={p.id} product={p} index={idx} />)}
    </div>
  );
};

export default ProductList;
