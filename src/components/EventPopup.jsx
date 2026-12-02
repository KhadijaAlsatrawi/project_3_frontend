import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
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

function getUserId(userOrId) {
  if (!userOrId) return null;
  if (typeof userOrId === "string") return userOrId;
  return userOrId._id || userOrId.id || null;
}

export function EventPopup({
  event,
  currentUser,
  onClose,
  onEdit,
  onDelete,
  onRegister,
}) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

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
  const currentUserId = getUserId(currentUser);
  const creatorId = getUserId(event.creator);

  const isCreator =
    Boolean(currentUserId) &&
    Boolean(creatorId) &&
    String(currentUserId) === String(creatorId);
  const canManage = isCreator || currentUser?.role === "admin";

  const attendeesList = Array.isArray(event.attendees) ? event.attendees : [];
  const attendeesCount = attendeesList.length;
  const guestsCount = Array.isArray(event.guests) ? event.guests.length : 0;

  const isRegistered =
    Boolean(currentUserId) &&
    attendeesList.some(
      (attendee) => String(getUserId(attendee)) === String(currentUserId)
    );

  const isFull =
    typeof event.numberOfAttendees === "number" &&
    attendeesCount >= event.numberOfAttendees;

  const formattedDate = formatEventDate(event.date ?? event.dateTime);
  const categoryName = event.category?.name || event.category || "Uncategorized";
  const typeName = event.type?.name || event.type;

  async function handleDelete() {
    if (!window.confirm(`Delete "${event.name}"? This cannot be undone.`)) {
      return;
    }

    setIsDeleting(true);
    try {
      await onDelete?.(eventId);
    } finally {
      setIsDeleting(false);
    }
  }

  async function handleRegister() {
    setIsRegistering(true);
    try {
      await onRegister?.(eventId);
    } finally {
      setIsRegistering(false);
    }
  }

  return createPortal(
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
          ×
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
        </div>

        <div className="event-description-box">
          <h3>About this event</h3>
          <p>{event.description || "No description provided."}</p>
        </div>

        {/* Creator/Admin: Edit & Delete | Normal Logged-in User: Register */}
        {canManage ? (
          <div className="event-actions">
            <button
              type="button"
              className="btn-edit"
              onClick={() => onEdit?.(event)}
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
        ) : (
          currentUserId && (
            <div className="event-actions event-actions--single">
              <button
                type="button"
                className="btn-register"
                onClick={handleRegister}
                disabled={isRegistering || isRegistered || isFull}
              >
                {isRegistered
                  ? "Registered"
                  : isFull
                    ? "Event Full"
                    : isRegistering
                      ? "Registering…"
                      : "Register"}
              </button>
            </div>
          )
        )}
      </section>
    </div>,
    document.body
  );
}