
import React, { useState } from "react";

function Products({ products, onSelect, addToCart }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(products.map((item) => item.category))
  ];

  const filteredProducts = products.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.productName.toLowerCase().includes(searchText) ||
      item.category.toLowerCase().includes(searchText) ||
      item.productId.toString().includes(searchText) ||
      item.price.toString().includes(searchText);

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="products-section">
      <div className="hero">
        <h1>Find Your Favourite Products</h1>
        <p>Explore our collection and shop your favourites.</p>
      </div>

      <div className="filter-section">
        <input
          type="text"
          placeholder="Search by ID, name, category or price"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <h2 className="section-title">Our Products</h2>

      {filteredProducts.length === 0 ? (
        <p className="empty-message">No products found.</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.productId}>
              <p className="category-name">{product.category}</p>
              <h3>{product.productName}</h3>
              <h4>₹{product.price}</h4>

              <button
                className="details-btn"
                onClick={() => onSelect(product)}
              >
                View Details
              </button>

              <button
                className="add-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart +
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
