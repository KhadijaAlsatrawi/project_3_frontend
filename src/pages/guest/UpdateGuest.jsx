import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { getOneGuest, updateGuest } from "../../services/guestService";
import Spinner from "../../components/Spinner";
import "../events/eventPages.css";
import { toast } from "react-toastify";

function UpdateGuest() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    profileImage: "",
  });

  const { guestId } = useParams();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  async function loadGuest() {
    try {
      setLoading(true);
      const response = await getOneGuest(guestId);
      setFormData(response);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load guest.");
    } finally {
      setLoading(false);
    }
  }

  function handleChange(event) {
    const { name, type, value, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  useEffect(() => {
    loadGuest();
  }, [guestId]);

  async function handleSubmit(event) {
    event.preventDefault();
    await updateGuest(guestId, formData);
    toast.success("Guest updated")
    navigate("/guests");
  }

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return (
      <div className="form-card">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h1>Edit Guest</h1>

      <form onSubmit={handleSubmit} className="event-form">
        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            name="fullName"
            id="fullName"
            placeholder="Enter full name"
            value={formData.fullName || ""}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="guest@example.com"
              value={formData.email || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phoneNumber">Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              id="phoneNumber"
              placeholder="e.g., +973 3300 0000"
              value={formData.phoneNumber || ""}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="profileImage">Profile Image</label>
          <input
            type="url"
            name="profileImage"
            id="profileImage"
            placeholder="https://example.com/avatar.jpg"
            value={formData.profileImage || ""}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button type="submit" className="btn-submit">
            Edit Guest
          </button>
        </div>
      </form>
    </div>
  );
}

export default UpdateGuest;