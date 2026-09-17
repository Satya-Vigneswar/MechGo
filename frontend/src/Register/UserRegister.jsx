// export default function UserRegister(){
//     return(
//         <div>
//             <h1>User Register</h1>
//         </div>
//     )

// }

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.jsx";

const API_BASE = process.env.REACT_APP_API_BASE;
// const API_BASE = "http://127.0.0.1:8000";

export default function UserRegister() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
  });
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // clear previous errors

    try {
      const response = await axios.post(
        `${API_BASE}/Register/register/user/`,
        form,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      console.log("SUCCESS RESPONSE ", response.data);

      alert("User registered successfully!");
      navigate("/login");
    } catch (err) {
      console.error("AXIOS ERROR ", err);
      console.error("RESPONSE ", err.response);
      console.error("DATA ", err.response?.data);

      if (err.response?.data) {
        const data = err.response.data;

        // backend returns plain string
        if (typeof data === "string") {
          setError(data);
          return;
        }

        // backend returns { error: "message" }
        if (data.error) {
          setError(data.error);
          return;
        }

        // backend returns field-wise validation errors
        const errorMessage =
          data.non_field_errors?.[0] ||
          data.username?.[0] ||
          data.email?.[0] ||
          data.password?.[0] ||
          data.confirm_password?.[0] ||
          data.detail ||
          "Registration failed";

        setError(errorMessage);
      } else {
        setError("Server not responding. Try again later.");
      }
    }
  };

  return (
    <div className="container py-6">
      <div className="row align-items-center">
        {/* Left Side - Image */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <img
            src="/images/myuserregister.png"
            className="img-fluid rounded shadow"
            alt="User Register"
            style={{ maxHeight: "450px", objectFit: "cover" }}
          />
        </div>
        {/* Right Side - Form */}
        <div className="col-md-6">
          <div className="card shadow p-4 border-0">
            <h2 className="text-primary mb-3 fw-bold">User Register</h2>
            <h4 className="mb-4">Register as User</h4>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  name="username"
                  className="form-control"
                  placeholder="Full Name"
                  onChange={handleChange}
                  required
                />
              </div>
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
              <div className="mb-3">
                <input
                  type="password"
                  name="confirm_password"
                  className="form-control"
                  placeholder="Confirm Password"
                  onChange={handleChange}
                  required
                />
              </div>
              {/* {error && <p style={{ color: "red" }}>{error}</p>} */}
              {error && (
                <p style={{ color: "red", fontSize: "14px" }}>{error}</p>
              )}

              <button type="submit" className="btn btn-danger w-100">
                Register
              </button>
            </form>
            <p className="mt-3 text-center">
              Already have an account?{" "}
              <a
                href="/Login"
                className="text-decoration-none text-primary fw-semibold"
              >
                Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
