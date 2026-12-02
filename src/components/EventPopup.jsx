import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./EventPopup.css";
import { getAllGuests } from "../services/guestService";
import { addGuest, removeGuest, getOneEvent } from "../services/eventService";
import { toast } from "react-toastify";
import api from "../services/api";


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
  const [guests, setGuests] = useState([]);
  const [eventGuests, setEventGuests] = useState([]);
  const [selectedGuest, setSelectedGuest] = useState("");

useEffect(() => {
  if (event) {
    setSelectedGuest("");

    async function loadEventGuests() {
      try {
        const response = await getOneEvent(event._id || event.id);
        setEventGuests(response.guests || []);
      } catch (err) {
        console.log(err);
      }
    }

    loadEventGuests();

    if (
      currentUser &&
      currentUser.role === "creator" &&
      String(getUserId(currentUser)) === String(getUserId(event.creator))
    ) {
      loadGuests();
    }
  }
}, [event, currentUser]);

  if (!event) return null;

  const eventId = event._id || event.id;
  const currentUserId = getUserId(currentUser);
  const creatorId = getUserId(event.creator);

  const isCreator =
    Boolean(currentUserId) &&
    Boolean(creatorId) &&
    String(currentUserId) === String(creatorId);
  const canManage = isCreator || currentUser?.role === "admin";
  const canManageGuests =
  isCreator &&
  currentUser &&
  currentUser.role === "creator";

  const attendeesList = Array.isArray(event.attendees) ? event.attendees : [];
  const attendeesCount = attendeesList.length;
  const guestsCount = eventGuests.length;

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

  async function handleAddGuest() {
  try {
    if (!selectedGuest) {
      return;
    }

    await addGuest(eventId, {
      guestId: selectedGuest
    });

    const response = await getOneEvent(eventId);

    setEventGuests(response.guests || []);
    setSelectedGuest("");

    toast.success("Guest added successfully");

  } catch (err) {
    if (err.response && err.response.data) {
      toast.error(err.response.data.message);
    } else {
      toast.error("Failed to add guest");
    }
  }
}

async function handleRemoveGuest(guestId) {
  try {
    await removeGuest(eventId, guestId);

    const response = await getOneEvent(eventId);

    setEventGuests(response.guests || []);

    toast.success("Guest removed successfully");

  } catch (err) {
    if (err.response && err.response.data) {
      toast.error(err.response.data.message);
    } else {
      toast.error("Failed to remove guest");
    }
  }
}
  async function loadGuests() {
    try {
      const response = await getAllGuests();
      setGuests(response);
    } catch (err) {
      console.log(err);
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

        <div className="event-description-box">
          <h3>Event Guests ({guestsCount})</h3>

          {eventGuests.length !== 0 ? (
            <div className="event-guests-list">
              {eventGuests.map((oneGuest) => (
                <div key={oneGuest._id} className="event-guest">

                  {oneGuest.profileImage ? (
                    <img
                      src={`${api.defaults.baseURL}${oneGuest.profileImage}`}
                      alt={oneGuest.fullName}
                      width="60"
                    />
                  ) : null}

                  <p>{oneGuest.fullName}</p>

                  {canManageGuests ? (
                    <button
                      type="button"
                      className="btn-delete"
                      onClick={() => handleRemoveGuest(oneGuest._id)}
                    >
                      Remove
                    </button>
                  ) : null}

                </div>
              ))}
            </div>
          ) : (
            <p>No guests added yet.</p>
          )}

          {canManageGuests ? (
            <div className="add-guest-section">

              <label htmlFor="selectedGuest">
                Select Guest:
              </label>

              <select
                id="selectedGuest"
                value={selectedGuest}
                onChange={(e) => setSelectedGuest(e.target.value)}
              >
                <option value="">Select Guest</option>

                {guests
                  .filter((oneGuest) =>
                    !eventGuests.some((eventGuest) =>
                      eventGuest._id === oneGuest._id
                    )
                  )
                  .map((oneGuest) => (
                    <option
                      key={oneGuest._id}
                      value={oneGuest._id}
                    >
                      {oneGuest.fullName}
                    </option>
                  ))}
              </select>

              <button
                type="button"
                className="btn-edit"
                onClick={handleAddGuest}
                disabled={!selectedGuest}
              >
                + Add Guest
              </button>

            </div>
          ) : null}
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