import { useEffect, useState } from "react";

function formatEventDate(dateValue) {
  if (!dateValue) return null;

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(date);
}

export function EventPopup({ event, canManage, onClose, onEdit, onDelete }) {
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
              {(event.latitude != null || event.longitude != null) && (
                <p className="event-coords">
                  <strong>Coordinates:</strong> {event.latitude ?? "—"},{" "}
                  {event.longitude ?? "—"}
                </p>
              )}
            </div>
          </div>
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
