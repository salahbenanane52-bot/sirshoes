
import { useParams, Link } from "react-router-dom";

function ProductDetails({ products, addToCart }) {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product not found!</h2>;
  }

  return (
    <div className="details-container">

      <img src={product.image} alt={product.name} />

      <div className="details-info">
        <h1>{product.name}</h1>

        <p>{product.category}</p>

        <h2>{product.price} DH</h2>

        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <Link to="/shop">
          Back to Shop
        </Link>
      </div>

    </div>
  );
}

export default ProductDetails;
