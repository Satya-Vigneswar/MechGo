import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import UserMap from "../../UserDash/UserMap";

const DEFAULT_LOCATION = {
  latitude: 20.5937,
  longitude: 78.9629,
};

const API_BASE = process.env.REACT_APP_API_BASE;
// const API_BASE = "http://127.0.0.1:8000";

const MechanicSetupLocation = () => {
  const [shopName, setShopName] = useState("");
  const [contact, setContact] = useState("");
  const [location, setLocation] = useState(DEFAULT_LOCATION);

  const [addressText, setAddressText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const debounceRef = useRef(null);
  const navigate = useNavigate();

  // AUTO DETECT LOCATION
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        setAddressText("");
        setSuggestions([]);
      },
      () => alert("Please allow location access"),
    );
  };

  // FETCH LOCATIONS (NOMINATIM)
  const fetchLocations = async (query) => {
    if (query.length < 3) {
      setSuggestions([]);
      return;
    }

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${query}`,
        {
          headers: {
            "User-Agent": "vehicle-breakdown-system/1.0 (mechanic@demo.com)",
          },
        },
      );
      const data = await res.json();
      setSuggestions(data);
    } catch {
      setSuggestions([]);
    }
  };

  // DEBOUNCED SEARCH
  const fetchLocationsDebounced = (query) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      fetchLocations(query);
    }, 700);
  };

  // SUBMIT
  const handleSubmit = () => {
    if (!shopName || !contact || !location) {
      alert("Fill all details and set location");
      return;
    }

    setLoading(true);

    fetch(`${API_BASE}/Requesthelp/set-location/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access")}`,
      },
      body: JSON.stringify({
        shop_name: shopName,
        contact_number: contact,
        latitude: location.latitude,
        longitude: location.longitude,
        status: "PENDING_APPROVAL",
      }),
    })
      .then((res) => {
        if (!res.ok) {
          if (res.status === 401) {
            navigate("/Login");
            return;
          }
          throw new Error("Failed");
        }
        return res.json();
      })
      .then(() => {
        localStorage.setItem("mechanic_status", "PENDING_APPROVAL");
        navigate("/mechanic/dashboard", { replace: true });
      })
      .catch(() => {
        alert("Something went wrong");
        setLoading(false);
      });
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
      <h2>Set Your Shop Location</h2>
      <p>Complete this step to activate your account</p>

      <input
        placeholder="Shop Name"
        value={shopName}
        onChange={(e) => setShopName(e.target.value)}
        style={{ width: "100%", marginBottom: 10 }}
      />

      <input
        placeholder="Contact Number"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        style={{ width: "100%", marginBottom: 10 }}
      />

      {/* AUTO LOCATION */}
      <button onClick={getCurrentLocation} style={{ width: "100%" }}>
        📍 Get Current Location
      </button>

      <p style={{ fontSize: "13px", margin: "10px 0" }}>
        OR enter address manually
      </p>

      {/* MANUAL ADDRESS */}
      <input
        placeholder="Type area, city, landmark..."
        value={addressText}
        onChange={(e) => {
          setAddressText(e.target.value);
          fetchLocationsDebounced(e.target.value);
        }}
        style={{ width: "100%", marginBottom: 5 }}
      />

      {/* ADDRESS SUGGESTIONS */}
      {suggestions.length > 0 && (
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: 6,
            maxHeight: 150,
            overflowY: "auto",
            background: "#fff",
            marginBottom: 10,
          }}
        >
          {suggestions.map((place) => (
            <div
              key={place.place_id}
              onClick={() => {
                setLocation({
                  latitude: parseFloat(place.lat),
                  longitude: parseFloat(place.lon),
                });
                setAddressText(place.display_name);
                setSuggestions([]);
              }}
              style={{
                padding: 8,
                cursor: "pointer",
                borderBottom: "1px solid #eee",
              }}
            >
              {place.display_name}
            </div>
          ))}
        </div>
      )}

      {/* LIVE MAP PREVIEW */}
      <div style={{ marginTop: 10, marginBottom: 10 }}>
        <UserMap
          lat={location.latitude}
          lng={location.longitude}
          mechanics={[]}
          onLocationSelect={(coords) =>
            setLocation({ latitude: coords.lat, longitude: coords.lng })
          }
        />
        <p style={{ fontSize: "13px", marginTop: 8 }}>
          <b>Coordinates:</b> {location.latitude.toFixed(6)},{" "}
          {location.longitude.toFixed(6)}
        </p>
      </div>

      {location && (
        <p style={{ fontSize: "14px", marginTop: 5 }}>Location set ✔️</p>
      )}

      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          width: "100%",
          marginTop: 15,
          background: "#ff9800",
          color: "#fff",
          padding: "10px",
          border: "none",
          cursor: "pointer",
        }}
      >
        {loading ? "Submitting..." : "Submit for Approval"}
      </button>
    </div>
  );
};

export default MechanicSetupLocation;
