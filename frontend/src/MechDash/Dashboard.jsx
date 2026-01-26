import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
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

const MechanicDashboardMap = () => {
  const [mechanicLocation, setMechanicLocation] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeRequest, setActiveRequest] = useState(null);


  const API_BASE = "http://127.0.0.1:8000";
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_BASE}/Requesthelp/map-data/`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          if (res.status === 401) {
            navigate('/Login');
            return;
          }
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
    const res = await fetch(`${API_BASE}/Requesthelp/respond-request/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      },
      body: JSON.stringify({
        breakdown_id: request.id,
        action: action, // "accept" | "reject"
      }),
    });

    if (!res.ok) {
      if (res.status === 401) {
        navigate('/Login');
        return;
      }
      throw new Error("Failed to update request");
    }

    if (action === "accept") {
      setActiveRequest(request); // 👈 store accepted user
    }

    // remove from incoming list
    setRequests((prev) => prev.filter((r) => r.id !== request.id));
  } catch (err) {
    alert("Failed to update request");
    console.error(err);
  }
};

  // const openChat = (id) => navigate(`/mech/chat/${id}`);

  const markAsCompleted = async (request) => {
  try {
    const res = await fetch(`${API_BASE}/Requesthelp/respond-request/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      },
      body: JSON.stringify({
        breakdown_id: request.id,
        action: "completed", // 👈 SAME FLOW
      }),
    });

    if (!res.ok) {
      if (res.status === 401) {
        navigate('/Login');
        return;
      }
      throw new Error("Failed to complete request");
    }

    // clear active request UI
    setActiveRequest(null);

    alert("Work completed successfully");
  } catch (err) {
    alert("Failed to complete request");
    console.error(err);
  }
};



  if (loading) return <p style={{ padding: "20px" }}>Loading map...</p>;
  if (!mechanicLocation)
    return <p style={{ padding: "20px" }}>Set your location first.</p> ;
  
  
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
          <Popup><b>Your Shop Location</b></Popup>
        </Marker>

        {requests.map((req) => (
          <Marker key={req.id} position={[req.lat, req.lng]} icon={userIcon}>
            <Popup>
              <b>Vehicle:</b> {req.vehicle}<br />
              <b>Problem:</b> {req.problem}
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
      <h3>{activeRequest ? "Active Work" : "Incoming Requests"}</h3>

      {/* 🟢 ACTIVE REQUEST */}
      {activeRequest && (
        <div style={{
          background: "#fff",
          padding: "14px",
          borderRadius: "12px",
          boxShadow: "0 0 10px rgba(0,0,0,0.12)",
        }}>
          <p><b>Vehicle:</b> {activeRequest.vehicle}</p>
          <p><b>Problem:</b> {activeRequest.problem}</p>
          <p><b>Customer:</b> {activeRequest.user_name}</p>
          <p><b>Contact:</b> {activeRequest.contact}</p>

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
      {!activeRequest && requests.length === 0 && <p>No new requests</p>}

      {!activeRequest && requests.map((req) => (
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
          <p><b>Vehicle:</b> {req.vehicle}</p>
          <p><b>Problem:</b> {req.problem}</p>
          <p><b>Contact:</b> {req.contact}</p>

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
