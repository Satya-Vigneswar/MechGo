// export default function MechRegister(){
//     return(
//         <div>
//             <h1>Mechanic Register</h1>
//         </div>
//     )

// }
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_BASE = process.env.REACT_APP_API_BASE;
// const API_BASE = "http://127.0.0.1:8000";

export default function MechRegister() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
  });
  const navigate = useNavigate();
  // const API_BASE = 'http://127.0.0.1:8000';
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/Register/register/mechanic/`, form);
      alert("Mechanic registered successfully!");
      navigate("/Login");
      // } catch (err) {
      //   alert(err.response?.data?.detail || "Registration failed");
      // }
    } catch (err) {
      if (err.response && err.response.data) {
        const data = err.response.data;
        const errorMessage =
          data.password?.[0] ||
          data.email?.[0] ||
          data.username?.[0] ||
          data.confirm_password?.[0] ||
          data.detail ||
          "Registration failed";
        setError(errorMessage);
      } else {
        setError("Something went wrong");
      }
    }
  };

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Left Side - Image */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <img
            src="/images/mymechregister.png"
            className="img-fluid rounded shadow"
            alt="Mechnic Register"
            style={{ maxHeight: "450px", objectFit: "cover" }}
          />
        </div>
        {/* Right Side - Form */}
        <div className="col-md-6">
          <div className="card shadow p-4 border-0">
            <h2 className="text-primary mb-3 fw-bold">Mechanic Register</h2>
            <h4 className="mb-4">Register as mechanic</h4>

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
