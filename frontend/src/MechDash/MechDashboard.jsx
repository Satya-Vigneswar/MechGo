import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import MechanicGate from "./MechGate/MechanicGate";
import Dashboard from "./Dashboard";
import JobHistory from "./JobHistory";
import Messages from "../UserDash/Messages";
import MechMessagesList from "./MechMessagesList";

import { fetchWithAuth } from "../services/api";
import { NavLink } from "react-router-dom";

const API_BASE = process.env.REACT_APP_API_BASE;
// const API_BASE = "http://127.0.0.1:8000";

export default function MechDashboard() {
  // const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true); //sidebar toggle

  // <h1>Welcome Admin Dashboard</h1>
  // {user && <p>Logged in as: {user.email}</p>}

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handlelogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("role");
    localStorage.removeItem("mechanic_status");
    localStorage.removeItem("admintoken");
    sessionStorage.clear();
    navigate("/Login");
  };

  return (
    <div>
      <nav
        className="navbar bg-body-tertiary fixed-top p-3 border-bottom"
        style={{ zIndex: 2000 }}
      >
        <div className="d-flex align-items-center">
          <h4 className="text-primary">
            <i className="bi bi-wrench-adjustable-circle-fill me-2"></i>MechGo
          </h4>
          {/* <img src="/images/navlogo.png" alt="MECH LOGO" style={{ width: "185px", height: "35px" }} className="p-1"/> */}
          <button
            onClick={toggleSidebar}
            className="btn btn-sm btn-outline-secondary ms-2"
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Sidebar */}
      {isOpen && (
        <div
          className="offcanvas offcanvas-start show"
          // tabIndex="-1"
          id="offcanvas"
          aria-labelledby="offcanvasLabel"
          style={{
            position: "fixed",
            top: "56px",
            height: "calc(100% - 56px)",
            borderRight: "1px solid #ddd",
            width: "250px",
            visibility: "visible",
            transform: "none",
            zIndex: 1500, // sidebar overlays content but stays under navbar
          }}
        >
          <div className="offcanvas-header bg-light border-bottom pt-3">
            <h5
              className="offcanvas-title fw-bold text-primary"
              id="offcanvasLabel"
            >
              Main
            </h5>
          </div>

          <div className="offcanvas-body">
            <ul className="list-unstyled">
              <li className="mb-2">
                <NavLink
                  to="/mechanic/dashboard"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${
                      isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  <i className="bi bi-speedometer2 me-2"></i> Dashboard
                </NavLink>
              </li>

              <li className="mb-2">
                <NavLink
                  to="/mechanic/dashboard/jobhistory"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${
                      isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.border = "2px solid #0d6efd")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.border = "none")}
                >
                  <i className="bi bi-tags me-2"></i> Job History
                </NavLink>
              </li>
              <li className="mb-2">
                <NavLink
                  to="/mechanic/dashboard/messages"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${
                      isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.border = "2px solid #0d6efd")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.border = "none")}
                >
                  <i className="bi bi-tags me-2"></i> Messages
                </NavLink>
              </li>
              <li>
                <button
                  onClick={handlelogout}
                  className="fw-semibold nav-item rounded text-decoration-none d-block w-100 text-start px-3 py-2 text-dark btn btn-link btn-danger"
                  style={{ textDecoration: "none" }}
                >
                  Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Overlay for small & medium screens */}
      {isOpen && (
        <div
          className="overlay"
          onClick={() => setIsOpen(false)}
          style={{
            position: "fixed",
            top: "56px",
            left: 0,
            width: "100%",
            height: "calc(100% - 56px)",
            backgroundColor: "rgba(0,0,0,0.3)",
            zIndex: 1000,
            display: "none", // hidden by default; shown via CSS
          }}
        ></div>
      )}

      {/* Main Content */}
      <main
        style={{
          marginTop: "56px", // push below navbar
          marginLeft: isOpen ? "250px" : "0", // shift when sidebar opens
          transition: "margin-left 0.3s ease", // smooth slide
          padding: "20px",
        }}
      >
        {/* 🔁 Nested routes (content changes here) */}
        <Routes>
          <Route index element={<MechanicGate />} />
          {/* <Route path="dashboard" element={<Dashboard/>}/> */}
          {/* <Route path="gate" element={<MechanicGate />} />
          <Route path="pending-approval" element={<MechanicPendingApproval />} />
          <Route path="setup-location" element={<MechanicSetupLocation />} /> */}

          <Route path="jobhistory" element={<JobHistory />} />
          <Route path="messages" element={<MechMessagesList />} />
          <Route path="chat/:breakdownId" element={<Messages />} />
        </Routes>
      </main>
    </div>
  );
}
