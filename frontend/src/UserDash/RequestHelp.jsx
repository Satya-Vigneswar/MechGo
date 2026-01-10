// import { useState } from "react";
// import UserMap from "./UserMap";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// export default function RequestHelp(){
//    const [location, setLocation] = useState({
//        lat: 40.7128,
//        lng: -74.006,
//      });
   
//      const getCurrentLocation = () => {
//        if (!navigator.geolocation) {
//          alert("Geolocation not supported");
//          return;
//        }
   
//        navigator.geolocation.getCurrentPosition(
//          (position) => {
//            setLocation({
//              lat: position.coords.latitude,
//              lng: position.coords.longitude,
//            });
//          },
//          () => {
//            alert("Location permission denied");
//          }
//        );
//      };

//      const API_BASE = `http://127.0.0.1:8000`;
//      const navigate = useNavigate();
   
//    //   const handleSubmit = (e) => {
//    //     e.preventDefault();
//    //     // TODO: integrate with backend to submit the request
//    //     alert("Request submitted");
//    //   };
//   //  const handleSubmit = (e) => {
//   //    e.preventDefault();
   
//   //    const payload = {
//   //      latitude: location.lat,
//   //      longitude: location.lng,
//   //      vehicle_type: e.target.vehicle.value,
//   //      problem: e.target.problem.value,
   
//   //      // 👇 newly added
//   //      contact_number: e.target.contact.value,
//   //      user_name: localStorage.getItem("username"),
//   //      email: localStorage.getItem("email"),
//   //    };
   
//   //    console.log("Send this to backend:", payload);
   
//   //    // axios.post("/api/breakdown/", payload)
//   //  };
   
// // const handleSubmit = async (e) => {
// //   e.preventDefault();

// //   const payload = {
// //     latitude: location.lat,
// //     longitude: location.lng,
// //     vehicle_type: e.target.vehicle.value,
// //     problem: e.target.problem.value,
// //     contact_number: e.target.contact.value,
// //   };

// //   await axios.post(
// //     `${API_BASE}/Requesthelp/breakdown/create/`,
// //     payload,
// //     {
// //       headers: {
// //         Authorization: `Bearer ${localStorage.getItem("access")}`,
// //       },
// //     }
// //   );
// // };

// const handleSubmit = async (e) => {
//   e.preventDefault();

//   const payload = {
//     latitude: location.lat,
//     longitude: location.lng,
//     vehicle_type: e.target.vehicle.value,
//     problem: e.target.problem.value,
//     contact_number: e.target.contact.value,
//   };

//   try {
//     const response = await fetch(
//       `${API_BASE}/Requesthelp/breakdown/create/`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${localStorage.getItem("access")}`,
//         },
//         body: JSON.stringify(payload),
//       }
//     );

//     if (!response.ok) {
//       const errData = await response.json();
//       throw new Error(errData.detail || "Request failed");
//     }

//     const data = await response.json();
//     console.log("Breakdown created:", data);
//     alert("BreakDown Created");
//     navigate("/user/dashboard/myrequest");
    

//   } catch (error) {
//     console.error("Error:", error.message);
//   }
// };


   
//      return (
//        <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
         
//          {/* MAP SECTION */}
//          <div style={{ flex: 2 }}>
//            <UserMap lat={location.lat} lng={location.lng} />
//          </div>
   
//          {/* RIGHT PANEL */}
//           <form
//        onSubmit={handleSubmit}
//        style={{
//          flex: 1,
//          background: "#fff",
//          padding: "20px",
//          borderRadius: "12px",
//          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
//        }}
//      >
//            <h2>Request Assistance</h2>
//            <p>Help is just a few clicks away</p>
   
//            <label>Your Location</label>
//            <div style={{ display: "flex", gap: "10px" }}>
//              <input
//                type="text"
//                value={`${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`}
//                readOnly
//                style={{ flex: 1, padding: "8px" }}
//              />
//              <button type="button" onClick={getCurrentLocation}>📍</button>
//            </div>
   
//            <br />
   
//            <label>Vehicle Type</label>
//            <select name="vehicle" style={{ width: "100%", padding: "8px" }}>
//              <option>Select vehicle type</option>
//              <option>Bike</option>
//              <option>Car</option>
//              <option>Truck</option>
//            </select>
   
//            <br /><br />
   
//            <label>Describe the Problem</label>
//            <textarea name="problem"
//              placeholder="e.g., Flat tire, battery dead..."
//              style={{ width: "100%", padding: "8px" }}
//            />
   
