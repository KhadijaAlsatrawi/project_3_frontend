import { Link, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";
import { useState } from "react";
import { requestCreator } from "../services/creatorRequestService";
import { toast } from "react-toastify";

function formatOptionLabel(value) {
  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function Navbar({
  searchQuery = "",
  setSearchQuery,
  selectedType = "all",
  setSelectedType,
  typeOptions = [],
  selectedCategory = "all",
  setSelectedCategory,
  categoryOptions = [],
}) {
  const { logout, user } = useAuth();
  const { pathname } = useLocation();

  const [requestStatus, setRequestStatus] = useState("");
  const [sending, setSending] = useState(false);

  const showFilters =
    pathname === "/events" || pathname === "/events/my-events";

  async function handleCreatorRequest() {
    try {
      setSending(true);

      const response = await requestCreator();

      setRequestStatus(response.creatorRequest);

      toast.success("Creator request sent successfully!");
    } catch (err) {
      if (err.response && err.response.data) {
        toast.error(err.response.data.message);
      } else {
        toast.error("Failed to send request");
      }
    } finally {
      setSending(false);
    }
  }

  const renderRoleLinks = () => {
    const role = user && user.role
      ? user.role.toLowerCase()
      : "";

    if (role === "admin") {
      return (
        <>
          <Link to="/events" className="nav-pill">
            All Events
          </Link>

          <Link to="/admin" className="nav-pill nav-pill--primary">
            Admin Dashboard
          </Link>
        </>
      );
    }

    if (role === "creator") {
      return (
        <>
          <Link to="/events/create" className="nav-pill">
            Create Event
          </Link>

          <Link to="/events/my-events" className="nav-pill">
            My Events
          </Link>

          <Link to="/guests/create" className="nav-pill">
            Add Guest
          </Link>

          <Link to="/guests" className="nav-pill nav-pill--primary">
            All Guests
          </Link>
        </>
      );
    }

    return (
      <>
        <Link to="/events" className="nav-pill">
          Available Events
        </Link>

        <Link
          to="/invites/my-invites"
          className="nav-pill nav-pill--primary"
        >
          My Invites
        </Link>

        {role === "user" ? (
          <button
            type="button"
            className="nav-pill nav-pill--btn"
            onClick={handleCreatorRequest}
            disabled={
              sending ||
              requestStatus === "pending" ||
              user.creatorRequest === "pending"
            }
          >
            {sending
              ? "Sending Request..."
              : requestStatus === "pending" ||
                user.creatorRequest === "pending"
              ? "Request Pending"
              : "Request to be a Creator"}
          </button>
        ) : null}
      </>
    );
  };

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
            <linearGradient
              id="gatherlyGoldStar"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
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

      {showFilters && (
        <div
          className="search-box"
          role="search"
          aria-label="Search and filter events"
        >
          <input
            type="text"
            className="search-input"
            placeholder="Search event name..."
            aria-label="Search event name"
            value={searchQuery}
            onChange={(e) =>
              setSearchQuery && setSearchQuery(e.target.value)
            }
          />

          <select
            className="search-pill-select"
            aria-label="Event type"
            value={selectedType}
            onChange={(e) =>
              setSelectedType && setSelectedType(e.target.value)
            }
          >
            <option value="all">All Types</option>

            {typeOptions.map((type) => (
              <option key={type} value={type}>
                {formatOptionLabel(type)}
              </option>
            ))}
          </select>

          <select
            className="search-pill-select"
            aria-label="Event category"
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory &&
              setSelectedCategory(e.target.value)
            }
          >
            <option value="all">All Categories</option>

            {categoryOptions.map((category) => (
              <option key={category} value={category}>
                {formatOptionLabel(category)}
              </option>
            ))}
          </select>
        </div>
      )}

      <nav className="nav-links" aria-label="Main navigation">
        {user ? (
          <>
            {renderRoleLinks()}

            <button
              type="button"
              onClick={() => {
                setRequestStatus("");
                logout();
              }}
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