
import { Link } from "react-router-dom";

function Navbar({ cartCount, favoritesCount }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        SIR<span>SHOES</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/favorites">
          Favorites ({favoritesCount})
        </Link>
        <Link to="/cart">
          Cart ({cartCount})
        </Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;
