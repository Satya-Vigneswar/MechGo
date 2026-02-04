import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";


export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await axios.post('http://127.0.0.1:8000/Register/login/', form);

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("username", res.data.user.username);
      
      if (res.data.role === "mechanic") {
        localStorage.setItem("mechanic_status", res.data.mechanic_status || "PENDING_LOCATION");
      }

      const routes = {
        admin: "/admin/dashboard",
        mechanic: "/mechanic/dashboard",
        user: "/user/dashboard"
      };
      
      navigate(routes[res.data.role] || "/Login");

    } catch (err) {
      setError(err.response?.data?.detail || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="container-fluid">
        <div className="row h-100 align-items-center gx-0">
          
          {/* Left Side - Image */}
          
            <img 
              src="/images/mechgo-logo.png" 
              alt="MechGo Service" 
              /*className="img-fluid rounded-4 shadow-lg"*/
              style={{ maxWidth: "50%", height: "30%" }}
            />
          

          {/* Right Side - Login Form */}
          <div className="col-lg-6 d-flex align-items-center justify-content-center p-4">
            <div className="w-100" style={{ maxWidth: "450px" }}>
              <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                <div className="card-header bg-primary text-white text-center py-4 border-0">
                   <h2 className="fw-bold mb-0">MechGo</h2>
                   <small className="opacity-75">Sign In to Continue</small>
                </div>
                <div className="card-body p-4 p-md-5">
                  
                  {error && (
                      <div className="alert alert-danger d-flex align-items-center" role="alert">
                          <i className="bi bi-exclamation-triangle-fill me-2"></i>
                          <div>{error}</div>
                      </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="form-floating mb-3">
                      <input 
                        type="email" name="email" 
                        className="form-control" id="emailInput" 
                        placeholder="name@example.com" 
                        onChange={handleChange} required 
                      />
                      <label htmlFor="emailInput">Email address</label>
                    </div>

                    <div className="form-floating mb-4">
                      <input 
                        type="password" name="password" 
                        className="form-control" id="passInput" 
                        placeholder="Password" 
                        onChange={handleChange} required 
                      />
                      <label htmlFor="passInput">Password</label>
                    </div>

                    <button 
                      type="submit" 
                      className="btn btn-primary w-100 py-3 fw-bold rounded-pill shadow-sm" 
                      disabled={loading}
                    >
                      {loading ? (
                          <span><span className="spinner-border spinner-border-sm me-2"></span>Signing In...</span>
                      ) : "Sign In"}
                    </button>
                  </form>

                  <div className="text-center mt-4 pt-3 border-top">
                    <span className="text-muted small">New to MechGo? </span>
                    <Link to="/Register" className="text-decoration-none fw-bold ms-1">Create Account</Link>
                  </div>          
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}