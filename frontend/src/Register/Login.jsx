import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const API_BASE = "http://127.0.0.1:8000";

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${API_BASE}/Register/login/`,
        form
      );

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "admin") {
        navigate("/admin/dashboard");
      } else if (res.data.role === "mechanic") {
        navigate("/mechanic/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      // intentionally silent (no alert / no toast)
      console.error("Login failed", err);
    }
  };

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Left Side - Image */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <img
            src="/images/login.png"
            className="img-fluid rounded shadow"
            alt="Mechnic Register"
            style={{ maxHeight: "450px", objectFit: "cover" }}
          />
        </div>

        {/* Right Side - Login Form */}
        <div className="col-md-6">
          <div className="card shadow p-4 border-0">
            <h2 className="text-primary fw-bold mb-3">MechGo</h2>
            <h4 className="mb-4">Login Panel</h4>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Email"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Password"
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-success w-100"
              >
                Login
              </button>
            </form>

            <p className="mt-3 text-center">
              Don’t have an account?{" "}
              <a
                href="/Register"
                className="text-decoration-none text-primary fw-semibold"
              >
                Register
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
