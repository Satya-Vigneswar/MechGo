const MechanicSetupLocation = () => {
  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Set Your Shop Location</h2>
      <p>Complete this step to activate your account</p>

      <input placeholder="Shop Name" />
      <input placeholder="Contact Number" />

      <button>📍 Get Current Location</button>

      <button
        onClick={() => {
          // after submit → status becomes pending approval
          localStorage.setItem("mechanic_status", "PENDING_APPROVAL");
          window.location.href = "/mechanic";
        }}
      >
        Submit for Approval
      </button>
    </div>
  );
};

export default MechanicSetupLocation;
