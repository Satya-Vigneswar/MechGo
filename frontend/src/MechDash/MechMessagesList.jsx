import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = process.env.REACT_APP_API_BASE;
// const API_BASE = "http://127.0.0.1:8000";

const MechMessagesList = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_BASE}/Requesthelp/mechanic/requests/`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          if (res.status === 401) {
            navigate("/Login");
            return;
          }
          throw new Error("Failed to fetch requests");
        }
        return res.json();
      })
      .then((data) => {
        setRequests(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [navigate]);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Active Requests</h2>
      {requests.length === 0 && <p>No active requests</p>}
      {requests.map((req) => (
        <div
          key={req.id}
          style={{
            background: "#fff",
            padding: "12px",
            borderRadius: "10px",
            boxShadow: "0 0 6px rgba(0,0,0,0.1)",
            marginBottom: "12px",
          }}
        >
          <p>
            <b>Vehicle:</b> {req.vehicle_type}
          </p>
          <p>
            <b>Problem:</b> {req.problem}
          </p>
          <p>
            <b>Status:</b> {req.status}
          </p>
          <button
            onClick={() => navigate(`/mechanic/dashboard/chat/${req.id}`)}
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Open Chat
          </button>
        </div>
      ))}
    </div>
  );
};

export default MechMessagesList;
