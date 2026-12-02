import { useState, useEffect } from "react";
import { getMyInvites } from "../../services/inviteService";
import Spinner from "../../components/Spinner";

function formatInviteDate(dateValue) {
  if (!dateValue) return null;
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return String(dateValue);
  return parsed.toLocaleDateString("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
  });
}

function GetMyInvites({ searchQuery = "" }) {
  const [invites, setInvites] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadInvites() {
    try {
      setLoading(true);
      const response = await getMyInvites();
      setInvites(Array.isArray(response) ? response : response?.invites || []);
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

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredInvites = normalizedQuery
    ? invites.filter((invite) => {
        const eventTitle = (invite.name || invite.event?.name || "").toLowerCase();
        const location = (invite.location || invite.event?.location || "").toLowerCase();
        const code = String(invite.code || invite.ticketCode || invite.barcode || "").toLowerCase();
        return (
          eventTitle.includes(normalizedQuery) ||
          location.includes(normalizedQuery) ||
          code.includes(normalizedQuery)
        );
      })
    : invites;

  if (loading) {
    return (
      <div className="page-wrapper invites-page">
        <main className="main-content main-content--centered">
          <Spinner />
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-wrapper invites-page">
        <main className="main-content">
          <p className="empty-state empty-state--error">{error}</p>
        </main>
      </div>
    );
  }

  return (
    <div className="page-wrapper invites-page">
      <main className="main-content">
        <header className="events-page-header">
          <h1 className="events-page-title">My Invites</h1>
        </header>

        <section className="section" aria-labelledby="my-events-heading">
          <h2 id="my-events-heading" className="section-heading">
            Invites ({filteredInvites.length})
          </h2>

          {filteredInvites.length !== 0 ? (
            <div className="invites-grid">
              {filteredInvites.map((oneInvite) => {
                const eventData = oneInvite.event || oneInvite;
                const title = eventData.name || oneInvite.title || "Untitled Event";
                const dateText =
                  formatInviteDate(eventData.date) || "TBD";
                const timeText = eventData.time || "TBD";
                const locationText = eventData.location || "TBD";
                const ticketCode =
                  oneInvite.code ||
                  oneInvite.ticketCode ||
                  oneInvite.barcode ||
                  String(oneInvite._id || "").slice(-12);

                return (
                  <article key={oneInvite._id || ticketCode} className="ticket-card">
                    <div className="ticket-header">
                      <span className="ticket-subtitle">My Invite</span>
                      <h3 className="ticket-title">{title}</h3>
                    </div>

                    <div className="ticket-body">
                      <p>
                        <strong>Date:</strong> {dateText}
                      </p>
                      <p>
                        <strong>Time:</strong> {timeText}
                      </p>
                      <p>
                        <strong>Location:</strong> {locationText}
                      </p>
                    </div>

                    <div className="ticket-divider" aria-hidden="true" />

                    <div className="ticket-footer">
                      <div className="barcode-box">
                        {oneInvite.barcodeUrl ? (
                          <img
                            src={oneInvite.barcodeUrl}
                            alt={`Barcode for ${title}`}
                            className="barcode-image"
                          />
                        ) : (
                          <div
                            className="barcode-bars"
                            aria-label={`Ticket code ${ticketCode}`}
                          />
                        )}
                        <span className="barcode-code">{ticketCode}</span>
                      </div>
                    </div>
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