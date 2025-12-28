import { Routes, Route, useNavigate,NavLink } from "react-router-dom";
import MechRegister from "./MechRegitser";
import UserRegister from "./UserRegister";


export default function Register(){
    const navigate = useNavigate();
    return(
        <div>
            <h1>Register</h1>
            <p><a href="/">Back to home</a></p>
             <div>
            <ul className="list-unstyled">
                <li className="mb-2">
                <NavLink
                  to="/Register"
                  className={({ isActive }) =>
                    `d-block py-2 px-3 rounded text-decoration-none fw-semibold ${isActive ? "bg-secondary text-white" : "text-dark"
                    }`
                  }
                >
                  <i className="bi bi-person-circle"></i> Driver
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
                  <i className="bi bi-tools"></i> Mechanic
                </NavLink>
              </li>
            </ul>
        </div>
            
      <main>
        {/* 🔁 Nested routes (content changes here) */}
        <Routes>
          <Route index element={<UserRegister />} />
          <Route path="mechregister" element={<MechRegister />} />
        </Routes>
      </main>

      <p>Already have an account?<a href="/Login">Login</a></p>
           
        </div>
    )
}