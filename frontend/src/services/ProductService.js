
import productData from "../data/products.json";
import orderData from "../data/orders.json";

const API_URL = "http://localhost:5000";

const isLocal =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";

const PRODUCT_KEY = "ecommerce_products_v3";
const ORDER_KEY = "ecommerce_orders_v3";

const loadData = (key, initialData) => {
  const savedData = localStorage.getItem(key);

  if (savedData !== null) {
    return JSON.parse(savedData);
  }

  localStorage.setItem(key, JSON.stringify(initialData));
  return initialData;
};

// Fetch all products
export const getProducts = async () => {
  if (isLocal) {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) throw new Error("Unable to fetch products");
    return await response.json();
  }

  return loadData(PRODUCT_KEY, productData);
};

// Fetch one product
export const getProductById = async (id) => {
  if (isLocal) {
    const response = await fetch(`${API_URL}/products/${id}`);
    if (!response.ok) throw new Error("Product not found");
    return await response.json();
  }

  const products = loadData(PRODUCT_KEY, productData);
  const product = products.find(
    item => Number(item.productId) === Number(id)
  );

  if (!product) throw new Error("Product not found");
  return product;
};

// Place an order
export const createOrder = async (order) => {
  if (isLocal) {
    const response = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order)
    });

    if (!response.ok) throw new Error("Unable to place order");
    return await response.text();
  }

  const orders = loadData(ORDER_KEY, orderData);

  if (orders.some(item => Number(item.orderId) === Number(order.orderId))) {
    throw new Error("Order ID already exists");
  }

  orders.push(order);
  localStorage.setItem(ORDER_KEY, JSON.stringify(orders));

  return "Order placed successfully";
};

// Add a new product
export const addProduct = async (product) => {
  if (isLocal) {
    const response = await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    if (!response.ok) throw new Error("Unable to add product");
    return await response.text();
  }

  const products = loadData(PRODUCT_KEY, productData);

  if (products.some(
    item => Number(item.productId) === Number(product.productId)
  )) {
    throw new Error("Product ID already exists");
  }

  products.push(product);
  localStorage.setItem(PRODUCT_KEY, JSON.stringify(products));

  return "Product added successfully";
};
