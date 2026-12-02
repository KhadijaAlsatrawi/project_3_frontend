import { useState, useEffect } from "react";
import { getMyInvites } from "../../services/inviteService";
import { Link } from "react-router";
import Spinner from "../../components/Spinner";

const FALLBACK_EVENT_IMG = fallbackEventImg;

function GetMyInvites({ searchQuery = "" }) {
  const [invites, setInvites] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadInvites() {
    try {
      setLoading(true);
      const response = await getMyInvites();
      setInvites(response || []);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load invites.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadInvites();
  }, []);

  if (loading) {
    return (
      <div className="page-wrapper">
        <main className="main-content main-content--centered">
          <Spinner />
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-wrapper">
        <main className="main-content">
          <p className="empty-state empty-state--error">{error}</p>
        </main>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <main className="main-content">
        <header className="events-page-header">
          <h1 className="events-page-title">My Invites</h1>
        </header>

        <section className="section" aria-labelledby="my-events-heading">
          <h2 id="my-events-heading" className="section-heading">
            Events ({invites.length})
          </h2>

          {invites.length !== 0 ? (
            <div className="events-grid">
              {invites.map((oneInvite) => {
                return (
                  <article key={oneInvite._id} className="event-card">
                    <Link
                      to={`/events/${oneInvite._id}`}
                      className="card-link-wrapper"
                    >
                      <div className="event-media">
                        <img
                          src={oneInvite.image || FALLBACK_EVENT_IMG}
                          alt={oneInvite.name}
                        />
                        {formattedDate && (
                          <div className="date-badge">
                            <span className="date-day">{formattedDate.day}</span>
                            <span className="date-month">
                              {formattedDate.month}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="event-body">
                        <div className="event-meta">
                          <h3 className="event-title">{oneInvite.name}</h3>
                          <p className="event-subtitle">
                            {subtitleParts.join(" • ") || "Details coming soon"}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="empty-state">No Invites Found</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default GetMyInvites;