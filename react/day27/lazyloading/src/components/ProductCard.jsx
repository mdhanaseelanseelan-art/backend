import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {

  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">

      <img
        src={product.thumbnail}
        alt={product.title}
        width="150"
      />

      <h3>{product.title}</h3>

      <p>Price: ₹{product.price}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

    </div>
  );
};

export default ProductCard;