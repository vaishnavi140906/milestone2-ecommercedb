
import React, { useEffect, useState } from "react";
import {
  getOrders,
  getOrderById
} from "../services/OrderService";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [orderId, setOrderId] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch All Orders
  const fetchAllOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data);
      setSelectedOrder(null);
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  // Fetch Order by ID
  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      const data = await getOrderById(orderId);
      setSelectedOrder(data);
      setMessage("");
    } catch (error) {
      setSelectedOrder(null);
      setMessage(error.message);
    }
  };

  return (
    <div className="products-section">
      <h2 className="section-title">Order Management</h2>

      <form onSubmit={handleSearch}>
        <input
          type="number"
          placeholder="Enter Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          required
        />

        <button type="submit" className="details-btn">
          Search Order
        </button>
      </form>

      <button className="add-btn" onClick={fetchAllOrders}>
        Fetch All Orders
      </button>

      {message && <p className="error-message">{message}</p>}

      {selectedOrder && (
        <div className="product-card">
          <h3>Order Details</h3>
          <p>Order ID: {selectedOrder.orderId}</p>
          <p>Customer ID: {selectedOrder.customerId}</p>
          <p>Product ID: {selectedOrder.productId}</p>
          <p>Status: {selectedOrder.status}</p>
          <p>Priority: {selectedOrder.priority}</p>
          <p>Due Date: {selectedOrder.dueDate}</p>
        </div>
      )}

      <h3 className="section-title">All Orders</h3>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="product-grid">
          {orders.map((order) => (
            <div className="product-card" key={order.orderId}>
              <h3>Order #{order.orderId}</h3>
              <p>Customer ID: {order.customerId}</p>
              <p>Product ID: {order.productId}</p>
              <p>Status: {order.status}</p>
              <p>Priority: {order.priority}</p>
              <p>Due Date: {order.dueDate}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
