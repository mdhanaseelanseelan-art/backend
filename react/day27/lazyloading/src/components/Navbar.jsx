import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {

  const { cart } = useContext(CartContext);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav>
      <h2>ShopEase</h2>

      <h3>Cart ({cartCount})</h3>
    </nav>
  );
};

export default Navbar;