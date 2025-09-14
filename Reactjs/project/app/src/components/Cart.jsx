import React from "react";
import { ListGroup, Button } from "react-bootstrap";

function Cart({ cartItems = [], removeFromCart }) {
  console.log("Cart Items:", cartItems); // ✅ debug

  if (!cartItems || cartItems.length === 0) {
    return <h5 className="mt-4 text-muted">🛒 Your cart is empty</h5>;
  }

  return (
    <div className="mt-5">
      <h4>Shopping Cart</h4>
      <ListGroup>
        {cartItems.map((item) => (
          <ListGroup.Item
            key={item.id}
            className="d-flex justify-content-between align-items-center"
          >
            <div>
              {item.name || item.title || item.productName}(x{item.qty}) - ${item.price * item.qty}
            </div>
            <Button
              variant="danger"
              size="sm"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </Button>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}

export default Cart;
