import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import { useEffect } from "react";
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

// 📍 Recenter map when location changes
const RecenterMap = ({ lat, lng }) => {
  const map = useMap();

  useEffect(() => {
    map.setView([lat, lng], 15);
  }, [lat, lng, map]);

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
const UserMap = ({ lat, lng, mechanics = [], onLocationSelect }) => {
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
          <b>Selected Location</b> <br />
          Click anywhere to change
        </Popup>
      </Marker>

      {/* 🖱️ Click handler */}
      <ClickToSetLocation onSelect={onLocationSelect} />

      {/* 🔧 Mechanics */}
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

      <RecenterMap lat={lat} lng={lng} />
    </MapContainer>
  );
};

export default UserMap;
