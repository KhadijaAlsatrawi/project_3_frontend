import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { toast } from "react-toastify";
import LocationMap from "./LocationMap";
import "./EventPopup.css";
import { getAllGuests } from "../services/guestService";
import { addGuest, removeGuest, getOneEvent } from "../services/eventService";
import { findMyInvite, deleteOneInvite } from "../services/inviteService";

// Format event date
function formatEventDate(dateValue) {
  if (!dateValue) return null;

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(date);
}

// Get user ID
function getUserId(userOrId) {
  if (!userOrId) return null;
  if (typeof userOrId === "string") return userOrId;

  return userOrId._id || userOrId.id || null;
}

// Check event coordinates
function hasValidCoordinates(lat, lng) {
  if (lat === undefined || lat === null || lat === "") return false;
  if (lng === undefined || lng === null || lng === "") return false;

  return !Number.isNaN(Number(lat)) && !Number.isNaN(Number(lng));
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
  const [attendees, setAttendees] = useState(() =>
    Array.isArray(event?.attendees) ? event.attendees : []
  );

  const eventId = event?._id || event?.id;
  const currentUserId = getUserId(currentUser);
  const creatorId = getUserId(event?.creator);

  // Keep local attendees synced when the event prop updates
  useEffect(() => {
    setAttendees(Array.isArray(event?.attendees) ? event.attendees : []);
  }, [event]);

  const isCreator =
    Boolean(currentUserId) &&
    Boolean(creatorId) &&
    String(currentUserId) === String(creatorId);

  const canManage = isCreator || currentUser?.role === "admin";
  const canManageGuests = isCreator && currentUser?.role === "creator";

  // Load event guests and available guests
  useEffect(() => {
    if (!eventId) return;

    let isActive = true;
    setSelectedGuest("");

    async function loadEventGuests() {
      try {
        const response = await getOneEvent(eventId);
        if (isActive) {
          setEventGuests(response.guests || []);
          if (Array.isArray(response.attendees)) {
            setAttendees(response.attendees);
          }
        }
      } catch (err) {
        console.log(err);
      }
    }

    async function loadAvailableGuests() {
      try {
        const response = await getAllGuests();
        const list = Array.isArray(response)
          ? response
          : response?.guests || response?.data || [];
        if (isActive) {
          setGuests(list);
        }
      } catch (err) {
        console.log(err);
      }
    }

    loadEventGuests();

    if (canManageGuests) {
      loadAvailableGuests();
    }

    return () => {
      isActive = false;
    };
  }, [eventId, canManageGuests]);

  // Close popup with Escape and prevent background scrolling
  useEffect(() => {
    if (!event) return;

    function handleKeyDown(keyboardEvent) {
      if (keyboardEvent.key === "Escape") {
        onClose?.();
      }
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

  const attendeesCount = Array.isArray(event.attendees)
    ? attendees.length
    : Number(event.attendeesCount ?? 0);

  const guestsCount = eventGuests.length;

  const isRegistered =
    Boolean(currentUserId) &&
    attendees.some(
      (attendee) => String(getUserId(attendee)) === String(currentUserId)
    );

  const isFull =
    typeof event.numberOfAttendees === "number" &&
    attendeesCount >= event.numberOfAttendees;

  const formattedDate = formatEventDate(event.date ?? event.dateTime);
  const categoryName = event.category?.name || event.category || "Uncategorized";
  const typeName = event.type?.name || event.type;
  const showMap = hasValidCoordinates(event.latitude, event.longitude);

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

  async function handleRegistrationToggle() {
    if (isRegistering) return;

    setIsRegistering(true);
    try {
      if (isRegistered) {
        const invite = await findMyInvite(eventId);
        const inviteId =
          invite?._id ||
          invite?.id ||
          invite?.invite?._id ||
          invite?.invite?.id ||
          invite?.data?._id ||
          invite?.data?.id;

        if (!inviteId) {
          throw new Error("Invite ID not found for this event.");
        }

        await deleteOneInvite(inviteId);

        setAttendees((prev) =>
          prev.filter(
            (attendee) => String(getUserId(attendee)) !== String(currentUserId)
          )
        );

        toast.success("Unregistered from event");
      } else {
        await onRegister?.(eventId);
        setAttendees((prev) =>
          prev.some(
            (attendee) => String(getUserId(attendee)) === String(currentUserId)
          )
            ? prev
            : [...prev, currentUserId]
        );
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          err.message ||
          "Failed to update registration"
      );
    } finally {
      setIsRegistering(false);
    }
  }

  async function handleAddGuest() {
    if (!selectedGuest) return;

    try {
      await addGuest(eventId, { guestId: selectedGuest });
      const response = await getOneEvent(eventId);
      setEventGuests(response.guests || []);
      setSelectedGuest("");
      toast.success("Guest added successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add guest");
    }
  }

  async function handleRemoveGuest(guestId) {
    try {
      await removeGuest(eventId, guestId);
      const response = await getOneEvent(eventId);
      setEventGuests(response.guests || []);
      toast.success("Guest removed successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to remove guest");
    }
  }

  return createPortal(
    <div
      className="event-backdrop"
      onClick={(clickEvent) => {
        if (clickEvent.target === clickEvent.currentTarget) {
          onClose?.();
        }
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

        <div className="event-description-box">
          <h3>Event Guests ({guestsCount})</h3>

          {eventGuests.length !== 0 ? (
            <div className="event-guests-list">
              {eventGuests.map((oneGuest) => (
                <div key={oneGuest._id} className="event-guest">
                  <p>{oneGuest.fullName}</p>

                  {canManageGuests && (
                    <button
                      type="button"
                      className="btn-delete"
                      onClick={() => handleRemoveGuest(oneGuest._id)}
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p>No guests added yet.</p>
          )}

          {canManageGuests && (
            <div className="add-guest-section">
              <label htmlFor="selectedGuest">Select Guest:</label>

              <select
                id="selectedGuest"
                value={selectedGuest}
                onChange={(e) => setSelectedGuest(e.target.value)}
              >
                <option value="">Select Guest</option>

                {guests
                  .filter(
                    (oneGuest) =>
                      !eventGuests.some(
                        (eventGuest) => eventGuest._id === oneGuest._id
                      )
                  )
                  .map((oneGuest) => (
                    <option key={oneGuest._id} value={oneGuest._id}>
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
          )}
        </div>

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
                onClick={handleRegistrationToggle}
                disabled={isRegistering || (!isRegistered && isFull)}
              >
                {isRegistered
                  ? isRegistering
                    ? "Unregistering…"
                    : "Unregister"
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