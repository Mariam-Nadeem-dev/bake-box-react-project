import { cart } from "./data/cart.js";

function Cart() {
  // Calculate subtotal using a loop
  let subtotal = 0;

  for (let i = 0; i < cart.length; i++) {
    subtotal += cart[i].price * cart[i].quantity;
  }

  // Calculate delivery charges
  const delivery = subtotal >= 3000 ? 0 : 100;

  const total = subtotal + delivery;

  return (
    <section className="cart-section">
      <h2>My Cart</h2>

      {cart.length > 0 ? (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <h3>{item.name}</h3>
                <p>Price: Rs {item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <p>
                  Total: Rs {item.price * item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <p>Subtotal: Rs {subtotal}</p>

            <p>
              Delivery: {delivery === 0 ? "Free" : `Rs ${delivery}`}
            </p>

            <h3>Grand Total: Rs {total}</h3>
          </div>
        </>
      ) : (
        <p>Your box is empty. Add something yummy!</p>
      )}
    </section>
  );
}

export default Cart;
