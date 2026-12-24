
const API_URL = "http://localhost:5000";

// Insert Customer
export const addCustomer = async (customer) => {
  const response = await fetch(`${API_URL}/customers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(customer)
  });

  if (!response.ok) {
    throw new Error("Unable to add customer");
  }

  return await response.text();
};

// Fetch All Customers
export const getCustomers = async () => {
  const response = await fetch(`${API_URL}/customers`);

  if (!response.ok) {
    throw new Error("Unable to fetch customers");
  }

  return await response.json();
};

// Fetch Customer by ID
export const getCustomerById = async (id) => {
  const response = await fetch(`${API_URL}/customers/${id}`);

  if (!response.ok) {
    throw new Error("Customer not found");
  }

  return await response.json();
};
