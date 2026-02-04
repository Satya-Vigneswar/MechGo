import { Routes, Route, NavLink, useLocation, useNavigate } from "react-router-dom";
import MechRegister from "./MechRegitser";
import UserRegister from "./UserRegister";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Register() {
    const location = useLocation();
    const navigate = useNavigate();
    
    const isRoot =
        location.pathname === "/Register" ||
        location.pathname === "/Register/";

    const styles = `
        :root {
            --primary-blue: #007BFF;
            --dark-blue: #0056b3;
            --light-blue: #e7f1ff;
            --white: #ffffff;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        html, body {
            height: 100%;
        }

        body {
            background: linear-gradient(135deg, var(--primary-blue) 0%, var(--dark-blue) 100%);
            min-height: 100vh;
        }

        /* Header/Navbar */
        .navbar-custom {
            background-color: var(--white) !important;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            padding: 15px 0;
        }

        .navbar-brand-mechgo {
            color: var(--primary-blue) !important;
            font-weight: 800;
            cursor: pointer;
            font-size: 1.3rem;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .navbar-brand-mechgo:hover {
            color: var(--dark-blue) !important;
        }

        .btn-header-login {
            background-color: var(--primary-blue);
            color: var(--white);
            border: none;
            border-radius: 20px;
            padding: 8px 22px;
            font-weight: 600;
            transition: all 0.3s ease;
            cursor: pointer;
        }

        .btn-header-login:hover {
            background-color: var(--dark-blue);
            color: var(--white);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
        }

        /* Main wrapper */
        .register-main-wrapper {
            min-height: 100vh;
            background: linear-gradient(135deg, var(--primary-blue) 0%, var(--dark-blue) 100%);
            display: flex;
            flex-direction: column;
        }

        .register-content-wrapper {
            flex-grow: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 80px 20px 40px 20px;
        }

        /* Role Selection Section */
        .role-selection-section {
            text-align: center;
            margin-bottom: 60px;
            width: 100%;
            animation: slideUp 0.6s ease;
        }

        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .role-selection-title {
            font-size: 2.8rem;
            font-weight: 800;
            color: var(--white);
            margin-bottom: 15px;
            text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        .role-selection-subtitle {
            font-size: 1.15rem;
            color: rgba(255, 255, 255, 0.95);
            font-weight: 500;
        }

        /* Role Cards Container */
        .role-cards-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            width: 100%;
            max-width: 700px;
            margin: 0 auto 60px;
        }

        /* Role Cards */
        .role-card-item {
            text-decoration: none;
            transition: all 0.3s ease;
        }

        .role-card {
            background-color: var(--white);
            border-radius: 20px;
            padding: 50px 35px;
            text-align: center;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.25);
            transition: all 0.3s ease;
            border: 3px solid transparent;
            min-height: 380px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }

        .role-card:hover {
            transform: translateY(-15px);
            box-shadow: 0 20px 55px rgba(0, 0, 0, 0.35);
            border-color: var(--primary-blue);
        }

        .role-card i {
            font-size: 4.5rem;
            margin-bottom: 25px;
            display: block;
            transition: all 0.3s ease;
        }

        .role-card:hover i {
            transform: scale(1.15);
        }

        .role-card h4 {
            font-weight: 700;
            color: var(--dark-blue);
            margin-bottom: 15px;
            font-size: 1.6rem;
            margin: 0 0 15px 0;
        }

        .role-card p {
            color: #666;
            margin: 0 0 25px 0;
            font-size: 0.98rem;
            line-height: 1.6;
        }

        .role-card-button {
            border: none;
            border-radius: 25px;
            padding: 12px 35px;
            font-weight: 600;
            font-size: 0.98rem;
            cursor: pointer;
            transition: all 0.3s ease;
            margin: 0;
        }

        .role-card-button:hover {
            transform: scale(1.08);
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
        }

        /* Footer */
        .register-footer-section {
            text-align: center;
            width: 100%;
            padding: 20px;
        }

        .back-home-link {
            color: rgba(255, 255, 255, 0.85);
            text-decoration: none;
            font-size: 0.98rem;
            transition: all 0.3s ease;
            cursor: pointer;
            font-weight: 500;
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }

        .back-home-link:hover {
            color: var(--white);
            transform: translateX(-5px);
        }

        /* Nested routes container */
        .nested-form-wrapper {
            animation: slideUp 0.6s ease;
            width: 100%;
        }

        /* Responsive */
        @media (max-width: 768px) {
            .role-selection-title {
                font-size: 2.2rem;
            }

            .role-selection-subtitle {
                font-size: 1rem;
            }

            .role-cards-grid {
                grid-template-columns: 1fr;
                gap: 25px;
                margin-bottom: 40px;
            }

            .role-card {
                padding: 40px 25px;
                min-height: 350px;
            }

            .role-card i {
                font-size: 3.8rem;
            }

            .register-content-wrapper {
                padding: 60px 15px 30px 15px;
            }

            .role-selection-section {
                margin-bottom: 40px;
            }
        }

        @media (max-width: 480px) {
            .role-selection-title {
                font-size: 1.8rem;
            }

            .role-selection-subtitle {
                font-size: 0.95rem;
            }

            .role-cards-grid {
                gap: 20px;
            }

            .role-card {
                padding: 30px 20px;
                min-height: 320px;
                border-radius: 15px;
            }

            .role-card i {
                font-size: 3.2rem;
                margin-bottom: 15px;
            }

            .role-card h4 {
                font-size: 1.3rem;
            }

            .role-card p {
                font-size: 0.9rem;
            }

            .register-content-wrapper {
                padding: 50px 10px 25px 10px;
            }

            .role-card-button {
                padding: 10px 25px;
                font-size: 0.9rem;
            }
        }
    `;

    return (
        <>
            <style>{styles}</style>
            <div className="register-main-wrapper">
                {/* Header */}
                <nav className="navbar navbar-light bg-white shadow-sm mb-0 navbar-custom">
                    <div className="container-fluid px-4">
                        <a 
                            className="navbar-brand fw-bold text-primary navbar-brand-mechgo"
                            onClick={() => navigate('/')}
                            style={{ cursor: 'pointer' }}
                        >
                            <i className="bi bi-wrench-adjustable"></i>
                            MechGo
                        </a>
                        <button
                            onClick={() => navigate('/login')}
                            className="btn btn-outline-primary btn-sm rounded-pill px-3 btn-header-login"
                        >
                            Login
                        </button>
                    </div>
                </nav>

                <div className="container-fluid flex-grow-1 d-flex flex-column register-content-wrapper">
                    {/* Role Selection Screen */}
                    {isRoot && (
                        <>
                            <div className="role-selection-section">
                                <h2 className="role-selection-title">Join MechGo</h2>
                                <p className="role-selection-subtitle">
                                    Select your account type to get started
                                </p>
                            </div>

                            <div className="role-cards-grid">
                                <div className="role-card-item">
                                    <NavLink
                                        to="/Register/user"
                                        className="text-decoration-none"
                                    >
                                        <div className="card h-100 border-0 role-card">
                                            <div className="mb-3 text-primary">
                                                <i
                                                    className="bi bi-person-circle"
                                                    style={{ color: "var(--primary-blue)" }}
                                                ></i>
                                            </div>
                                            <h4 className="fw-bold text-dark">User</h4>
                                            <p className="text-muted small">
                                                I need vehicle assistance
                                            </p>
                                            <span className="btn btn-outline-primary rounded-pill px-4 role-card-button">
                                                Register User
                                            </span>
                                        </div>
                                    </NavLink>
                                </div>

                                <div className="role-card-item">
                                    <NavLink
                                        to="/Register/mechregister"
                                        className="text-decoration-none"
                                    >
                                        <div className="card h-100 border-0 role-card">
                                            <div className="mb-3" style={{ color: "#dc3545" }}>
                                                <i
                                                    className="bi bi-tools"
                                                    style={{ fontSize: "4.5rem" }}
                                                ></i>
                                            </div>
                                            <h4 className="fw-bold text-dark">I am a Mechanic</h4>
                                            <p className="text-muted small">
                                                I Want to offer services
                                            </p>
                                            <span className="btn btn-outline-danger rounded-pill px-4 role-card-button">
                                                Register Mechanic
                                            </span>
                                        </div>
                                    </NavLink>
                                </div>
                            </div>

                            <div className="register-footer-section">
                                <a 
                                    onClick={() => navigate('/')}
                                    className="back-home-link"
                                >
                                    <i className="bi bi-arrow-left"></i>
                                    Back to Home
                                </a>
                            </div>
                        </>
                    )}

                    {/* Nested Routes */}
                    {!isRoot && (
                        <main className="nested-form-wrapper">
                            <div className="row justify-content-center">
                                <div className="col-12">
                                    {location.pathname === "/Register/user" && (
                                        <UserRegister />
                                    )}
                                    {location.pathname === "/Register/mechregister" && (
                                        <MechRegister />
                                    )}
                                </div>
                            </div>
                        </main>
                    )}
                </div>
            </div>
        </>
    );
}