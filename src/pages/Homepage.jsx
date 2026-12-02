import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { getAllGuests } from "../services/guestService";
import { deleteOneEvent, getAllEvents } from "../services/eventService";
import { useAuth } from "../context/AuthContext";
import { EventPopup } from "../components/js/EventPopup";
import "./Homepage.css";
import fallbackGuestImg from "../assets/updatedProfileIamge.jpg";
import fallbackeventImg from "../assets/eventImage.jpg";
import api from "../services/api";
import { toast } from "react-toastify";

const FALLBACK_EVENT_IMG = fallbackeventImg;
const FALLBACK_GUEST_IMG = fallbackGuestImg;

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

function Homepage({ searchQuery = "" }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [guests, setGuests] = useState([]);
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  async function loadEvents() {
    try {
      const response = await getAllEvents();
      const eventList = Array.isArray(response)
        ? response
        : response?.events || [];
      setEvents(eventList);
    } catch (error) {
      console.error("Failed to load events:", error);
      setEvents([]);
    }
  }

  async function loadGuests() {
    try {
      const response = await getAllGuests();
      const guestList = Array.isArray(response)
        ? response
        : response?.guests || [];
      setGuests(guestList);
    } catch (error) {
      console.error("Failed to load guests:", error);
      setGuests([]);
    }
  }

  useEffect(() => {
    loadEvents();
    loadGuests();
  }, []);

  const filteredEvents = events.filter((oneEvent) => {
    const nameMatch = oneEvent.name
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());
    const locationMatch = oneEvent.location
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());

    return nameMatch || locationMatch;
  });

  function handleEditEvent(eventItem) {
    const id = eventItem._id || eventItem.id;
    setSelectedEvent(null);
    navigate(`/events/${id}/edit`);
  }

  async function handleDeleteEvent(eventId) {
    try {
      await deleteOneEvent(eventId);
      setEvents((prev) =>
        prev.filter((item) => (item._id || item.id) !== eventId)
      );
      setSelectedEvent(null);
    } catch (error) {
      console.error("Failed to delete event:", error);
      toast.error(error.response?.data?.message || "Failed to delete event.");
    }
  }

  const creatorId =
    typeof selectedEvent?.creator === "object"
      ? selectedEvent.creator?._id
      : selectedEvent?.creator;
  const userId = user?._id || user?.id;
  const canManageEvent =
    user?.role === "creator" &&
    creatorId &&
    userId &&
    String(creatorId) === String(userId);

  const popupEvent = selectedEvent
    ? {
        ...selectedEvent,
        imageUrl: selectedEvent.image || FALLBACK_EVENT_IMG,
      }
    : null;

  return (
    <div className="page-wrapper">
      <main className="main-content">
        <h1 className="hero-title">Discover Local Experiences</h1>

        {/* Upcoming Events Section */}
        <section className="section" aria-labelledby="upcoming-events-heading">
          <h2 id="upcoming-events-heading" className="section-heading">
            Upcoming Events
          </h2>

          {filteredEvents.length !== 0 ? (
            <div className="events-grid">
              {filteredEvents.map((oneEvent) => {
                const formattedDate = formatEventDate(
                  oneEvent.date ?? oneEvent.dateTime
                );

                return (
                  <article
                    key={oneEvent._id}
                    className="event-card"
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedEvent(oneEvent)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedEvent(oneEvent);
                      }
                    }}
                  >
                    <div className="card-link-wrapper">
                      <div className="event-media">
                        <img
                            src={oneEvent.eventImage
                                ? `${api.defaults.baseURL}${oneEvent.eventImage}`
                                : FALLBACK_EVENT_IMG}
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
                            {oneEvent.location}
                            {oneEvent.category?.name
                              ? ` • ${oneEvent.category.name}`
                              : ""}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="empty-state">No Events Found</p>
          )}
        </section>

        {/* Exclusive Guests Section */}
        <section className="section" aria-labelledby="exclusive-guests-heading">
          <h2 id="exclusive-guests-heading" className="section-heading">
            Exclusive Guests
          </h2>

          {guests && guests.length !== 0 ? (
            <div className="guests-grid">
              {guests.map((oneGuest) => (
                <article key={oneGuest._id} className="guest-card">
                  <div className="guest-portrait">
                    <img
                        src={oneGuest.profileImage
                            ? `${api.defaults.baseURL}${oneGuest.profileImage}`
                            : FALLBACK_GUEST_IMG}
                        alt={oneGuest.fullName}
                    />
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

      <EventPopup
        event={popupEvent}
        canManage={canManageEvent}
        onClose={() => setSelectedEvent(null)}
        onEdit={handleEditEvent}
        onDelete={handleDeleteEvent}
      />
    </div>
  );
}

export default Homepage;