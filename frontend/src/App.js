
import React, { useState, useEffect, useContext } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Products from "./components/Products";
import ProductDetails from "./components/ProductDetails";
import AddProduct from "./components/AddProduct";
import AddCustomer from "./components/AddCustomer";
import Cart from "./components/Cart";
import Customers from "./components/Customers";
import AddOrder from "./components/AddOrder";
import Orders from "./components/Orders";

import CartProvider, { CartContext } from "./context/CartContext";

import {
  getProducts,
  getProductById
} from "./services/ProductService";

import {
  addCustomer,
  getCustomers,
  getCustomerById
} from "./services/CustomerService";

function Store() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [page, setPage] = useState("home");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart, totalItems } = useContext(CartContext);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
      setError("");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    setSelectedProduct(null);
  };

  const handleSelectProduct = async (product) => {
    try {
      const data = await getProductById(product.productId);
      setSelectedProduct(data);
      setError("");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div>
      <Navbar
        setPage={handlePageChange}
        totalItems={totalItems}
      />

      {page === "home" && (
        <>
          {loading && <h2 className="message">Loading products...</h2>}
          {error && <h2 className="error-message">{error}</h2>}

          {!loading && !error && (
            <>
              {selectedProduct ? (
                <ProductDetails
                  product={selectedProduct}
                  addToCart={addToCart}
                  goBack={() => setSelectedProduct(null)}
                />
              ) : (
                <Products
                  products={products}
                  onSelect={handleSelectProduct}
                  addToCart={addToCart}
                />
              )}
            </>
          )}
        </>
      )}

      {page === "addProduct" && (
        <AddProduct
          onProductAdded={async () => {
            await fetchProducts();
            setPage("home");
          }}
          goBack={() => setPage("home")}
        />
      )}

      {page === "addCustomer" && (
        <AddCustomer
          onCustomerAdded={async () => {
            await getCustomers();
            setPage("home");
          }}
          goBack={() => setPage("home")}
        />
      )}
      {page === "addOrder" && (
        <AddOrder
          onOrderAdded={() => setPage("orders")}
          goBack={() => setPage("home")}
        />
      )}

{page === "orders" && <Orders />}


      {page === "customers" && <Customers />}

      {page === "cart" && <Cart />}

      <footer>
        <p>© 2026 E-Commerce Store | Made with Love</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <Store />
    </CartProvider>
  );
}

export default App;
