import { useState } from "react";
import { useNavigate } from "react-router";
import { signUp } from "../../services/authService";
import "../auth/authPages.css";

function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    password: "",
    passwordConf: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const { email, fullName, password, passwordConf } = formData;

  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setSubmitting(true);
      await signUp(formData);
      navigate("/sign-in");
    } catch (err) {
      setError(err?.response?.data?.message || "Sign up failed. Please try again.");
      setSubmitting(false);
    }
  }

  function isFormInvalid() {
    return !(email && password && password === passwordConf);
  }

  return (
    <div className="form-card">
      <h1>Sign Up</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="event-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              value={email}
              name="email"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              placeholder="Enter full name"
              value={fullName}
              name="fullName"
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Create a password"
              value={password}
              name="password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirm">Confirm Password</label>
            <input
              type="password"
              id="confirm"
              placeholder="Confirm your password"
              value={passwordConf}
              name="passwordConf"
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-submit"
            disabled={isFormInvalid() || submitting}
          >
            {submitting ? "Signing up..." : "Sign Up"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Signup;