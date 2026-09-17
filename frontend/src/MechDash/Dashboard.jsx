import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { fetchWithAuth, refreshAccessToken } from "../services/api";

// Fix default marker issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Custom Icons
const mechanicIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const userIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/orange-dot.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

// 🔵 Accepted request - blue marker
const acceptedIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const MechanicDashboardMap = () => {
  const [mechanicLocation, setMechanicLocation] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeRequest, setActiveRequest] = useState(null);
  const [profile, setProfile] = useState(null);
  const [route, setRoute] = useState(null);

  const API_BASE = process.env.REACT_APP_API_BASE;
  // const API_BASE = "http://127.0.0.1:8000";
  const navigate = useNavigate();

  // 🛣️ Fetch route from mechanic to user
  const fetchRoute = async (mechLat, mechLng, userLat, userLng) => {
    try {
      const url = `https://router.project-osrm.org/route/v1/driving/${mechLng},${mechLat};${userLng},${userLat}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.routes && data.routes.length > 0) {
        const coordinates = data.routes[0].geometry.coordinates.map((coord) => [
          coord[1],
          coord[0],
        ]);
        setRoute(coordinates);
      }
    } catch (err) {
      console.error("Failed to fetch route:", err);
    }
  };

  useEffect(() => {
    fetchWithAuth(`${API_BASE}/Requesthelp/map-data/`)
      .then((res) => {
        if (!res || !res.ok) {
          throw new Error("Failed to fetch map data");
        }
        return res.json();
      })
      .then((data) => {
        setMechanicLocation(data.mechanic_location);
        setRequests(data.requests);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchWithAuth(`${API_BASE}/Requesthelp/mechanic/profile/`)
      .then((res) => {
        if (!res || !res.ok) {
          throw new Error("Failed to fetch profile");
        }
        return res.json();
      })
      .then((data) => {
        setProfile(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  useEffect(() => {
    fetchWithAuth(`${API_BASE}/Requesthelp/mechanic/requests/`)
      .then((res) => {
        if (!res || !res.ok) {
          throw new Error("Failed to fetch mechanic requests");
        }
        return res.json();
      })
      .then((data) => {
        const acceptedRequest = data.find((req) => req.status === "accepted");
        if (acceptedRequest) {
          setActiveRequest(acceptedRequest);
          // 🛣️ Fetch route when request is accepted
          if (mechanicLocation) {
            fetchRoute(
              mechanicLocation.lat,
              mechanicLocation.lng,
              acceptedRequest.lat,
              acceptedRequest.lng,
            );
          }
        }
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  // 🔥 NEW: Accept / Reject handler
  // const respondToRequest = async (requestId, action) => {
  //   try {
  //     await fetch(`${API_BASE}/Requesthelp/respond-request/`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${localStorage.getItem("access")}`,
  //       },
  //       body: JSON.stringify({
  //         breakdown_id: requestId,
  //         action: action, // "accept" | "reject"
  //       }),
  //     });

  //     // remove card after action
  //     setRequests((prev) => prev.filter((r) => r.id !== requestId));
  //   } catch (err) {
  //     alert("Failed to update request");
  //     console.error(err);
  //   }
  // };

  const respondToRequest = async (request, action) => {
    try {
      const res = await fetchWithAuth(
        `${API_BASE}/Requesthelp/respond-request/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            breakdown_id: request.id,
            action: action,
          }),
        },
      );

      if (!res || !res.ok) {
        throw new Error("Failed to update request");
      }

      if (action === "accept") {
        setActiveRequest(request);
        // �️ Fetch route to user
        if (mechanicLocation) {
          fetchRoute(
            mechanicLocation.lat,
            mechanicLocation.lng,
            request.lat,
            request.lng,
          );
        }
      } else if (action === "reject") {
        setRequests((prev) => prev.filter((r) => r.id !== request.id));
      }
    } catch (err) {
      alert("Failed to update request");
      console.error(err);
    }
  };

  // const openChat = (id) => navigate(`/mech/chat/${id}`);

  const markAsCompleted = async (request) => {
    try {
      const res = await fetchWithAuth(
        `${API_BASE}/Requesthelp/respond-request/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            breakdown_id: request.id,
            action: "completed",
          }),
        },
      );

      if (!res || !res.ok) {
        throw new Error("Failed to complete request");
      }

      // 🔥 Remove completed request from map and clear route
      setRequests((prev) => prev.filter((r) => r.id !== request.id));
      setActiveRequest(null);
      setRoute(null);
      alert("Work completed successfully");
    } catch (err) {
      alert("Failed to complete request");
      console.error(err);
    }
  };

  const toggleOnlineStatus = async () => {
    try {
      const res = await fetchWithAuth(
        `${API_BASE}/Requesthelp/mechanic/toggle-online/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (!res || !res.ok) {
        throw new Error("Failed to toggle status");
      }

      const data = await res.json();
      setProfile((prev) => ({ ...prev, is_online: data.is_online }));
    } catch (err) {
      alert("Failed to toggle online status");
      console.error(err);
    }
  };

  if (loading) return <p style={{ padding: "20px" }}>Loading map...</p>;
  if (!mechanicLocation)
    return <p style={{ padding: "20px" }}>Set your location first.</p>;

  //   return (
  //     <div style={{ display: "flex", height: "100vh", width: "100%" }}>
  //       {/* 🗺️ MAP SECTION (UNCHANGED) */}
  //       <div style={{ flex: 3 }}>
  //         <MapContainer
  //           center={[mechanicLocation.lat, mechanicLocation.lng]}
  //           zoom={14}
  //           style={{ height: "100%", width: "100%" }}
  //         >
  //           <TileLayer
  //             attribution="&copy; OpenStreetMap contributors"
  //             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  //           />

  //           {/* Mechanic Location */}
  //           <Marker
  //             position={[mechanicLocation.lat, mechanicLocation.lng]}
  //             icon={mechanicIcon}
  //           >
  //             <Popup>
  //               <b>Your Shop Location</b>
  //             </Popup>
  //           </Marker>

  //           {/* User Requests */}
  //           {requests.map((req) => (
  //             <Marker
  //               key={req.id}
  //               position={[req.lat, req.lng]}
  //               icon={userIcon}
  //             >
  //               <Popup>
  //                 <b>Vehicle:</b> {req.vehicle}
  //                 <br />
  //                 <b>Problem:</b> {req.problem}
  //               </Popup>
  //             </Marker>
  //           ))}
  //         </MapContainer>
  //       </div>

  //       {/* 📦 RIGHT SIDE REQUEST CARDS (ADDED) */}
  //       {/* <div
  //         style={{
  //           flex: 1,
  //           padding: "16px",
  //           overflowY: "auto",
  //           background: "#f8fafc",
  //           borderLeft: "1px solid #e5e7eb",
  //         }}
  //       >
  //         <h3>Incoming Requests</h3>

  //         {requests.length === 0 && <p>No new requests</p>}

  //         {requests.map((req) => (
  //           <div
  //             key={req.id}
  //             style={{
  //               background: "#fff",
  //               padding: "12px",
  //               borderRadius: "10px",
  //               boxShadow: "0 0 6px rgba(0,0,0,0.1)",
  //               marginBottom: "12px",
  //             }}
  //           >
  //             <p><b>Vehicle:</b> {req.vehicle}</p>
  //             <p><b>Problem:</b> {req.problem}</p>
  //             <p><b>Contact:</b> {req.contact}</p>

  //             <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
  //               <button
  //                 onClick={() => respondToRequest(req.id, "accept")}
  //                 style={{
  //                   flex: 1,
  //                   background: "#16a34a",
  //                   color: "#fff",
  //                   border: "none",
  //                   padding: "8px",
  //                   borderRadius: "6px",
  //                   cursor: "pointer",
  //                 }}
  //               >
  //                 Accept
  //               </button>

  //               <button
  //                 onClick={() => respondToRequest(req.id, "reject")}
  //                 style={{
  //                   flex: 1,
  //                   background: "#dc2626",
  //                   color: "#fff",
  //                   border: "none",
  //                   padding: "8px",
  //                   borderRadius: "6px",
  //                   cursor: "pointer",
  //                 }}
  //               >
  //                 Reject
  //               </button>
  //             </div>
  //           </div>
  //         ))}
  //       </div> */}
  //       <h3>{activeRequest ? "Active Work" : "Incoming Requests"}</h3>

  // {/* 🟢 ACTIVE USER CARD */}
  // {activeRequest && (
  //   <div
  //     style={{
  //       background: "#fff",
  //       padding: "14px",
  //       borderRadius: "12px",
  //       boxShadow: "0 0 10px rgba(0,0,0,0.12)",
  //     }}
  //   >
  //     <p><b>Vehicle:</b> {activeRequest.vehicle}</p>
  //     <p><b>Problem:</b> {activeRequest.problem}</p>
  //     <p><b>Customer:</b> {activeRequest.user_name}</p>
  //     <p><b>Contact:</b> {activeRequest.contact}</p>

  //     <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
  //       <a
  //         href={`tel:${activeRequest.contact}`}
  //         style={{
  //           flex: 1,
  //           textAlign: "center",
  //           background: "#2563eb",
  //           color: "#fff",
  //           padding: "8px",
  //           borderRadius: "6px",
  //           textDecoration: "none",
  //         }}
  //       >
  //         Call
  //       </a>

  //       <button
  //         // onClick={() => alert("Chat feature coming soon")}
  //         onClick={() => activeRequest?.id ? navigate(`/mechanic/dashboard/chat/${activeRequest.id}`) : alert('No active request') }
  //         style={{
  //           flex: 1,
  //           background: "#9333ea",
  //           color: "#fff",
  //           border: "none",
  //           padding: "8px",
  //           borderRadius: "6px",
  //         }}
  //       >
  //         Chat
  //       </button>
  //     </div>

  //     <button
  //       onClick={() => markAsCompleted(activeRequest)}
  //       style={{
  //         marginTop: "12px",
  //         width: "100%",
  //         background: "#16a34a",
  //         color: "#fff",
  //         border: "none",
  //         padding: "10px",
  //         borderRadius: "8px",
  //         fontWeight: "bold",
  //       }}
  //     >
  //       Mark as Completed
  //     </button>
  //   </div>
  // )}

  // {/* 🔴 INCOMING REQUESTS */}
  // {!activeRequest && requests.length === 0 && <p>No new requests</p>}

  // {!activeRequest &&
  //   requests.map((req) => (
  //     <div
  //       key={req.id}
  //       style={{
  //         background: "#fff",
  //         padding: "12px",
  //         borderRadius: "10px",
  //         boxShadow: "0 0 6px rgba(0,0,0,0.1)",
  //         marginBottom: "12px",
  //       }}
  //     >
  //       <p><b>Vehicle:</b> {req.vehicle}</p>
  //       <p><b>Problem:</b> {req.problem}</p>
  //       <p><b>Contact:</b> {req.contact}</p>

  //       <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
  //         <button
  //           onClick={() => respondToRequest(req, "accept")}
  //           style={{
  //             flex: 1,
  //             background: "#16a34a",
  //             color: "#fff",
  //             border: "none",
  //             padding: "8px",
  //             borderRadius: "6px",
  //           }}
  //         >
  //           Accept
  //         </button>

  //         <button
  //           onClick={() => respondToRequest(req, "reject")}
  //           style={{
  //             flex: 1,
  //             background: "#dc2626",
  //             color: "#fff",
  //             border: "none",
  //             padding: "8px",
  //             borderRadius: "6px",
  //           }}
  //         >
  //           Reject
  //         </button>
  //       </div>
  //     </div>
  //   ))}

  //     </div>
  //   );

  return (
    <div style={{ display: "flex", height: "100vh", width: "100%" }}>
      {/* 🗺️ MAP SECTION */}
      <div style={{ flex: 3 }}>
        <MapContainer
          center={[mechanicLocation.lat, mechanicLocation.lng]}
          zoom={14}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker
            position={[mechanicLocation.lat, mechanicLocation.lng]}
            icon={mechanicIcon}
          >
            <Popup>
              <b>Your Shop Location</b>
            </Popup>
          </Marker>

          {/* 🛣️ Route to accepted user */}
          {route && (
            <Polyline
              positions={route}
              color="#2563eb"
              weight={3}
              opacity={0.8}
              dashArray="5, 5"
            />
          )}

          {requests.map((req) => (
            <Marker
              key={req.id}
              position={[req.lat, req.lng]}
              icon={activeRequest?.id === req.id ? acceptedIcon : userIcon}
            >
              <Popup>
                <b>Vehicle:</b> {req.vehicle}
                <br />
                <b>Problem:</b> {req.problem}
                <br />
                {activeRequest?.id === req.id && (
                  <b style={{ color: "blue" }}>✓ Accepted</b>
                )}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* 📦 RIGHT SIDEBAR (THIS WAS MISSING) */}
      <div
        style={{
          flex: 1,
          padding: "16px",
          overflowY: "auto",
          background: "#f8fafc",
          borderLeft: "1px solid #e5e7eb",
        }}
      >
        {/* Your Status Card */}
        {profile && (
          <div
            style={{
              background: "#fff",
              padding: "16px",
              borderRadius: "12px",
              boxShadow: "0 0 10px rgba(0,0,0,0.12)",
              marginBottom: "16px",
            }}
          >
            <h4>Your Status</h4>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "12px",
              }}
            >
              <span>Online Status:</span>
              <label
                style={{
                  marginLeft: "10px",
                  position: "relative",
                  display: "inline-block",
                  width: "50px",
                  height: "24px",
                }}
              >
                <input
                  type="checkbox"
                  checked={profile.is_online}
                  onChange={toggleOnlineStatus}
                  style={{ opacity: 0, width: 0, height: 0 }}
                />
                <span
                  style={{
                    position: "absolute",
                    cursor: "pointer",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: profile.is_online ? "#16a34a" : "#ccc",
                    transition: ".4s",
                    borderRadius: "24px",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      height: "18px",
                      width: "18px",
                      left: profile.is_online ? "28px" : "3px",
                      bottom: "3px",
                      backgroundColor: "white",
                      transition: ".4s",
                      borderRadius: "50%",
                    }}
                  ></span>
                </span>
              </label>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div style={{ textAlign: "center", flex: 1 }}>
                <p style={{ fontSize: "18px", fontWeight: "bold" }}>
                  {profile.jobs_today}
                </p>
                <p>Jobs Today</p>
              </div>
              <div style={{ textAlign: "center", flex: 1 }}>
                <p style={{ fontSize: "18px", fontWeight: "bold" }}>
                  ₹{profile.today_earnings}
                </p>
                <p>Earnings</p>
              </div>
              <div style={{ textAlign: "center", flex: 1 }}>
                <p style={{ fontSize: "18px", fontWeight: "bold" }}>
                  {profile.rating}/5
                </p>
                <p>Rating</p>
              </div>
            </div>
          </div>
        )}

        <h3>
          {activeRequest
            ? "Active Work"
            : profile && profile.is_online
              ? "Incoming Requests"
              : "Offline"}
        </h3>

        {/* 🟢 ACTIVE REQUEST */}
        {activeRequest && (
          <div
            style={{
              background: "#fff",
              padding: "14px",
              borderRadius: "12px",
              boxShadow: "0 0 10px rgba(0,0,0,0.12)",
            }}
          >
            <p>
              <b>Vehicle:</b> {activeRequest.vehicle}
            </p>
            <p>
              <b>Problem:</b> {activeRequest.problem}
            </p>
            <p>
              <b>Customer:</b> {activeRequest.user_name}
            </p>
            <p>
              <b>Contact:</b> {activeRequest.contact}
            </p>

            <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
              <a
                href={`tel:${activeRequest.contact}`}
                style={{
                  flex: 1,
                  textAlign: "center",
                  background: "#2563eb",
                  color: "#fff",
                  padding: "8px",
                  borderRadius: "6px",
                  textDecoration: "none",
                }}
              >
                Call
              </a>

              <button
                onClick={() =>
                  navigate(`/mechanic/dashboard/chat/${activeRequest.id}`)
                }
                style={{
                  flex: 1,
                  background: "#9333ea",
                  color: "#fff",
                  border: "none",
                  padding: "8px",
                  borderRadius: "6px",
                }}
              >
                Chat
              </button>
            </div>

            <button
              onClick={() => markAsCompleted(activeRequest)}
              style={{
                marginTop: "12px",
                width: "100%",
                background: "#16a34a",
                color: "#fff",
                border: "none",
                padding: "10px",
                borderRadius: "8px",
                fontWeight: "bold",
              }}
            >
              Mark as Completed
            </button>
          </div>
        )}

        {/* 🔴 INCOMING REQUESTS */}
        {profile &&
          profile.is_online &&
          !activeRequest &&
          requests.length === 0 && <p>No new requests</p>}

        {profile &&
          profile.is_online &&
          !activeRequest &&
          requests.map((req) => (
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
                <b>Vehicle:</b> {req.vehicle}
              </p>
              <p>
                <b>Problem:</b> {req.problem}
              </p>
              <p>
                <b>Contact:</b> {req.contact}
              </p>

              <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
                <button
                  onClick={() => respondToRequest(req, "accept")}
                  style={{
                    flex: 1,
                    background: "#16a34a",
                    color: "#fff",
                    border: "none",
                    padding: "8px",
                    borderRadius: "6px",
                  }}
                >
                  Accept
                </button>

                <button
                  onClick={() => respondToRequest(req, "reject")}
                  style={{
                    flex: 1,
                    background: "#dc2626",
                    color: "#fff",
                    border: "none",
                    padding: "8px",
                    borderRadius: "6px",
                  }}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default MechanicDashboardMap;
