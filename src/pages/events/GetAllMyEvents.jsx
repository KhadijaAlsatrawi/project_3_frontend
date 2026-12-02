import { useState, useEffect } from "react";
import { getAllMyEvents } from "../../services/eventService";
import { Link } from "react-router";
import Spinner from "../../components/Spinner";
import fallbackEventImg from "../../assets/eventImage.jpg";
import "../events/eventPages.css";
import { EventPopup } from "../../components/EventPopup";

const FALLBACK_EVENT_IMG = fallbackEventImg;

function formatEventDate(dateString) {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return null;

  return {
    day: date.toLocaleDateString("en-US", {
      day: "2-digit",
      timeZone: "UTC",
    }),
    month: date.toLocaleDateString("en-US", {
      month: "short",
      timeZone: "UTC",
    }),
  };
}

function GetAllMyEvents({
  searchQuery = "",
  selectedType = "all",
  selectedCategory = "all"
 }) {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadEvents() {
    try {
      setLoading(true);
      const response = await getAllMyEvents();
      setEvents(response || []);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load events.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  const filteredEvents = events.filter((oneEvent) => {
    const query = searchQuery.trim().toLowerCase();

    const searchMatch =
      !query ||
      oneEvent.name?.toLowerCase().includes(query) ||
      oneEvent.location?.toLowerCase().includes(query);

    const typeMatch =
      selectedType === "all" || oneEvent.type?.name === selectedType;

    const categoryMatch =
      selectedCategory === "all" || oneEvent.category?.name === selectedCategory;

    return searchMatch && typeMatch && categoryMatch;
  });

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
          <h1 className="events-page-title">My Events</h1>
          <Link to="/events/create" className="btn-add-event">
            
              + Add New Event
          </Link>
        </header>

        <section className="section" aria-labelledby="my-events-heading">
          <h2 id="my-events-heading" className="section-heading">
            Events ({filteredEvents.length})
          </h2>

          {filteredEvents.length !== 0 ? (
            <div className="events-grid">
              {filteredEvents.map((oneEvent) => {
                const formattedDate = formatEventDate(
                  oneEvent.date ?? oneEvent.dateTime
                );
                const subtitleParts = [
                  oneEvent.location,
                  oneEvent.category?.name,
                  oneEvent.type?.name,
                ].filter(Boolean);

                return (
                  <article key={oneEvent._id} className="event-card">
                    <Link
                      to={`/events/${oneEvent._id}`}
                      className="card-link-wrapper"
                    >
                      <div className="event-media">
                        <img
                          src={oneEvent.image || FALLBACK_EVENT_IMG}
                          alt={oneEvent.name}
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
                          <h3 className="event-title">{oneEvent.name}</h3>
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
            <p className="empty-state">No Events Found</p>
          )}
        </section>
      </main>
      <EventPopup
        event={popupEvent}
        canManage={canManage}
        onClose={() => setSelectedEvent(null)}
        onEdit={handleEditEvent}
        onDelete={handleDeleteEvent}
      />
   
    </div>
  );
}

export default GetAllMyEvents;