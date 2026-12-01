import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/adminService";
import { Link } from "react-router";
import CreatorRequests from "./CreatorRequests";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  async function loadStats() {
    try {
      const response = await getDashboardStats();
      setStats(response);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load statistics");
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <div id="admin-dashboard" className="dashboard-container">
      <h1 className="dashboard-title">Admin Dashboard</h1>
      {error ? <p className="dashboard-error">{error}</p> : null}

      {stats ? (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-info">
                <h3 className="stat-label">Total Users</h3>
                <p className="stat-value stat-white">{stats.totalUsers}</p>
              </div>
              <div className="stat-icon-box icon-users">👤</div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3 className="stat-label">Total Events</h3>
                <p className="stat-value stat-gold">{stats.totalEvents}</p>
              </div>
              <div className="stat-icon-box icon-events">📅</div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3 className="stat-label">Total Guests</h3>
                <p className="stat-value stat-gold">{stats.totalGuests}</p>
              </div>
              <div className="stat-icon-box icon-guests">👥</div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3 className="stat-label">Total Invitations</h3>
                <p className="stat-value stat-blue">{stats.totalInvites}</p>
              </div>
              <div className="stat-icon-box icon-invites">✉️</div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3 className="stat-label">Upcoming Events</h3>
                <p className="stat-value stat-white">{stats.upcomingEvents}</p>
              </div>
              <div className="stat-icon-box icon-upcoming">🗓️</div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3 className="stat-label">Past Events</h3>
                <p className="stat-value stat-gold">{stats.pastEvents}</p>
              </div>
              <div className="stat-icon-box icon-past">🕒</div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3 className="stat-label">Total Types</h3>
                <p className="stat-value stat-blue">{stats.totalTypes}</p>
              </div>
              <div className="stat-icon-box icon-types">📋</div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3 className="stat-label">Total Categories</h3>
                <p className="stat-value stat-blue">{stats.totalCategories}</p>
              </div>
              <div className="stat-icon-box icon-categories">🎛️</div>
            </div>
          </div>

          <section className="creator-requests-container">
            <CreatorRequests />
          </section>
        </>
      ) : (
        !error && <p className="dashboard-loading">Loading Statistics...</p>
      )}
    </div>
  );
}

export default AdminDashboard;