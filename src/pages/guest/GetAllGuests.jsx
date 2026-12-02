import { useState, useEffect } from "react";
import { getAllGuests } from "../../services/guestService";
import { Link } from "react-router";
import Spinner from "../../components/Spinner";
import fallbackGuestImg from "../../assets/updatedProfileIamge.jpg";
import "../guest/guestPages.css";

function GetAllGuests() {
  const [guests, setGuests] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadGuests() {
    try {
      setLoading(true);
      const response = await getAllGuests();
      setGuests(response || []);
      setError(null);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load guests");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGuests();
  }, []);

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return (
      <div className="page-wrapper">
        <main className="main-content">
          <p className="empty-state">{error}</p>
        </main>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <main className="main-content">
        {/* Top Page Header matching All Events */}
        <header className="page-header">
          <h1 className="page-title">Guest List</h1>

          <Link to="/guests/create" className="add-guest-btn">
            + Add New Guest
          </Link>
        </header>

        {/* Subheading with count + Grid */}
        <section className="section" aria-labelledby="guest-list-heading">
          <h2 id="guest-list-heading" className="section-heading">
            Guests ({guests.length})
          </h2>

          {guests && guests.length > 0 ? (
            <div className="guests-grid">
              {guests.map((oneGuest) => (
                <article key={oneGuest._id} className="guest-card">
                  <div className="guest-portrait">
                    {oneGuest.profileImage ? (
                        <img
                            src={`${api.defaults.baseURL}${oneGuest.profileImage}`}
                            alt={oneGuest.fullName}
                            width="100"
                        />):null}
                  </div>

                  <div className="guest-body">
                    <h3 className="guest-name">{oneGuest.fullName}</h3>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-state">No Guests Yet</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default GetAllGuests;