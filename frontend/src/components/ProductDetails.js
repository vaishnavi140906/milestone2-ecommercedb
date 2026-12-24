import React from "react";

function ProductDetails({ product, addToCart, goBack }) {
  if (!product) {
    return null;
  }

  return (
    <div className="details-container">
      <button className="back-btn" onClick={goBack}>
        ← Back to Products
      </button>

      <div className="details-card">
        <div className="details-info">
          <p className="category-name">{product.category}</p>

          <h1>{product.productName}</h1>
          <p>{product.description}</p>
          <h2>₹{product.price}</h2>

          <p>
            Explore this product from our E-Commerce collection.
            Add it to your cart and enjoy shopping!
          </p>

          <button
            className="add-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;