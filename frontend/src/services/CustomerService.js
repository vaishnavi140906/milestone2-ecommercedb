
import customerData from "../data/customers.json";

const API_URL = "http://localhost:5000";

const isLocal =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";

const CUSTOMER_KEY = "ecommerce_customers_v3";

// Load customers from browser storage
const loadCustomers = () => {
  const savedData = localStorage.getItem(CUSTOMER_KEY);

  if (savedData !== null) {
    return JSON.parse(savedData);
  }

  localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customerData));
  return customerData;
};

// Insert Customer
export const addCustomer = async (customer) => {
  if (isLocal) {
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
  }

  const customers = loadCustomers();

  const exists = customers.some(
    item => Number(item.customerId) === Number(customer.customerId)
  );

  if (exists) {
    throw new Error("Customer ID already exists");
  }

  customers.push(customer);
  localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customers));

  return "Customer added successfully";
};

// Fetch All Customers
export const getCustomers = async () => {
  if (isLocal) {
    const response = await fetch(`${API_URL}/customers`);

    if (!response.ok) {
      throw new Error("Unable to fetch customers");
    }

    return await response.json();
  }

  return loadCustomers();
};

// Fetch Customer by ID
export const getCustomerById = async (id) => {
  if (isLocal) {
    const response = await fetch(`${API_URL}/customers/${id}`);

    if (!response.ok) {
      throw new Error("Customer not found");
    }

    return await response.json();
  }

  const customers = loadCustomers();

  const customer = customers.find(
    item => Number(item.customerId) === Number(id)
  );

  if (!customer) {
    throw new Error("Customer not found");
  }

  return customer;
};
