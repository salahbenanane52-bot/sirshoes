
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function Home({
  products,
  addToCart,
  addToFavorites,
  favorites
}) {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <h1>STEP INTO YOUR STYLE</h1>

          <p>
            Discover the latest sneakers
            and find your perfect style.
          </p>

          <Link to="/shop" className="shop-btn">
            SHOP NOW
          </Link>
        </div>
      </section>

      <section className="featured">
        <h2>Featured Products</h2>

        <div className="products-grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              addToFavorites={addToFavorites}
              isFavorite={favorites.some(
                (item) => item.id === product.id
              )}
            />
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;
