import React from "react";

function Cart({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeItem
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id}>
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>

              <button
                onClick={() => decreaseQuantity(item.id)}
              >
                -
              </button>

              <span> {item.quantity} </span>

              <button
                onClick={() => increaseQuantity(item.id)}
              >
                +
              </button>

              <button
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>

              <hr />
            </div>
          ))}

          <h3>Total Price: ₹{total}</h3>
        </>
      )}
    </div>
  );
}

export default Cart;