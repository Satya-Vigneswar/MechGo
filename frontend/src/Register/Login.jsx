import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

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
    <div style={{ height: "100vh", display: "flex", overflow: "hidden" }}>
      {/* Left Side - Image (50%) */}
      <div 
        style={{
          flex: 1,
          display: "none"
        }}
        className="d-none d-lg-flex align-items-center justify-content-center bg-light"
      >
        <img
          src="/images/mechgo-logo.png"
          alt="Login Page"
          style={{
            width: "110%",
            height: "80%",
            objectFit: "cover"
          }}
        />
      </div>

      {/* Right Side - Login Form (50%) */}
      <div 
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px"
        }}
      >
        <div style={{ width: "100%", maxWidth: "450px" }}>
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
                    type="email" 
                    name="email" 
                    className="form-control" 
                    id="emailInput" 
                    placeholder="name@example.com" 
                    onChange={handleChange} 
                    required 
                  />
                  <label htmlFor="emailInput">Email address</label>
                </div>

                <div className="form-floating mb-4">
                  <input 
                    type="password" 
                    name="password" 
                    className="form-control" 
                    id="passInput" 
                    placeholder="Password" 
                    onChange={handleChange} 
                    required 
                  />
                  <label htmlFor="passInput">Password</label>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary w-100 py-3 fw-bold rounded-pill shadow-sm" 
                  disabled={loading}
                >
                  {loading ? (
                    <span>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Signing In...
                    </span>
                  ) : "Sign In"}
                </button>
              </form>

              <p className="mt-3 text-center">
                Don't have an account?{" "}
                <a href="/" className="text-decoration-none text-primary fw-semibold">
                  Register
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}