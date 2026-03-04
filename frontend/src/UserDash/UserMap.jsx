import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
  Polyline,
} from "react-leaflet";
import { useEffect, useRef, useState } from "react";
import L from "leaflet";

// 🔧 Fix default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// 🧠 NEW: Fix map blank issue after layout change
const FixMapResize = () => {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 200); // slight delay = stable repaint

    return () => clearTimeout(timer);
  }, [map]);

  return null;
};

// 📍 Only recenter map once on component mount
const RecenterMapOnce = () => {
  const map = useMap();
  const hasRecentered = useRef(false);

  useEffect(() => {
    if (!hasRecentered.current) {
      hasRecentered.current = true;
      map.invalidateSize();
    }
  }, [map]);

  return null;
};

// 📍 Handle intentional location changes (from search or explicit updates)
const HandleLocationChange = ({ lat, lng, lastUserAction }) => {
  const map = useMap();

  useEffect(() => {
    // Only recenter if this was an explicit user action (search/click)
    if (lastUserAction) {
      map.setView([lat, lng], 15);
    }
  }, [lastUserAction, lat, lng, map]);

  return null;
};

// 🖱️ Capture map clicks
const ClickToSetLocation = ({ onSelect }) => {
  useMapEvents({
    click(e) {
      onSelect({
        lat: e.latlng.lat,
        lng: e.latlng.lng,
      });
    },
  });
  return null;
};

// 🗺️ Main Map Component
const UserMap = ({ lat, lng, mechanics = [], onLocationSelect, locationUpdated, mechanicLocation, route }) => {
  const [lastUserAction, setLastUserAction] = useState(false);

  const handleLocationSelect = (coords) => {
    setLastUserAction(true);
    onLocationSelect(coords);
    // Reset after map updates
    setTimeout(() => setLastUserAction(false), 100);
  };

  // Zoom when location is updated (geolocation or search)
  useEffect(() => {
    if (locationUpdated) {
      setLastUserAction(true);
      setTimeout(() => setLastUserAction(false), 100);
    }
  }, [locationUpdated]);

  return (
    <MapContainer
      center={[lat, lng]}
      zoom={13}
      style={{ height: "450px", width: "100%", borderRadius: "12px" }}
    >
      {/* 🔥 IMPORTANT: resize fix */}
      <FixMapResize />

      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* 👤 User-selected / current location */}
      <Marker position={[lat, lng]}>
        <Popup>
          <b>Your Location</b> <br />
          Click anywhere to change
        </Popup>
      </Marker>

      {/* 🖱️ Click handler */}
      <ClickToSetLocation onSelect={handleLocationSelect} />

      {/* 🛣️ Route from mechanic to user */}
      {route && (
        <Polyline
          positions={route}
          color="#16a34a"
          weight={3}
          opacity={0.8}
          dashArray="5, 5"
        />
      )}

      {/* 🔧 Mechanic location (if coming) */}
      {mechanicLocation && (
        <Marker position={[mechanicLocation.lat, mechanicLocation.lng]}>
          <Popup>
            <b>Mechanic Location</b> <br />
            On the way to you
          </Popup>
        </Marker>
      )}

      {/* 🔧 Available Mechanics */}
      {Array.isArray(mechanics) &&
        mechanics.map((mech) => (
          <Marker
            key={mech.id}
            position={[mech.latitude, mech.longitude]}
          >
            <Popup>
              <b>{mech.shop_name}</b> <br />
              📞 {mech.phone} <br />
              📍 {mech.distance} km away
            </Popup>
          </Marker>
        ))}

      <RecenterMapOnce />
      <HandleLocationChange lat={lat} lng={lng} lastUserAction={lastUserAction} />
    </MapContainer>
  );
};

export default UserMap;
