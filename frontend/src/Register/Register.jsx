import { Routes, Route, NavLink, useLocation } from "react-router-dom";
import MechRegister from "./MechRegitser"; // Keeping your filename typo 'MechRegitser'
import UserRegister from "./UserRegister";

export default function Register() {
    const location = useLocation();
    const isRoot =
        location.pathname === "/Register" ||
        location.pathname === "/Register/";

    return (
        <div className="min-vh-100 bg-light d-flex flex-column">
            {/* Header */}
            <nav className="navbar navbar-light bg-white shadow-sm mb-4">
                <div className="container">
                    <a className="navbar-brand fw-bold text-primary" href="/">
                        <i className="bi bi-wrench-adjustable me-2"></i>
                        MechGo
                    </a>
                    <a
                        href="/Login"
                        className="btn btn-outline-primary btn-sm rounded-pill px-3"
                    >
                        Login
                    </a>
                </div>
            </nav>

            <div className="container flex-grow-1 d-flex flex-column">
                {/* Role Selection Screen */}
                {isRoot && (
                    <>
                        <div className="row justify-content-center align-items-center flex-grow-1">
                            <div className="col-12 text-center mb-5">
                                <h2 className="fw-bold text-dark">Join MechGo</h2>
                                <p className="text-muted">
                                    Select your account type to get started
                                </p>
                            </div>

                            <div className="col-md-5 col-lg-4 mb-4">
                                <NavLink
                                    to="/Register/user"
                                    className="text-decoration-none"
                                >
                                    <div className="card h-100 border-0 shadow-sm p-5 rounded-4 text-center bg-white">
                                        <div className="mb-3 text-primary">
                                            <i
                                                className="bi bi-person-circle"
                                                style={{ fontSize: "4rem" }}
                                            ></i>
                                        </div>
                                        <h4 className="fw-bold text-dark">User</h4>
                                        <p className="text-muted small">
                                            I need vehicle assistance
                                        </p>
                                        <span className="btn btn-outline-primary rounded-pill px-4 mt-3">
                                            Register User
                                        </span>
                                    </div>
                                </NavLink>
                            </div>
                            
                            <div className="col-md-5 col-lg-4 mb-4">
                                <NavLink
                                    to="/Register/mechregister"
                                    className="text-decoration-none"
                                >
                                    <div className="card h-100 border-0 shadow-sm p-5 rounded-4 text-center bg-white">
                                        <div className="mb-3 text-danger">
                                            <i
                                                className="bi bi-tools"
                                                style={{ fontSize: "4rem" }}
                                            ></i>
                                        </div>
                                        <h4 className="fw-bold text-dark">I am a Mechanic</h4>
                                        <p className="text-muted small">
                                            I Want to offer services
                                        </p>
                                        <span className="btn btn-outline-danger rounded-pill px-4 mt-3">
                                            Register Mechanic
                                        </span>
                                    </div>
                                </NavLink>
                            </div>
                            

                       {/*     <div className="col-md-5 col-lg-4 mb-4">
                                <NavLink
                                    to="/Register/mechregister"
                                    className="text-decoration-none"
                                >
                                    <div className="card h-100 border-0 shadow-sm p-5 rounded-4 text-center bg-white">
                                        <div className="mb-3 text-danger">
                                            <i
                                                className="bi bi-tools"
                                                style={{ fontSize: "4rem" }}
                                            ></i>
                                        </div>
                                        <h4 className="fw-bold text-dark">
                                            I am a Mechanic
                                        </h4>
                                        <p className="text-muted small">
                                            I want to offer services
                                        </p>
                                        <span className="btn btn-outline-danger rounded-pill px-4 mt-3">
                                            Register Mechanic
                                        </span>
                                    </div>
                                </NavLink>
                            </div>*/}
                        </div>

                        <div className="text-center pb-5">
                            <a href="/" className="text-decoration-none text-muted">
                                <i className="bi bi-arrow-left me-1"></i>
                                Back to Home
                            </a>
                        </div>
                    </>
                )}

                {/* Nested Routes */}
                {!isRoot && (
                    <main className="row justify-content-center">
                        <div className="col-12">
                            {location.pathname === "/Register/user" && (
                                <UserRegister />
                            )}
                            {location.pathname === "/Register/mechregister" && (
                                <MechRegister />
                            )}
                        </div>
                    </main>
                )}
            </div>
        </div>
    );
}
