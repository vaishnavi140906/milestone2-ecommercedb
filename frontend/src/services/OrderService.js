
const API_URL = "http://localhost:5000";

// Add / Insert Order
export const addOrder = async (order) => {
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
};

// Fetch All Orders
export const getOrders = async () => {
  const response = await fetch(`${API_URL}/orders`);

  if (!response.ok) {
    throw new Error("Unable to fetch orders");
  }

  return await response.json();
};

// Fetch Order by ID
export const getOrderById = async (id) => {
  const response = await fetch(`${API_URL}/orders/${id}`);

  if (!response.ok) {
    throw new Error("Order not found");
  }

  return await response.json();
};
