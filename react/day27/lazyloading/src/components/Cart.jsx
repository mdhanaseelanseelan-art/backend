import { useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {

  const { cart, setCart } = useContext(CartContext);

  const total = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [cart]);

  const changeQuantity = (id, value) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + value }
          : item
      ).filter((item) => item.quantity > 0)
    );
  };

  return (
    <div>
      <h2>Shopping Cart</h2>

      {cart.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>

          <p>Price: ₹{item.price}</p>

          <button onClick={() => changeQuantity(item.id, -1)}>
            -
          </button>

          {item.quantity}

          <button onClick={() => changeQuantity(item.id, 1)}>
            +
          </button>
        </div>
      ))}

      <h2>Total: ₹{total.toFixed(2)}</h2>
    </div>
  );
};

export default Cart;