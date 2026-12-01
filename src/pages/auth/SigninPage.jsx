// src/components/SignInForm/SignInForm.jsx

import { useState } from 'react';
import { useNavigate } from 'react-router';

import { signIn } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import "../auth/authPages.css";

const SignInForm = () => {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const signedInUser = await signIn(formData);
      setUser(signedInUser);
      navigate('/dashboard');
    } catch (err) {
      console.log(`Error: ${err}`);
      setError(err?.response?.data?.message || 'Sign in failed. Please try again.');
    }
  }

  return (
    <div className="form-card">
      <h1>Sign In</h1>

      {error && <p className="error">{error}</p>}

      <form autoComplete="off" onSubmit={handleSubmit} className="event-form">
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            autoComplete="off"
            id="email"
            placeholder="you@example.com"
            value={formData.email}
            name="email"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            autoComplete="off"
            id="password"
            placeholder="Enter your password"
            value={formData.password}
            name="password"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
          <button type="submit" className="btn-submit">
            Sign In
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignInForm;