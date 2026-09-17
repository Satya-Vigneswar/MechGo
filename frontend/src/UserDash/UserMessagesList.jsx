import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = process.env.REACT_APP_API_BASE;
// const API_BASE = "http://127.0.0.1:8000";

const UserMessagesList = () => {
  const [activeRequest, setActiveRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_BASE}/Requesthelp/user/active-request/`, {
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
          throw new Error("Failed to fetch active request");
        }
        return res.json();
      })
      .then((data) => {
        if (data.has_request) {
          setActiveRequest(data);
        }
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
      <h2>Your Messages</h2>
      {!activeRequest && <p>No active requests with messages</p>}
      {activeRequest && (
        <div
          style={{
            background: "#fff",
            padding: "12px",
            borderRadius: "10px",
            boxShadow: "0 0 6px rgba(0,0,0,0.1)",
            marginBottom: "12px",
          }}
        >
          <p>
            <b>Vehicle:</b> {activeRequest.vehicle_type}
          </p>
          <p>
            <b>Problem:</b> {activeRequest.problem}
          </p>
          <p>
            <b>Status:</b> {activeRequest.status}
          </p>
          {activeRequest.mechanic && (
            <p>
              <b>Mechanic:</b> {activeRequest.mechanic.shop_name}
            </p>
          )}
          <button
            onClick={() =>
              navigate(`/user/dashboard/chat/${activeRequest.breakdown_id}`)
            }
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
      )}
    </div>
  );
};

export default UserMessagesList;
