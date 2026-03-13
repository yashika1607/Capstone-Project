import ProductCard from "./ProductCard";
import { useAppContext } from "../context/AppContext";
import "./BestSeller.css";

const BestSeller = () => {
  const { products } = useAppContext();

  const bestSellers = products.slice(0, 8);

  return (
    <section className="best-bg">
      <div className="best-wrapper">
        <div className="best-header">
        
          <h2>Best Sellers</h2>
        
        </div>

        {bestSellers.length === 0 ? (
          <p className="best-empty">
            No best sellers available right now.
          </p>
        ) : (
          <div className="best-grid">
            {bestSellers.map((product) => (
              <ProductCard
                key={product._id || product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BestSeller;
