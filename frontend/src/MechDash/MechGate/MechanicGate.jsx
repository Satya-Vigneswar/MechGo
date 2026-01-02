import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const MechanicGate = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // TEMP: simulate backend response
    localStorage.setItem("mechanic_status", "APPROVED");

    const mechanicStatus = localStorage.getItem("mechanic_status");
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
