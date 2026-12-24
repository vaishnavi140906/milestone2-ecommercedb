
import React, { useState } from "react";
import { addProduct } from "../services/ProductService";

function AddProduct({ onProductAdded, goBack }) {
  const [product, setProduct] = useState({
    productId: "",
    productName: "",
    category: "",
    price: "",
    description: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const newProduct = {
        ...product,
        productId: Number(product.productId),
        price: Number(product.price)
      };

      await addProduct(newProduct);

      setMessage("Product added successfully!");

      setProduct({
        productId: "",
        productName: "",
        category: "",
        price: "",
        description: ""
      });

      onProductAdded();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="details-container">
      <button className="back-btn" onClick={goBack}>
        ← Back to Products
      </button>

      <div className="details-card">
        <div className="details-info">
          <h2>Add New Product</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="number"
              name="productId"
              placeholder="Product ID"
              value={product.productId}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="productName"
              placeholder="Product Name"
              value={product.productName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={product.category}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={product.price}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Product Description"
              value={product.description}
              onChange={handleChange}
              required
            />

            <button type="submit" className="add-btn">
              Add Product
            </button>
          </form>

          {message && <p>{message}</p>}
        </div>
      </div>
    </div>
  );
}

export default AddProduct;
