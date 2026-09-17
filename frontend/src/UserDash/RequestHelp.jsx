import { useState, useRef, useEffect } from "react";
import UserMap from "./UserMap";
import { useNavigate } from "react-router-dom";

const API_BASE = process.env.REACT_APP_API_BASE;
// const API_BASE = "http://127.0.0.1:8000";

export default function RequestHelp() {
  const DEFAULT_LOCATION = {
    lat: 20.5937,
    lng: 78.9629,
  };

  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [mechanics, setMechanics] = useState([]);
  const [breakdownId, setBreakdownId] = useState(null);

  const [loading, setLoading] = useState(false);

  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching] = useState(false);

  // 🔥 controls right panel content
  const [showMechanicDetails, setShowMechanicDetails] = useState(false);
  const [locationUpdated, setLocationUpdated] = useState(false);

  const debounceRef = useRef(null);
  const navigate = useNavigate();

  const [activeRequest, setActiveRequest] = useState(null);
  const [route, setRoute] = useState(null);

  const openChat = (id) => navigate(`/user/dashboard/chat/${id}`);

  const cancelRequest = async (id) => {
    await fetch(`${API_BASE}/Requesthelp/cancel-request/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      },
      body: JSON.stringify({ breakdown_id: id }),
    });

    setActiveRequest(null);
    setShowMechanicDetails(false);
    setRoute(null);
  };

  // 🛣️ Fetch route from mechanic to user
  const fetchMechanicRoute = async (mechLat, mechLng, userLat, userLng) => {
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

  // useEffect(() => {
  //   fetch("http://127.0.0.1:8000/Requesthelp/user/active-request/", {
  //     headers: {
  //       Authorization: `Bearer ${localStorage.getItem("access")}`,
  //     },
  //   })
  //     .then((res) => res.json())
  //     .then((data) => {
  //       if (data.has_request) {
  //         setActiveRequest(data);
  //       } else {
  //         setActiveRequest(null);
  //       }
  //     });
  // }, []);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/Requesthelp/user/active-request/", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (data.has_request) {
          setActiveRequest(data);
          setShowMechanicDetails(false); // 🔥 important

          // 🛣️ Fetch route if mechanic has accepted and has location
          if (
            data.status === "accepted" &&
            data.mechanic &&
            data.mechanic.latitude &&
            data.mechanic.longitude
          ) {
            fetchMechanicRoute(
              data.mechanic.latitude,
              data.mechanic.longitude,
              data.latitude,
              data.longitude,
            );
          }
        } else {
          setActiveRequest(null);
          setRoute(null);
        }
      })
      .catch(() => {
        setActiveRequest(null);
        setRoute(null);
      });
  }, []);

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setLocationUpdated(true);
        setTimeout(() => setLocationUpdated(false), 100);
      },
      () => alert("Location permission denied"),
    );
  };

  const fetchLocationsDebounced = (query) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchLocations(query), 700);
  };

  const fetchLocations = async (query) => {
    if (query.length < 3) return setSuggestions([]);
    setSearching(true);

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${query}`,
    );
    const data = await res.json();
    setSuggestions(data);
    setSearching(false);
  };

  // 🔍 Fetch nearby mechanics
  // const fetchNearbyMechanics = async () => {
  //   setLoading(true);
  //   try {
  //     const res = await fetch(
  //       `${API_BASE}/Requesthelp/nearby-mechanics/?lat=${location.lat}&lng=${location.lng}`,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${localStorage.getItem("access")}`,
  //         },
  //       }
  //     );

  //     const data = await res.json();
  //     setMechanics(data);
  //     setShowMechanicDetails(true); // 🔥 replace form
  //   } catch {
  //     alert("Failed to fetch mechanics");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const fetchNearbyMechanics = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE}/Requesthelp/nearby-mechanics/?lat=${location.lat}&lng=${location.lng}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access")}`,
          },
        },
      );

      const data = await res.json();

      // 🔥 ADD THIS: enrich mechanics with ETA + distance
      const enrichedMechanics = await enrichMechanics(data, location);

      setMechanics(enrichedMechanics);
      setShowMechanicDetails(true); // replace form
    } catch (error) {
      console.error(error);
      alert("Failed to fetch mechanics");
    } finally {
      setLoading(false);
    }
  };

  async function getRouteInfo(user, mech) {
    const url = `https://router.project-osrm.org/route/v1/driving/${user.lng},${user.lat};${mech.longitude},${mech.latitude}?overview=false`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.routes?.length) return null;

    return {
      distanceKm: (data.routes[0].distance / 1000).toFixed(1),
      etaMin: Math.ceil(data.routes[0].duration / 60),
    };
  }

  const enrichMechanics = async (mechs, userLocation) => {
    const enriched = await Promise.all(
      mechs.map(async (m) => {
        const route = await getRouteInfo(userLocation, m);
        return {
          ...m,
          distance: route?.distanceKm,
          eta: route?.etaMin,
        };
      }),
    );
    return enriched;
  };

  const assignMechanic = async (mechanicId) => {
    if (!breakdownId) {
      alert("Breakdown not created yet");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/Requesthelp/assign-mechanic/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access")}`,
        },
        body: JSON.stringify({
          breakdown_id: breakdownId,
          mechanic_id: mechanicId,
        }),
      });

      if (!res.ok) throw new Error();

      // Refresh active request so UI updates immediately
      try {
        const arRes = await fetch(
          `${API_BASE}/Requesthelp/user/active-request/`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("access")}`,
            },
          },
        );
        if (arRes.ok) {
          const arData = await arRes.json();
          if (arData.has_request) {
            setActiveRequest(arData);
            setShowMechanicDetails(false);
          }
        }
      } catch (e) {
        console.error("Failed to refresh active request", e);
      }

      alert("Request sent to mechanic 🚗🔧");
    } catch (err) {
      console.error(err);
      alert("Failed to assign mechanic");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      latitude: location.lat,
      longitude: location.lng,
      vehicle_type: e.target.vehicle.value,
      problem: e.target.problem.value,
      contact_number: e.target.contact.value,
    };

    try {
      const res = await fetch(`${API_BASE}/Requesthelp/breakdown/create/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access")}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setBreakdownId(data.id);
      fetchNearbyMechanics();
    } catch {
      alert("Error creating request");
    }
  };

  //   return (
  //     <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
  //       {/* 🗺️ MAP (never unmounted) */}
  //       <div style={{ flex: 2 }}>
  //         <UserMap
  //           lat={location.lat}
  //           lng={location.lng}
  //           mechanics={mechanics}
  //           onLocationSelect={(coords) => setLocation(coords)}
  //         />
  //       </div>

  //       {/* 👉 RIGHT PANEL */}
  //       <div
  //         style={{
  //           flex: 1,
  //           background: "#fff",
  //           padding: "20px",
  //           borderRadius: "12px",
  //           boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  //         }}
  //       >
  //         {!showMechanicDetails ? (
  //           /* ================= FORM ================= */
  //           <form onSubmit={handleSubmit}>
  //             <h2>Request Assistance</h2>

  //             <label>Location</label>
  //             <div style={{ display: "flex", gap: "10px" }}>
  //               <input
  //                 readOnly
  //                 value={`${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`}
  //                 style={{ flex: 1, padding: "8px" }}
  //               />
  //               <button type="button" onClick={getCurrentLocation}>
  //                 📍
  //               </button>
  //             </div>

  //             <br />

  //             <label>Search Location</label>
  //             <input
  //               value={searchText}
  //               onChange={(e) => {
  //                 setSearchText(e.target.value);
  //                 fetchLocationsDebounced(e.target.value);
  //               }}
  //               style={{ width: "100%", padding: "8px" }}
  //             />

  //             {suggestions.map((p) => (
  //               <div
  //                 key={p.place_id}
  //                 onClick={() => {
  //                   setLocation({ lat: +p.lat, lng: +p.lon });
  //                   setSearchText(p.display_name);
  //                   setSuggestions([]);
  //                 }}
  //                 style={{ padding: "6px", cursor: "pointer" }}
  //               >
  //                 {p.display_name}
  //               </div>
  //             ))}

  //             <br />

  //             <label>Vehicle Type</label>
  //             <select name="vehicle" required style={{ width: "100%" }}>
  //               <option value="">Select</option>
  //               <option>Bike</option>
  //               <option>Car</option>
  //               <option>Truck</option>
  //             </select>

  //             <br /><br />

  //             <label>Problem</label>
  //             <textarea name="problem" required />

  //             <br /><br />

  //             <label>Contact</label>
  //             <input name="contact" required />

  //             <br /><br />

  //             <button
  //               type="submit"
  //               style={{
  //                 width: "100%",
  //                 padding: "12px",
  //                 background: "#f59e0b",
  //                 color: "#fff",
  //                 borderRadius: "8px",
  //               }}
  //             >
  //               Show Nearby Mechanics
  //             </button>
  //           </form>
  //         ) : (
  //           /* ================= DETAILS ================= */
  //           <>
  //             <h3>Nearby Mechanics</h3>

  //             {mechanics.length === 0 && <p>No mechanics found</p>}

  //             {mechanics.map((m) => (
  //               <div
  //                 key={m.id}
  //                 style={{
  //                   padding: "12px",
  //                   marginTop: "10px",
  //                   borderRadius: "10px",
  //                   boxShadow: "0 0 6px rgba(0,0,0,0.1)",
  //                 }}
  //               >
  //                 <strong>{m.shop_name}</strong>
  //                 <p>📍 {m.distance} km</p>
  //                 <p>⏱ ETA: {m.eta} min</p>
  //                 <p>{m.address}</p>
  //                 <p>📞 {m.phone}</p>
  //                 <button
  //                   onClick={() => assignMechanic(m.id)}
  //                   style={{
  //                     width: "100%",
  //                     marginTop: "10px",
  //                     padding: "10px",
  //                     background: "#16a34a",
  //                     color: "#fff",
  //                     border: "none",
  //                     borderRadius: "6px",
  //                     cursor: "pointer",
  //                   }}
  //                 >
  //                   Send Request
  //                 </button>

  //               </div>
  //             ))}
  //           </>
  //         )}
  //         {activeRequest && activeRequest.status === "accepted" && (
  //   <div className="help-card">
  //     <h3>Help is on the way!</h3>
  //     <p>Your request has been accepted</p>

  //     <div>
  //       <b>Your Mechanic</b>
  //       <p>{activeRequest.mechanic.shop_name}</p>
  //     </div>

  //     <div style={{ display: "flex", gap: "10px" }}>
  //       <a href={`tel:${activeRequest.mechanic.phone}`}>
  //         <button>Call</button>
  //       </a>

  //       <button onClick={() => openChat(activeRequest.breakdown_id)}>
  //         Chat
  //       </button>
  //     </div>

  //     <button
  //       style={{ background: "red", color: "#fff" }}
  //       onClick={() => cancelRequest(activeRequest.breakdown_id)}
  //     >
  //       Cancel Request
  //     </button>
  //   </div>
  // )}

  //       </div>
  //     </div>
  //   );

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {/* 🗺️ MAP (never unmounted) */}
      <div style={{ flex: 2 }}>
        <UserMap
          lat={location.lat}
          lng={location.lng}
          mechanics={mechanics}
          onLocationSelect={(coords) => {
            setLocation(coords);
            setLocationUpdated(true);
            setTimeout(() => setLocationUpdated(false), 100);
          }}
          locationUpdated={locationUpdated}
          mechanicLocation={
            activeRequest?.status === "accepted" ? activeRequest.mechanic : null
          }
          route={route}
        />
      </div>

      {/* 👉 RIGHT PANEL */}
      <div
        style={{
          flex: 1,
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        {/* ================= ACTIVE REQUEST CARD ================= */}
        {activeRequest ? (
          activeRequest.status === "accepted" ? (
            <div className="help-card">
              <h3>Help is on the way!</h3>
              <p>Your request has been accepted</p>

              <div>
                <b>Your Mechanic</b>
                <p>
                  {activeRequest.mechanic
                    ? activeRequest.mechanic.shop_name
                    : "Details pending"}
                </p>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                {activeRequest.mechanic && activeRequest.mechanic.phone && (
                  <a href={`tel:${activeRequest.mechanic.phone}`}>
                    <button>Call</button>
                  </a>
                )}

                <button
                  onClick={() =>
                    activeRequest?.breakdown_id
                      ? navigate(
                          `/user/dashboard/chat/${activeRequest.breakdown_id}`,
                        )
                      : alert("No active breakdown yet")
                  }
                  disabled={!activeRequest.mechanic}
                >
                  Chat
                </button>
              </div>

              <button
                style={{ background: "red", color: "#fff" }}
                onClick={() => cancelRequest(activeRequest.breakdown_id)}
              >
                Cancel Request
              </button>
            </div>
          ) : activeRequest.status === "assigned" ? (
            <div className="help-card">
              <h3>Mechanic assigned</h3>
              <p>
                Your request has been assigned
                {activeRequest.mechanic
                  ? ` to ${activeRequest.mechanic.shop_name}`
                  : ""}{" "}
                — waiting for acceptance
              </p>

              {activeRequest.mechanic && (
                <div
                  style={{ display: "flex", gap: "10px", marginTop: "10px" }}
                >
                  {activeRequest.mechanic.phone && (
                    <a href={`tel:${activeRequest.mechanic.phone}`}>
                      <button>Call</button>
                    </a>
                  )}
                  <button
                    onClick={() =>
                      activeRequest?.breakdown_id
                        ? navigate(
                            `/user/dashboard/chat/${activeRequest.breakdown_id}`,
                          )
                        : alert("No active breakdown yet")
                    }
                  >
                    Chat
                  </button>
                </div>
              )}

              <button
                style={{ background: "red", color: "#fff", marginTop: "10px" }}
                onClick={() => cancelRequest(activeRequest.breakdown_id)}
              >
                Cancel Request
              </button>
            </div>
          ) : activeRequest.status === "pending" ? (
            <div className="help-card">
              <h3>Request pending</h3>
              <p>Waiting for a mechanic to accept your request</p>

              <button
                style={{ background: "red", color: "#fff" }}
                onClick={() => cancelRequest(activeRequest.breakdown_id)}
              >
                Cancel Request
              </button>
            </div>
          ) : null
        ) : !showMechanicDetails ? (
          /* ================= FORM ================= */
          <form onSubmit={handleSubmit}>
            <h2>Request Assistance</h2>

            <label>Location</label>
            <div style={{ display: "flex", gap: "10px" }}>
              <input
                readOnly
                value={`${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`}
                style={{ flex: 1, padding: "8px" }}
              />
              <button type="button" onClick={getCurrentLocation}>
                📍
              </button>
            </div>

            <br />

            <label>Search Location</label>
            <input
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                fetchLocationsDebounced(e.target.value);
              }}
              style={{ width: "100%", padding: "8px" }}
            />

            {suggestions.map((p) => (
              <div
                key={p.place_id}
                onClick={() => {
                  setLocation({ lat: +p.lat, lng: +p.lon });
                  setSearchText(p.display_name);
                  setSuggestions([]);
                }}
                style={{ padding: "6px", cursor: "pointer" }}
              >
                {p.display_name}
              </div>
            ))}

            <br />

            <label>Vehicle Type</label>
            <select name="vehicle" required style={{ width: "100%" }}>
              <option value="">Select</option>
              <option>Bike</option>
              <option>Car</option>
              <option>Truck</option>
            </select>

            <br />
            <br />

            <label>Problem</label>
            <textarea name="problem" required />

            <br />
            <br />

            <label>Contact</label>
            <input name="contact" required />

            <br />
            <br />

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "12px",
                background: "#f59e0b",
                color: "#fff",
                borderRadius: "8px",
              }}
            >
              Show Nearby Mechanics
            </button>
          </form>
        ) : (
          /* ================= MECHANICS LIST ================= */
          <>
            <h3>Nearby Mechanics</h3>

            {mechanics.length === 0 && <p>No mechanics found</p>}

            {mechanics.map((m) => (
              <div
                key={m.id}
                style={{
                  padding: "12px",
                  marginTop: "10px",
                  borderRadius: "10px",
                  boxShadow: "0 0 6px rgba(0,0,0,0.1)",
                }}
              >
                <strong>{m.shop_name}</strong>
                <p>📍 {m.distance} km</p>
                <p>⏱ ETA: {m.eta} min</p>
                <p>📞 {m.phone}</p>

                <button
                  onClick={() => assignMechanic(m.id)}
                  style={{
                    width: "100%",
                    marginTop: "10px",
                    padding: "10px",
                    background: "#16a34a",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Send Request
                </button>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
