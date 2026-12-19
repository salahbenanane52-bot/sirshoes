
function Cart({ cart, removeFromCart, clearCart }) {
  const total = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  return (
    <div className="page-container">

      <h1>MY SHOPPING CART</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((product) => (
            <div className="cart-item" key={product.id}>

              <img src={product.image} alt={product.name} />

              <div>
                <h3>{product.name}</h3>
                <p>{product.price} DH</p>
                <p>Quantity: {product.quantity}</p>
              </div>

              <button
                onClick={() => removeFromCart(product.id)}
              >
                Remove
              </button>

            </div>
          ))}

          <h2>Total: {total} DH</h2>

          <button onClick={clearCart}>
            Clear Cart
          </button>
        </>
      )}

    </div>
  );
}

export default Cart;
