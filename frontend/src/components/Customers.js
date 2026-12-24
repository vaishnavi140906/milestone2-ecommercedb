
import React, { useEffect, useState } from "react";
import {
  getCustomers,
  getCustomerById
} from "../services/CustomerService";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch All Customers
  const fetchAllCustomers = async () => {
    try {
      const data = await getCustomers();
      setCustomers(data);
      setSelectedCustomer(null);
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    fetchAllCustomers();
  }, []);

  // Fetch Customer by ID
  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      const data = await getCustomerById(customerId);
      setSelectedCustomer(data);
      setMessage("");
    } catch (error) {
      setSelectedCustomer(null);
      setMessage(error.message);
    }
  };

  return (
    <div className="products-section">
      <h2 className="section-title">Customer Management</h2>

      <form onSubmit={handleSearch}>
        <input
          type="number"
          placeholder="Enter Customer ID"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          required
        />

        <button type="submit" className="details-btn">
          Search Customer
        </button>
      </form>

      <button className="add-btn" onClick={fetchAllCustomers}>
        Fetch All Customers
      </button>

      {message && <p className="error-message">{message}</p>}

      {selectedCustomer && (
        <div className="product-card">
          <h3>Customer Details</h3>
          <p>ID: {selectedCustomer.customerId}</p>
          <p>Name: {selectedCustomer.name}</p>
          <p>Email: {selectedCustomer.email}</p>
          <p>City: {selectedCustomer.city}</p>
        </div>
      )}

      <h3 className="section-title">All Customers</h3>

      {customers.length === 0 ? (
        <p>No customers found.</p>
      ) : (
        <div className="product-grid">
          {customers.map((customer) => (
            <div className="product-card" key={customer.customerId}>
              <h3>{customer.name}</h3>
              <p>Customer ID: {customer.customerId}</p>
              <p>Email: {customer.email}</p>
              <p>City: {customer.city}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Customers;
