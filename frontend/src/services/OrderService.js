
import orderData from "../data/orders.json";

const API_URL = "http://localhost:5000";

const isLocal =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";

const ORDER_KEY = "ecommerce_orders_v3";

// Load orders from browser storage
const loadOrders = () => {
  const savedData = localStorage.getItem(ORDER_KEY);

  if (savedData !== null) {
    return JSON.parse(savedData);
  }

  localStorage.setItem(ORDER_KEY, JSON.stringify(orderData));
  return orderData;
};

// Add / Insert Order
export const addOrder = async (order) => {
  if (isLocal) {
    const response = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(order)
    });

    if (!response.ok) {
      throw new Error("Unable to add order");
    }

    return await response.text();
  }

  const orders = loadOrders();

  const exists = orders.some(
    item => Number(item.orderId) === Number(order.orderId)
  );

  if (exists) {
    throw new Error("Order ID already exists");
  }

  orders.push(order);
  localStorage.setItem(ORDER_KEY, JSON.stringify(orders));

  return "Order added successfully";
};

// Fetch All Orders
export const getOrders = async () => {
  if (isLocal) {
    const response = await fetch(`${API_URL}/orders`);

    if (!response.ok) {
      throw new Error("Unable to fetch orders");
    }

    return await response.json();
  }

  return loadOrders();
};

// Fetch Order by ID
export const getOrderById = async (id) => {
  if (isLocal) {
    const response = await fetch(`${API_URL}/orders/${id}`);

    if (!response.ok) {
      throw new Error("Order not found");
    }

    return await response.json();
  }

  const orders = loadOrders();

  const order = orders.find(
    item => Number(item.orderId) === Number(id)
  );

  if (!order) {
    throw new Error("Order not found");
  }

  return order;
};
