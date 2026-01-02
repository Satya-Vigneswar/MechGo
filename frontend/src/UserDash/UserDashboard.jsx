// export default function UserDashboard(){
//     return(
//         <div>
//             <h1>User Dashboard</h1>
//         </div>
//     )
// }
import { useState } from "react";
import UserMap from "./UserMap";

const UserDashboard = () => {
  const [location, setLocation] = useState({
    lat: 40.7128,
    lng: -74.006,
  });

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
      () => {
        alert("Location permission denied");
      }
    );
  };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // TODO: integrate with backend to submit the request
//     alert("Request submitted");
//   };
const handleSubmit = (e) => {
  e.preventDefault();

  const payload = {
    latitude: location.lat,
    longitude: location.lng,
    vehicle_type: e.target.vehicle.value,
    problem: e.target.problem.value,

    // 👇 newly added
    contact_number: e.target.contact.value,
    user_name: localStorage.getItem("username"),
    email: localStorage.getItem("email"),
  };

  console.log("Send this to backend:", payload);

  // axios.post("/api/breakdown/", payload)
};


  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      
      {/* MAP SECTION */}
      <div style={{ flex: 2 }}>
        <UserMap lat={location.lat} lng={location.lng} />
      </div>

      {/* RIGHT PANEL */}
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
        <p>Help is just a few clicks away</p>

        <label>Your Location</label>
        <div style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            value={`${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`}
            readOnly
            style={{ flex: 1, padding: "8px" }}
          />
          <button type="button" onClick={getCurrentLocation}>📍</button>
        </div>

        <br />

        <label>Vehicle Type</label>
        <select name="vehicle" style={{ width: "100%", padding: "8px" }}>
          <option>Select vehicle type</option>
          <option>Bike</option>
          <option>Car</option>
          <option>Truck</option>
        </select>

        <br /><br />

        <label>Describe the Problem</label>
        <textarea name="problem"
          placeholder="e.g., Flat tire, battery dead..."
          style={{ width: "100%", padding: "8px" }}
        />

        <br /><br />
        <label>Contact Number</label>
            <input
            type="tel"
            name="contact"
            placeholder="Enter contact number"
            required
            style={{ width: "100%", padding: "8px" }}
            />

            <br /><br />


        <button
          style={{
            width: "100%",
            padding: "12px",
            background: "#f59e0b",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
          }}
         type="submit">
          Find Nearby Mechanics
        </button>
      </form>
    </div>
    
  );
};

export default UserDashboard;
