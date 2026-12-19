
import { Link } from "react-router-dom";

function ProductCard({
  product,
  addToCart,
  addToFavorites,
  isFavorite
}) {
  return (
    <div className="product-card">

      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
        />

        <h3>{product.name}</h3>
      </Link>

      <p className="category">
        {product.category}
      </p>

      <p className="price">
        {product.price} DH
      </p>

      <div className="product-actions">

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <button
          className="favorite-btn"
          onClick={() => addToFavorites(product)}
        >
          {isFavorite ? "♥" : "♡"}
        </button>

      </div>

    </div>
  );
}

export default ProductCard;
