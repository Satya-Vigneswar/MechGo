import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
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

  useEffect(() => {
    fetch("http://127.0.0.1:8000/Requesthelp/map-data/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch map data");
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

  if (loading) return <p style={{ padding: "20px" }}>Loading map...</p>;

  if (!mechanicLocation)
    return <p style={{ padding: "20px" }}>Set your location first.</p>;

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <MapContainer
        center={[mechanicLocation.lat, mechanicLocation.lng]}
        zoom={14}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Mechanic Location */}
        <Marker
          position={[mechanicLocation.lat, mechanicLocation.lng]}
          icon={mechanicIcon}
        >
          <Popup>
            <b>Your Shop Location</b>
          </Popup>
        </Marker>

        {/* User Requests */}
        {requests.map((req) => (
          <Marker
            key={req.id}
            position={[req.lat, req.lng]}
            icon={userIcon}
          >
            <Popup>
              <b>Vehicle:</b> {req.vehicle}
              <br />
              <b>Problem:</b> {req.problem}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MechanicDashboardMap;
