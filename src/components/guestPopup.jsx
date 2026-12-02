import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./EventPopup.css";

function getUserId(userOrId) {
  if (!userOrId) return null;
  if (typeof userOrId === "string") return userOrId;
  return userOrId._id || userOrId.id || null;
}

export function GuestPopup({
  guest,
  currentUser,
  onClose,
  onEdit,
  onDelete,
}) {
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!guest) return undefined;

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
  }, [guest, onClose]);

  if (!guest) return null;

  const guestId = guest._id || guest.id;
  const currentUserId = getUserId(currentUser);
  const creatorId = getUserId(guest.creator);

  const isCreator =
    Boolean(currentUserId) &&
    Boolean(creatorId) &&
    String(currentUserId) === String(creatorId);

  async function handleDelete() {
    if (!window.confirm(`Delete "${guest.fullName}"? This cannot be undone.`)) {
      return;
    }

    setIsDeleting(true);
    try {
      await onDelete?.(guestId);
    } finally {
      setIsDeleting(false);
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
        aria-labelledby="guest-popup-title"
      >
        <button
          type="button"
          className="event-close-btn"
          onClick={onClose}
          aria-label="Close guest details"
        >
          ×
        </button>

        <div className="event-top">
          <img
            className="event-poster"
            src={guest.profileImage || "/default-avatar.png"}
            alt={guest.fullName ? `${guest.fullName} profile` : "Guest"}
          />
          <div className="event-info">
            <h2 id="guest-popup-title" className="event-title">
              {guest.fullName || "Unnamed guest"}
            </h2>
            <div className="event-meta-list">
              <p>
                <strong>Name:</strong> {guest.fullName || "Not provided"}
              </p>
              <p>
                <strong>Email:</strong> {guest.email || "Not provided"}
              </p>
              <p>
                <strong>Phone:</strong> {guest.phoneNumber || "Not provided"}
              </p>
            </div>
          </div>
        </div>

        {isCreator && (
          <div className="event-actions">
            <button
              type="button"
              className="btn-edit"
              onClick={() => onEdit?.(guest)}
            >
              Edit guest
            </button>
            <button
              type="button"
              className="btn-delete"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting…" : "Delete guest"}
            </button>
          </div>
        )}
      </section>
    </div>,
    document.body
  );
}