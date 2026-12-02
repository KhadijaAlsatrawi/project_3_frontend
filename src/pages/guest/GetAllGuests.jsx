import { useState, useEffect } from "react";
import {
  deleteGuest,
  getAllGuests,
  getOneGuest,
} from "../../services/guestService";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import Spinner from "../../components/Spinner";
import fallbackGuestImg from "../../assets/updatedProfileIamge.jpg";
import { GuestPopup } from "../../components/guestPopup";
import api from "../../services/api";
import { toast } from "react-toastify";
import "../guest/guestPages.css";

function resolveGuestImageSrc(profileImage) {
  if (!profileImage) return fallbackGuestImg;
  if (profileImage.startsWith("http://") || profileImage.startsWith("https://")) {
    return profileImage;
  }
  return `${api.defaults.baseURL}${profileImage}`;
}

function GetAllGuests({ onEditGuest }) {
  const { user: currentUser } = useAuth();
  const [guests, setGuests] = useState([]);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  async function loadGuests() {
    try {
      setLoading(true);
      const response = await getAllGuests();
      setGuests(response || []);
      setError(null);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load guests");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGuests();
  }, []);

  function handleEdit(guestToEdit) {
    setSelectedGuest(null);
    if (onEditGuest) {
      onEditGuest(guestToEdit);
    } else {
      navigate(`/guests/${guestToEdit._id || guestToEdit.id}/edit`, {
        state: { guest: guestToEdit },
      });
    }
  }

  async function handleSelectGuest(guestSummary) {
    const guestId = guestSummary._id || guestSummary.id;
    setSelectedGuest({
      ...guestSummary,
      profileImage: resolveGuestImageSrc(guestSummary.profileImage),
    });

    try {
      const guestDetails = await getOneGuest(guestId);
      setSelectedGuest((currentGuest) => {
        const currentGuestId = currentGuest?._id || currentGuest?.id;
        if (currentGuestId !== guestId) return currentGuest;

        return {
          ...guestDetails,
          profileImage: resolveGuestImageSrc(guestDetails.profileImage),
        };
      });
    } catch (err) {
      console.error("Failed to load guest details:", err);
      toast.error(err?.response?.data?.message || "Failed to load guest details.");
    }
  }

  async function handleDelete(guestId) {
    try {
      await deleteGuest(guestId);
      setGuests((prev) =>
        prev.filter((item) => (item._id || item.id) !== guestId)
      );
      setSelectedGuest(null);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete guest");
    }
  }

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return (
      <div className="page-wrapper">
        <main className="main-content">
          <p className="empty-state">{error}</p>
        </main>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <main className="main-content">
        {/* Top Page Header matching All Events */}
        <header className="page-header">
          <h1 className="page-title">Guest List</h1>

          <Link to="/guests/create" className="add-guest-btn">
            + Add New Guest
          </Link>
        </header>

        {/* Subheading with count + Grid */}
        <section className="section" aria-labelledby="guest-list-heading">
          <h2 id="guest-list-heading" className="section-heading">
            Guests ({guests.length})
          </h2>

          {guests && guests.length > 0 ? (
            <div className="guests-grid">
              {guests.map((oneGuest) => {
                const guestId = oneGuest._id || oneGuest.id;
                const imageSrc = resolveGuestImageSrc(oneGuest.profileImage);

                return (
                  <article
                    key={guestId}
                    className="guest-card"
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSelectGuest(oneGuest)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectGuest(oneGuest);
                      }
                    }}
                  >
                    <div className="guest-portrait">
                      <img
                        src={imageSrc}
                        alt={oneGuest.fullName}
                        width="100"
                      />
                    </div>

                    <div className="guest-body">
                      <h3 className="guest-name">{oneGuest.fullName}</h3>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="empty-state">No Guests Yet</p>
          )}
        </section>
      </main>

      <GuestPopup
        guest={selectedGuest}
        currentUser={currentUser}
        onClose={() => setSelectedGuest(null)}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default GetAllGuests;