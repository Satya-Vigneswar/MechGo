import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MechanicSetupLocation from "./MechanicSetupLocation";
import MechanicPendingApproval from "./MechanicPendingApproval";
import Dashboard from "../Dashboard";

const API_BASE = process.env.REACT_APP_API_BASE;
// const API_BASE = "http://127.0.0.1:8000";

const MechanicGate = () => {
  const [mechanicStatus, setMechanicStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "mechanic") {
      navigate("/login");
      return;
    }

    // Fetch status from backend
    fetch(`${API_BASE}/Requesthelp/mechanic/status/`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          if (res.status === 401) {
            navigate("/Login");
            return;
          }
          throw new Error("Failed to fetch status");
        }
        return res.json();
      })
      .then((data) => {
        setMechanicStatus(data.status);
        localStorage.setItem("mechanic_status", data.status); // sync localStorage
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [navigate]);

  if (loading) return <p>Loading...</p>;

  if (mechanicStatus === "PENDING_LOCATION") {
    return <MechanicSetupLocation />;
  } else if (mechanicStatus === "PENDING_APPROVAL") {
    return <MechanicPendingApproval />;
  } else if (mechanicStatus === "APPROVED") {
    return <Dashboard />;
  } else {
    return <p>Loading...</p>;
  }
};

export default MechanicGate;
