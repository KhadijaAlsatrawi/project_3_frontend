import { useEffect, useState } from "react";
import {
  getCreatorRequests,
  acceptCreatorRequest,
  rejectCreatorRequest,
} from "../../services/creatorRequestService";

function CreatorRequests() {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");

  async function loadRequests() {
    try {
      const response = await getCreatorRequests();
      setRequests(response);
    } catch (err) {
      setError("Failed to load requests");
    }
  }

  useEffect(() => {
    loadRequests();
  }, []);

  async function handleAccept(userId) {
    try {
      await acceptCreatorRequest(userId);
      loadRequests();
    } catch (err) {
      setError("Failed to accept request");
    }
  }

  async function handleReject(userId) {
    try {
      await rejectCreatorRequest(userId);
      loadRequests();
    } catch (err) {
      setError("Failed to reject request");
    }
  }

  return (
    <div id="creator-requests-section" className="creator-requests-wrapper">
      <div className="requests-header">
        <h2 className="requests-title">Creator Requests</h2>
        <span className="requests-badge">{requests.length}</span>
      </div>

      {error ? <p className="requests-error">{error}</p> : null}

      {requests.length > 0 ? (
        <div id="creator-requests-list" className="requests-grid">
          {requests.map((oneRequest) => (
            <div
              key={oneRequest._id}
              id={`creator-request-${oneRequest._id}`}
              className="request-card"
            >
              <div className="request-user">
                <div className="request-avatar request-avatar-fallback">
                  {oneRequest.fullName?.charAt(0)?.toUpperCase() || "?"}
                </div>

                <div className="request-details">
                  <h4>{oneRequest.fullName}</h4>
                  <p>{oneRequest.email}</p>
                  <p className="request-status">
                    Status: {oneRequest.creatorRequest}
                  </p>
                </div>
              </div>

              <div className="request-actions">
                <button
                  type="button"
                  id={`accept-btn-${oneRequest._id}`}
                  className="btn-approve"
                  onClick={() => handleAccept(oneRequest._id)}
                >
                  Accept
                </button>

                <button
                  type="button"
                  id={`reject-btn-${oneRequest._id}`}
                  className="btn-decline"
                  onClick={() => handleReject(oneRequest._id)}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="requests-empty">No Pending Requests</p>
      )}
    </div>
  );
}

export default CreatorRequests;