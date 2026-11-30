import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar({ searchQuery = "", setSearchQuery }) {
  const { logout, user } = useAuth();

  return (
    <header className="topbar">
      <Link to="/" className="brand-logo">
        <svg
          className="brand-star"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="gatherlyGoldStar" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f3dfb6" />
              <stop offset="55%" stopColor="#d4b378" />
              <stop offset="100%" stopColor="#a8844c" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.2c.45 0 .85.27 1.03.68l2.24 5.12 5.56.56c.44.04.82.34.96.76.14.42.02.89-.31 1.19l-4.18 3.74 1.2 5.47c.1.44-.07.89-.43 1.16-.36.26-.84.29-1.22.06L12 18.08l-4.85 2.86c-.38.23-.86.2-1.22-.06-.36-.27-.53-.72-.43-1.16l1.2-5.47-4.18-3.74c-.33-.3-.45-.77-.31-1.19.14-.42.52-.72.96-.76l5.56-.56 2.24-5.12c.18-.41.58-.68 1.03-.68z"
            fill="url(#gatherlyGoldStar)"
          />
        </svg>
        <span>gatherly</span>
      </Link>

      <div className="search-box">
        <input
          type="text"
          className="search-input"
          placeholder="Search for experiences..."
          aria-label="Search for experiences"
          value={searchQuery}
          onChange={(e) => setSearchQuery && setSearchQuery(e.target.value)}
        />
      </div>

      <nav className="nav-links" aria-label="Main navigation">
        <Link to="/" className="nav-pill">
          Homepage
        </Link>

        {user ? (
          <>
            <Link to="/dashboard" className="nav-pill nav-pill--primary">
              Dashboard
            </Link>
            <button
              type="button"
              onClick={logout}
              className="nav-pill nav-pill--btn"
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link to="/sign-up" className="nav-pill">
              Sign Up
            </Link>
            <Link to="/sign-in" className="nav-pill nav-pill--primary">
              Sign In
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;