
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Favorites from "./pages/Favorites";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";

import products from "./data/products";

import "./App.css";

function App() {

  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  const [search, setSearch] = useState("");

  // Save cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Save favorites
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Add product to cart
  function addToCart(product) {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        { ...product, quantity: 1 }
      ]);
    }

  }

  // Remove product from cart
  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  // Clear cart
  function clearCart() {
    setCart([]);
  }

  // Add or remove favorite
  function addToFavorites(product) {

    const exists = favorites.some(
      (item) => item.id === product.id
    );

    if (exists) {
      setFavorites(
        favorites.filter((item) => item.id !== product.id)
      );
    } else {
      setFavorites([...favorites, product]);
    }

  }

  return (
    <BrowserRouter>

      <Navbar
        cartCount={cart.reduce(
          (sum, item) => sum + item.quantity, 0
        )}
        favoritesCount={favorites.length}
      />

      <main>
        <Routes>

          <Route
            path="/"
            element={
              <Home
                products={products}
                addToCart={addToCart}
                addToFavorites={addToFavorites}
                favorites={favorites}
              />
            }
          />

          <Route
            path="/shop"
            element={
              <Shop
                products={products}
                addToCart={addToCart}
                addToFavorites={addToFavorites}
                favorites={favorites}
                search={search}
                setSearch={setSearch}
              />
            }
          />

          <Route
            path="/product/:id"
            element={
              <ProductDetails
                products={products}
                addToCart={addToCart}
              />
            }
          />

          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                addToCart={addToCart}
                addToFavorites={addToFavorites}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                removeFromCart={removeFromCart}
                clearCart={clearCart}
              />
            }
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

        </Routes>
      </main>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
