import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { createOrder } from "../services/ProductService";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
    clearCart
  } = useContext(CartContext);

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const customerId = Number(
      prompt("Enter your existing Customer ID:")
    );

    if (!Number.isInteger(customerId) || customerId <= 0) {
      alert("Please enter a valid Customer ID.");
      return;
    }

    try {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 7);

      for (const item of cart) {
        await createOrder({
          orderId: Date.now() + item.productId,
          customerId: customerId,
          productId: item.productId,
          status: "Pending",
          priority: "Medium",
          dueDate: dueDate.toISOString().split("T")[0]
        });
      }

      alert("Your order has been placed successfully! Thank you for shopping with us.");
      clearCart();

    } catch (error) {
      alert("Order failed: " + error.message);
    }
  };

  return (
    <div className="cart-section">
      <h1>My Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Add some products to start shopping.</p>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.productId}>
              <div>
                <h3>{item.productName}</h3>
                <p>₹{item.price} each</p>
              </div>

              <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(item.productId)}>
                  -
                </button>

                <span>{item.quantity}</span>

                <button onClick={() => increaseQuantity(item.productId)}>
                  +
                </button>
              </div>

              <h3>₹{item.price * item.quantity}</h3>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.productId)}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="cart-total">
            <h2>Total: ₹{totalPrice}</h2>

            <button className="checkout-btn" onClick={handleCheckout}>
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;