import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      
      if (formData.email.includes("admin")) {
        toast.success("Welcome back, Admin!");
        navigate("/admin/dashboard");
      } else if (formData.email.includes("mechanic")) {
        toast.success("Welcome back, Mechanic!");
        navigate("/mechanic/dashboard");
      } else {
        toast.success("Welcome back!");
        navigate("/user/dashboard");
      }
    }, 1500);
  };

  return (
    <div className="d-flex min-vh-100">
      {/* Left Side - Visual */}
      <div className="d-none d-lg-flex flex-grow-1 gradient-hero align-items-center justify-content-center p-5" style={{ flex: 1 }}>
        <div style={{ textAlign: "center", color: "white", maxWidth: "400px" }}>
          <div 
            className="mx-auto mb-5 animate-float"
            style={{
              width: "96px",
              height: "96px",
              borderRadius: "16px",
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <i className="fas fa-car fs-1"></i>
          </div>
          <h2 className="fs-3 fw-bold mb-3">Welcome Back</h2>
          <p style={{ opacity: 0.9 }}>
            Sign in to access your dashboard, track requests, and connect with our network of verified mechanics.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-grow-1 d-flex align-items-center justify-content-center p-4" style={{ flex: 1 }}>
        <div className="w-100 animate-slide-up" style={{ maxWidth: "400px" }}>
          <Link to="/" className="d-inline-flex align-items-center gap-2 text-decoration-none mb-5" style={{ color: "#6b7280" }}>
            <i className="fas fa-arrow-left"></i>
            Back to home
          </Link>

          <div className="d-flex align-items-center gap-3 mb-5">
            <div 
              className="gradient-hero d-flex align-items-center justify-content-center rounded"
              style={{ width: "48px", height: "48px" }}
            >
              <i className="fas fa-car text-white fs-5"></i>
            </div>
            <div>
              <h1 className="fs-4 fw-bold mb-0">Sign In</h1>
              <p className="text-secondary mb-0" style={{ fontSize: "14px" }}>Access your RoadRescue account</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="gap-3 d-flex flex-column">
            <div>
              <label htmlFor="email" className="form-label fw-500">Email</label>
              <div className="position-relative">
                <i className="fas fa-envelope position-absolute" style={{ left: "12px", top: "50%", transform: "translateY(-50%)", color: "#6b7280" }}></i>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="form-control ps-5"
                  style={{ paddingLeft: "40px" }}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <div className="d-flex align-items-center justify-content-between mb-2">
                <label htmlFor="password" className="form-label fw-500 mb-0">Password</label>
                <a href="#" className="text-decoration-none" style={{ fontSize: "14px", color: "#f59e0b" }}>
                  Forgot password?
                </a>
              </div>
              <div className="position-relative">
                <i className="fas fa-lock position-absolute" style={{ left: "12px", top: "50%", transform: "translateY(-50%)", color: "#6b7280" }}></i>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="form-control ps-5"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-hero w-100 fw-semibold" 
              style={{ padding: "10px 0" }}
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div 
            className="mt-5 p-3 rounded-3" 
            style={{ backgroundColor: "rgba(107, 114, 128, 0.1)", border: "1px solid #e5e7eb" }}
          >
            <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "8px" }}>
              <strong>Demo Accounts:</strong>
            </p>
            <ul className="list-unstyled gap-1" style={{ fontSize: "12px", color: "#6b7280" }}>
              <li>• User: <code style={{ backgroundColor: "rgba(107, 114, 128, 0.2)", padding: "2px 6px", borderRadius: "4px" }}>user@demo.com</code></li>
              <li>• Mechanic: <code style={{ backgroundColor: "rgba(107, 114, 128, 0.2)", padding: "2px 6px", borderRadius: "4px" }}>mechanic@demo.com</code></li>
              <li>• Admin: <code style={{ backgroundColor: "rgba(107, 114, 128, 0.2)", padding: "2px 6px", borderRadius: "4px" }}>admin@demo.com</code></li>
            </ul>
          </div>

          <p style={{ textAlign: "center", fontSize: "14px", color: "#6b7280", marginTop: "24px" }}>
            Don't have an account?{" "}
            <Link to="/register" className="text-decoration-none fw-semibold" style={{ color: "#f59e0b" }}>
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;