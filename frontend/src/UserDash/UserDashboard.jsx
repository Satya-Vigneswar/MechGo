// // export default function UserDashboard(){
// //     return(
// //         <div>
// //             <h1>User Dashboard</h1>
// //         </div>
// //     )
// // }
// import { useState } from "react";
// import UserMap from "./UserMap";

// const UserDashboard = () => {
//   const [location, setLocation] = useState({
//     lat: 40.7128,
//     lng: -74.006,
//   });

//   const getCurrentLocation = () => {
//     if (!navigator.geolocation) {
//       alert("Geolocation not supported");
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         setLocation({
//           lat: position.coords.latitude,
//           lng: position.coords.longitude,
//         });
//       },
//       () => {
//         alert("Location permission denied");
//       }
//     );
//   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     // TODO: integrate with backend to submit the request
// //     alert("Request submitted");
// //   };
// const handleSubmit = (e) => {
//   e.preventDefault();

//   const payload = {
//     latitude: location.lat,
//     longitude: location.lng,
//     vehicle_type: e.target.vehicle.value,
//     problem: e.target.problem.value,

//     // 👇 newly added
//     contact_number: e.target.contact.value,
//     user_name: localStorage.getItem("username"),
//     email: localStorage.getItem("email"),
//   };

//   console.log("Send this to backend:", payload);

//   // axios.post("/api/breakdown/", payload)
// };


//   return (
//     <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      
//       {/* MAP SECTION */}
//       <div style={{ flex: 2 }}>
//         <UserMap lat={location.lat} lng={location.lng} />
//       </div>

//       {/* RIGHT PANEL */}
//        <form
//     onSubmit={handleSubmit}
//     style={{
//       flex: 1,
//       background: "#fff",
//       padding: "20px",
//       borderRadius: "12px",
//       boxShadow: "0 0 10px rgba(0,0,0,0.1)",
//     }}
//   >
//         <h2>Request Assistance</h2>
//         <p>Help is just a few clicks away</p>

//         <label>Your Location</label>
//         <div style={{ display: "flex", gap: "10px" }}>
//           <input
//             type="text"
//             value={`${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`}
//             readOnly
//             style={{ flex: 1, padding: "8px" }}
//           />
//           <button type="button" onClick={getCurrentLocation}>📍</button>
//         </div>

//         <br />

//         <label>Vehicle Type</label>
//         <select name="vehicle" style={{ width: "100%", padding: "8px" }}>
//           <option>Select vehicle type</option>
//           <option>Bike</option>
//           <option>Car</option>
//           <option>Truck</option>
//         </select>

//         <br /><br />

//         <label>Describe the Problem</label>
//         <textarea name="problem"
//           placeholder="e.g., Flat tire, battery dead..."
//           style={{ width: "100%", padding: "8px" }}
//         />

//         <br /><br />
//         <label>Contact Number</label>
//             <input
//             type="tel"
//             name="contact"
//             placeholder="Enter contact number"
//             required
//             style={{ width: "100%", padding: "8px" }}
//             />

//             <br /><br />


//         <button
//           style={{
//             width: "100%",
//             padding: "12px",
//             background: "#f59e0b",
//             color: "#fff",
//             border: "none",
//             borderRadius: "8px",
//             fontSize: "16px",
//             cursor: "pointer",
//           }}
//          type="submit">
//           Find Nearby Mechanics
//         </button>
//       </form>
//     </div>
    
//   );
// };

// export default UserDashboard;

// export default function MechDashboard(){
//     return(
//         <div>
//             <h1>Mechanic Dashboard</h1>
//         </div>
//     )
// }

import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import RequestHelp from "./RequestHelp";
import MyRequest from "./MyRequest";
import Messages from "./Messages";

import {fetchWithAuth } from "../services/api";
import { NavLink } from "react-router-dom";

export default function UserDashboard() {
  // const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);//sidebar toggle
  const API_BASE = `http://127.0.0.1:8000`;
  

  // <h1>Welcome Admin Dashboard</h1>
  // {user && <p>Logged in as: {user.email}</p>}

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handlelogout = () => {
    localStorage.removeItem("admintoken");
    sessionStorage.clear();
    navigate('/Login');
  }

  
  

  return (
    <div>
      <nav className="navbar bg-body-tertiary fixed-top p-3 border-bottom" style={{ zIndex: 2000 }}>
        <div className="d-flex align-items-center">
          <img src="/images/navlogo.png" alt="MECH LOGO" style={{ width: "185px", height: "35px" }} className="p-1"/>
          <button onClick={toggleSidebar} className="btn btn-sm btn-outline-secondary ms-2">☰</button>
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
            <h5 className="offcanvas-title fw-bold text-primary" id="offcanvasLabel">
              Main
            </h5>
          </div>

          <div className="offcanvas-body">
            <ul className="list-unstyled">
              <li className="mb-2">
                <NavLink
                  to="/user/dashboard"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                >
                  <i className="bi bi-speedometer2 me-2"></i> Request Help
                </NavLink>
              </li>

              <li className="mb-2">
                <NavLink
                  to="/user/dashboard/myrequest"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                  onMouseEnter={(e) => (e.currentTarget.style.border = "2px solid #0d6efd")}
                  onMouseLeave={(e) => (e.currentTarget.style.border = "none")}
                >
                  <i className="bi bi-tags me-2"></i> My Requests
                </NavLink>
              </li>
              <li className="mb-2">
                <NavLink
                  to="/user/dashboard/messages"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-primary text-white" : "text-dark"
                    }`
                  }
                  onMouseEnter={(e) => (e.currentTarget.style.border = "2px solid #0d6efd")}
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
          <Route index element={<RequestHelp />} />
          <Route path="myrequest" element={<MyRequest/>}/>
          <Route path="messages" element={<Messages/>}/>
        </Routes>
      </main>
    </div>
  );
}


