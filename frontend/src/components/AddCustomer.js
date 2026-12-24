
import React, { useState } from "react";
import { addCustomer } from "../services/CustomerService";

function AddCustomer({ onCustomerAdded, goBack }) {
  const [customer, setCustomer] = useState({
    customerId: "",
    name: "",
    email: "",
    city: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const newCustomer = {
        ...customer,
        customerId: Number(customer.customerId)
      };

      await addCustomer(newCustomer);

      setMessage("Customer added successfully!");

      setCustomer({
        customerId: "",
        name: "",
        email: "",
        city: ""
      });

      if (onCustomerAdded) {
        await onCustomerAdded();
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
          <h2>Add New Customer</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="number"
              name="customerId"
              placeholder="Customer ID"
              value={customer.customerId}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="name"
              placeholder="Customer Name"
              value={customer.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={customer.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={customer.city}
              onChange={handleChange}
              required
            />

            <button type="submit" className="add-btn">
              Add Customer
            </button>
          </form>

          {message && <p>{message}</p>}
        </div>
      </div>
    </div>
  );
}

export default AddCustomer;
