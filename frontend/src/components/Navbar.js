
import React from "react";

function Navbar({ setPage, totalItems }) {
  return (
    <nav className="navbar">
      <h2 className="logo" onClick={() => setPage("home")}>
        E-Commerce Store
      </h2>

      <div className="nav-links">
        <button onClick={() => setPage("home")}>Home</button>

        <button onClick={() => setPage("addProduct")}>
          Add Product
        </button>

        <button onClick={() => setPage("addCustomer")}>
          Add Customer
        </button>

        <button onClick={() => setPage("customers")}>
          Customers
        </button>

        <button onClick={() => setPage("addOrder")}>
          Add Order
        </button>

        <button onClick={() => setPage("orders")}>
          Orders
        </button>

        <button onClick={() => setPage("cart")}>
          My Cart ({totalItems})
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
