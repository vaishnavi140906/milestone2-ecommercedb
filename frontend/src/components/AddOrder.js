
import React, { useState } from "react";
import { addOrder } from "../services/OrderService";

function AddOrder({ onOrderAdded, goBack }) {
  const [order, setOrder] = useState({
    orderId: "",
    customerId: "",
    productId: "",
    status: "",
    priority: "",
    dueDate: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setOrder({
      ...order,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const newOrder = {
        ...order,
        orderId: Number(order.orderId),
        customerId: Number(order.customerId),
        productId: Number(order.productId)
      };

      await addOrder(newOrder);

      setMessage("Order added successfully!");

      setOrder({
        orderId: "",
        customerId: "",
        productId: "",
        status: "",
        priority: "",
        dueDate: ""
      });

      if (onOrderAdded) {
        await onOrderAdded();
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="details-container">
      <button className="back-btn" onClick={goBack}>
        ← Back
      </button>

      <div className="details-card">
        <div className="details-info">
          <h2>Add New Order</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="number"
              name="orderId"
              placeholder="Order ID"
              value={order.orderId}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="customerId"
              placeholder="Customer ID"
              value={order.customerId}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="productId"
              placeholder="Product ID"
              value={order.productId}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="status"
              placeholder="Status (Pending / Shipped / Delivered)"
              value={order.status}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="priority"
              placeholder="Priority (Low / Medium / High)"
              value={order.priority}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="dueDate"
              value={order.dueDate}
              onChange={handleChange}
              required
            />

            <button type="submit" className="add-btn">
              Add Order
            </button>
          </form>

          {message && <p>{message}</p>}
        </div>
      </div>
    </div>
  );
}

export default AddOrder;
