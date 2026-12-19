
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";

function Shop({
  products,
  addToCart,
  addToFavorites,
  favorites,
  search,
  setSearch
}) {
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">

      <h1>OUR COLLECTION</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="products-grid">
        {filteredProducts.map((product) => (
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

      {filteredProducts.length === 0 && (
        <p>No products found.</p>
      )}

    </div>
  );
}

export default Shop;
