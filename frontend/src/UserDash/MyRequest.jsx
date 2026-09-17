import React, { useState, useEffect } from "react";
import { fetchWithAuth } from "../services/api";

const API_BASE = process.env.REACT_APP_API_BASE;
// const API_BASE = "http://127.0.0.1:8000";

export default function MyRequest() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await fetchWithAuth(
          `${API_BASE}/Requesthelp/user/requests/`,
        );
        if (res && res.ok) {
          const data = await res.json();
          setRequests(data);
        } else {
          setError("Failed to fetch requests");
        }
      } catch (err) {
        setError("Error fetching requests");
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  const pendingRequests = requests.filter((req) =>
    ["pending", "assigned", "accepted"].includes(req.status),
  );
  const completedRequests = requests.filter(
    (req) => req.status === "completed",
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Requests</h1>

      <div style={{ marginBottom: "40px" }}>
        <h2>Pending/Current Requests</h2>
        {pendingRequests.length === 0 ? (
          <p>No pending requests.</p>
        ) : (
          pendingRequests.map((req) => (
            <div
              key={req.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "5px",
              }}
            >
              <p>
                <strong>Vehicle:</strong> {req.vehicle_type}
              </p>
              <p>
                <strong>Problem:</strong> {req.problem}
              </p>
              <p>
                <strong>Status:</strong> {req.status}
              </p>
              <p>
                <strong>Contact:</strong> {req.contact_number}
              </p>
              <p>
                <strong>Created:</strong>{" "}
                {new Date(req.created_at).toLocaleString()}
              </p>
              {req.mechanic && (
                <p>
                  <strong>Mechanic:</strong> {req.mechanic.shop_name} -{" "}
                  {req.mechanic.phone}
                </p>
              )}
            </div>
          ))
        )}
      </div>

      <div>
        <h2>Completed Requests</h2>
        {completedRequests.length === 0 ? (
          <p>No completed requests.</p>
        ) : (
          completedRequests.map((req) => (
            <div
              key={req.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "5px",
              }}
            >
              <p>
                <strong>Vehicle:</strong> {req.vehicle_type}
              </p>
              <p>
                <strong>Problem:</strong> {req.problem}
              </p>
              <p>
                <strong>Status:</strong> Completed
              </p>
              <p>
                <strong>Contact:</strong> {req.contact_number}
              </p>
              <p>
                <strong>Created:</strong>{" "}
                {new Date(req.created_at).toLocaleString()}
              </p>
              {req.mechanic && (
                <p>
                  <strong>Mechanic:</strong> {req.mechanic.shop_name} -{" "}
                  {req.mechanic.phone}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
