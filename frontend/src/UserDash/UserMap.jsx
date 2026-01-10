// import { MapContainer, TileLayer, Marker,useMap } from "react-leaflet";
// import L from "leaflet";

// // Fix default marker icon issue
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
//   iconUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
//   shadowUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
// });

// const RecenterMap = ({ lat, lng }) => {
//   const map = useMap();
//   map.setView([lat, lng], 15); // 👈 zooms in
//   return null;
// };

// // const UserMap = ({ lat, lng }) => {
// //   return (
// //     <MapContainer
// //       center={[lat, lng]}
// //       zoom={13}
// //       style={{ height: "450px", width: "100%", borderRadius: "12px" }}
// //     >
// //       <TileLayer
// //         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
// //       />

// //       <Marker position={[lat, lng]} />
// //     </MapContainer>
// //   );
// // };

// // const UserMap = ({ lat, lng }) => {
// //   return (
// //     <MapContainer
// //       center={[lat, lng]}
// //       zoom={13}
// //       style={{ height: "450px", width: "100%", borderRadius: "12px" }}
// //     >
// //       <TileLayer
// //         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
// //       />

// //       <Marker position={[lat, lng]} />
// //       <RecenterMap lat={lat} lng={lng} />
// //     </MapContainer>
// //   );
// // };
// // export default UserMap;

// const UserMap = ({ lat, lng, mechanics }) => {
//   return (
//     <MapContainer
//       center={[lat, lng]}
//       zoom={13}
//       style={{ height: "450px", width: "100%", borderRadius: "12px" }}
//     >
//       <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

//       {/* User marker */}
//       <Marker position={[lat, lng]} />

//       {/* Mechanics markers */}
//       {mechanics.map((mech) => (
//         <Marker
//           key={mech.id}
//           position={[mech.latitude, mech.longitude]}
//         />
//       ))}

//       <RecenterMap lat={lat} lng={lng} />
//     </MapContainer>
//   );
// };
// export default UserMap;

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";

const mechanicIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/2967/2967350.png",
  iconSize: [40, 40],        // size of the icon
  iconAnchor: [20, 40],      // point of the icon which will correspond to marker location
  popupAnchor: [0, -40],     // popup position relative to icon
});


// 🔧 Fix default marker icon issue (Leaflet + React)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// 📍 Recenter map when user location changes
const RecenterMap = ({ lat, lng }) => {
  const map = useMap();

  useEffect(() => {
    if (lat && lng) {
      map.setView([lat, lng], 15);
    }
  }, [lat, lng, map]);

  return null;
};

// 🗺️ Main Map Component
const UserMap = ({ lat, lng, mechanics = [] }) => {
  if (!lat || !lng) return null; // safety check

  return (
    <MapContainer
      center={[lat, lng]}
      zoom={13}
      style={{ height: "450px", width: "100%", borderRadius: "12px" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* 👤 User Marker */}
      <Marker position={[lat, lng]}>
        <Popup>
          <b>Your Location</b>
        </Popup>
      </Marker>

      {/* 🔧 Nearby Mechanics */}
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
