import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const MechanicGate = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "mechanic") return navigate("/login");

    const mechanicStatus = localStorage.getItem("mechanic_status");
    if (!mechanicStatus) {
      // show a message or default to a sensible step instead of kicking back to login
      return navigate("/mechanic/dashboard/setup-location");
    }

    // TEMP: simulate backend response
    // localStorage.setItem("mechanic_status", "PENDING_LOCATION");

    // values: PENDING_LOCATION | PENDING_APPROVAL | APPROVED

    if (mechanicStatus === "PENDING_LOCATION") {
      navigate("/mechanic/dashboard/setup-location");
    } 
    else if (mechanicStatus === "PENDING_APPROVAL") {
      navigate("/mechanic/dashboard/pending-approval");
    } 
    else if (mechanicStatus === "APPROVED") {
      navigate("/mechanic/dashboard/dashboard");
    } 
    else {
      navigate("/login");
    }
  }, []);

  return <p>Loading...</p>;
};

export default MechanicGate;
