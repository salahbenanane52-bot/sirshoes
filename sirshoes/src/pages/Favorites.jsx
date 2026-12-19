
import ProductCard from "../components/ProductCard";

function Favorites({
  favorites,
  addToCart,
  addToFavorites
}) {
  return (
    <div className="page-container">

      <h1>MY FAVORITES</h1>

      {favorites.length === 0 ? (
        <p>No favorite products yet.</p>
      ) : (
        <div className="products-grid">
          {favorites.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              addToFavorites={addToFavorites}
              isFavorite={true}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default Favorites;
