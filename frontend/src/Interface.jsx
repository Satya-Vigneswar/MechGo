import { Routes, Route, useNavigate, NavLink } from "react-router-dom";

import { useState } from "react";


export default function Interface(){
    const navigate = useNavigate();
    const [openUser,setOpenusser] = useState(false);
    return(
    <div>
        <h1>MechGo</h1>
        <button onClick={()=>navigate("/Register")}>Get Started</button>
        <button onClick={()=>navigate("/Login")}>Sign In</button>
    </div>
    )
}
