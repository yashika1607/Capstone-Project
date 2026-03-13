import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useAppContext } from "../context/AppContext";
import { categories as CATEGORY_LIST } from "../assets/assets";
import "./Products.css";

const Products = () => {
  const { products, searchQuery } = useAppContext();
  const [category, setCategory] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("relevance");

  const categoriesFromProducts = useMemo(() => {
    const set = new Set();
    products.forEach((p) => {
      if (p?.category) {
        set.add(p.category);
      }
    });
    return Array.from(set);
  }, [products]);

  const categoryOptions = useMemo(() => {
    const set = new Set([
      ...categoriesFromProducts,
      ...CATEGORY_LIST.map((c) => c.path),
    ]);
    return Array.from(set);
  }, [categoriesFromProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((product) =>
        product.name.toLowerCase().includes(q)
      );
    }

    if (category !== "All") {
      list = list.filter(
        (product) => product.category && product.category === category
      );
    }

    if (availability === "In Stock") {
      list = list.filter((product) => product.inStock);
    } else if (availability === "Out of Stock") {
      list = list.filter((product) => !product.inStock);
    }

    if (maxPrice) {
      const priceLimit = Number(maxPrice);
      if (!Number.isNaN(priceLimit)) {
        list = list.filter(
          (product) => Number(product.offerPrice) <= priceLimit
        );
      }
    }

    if (sortBy === "price_asc") {
      list.sort((a, b) => a.offerPrice - b.offerPrice);
    } else if (sortBy === "price_desc") {
      list.sort((a, b) => b.offerPrice - a.offerPrice);
    }

    return list;
  }, [products, searchQuery, category, availability, maxPrice, sortBy]);

  return (
    <div className="products-page">
      <header className="products-header">
        <div>
          <h1 className="products-title">All Products</h1>
          <p className="products-subtitle">
            Browse fertilizers, nutrients and crop-care products.
          </p>
        </div>

        <div className="products-filters">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All categories</option>
            {categoryOptions.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
          >
            <option value="All">Availability: All</option>
            <option value="In Stock">Availability: In Stock</option>
            <option value="Out of Stock">Availability: Out of Stock</option>
          </select>

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max price (₹)"
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="relevance">Sort: Relevance</option>
            <option value="price_asc">Sort: Price (low to high)</option>
            <option value="price_desc">Sort: Price (high to low)</option>
          </select>
        </div>
      </header>

      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <p className="products-empty">
            No products match your filters. Try clearing some options.
          </p>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard key={product._id || product.name} product={product} />
          ))
        )}
      </div>
    </div>
  );
};

export default Products;
