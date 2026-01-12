import { Routes, Route, useNavigate,NavLink } from "react-router-dom";
import MechRegister from "./MechRegitser";
import UserRegister from "./UserRegister";
import "./Register.css";


export default function Register(){
    const navigate = useNavigate();
    return(
      <div className="register-container">
            <h1>Register</h1>
            <p><a href="/">Back to home</a></p>
             <div>
            <ul className="list-unstyled">
                <li className="mb-2">
                <NavLink
                  to="/Register/userregister"
                //</li>  className={({ isActive }) =>
                  //  `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-secondary text-white" : "text-dark"
                    //}`
                  //</ul>}
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-secondary text-white" : "text-dark"
                    }`
                  }
                  onMouseEnter={(e) => (e.currentTarget.style.border = "2px solid #0d6efd")}
                  onMouseLeave={(e) => (e.currentTarget.style.border = "none")}
                >
                  <i className="bi bi-person-circle">User</i> 
                </NavLink>
                
                
              </li>
              <li className="mb-2">
                <NavLink
                  to="/Register/mechregister"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-secondary text-white" : "text-dark"
                    }`
                  
                  }
                  onMouseEnter={(e) => (e.currentTarget.style.border = "2px solid #0d6efd")}
                  onMouseLeave={(e) => (e.currentTarget.style.border = "none")}
                >
                  <i className="bi bi-tools"> Mechanic</i>
                </NavLink>
              </li>
            </ul>
        </div>

      <main >
        {/* 🔁 Nested routes (content changes here) */}
        <Routes>
          <Route path="userregister" element={<UserRegister />} />
          <Route path="mechregister" element={<MechRegister />} />
        </Routes>
      </main>

      {/*<p>Already have an account?<a href="/Login">Login</a></p>*/}
           
        </div>
    )
}