//            <br /><br />
//            <label>Contact Number</label>
//                <input
//                type="tel"
//                name="contact"
//                placeholder="Enter contact number"
//                required
//                style={{ width: "100%", padding: "8px" }}
//                />
   
//                <br /><br />
   
   
//            <button
//              style={{
//                width: "100%",
//                padding: "12px",
//                background: "#f59e0b",
//                color: "#fff",
//                border: "none",
//                borderRadius: "8px",
//                fontSize: "16px",
//                cursor: "pointer",
//              }}
//             type="submit">
//              Find Nearby Mechanics
//            </button>
//          </form>
//        </div>
       
//      );
   
// }

import { useState } from "react";
import UserMap from "./UserMap";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";
export default function RequestHelp() {
  // const [location, setLocation] = useState({
  //   lat: null,
  //   lng: null,
  // });
  const DEFAULT_LOCATION = {
  lat: 20.5937,
  lng: 78.9629,
};

const [location, setLocation] = useState(DEFAULT_LOCATION);


  const [mechanics, setMechanics] = useState([]);
  const [loading, setLoading] = useState(false);

  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  
  const debounceRef = useRef(null);
  const [searching, setSearching] = useState(false);


const fetchLocationsDebounced = (query) => {
  if (debounceRef.current) {
    clearTimeout(debounceRef.current);
  }

  debounceRef.current = setTimeout(() => {
    fetchLocations(query);
  }, 700); // 700ms delay (safe for Nominatim)
};

  const API_BASE = "http://127.0.0.1:8000";
  const navigate = useNavigate();
  
  // 📍 Get GPS location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => alert("Location permission denied")
    );
  };

  const fetchLocations = async (query) => {
  if (query.length < 3) {
    setSuggestions([]);
    return;
  }

  try {
    setSearching(true);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${query}`,
      {
        headers: {
          "User-Agent": "vehicle-breakdown-system/1.0 (vigneswarponnada2@gmail.com)",
        },
      }
      
    );
    
    const data = await res.json();
    setSuggestions(data);
    setSearching(false);
  } catch (err) {
    console.error("Nominatim error:", err);
  }
};


  // 🔍 Fetch nearby mechanics
  const fetchNearbyMechanics = async () => {
    if (!location.lat || !location.lng) {
      alert("Enable location first");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `${API_BASE}/Requesthelp/nearby-mechanics/?lat=${location.lat}&lng=${location.lng}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access")}`,
          },
        }
      );

      const data = await res.json();
      setMechanics(data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch mechanics");
    } finally {
      setLoading(false);
    }
  };

  // 🚗 Create breakdown request
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!location.lat || !location.lng) {
      alert("Enable location first");
      return;
    }

    const payload = {
      latitude: location.lat,
      longitude: location.lng,
      vehicle_type: e.target.vehicle.value,
      problem: e.target.problem.value,
      contact_number: e.target.contact.value,
    };

    try {
      const response = await fetch(
        `${API_BASE}/Requesthelp/breakdown/create/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access")}`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) throw new Error("Request failed");

      alert("Breakdown request created");
      navigate("/user/dashboard/myrequest");
    } catch (error) {
      console.error(error);
      alert("Error creating request");
    }
  };

  // return (
  //   <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
  //     {/* MAP */}
  //     <div style={{ flex: 2 }}>
  //       {location.lat && (
  //         <UserMap
  //           lat={location.lat}
  //           lng={location.lng}
  //           mechanics={mechanics}
  //         />
  //       )}
  //     </div>

  //     {/* FORM */}
  //     <form
  //       onSubmit={handleSubmit}
  //       style={{
  //         flex: 1,
  //         background: "#fff",
  //         padding: "20px",
  //         borderRadius: "12px",
  //         boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  //       }}
  //     >
  //       <h2>Request Assistance</h2>

  //       <label>Your Location</label>
  //       <div style={{ display: "flex", gap: "10px" }}>
  //         <input
  //           type="text"
  //           value={
  //             location.lat
  //               ? `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`
  //               : ""
  //           }
  //           readOnly
  //           style={{ flex: 1, padding: "8px" }}
  //         />
  //         <button type="button" onClick={getCurrentLocation}>
  //           📍
  //         </button>
  //       </div>

  //       <br />

  //       <button
  //         type="button"
  //         onClick={fetchNearbyMechanics}
  //         disabled={loading}
  //         style={{
  //           width: "100%",
  //           padding: "10px",
  //           background: "#2563eb",
  //           color: "#fff",
  //           border: "none",
  //           borderRadius: "8px",
  //         }}
  //       >
  //         {loading ? "Searching..." : "Show Nearby Mechanics"}
  //       </button>

  //       <br /><br />

  //       <label>Vehicle Type</label>
  //       <select name="vehicle" required style={{ width: "100%", padding: "8px" }}>
  //         <option value="">Select vehicle type</option>
  //         <option>Bike</option>
  //         <option>Car</option>
  //         <option>Truck</option>
  //       </select>

  //       <br /><br />

  //       <label>Problem</label>
  //       <textarea
  //         name="problem"
  //         required
  //         style={{ width: "100%", padding: "8px" }}
  //       />

  //       <br /><br />

  //       <label>Contact Number</label>
  //       <input
  //         type="tel"
  //         name="contact"
  //         required
  //         style={{ width: "100%", padding: "8px" }}
  //       />

  //       <br /><br />

  //       <button
  //         type="submit"
  //         style={{
  //           width: "100%",
  //           padding: "12px",
  //           background: "#f59e0b",
  //           color: "#fff",
  //           border: "none",
  //           borderRadius: "8px",
  //           fontSize: "16px",
  //         }}
  //       >
  //         Request Help
  //       </button>
  //     </form>
  //   </div>
  // );

  return (
  <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
    {/* MAP SECTION */}
    <div style={{ flex: 2 }}>
      <UserMap
        lat={location.lat}
        lng={location.lng}
        mechanics={mechanics}
      />
    </div>

    {/* FORM SECTION */}
    <form
      onSubmit={handleSubmit}
      style={{
        flex: 1,
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2>Request Assistance</h2>
      <p>Auto detect or manually enter your location</p>

      {/* AUTO DETECT LOCATION */}
      <label>Your Location (Auto Detect)</label>
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={`${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`}
          readOnly
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="button" onClick={getCurrentLocation}>
          📍
        </button>
      </div>

      <br />

      {/* MANUAL LOCATION SEARCH */}
      <label>Enter Location Manually</label>
      <input
        type="text"
        placeholder="Type area, city, landmark..."
        value={searchText}
        onChange={(e) => {
  setSearchText(e.target.value);
  fetchLocationsDebounced(e.target.value);
}}
        style={{ width: "100%", padding: "8px" }}
      />
      {searching && <small>Searching locations…</small>}

      {/* LOCATION SUGGESTIONS */}
      {suggestions.length > 0 && (
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "6px",
            maxHeight: "150px",
            overflowY: "auto",
            background: "#fff",
            marginTop: "4px",
          }}
        >
          {suggestions.map((place) => (
            <div
              key={place.place_id}
              onClick={() => {
                setLocation({
                  lat: parseFloat(place.lat),
                  lng: parseFloat(place.lon),
                });
                setSearchText(place.display_name);
                setSuggestions([]);
              }}
              style={{
                padding: "8px",
                cursor: "pointer",
                borderBottom: "1px solid #eee",
              }}
            >
              {place.display_name}
            </div>
          ))}
        </div>
      )}

      <br />

      {/* SHOW MECHANICS */}
      <button
        type="button"
        onClick={fetchNearbyMechanics}
        disabled={loading}
        style={{
          width: "100%",
          padding: "10px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
        }}
      >
        {loading ? "Searching..." : "Show Nearby Mechanics"}
      </button>

      <br /><br />

      {/* VEHICLE */}
      <label>Vehicle Type</label>
      <select
        name="vehicle"
        required
        style={{ width: "100%", padding: "8px" }}
      >
        <option value="">Select vehicle type</option>
        <option>Bike</option>
        <option>Car</option>
        <option>Truck</option>
      </select>

      <br /><br />

      {/* PROBLEM */}
      <label>Problem</label>
      <textarea
        name="problem"
        required
        placeholder="Flat tyre, engine issue..."
        style={{ width: "100%", padding: "8px" }}
      />

      <br /><br />

      {/* CONTACT */}
      <label>Contact Number</label>
      <input
        type="tel"
        name="contact"
        required
        style={{ width: "100%", padding: "8px" }}
      />

      <br /><br />

      {/* SUBMIT */}
      <button
        type="submit"
        style={{
          width: "100%",
          padding: "12px",
          background: "#f59e0b",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
        }}
      >
        Request Help
      </button>
    </form>
  </div>
);


}
