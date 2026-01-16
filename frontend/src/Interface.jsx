import { useNavigate } from "react-router-dom";

export default function Interface(){
    const navigate = useNavigate();
    
    return(
    <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center bg-light" 
         style={{ background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)" }}>
        
        <div className="text-center mb-5">
            <h1 className="display-3 fw-bold text-primary mb-3">
                <i className="bi bi-wrench-adjustable-circle-fill me-2"></i>MechGo
            </h1>
            <p className="lead text-muted mb-4" style={{ maxWidth: "600px" }}>
                Fast, reliable vehicle breakdown assistance. Connect with nearby mechanics instantly.
            </p>
            
            <div className="d-flex gap-3 justify-content-center">
                <button 
                    onClick={()=>navigate("/Register")} 
                    className="btn btn-primary btn-lg px-5 rounded-pill shadow-sm fw-bold"
                >
                    Get Started <i className="bi bi-arrow-right ms-2"></i>
                </button>
                <button 
                    onClick={()=>navigate("/Login")} 
                    className="btn btn-outline-dark btn-lg px-5 rounded-pill shadow-sm fw-bold" >
                    Sign In
                </button>
            </div>
        </div>
    </div>
    )
}