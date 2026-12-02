import { useEffect, useState } from "react";
import LocationMap from "./LocationMap"; // adjust path if EventPopup is in a subfolder
import "./EventPopup.css";

function formatEventDate(dateValue) {
  if (!dateValue) return null;

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(date);
}

function hasValidCoordinates(lat, lng) {
  if (lat === undefined || lat === null || lat === "") return false;
  if (lng === undefined || lng === null || lng === "") return false;
  return !Number.isNaN(Number(lat)) && !Number.isNaN(Number(lng));
}

export function EventPopup({
  event,
  canManage,
  onClose,
  onEdit,
  onDelete,
  onSelectAttendees,
  onSelectGuests,
}) {
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!event) return undefined;

    function handleKeyDown(keyboardEvent) {
      if (keyboardEvent.key === "Escape") onClose();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [event, onClose]);

  if (!event) return null;

  const eventId = event._id || event.id;
  const formattedDate = formatEventDate(event.date ?? event.dateTime);
  const categoryName = event.category?.name || event.category || "Uncategorized";
  const typeName = event.type?.name || event.type;
  const attendeesCount = Array.isArray(event.attendees)
    ? event.attendees.length
    : Number(event.attendeesCount ?? 0);
  const guestsCount = Array.isArray(event.guests)
    ? event.guests.length
    : Number(event.guestsCount ?? 0);
  const showMap = hasValidCoordinates(event.latitude, event.longitude);

  async function handleDelete() {
    if (!window.confirm(`Delete "${event.name}"? This cannot be undone.`)) {
      return;
    }

    setIsDeleting(true);
    try {
      await onDelete(eventId);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div
      className="event-backdrop"
      onClick={(clickEvent) => {
        if (clickEvent.target === clickEvent.currentTarget) onClose();
      }}
    >
      <section
        className="event-popup-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-popup-title"
      >
        <button
          type="button"
          className="event-close-btn"
          onClick={onClose}
          aria-label="Close event details"
        >
          &times;
        </button>

        <div className="event-top">
          <img
            className="event-poster"
            src={event.imageUrl || event.image}
            alt={event.name ? `${event.name} event` : "Event"}
          />
          <div className="event-info">
            <h2 id="event-popup-title" className="event-title">
              {event.name || "Untitled event"}
            </h2>
            <div className="event-pills-row">
              <span className="event-pill-category">{categoryName}</span>
              {typeName && <span className="event-pill-status">{typeName}</span>}
            </div>
            <div className="event-meta-list">
              {formattedDate && (
                <p>
                  <strong>Date:</strong> {formattedDate}
                </p>
              )}
              {event.time && (
                <p>
                  <strong>Time:</strong> {event.time}
                </p>
              )}
              {event.location && (
                <p>
                  <strong>Location:</strong> {event.location}
                </p>
              )}
              {event.numberOfAttendees != null && (
                <p>
                  <strong>Attendee capacity:</strong> {event.numberOfAttendees}
                </p>
              )}

              <div className="event-meta-row">
                <svg
                  className="event-meta-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <p className="event-meta-text">
                  <strong>Current attendees:</strong> {attendeesCount}
                </p>
              </div>

              <div className="event-meta-row">
                <svg
                  className="event-meta-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="8.5" cy="7" r="4" />
                  <path d="M20 8v6M23 11h-6" />
                </svg>
                <p className="event-meta-text">
                  <strong>Guests:</strong> {guestsCount}
                </p>
              </div>

            </div>
          </div>

          {showMap && (
            <div className="event-map-box" aria-label="Event location map">
              <div className="event-map-frame">
                <LocationMap
                  latitude={Number(event.latitude)}
                  longitude={Number(event.longitude)}
                  readOnly
                  interactive={false}
                />
              </div>
            </div>
          )}
        </div>

        <div className="event-description-box">
          <h3>About this event</h3>
          <p>{event.description || "No description provided."}</p>
        </div>

        {canManage && (
          <div className="event-actions">
            <button
              type="button"
              className="btn-edit"
              onClick={() => onEdit(event)}
            >
              Edit event
            </button>
            <button
              type="button"
              className="btn-delete"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting…" : "Delete event"}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}