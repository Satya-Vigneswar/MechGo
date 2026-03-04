import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, 
  Clock, 
  Wrench, 
  MessageCircle, 
  Shield, 
  Phone,
  Car 
} from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Interface = () => {
  const navigate = useNavigate();

  const styles = `
    :root {
      --primary-blue: #007BFF;
      --dark-blue: #0056b3;
      --light-blue: #e7f1ff;
      --white: #ffffff;
      --light-gray: #f8f9fa;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      background-color: var(--primary-blue);
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      color: var(--white);
    }

    /* Header Styles */
    .navbar-custom {
      background-color: var(--white) !important;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      position: fixed;
      width: 100%;
      top: 0;
      z-index: 1000;
    }

    .navbar-custom .navbar-brand {
      font-size: 1.5rem;
      font-weight: bold;
      color: var(--primary-blue) !important;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
    }

    .navbar-custom .nav-link {
      color: #333 !important;
      font-weight: 500;
      margin: 0 10px;
      transition: color 0.3s ease;
      cursor: pointer;
    }

    .navbar-custom .nav-link:hover {
      color: var(--primary-blue) !important;
    }

    .logo-icon {
      width: 40px;
      height: 40px;
      background-color: #e7f1ff;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--primary-blue);
    }

    /* Hero Section */
    .hero-section {
      background: linear-gradient(135deg, var(--white) 0%, #f0f4ff 100%);
      color: var(--dark-blue);
      padding: 120px 0 60px;
      margin-top: 70px;
      position: relative;
      overflow: hidden;
    }

    .hero-section::before {
      content: '';
      position: absolute;
      top: -50%;
      right: -20%;
      width: 400px;
      height: 400px;
      background-color: rgba(0, 123, 255, 0.05);
      border-radius: 50%;
    }

    .hero-content {
      position: relative;
      z-index: 2;
      animation: slideUp 0.8s ease;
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

    .hero-title {
      font-size: 3.5rem;
      font-weight: 800;
      margin-bottom: 20px;
      line-height: 1.2;
    }

    .hero-subtitle {
      font-size: 1.2rem;
      margin-bottom: 30px;
      opacity: 0.95;
      line-height: 1.6;
    }

    .btn-primary-custom {
      background-color: var(--primary-blue);
      color: var(--white);
      border: none;
      padding: 12px 30px;
      font-weight: 600;
      border-radius: 8px;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(0, 123, 255, 0.3);
      cursor: pointer;
    }

    .btn-primary-custom:hover {
      background-color: var(--dark-blue);
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(0, 123, 255, 0.4);
      color: var(--white);
    }

    .btn-outline-light-custom {
      background-color: transparent;
      color: var(--primary-blue);
      border: 2px solid var(--primary-blue);
      padding: 10px 28px;
      font-weight: 600;
      border-radius: 8px;
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .btn-outline-light-custom:hover {
      background-color: var(--primary-blue);
      color: var(--white);
    }

    /* Stats Section */
    .stats-container {
      margin-top: 50px;
    }

    .stat-card {
      background-color: var(--white);
      padding: 25px;
      border-radius: 12px;
      text-align: center;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      animation: fadeIn 0.6s ease forwards;
      opacity: 0;
    }

    @keyframes fadeIn {
      to {
        opacity: 1;
      }
    }

    .stat-card:nth-child(1) { animation-delay: 0.1s; }
    .stat-card:nth-child(2) { animation-delay: 0.2s; }
    .stat-card:nth-child(3) { animation-delay: 0.3s; }
    .stat-card:nth-child(4) { animation-delay: 0.4s; }

    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .stat-value {
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--primary-blue);
      margin-bottom: 10px;
    }

    .stat-label {
      font-size: 0.95rem;
      color: #333;
      font-weight: 500;
    }

    /* Features Section */
    .features-section {
      background-color: var(--primary-blue);
      padding: 80px 0;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--white);
      margin-bottom: 15px;
      text-align: center;
    }

    .section-subtitle {
      color: rgba(255, 255, 255, 0.9);
      text-align: center;
      margin-bottom: 50px;
      font-size: 1.1rem;
    }

    .feature-card {
      background-color: var(--white);
      padding: 30px;
      border-radius: 12px;
      text-align: center;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
      transition: all 0.3s ease;
      border-top: 4px solid transparent;
      margin-bottom: 25px;
    }

    .feature-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
      border-top-color: var(--primary-blue);
    }

    .feature-icon {
      width: 60px;
      height: 60px;
      background-color: #e7f1ff;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 20px;
      font-size: 1.8rem;
      color: var(--primary-blue);
      transition: all 0.3s ease;
    }

    .feature-card:hover .feature-icon {
      background-color: var(--primary-blue);
      color: var(--white);
      transform: scale(1.1);
    }

    .feature-title {
      font-size: 1.3rem;
      font-weight: 700;
      color: var(--dark-blue);
      margin-bottom: 12px;
    }

    .feature-description {
      color: #666;
      font-size: 0.95rem;
      line-height: 1.6;
    }

    /* How It Works Section */
    .how-it-works-section {
      background-color: var(--white);
      padding: 80px 0;
    }

    .step-card {
      position: relative;
      padding: 40px 25px;
      text-align: center;
    }

    .step-number {
      font-size: 5rem;
      font-weight: 800;
      color: #e7f1ff;
      position: absolute;
      top: -10px;
      left: 50%;
      transform: translateX(-50%);
      line-height: 1;
    }

    .step-content {
      position: relative;
      z-index: 2;
      padding-top: 40px;
    }

    .step-title {
      font-size: 1.3rem;
      font-weight: 700;
      color: var(--primary-blue);
      margin-bottom: 15px;
    }

    .step-description {
      color: #666;
      font-size: 0.95rem;
      line-height: 1.6;
    }

    .step-divider {
      position: absolute;
      top: 50%;
      right: -15px;
      width: 30px;
      height: 2px;
      background-color: #ddd;
    }

    .step-divider:last-child {
      display: none;
    }

    /* CTA Section */
    .cta-section {
      background: linear-gradient(135deg, var(--primary-blue) 0%, var(--dark-blue) 100%);
      color: var(--white);
      padding: 80px 0;
    }

    .cta-title {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 20px;
      color: var(--white);
    }

    .cta-subtitle {
      font-size: 1.1rem;
      margin-bottom: 40px;
      opacity: 0.95;
      color: rgba(255, 255, 255, 0.9);
    }

    /* Footer */
    .footer-custom {
      background-color: var(--white);
      color: var(--primary-blue);
      padding: 50px 0 20px;
      border-top: 3px solid var(--primary-blue);
    }

    .footer-title {
      font-weight: 700;
      margin-bottom: 20px;
      color: var(--primary-blue);
    }

    .footer-link {
      color: #333;
      text-decoration: none;
      font-size: 0.95rem;
      transition: color 0.3s ease;
      display: block;
      margin-bottom: 10px;
      cursor: pointer;
    }

    .footer-link:hover {
      color: var(--primary-blue);
    }

    .footer-bottom {
      border-top: 1px solid #ddd;
      margin-top: 30px;
      padding-top: 30px;
      text-align: center;
      color: #666;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.2rem;
      }

      .section-title {
        font-size: 1.8rem;
      }

      .stat-card {
        margin-bottom: 15px;
      }

      .step-divider {
        display: none;
      }
    }
  `;

  return (
    <>
      <style>{styles}</style>
      <div style={{ backgroundColor: 'var(--primary-blue)', minHeight: '100vh' }}>
        {/* Navigation Bar */}
        <nav className="navbar navbar-expand-lg navbar-custom">
          <div className="container">
            <div 
              className="navbar-brand"
              onClick={() => navigate('/')}
            >
              <div className="bi bi-wrench-adjustable">
               {/*<Wrench size={20} color="var(--primary-blue)" />*/}
              </div>
              MechGO
            </div>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <a className="nav-link" href="#features">Features</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#how-it-works">How it Works</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#contact">Contact</a>
                </li>
              </ul>
              <div className="ms-3">
                <button 
                  className="btn btn-outline-secondary btn-sm me-2"
                  onClick={() => navigate('/login')}
                  style={{ color: 'var(--primary-blue)', borderColor: 'var(--primary-blue)' }}
                >
                  Sign In
                </button>
                <button 
                  className="btn btn-primary-custom btn-sm"
                  onClick={() => navigate('/Register')}
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-content">
              <div className="row">
                <div className="col-lg-10 mx-auto">
                  <h1 className="hero-title">
                    Stranded? Get Help <span style={{ color: 'var(--primary-blue)' }}>In Minutes</span>
                  </h1>
                  <p className="hero-subtitle">
                    Connect instantly with verified mechanics near you. Real-time tracking, 
                    live chat, and transparent pricing. Never feel helpless on the road again.
                  </p>
                  <div className="d-flex flex-wrap gap-3">
                    <button 
                      className="btn btn-primary-custom"
                      onClick={() => navigate('/Register/user')}
                    >
                      <MapPin size={18} style={{ marginRight: '8px' }} />
                      Request Assistance
                    </button>
                    <button 
                      className="btn btn-outline-light-custom"
                      onClick={() => navigate('/Register/mechregister')}
                    >
                      <Wrench size={18} style={{ marginRight: '8px' }} />
                      Join as Mechanic
                    </button>
                  </div>

                  {/* Stats Section */}
                  <div className="stats-container">
                    <div className="row g-4">
                      {[
                        { value: "1K+", label: "Rescues Completed" },
                        { value: "25+", label: "Verified Mechanics" },
                        { value: "< 30min", label: "Avg Response Time" },
                        { value: "4.1★", label: "User Rating" }
                      ].map((stat, i) => (
                        <div key={i} className="col-md-6 col-lg-3">
                          <div className="stat-card">
                            <div className="stat-value">{stat.value}</div>
                            <div className="stat-label">{stat.label}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="features-section">
          <div className="container">
            <h2 className="section-title">Why Choose MechGO?</h2>
            <p className="section-subtitle">
              The most reliable vehicle breakdown assistance platform with features designed for your peace of mind.
            </p>

            <div className="row g-4">
              {[
                {
                  icon: <MapPin size={28} color="var(--primary-blue)" />,
                  title: "Live Location Tracking",
                  description: "Share your exact GPS location and track your mechanic in real-time on an interactive map."
                },
                {
                  icon: <MessageCircle size={28} color="var(--primary-blue)" />,
                  title: "In-App Chat & Calls",
                  description: "Communicate directly with mechanics through secure in-app messaging and voice calls."
                },
                {
                  icon: <Shield size={28} color="var(--primary-blue)" />,
                  title: "Verified Mechanics",
                  description: "All mechanics undergo thorough background checks and skill verification before joining."
                },
                {
                  icon: <Clock size={28} color="var(--primary-blue)" />,
                  title: "Quick Response",
                  description: "Average response time under 15 minutes. Get help when you need it most."
                },
                {
                  icon: <Car size={28} color="var(--primary-blue)" />,
                  title: "Multiple Vehicle Types",
                  description: "Support for cars, motorcycles, trucks, and commercial vehicles."
                },
                {
                  icon: <Phone size={28} color="var(--primary-blue)" />,
                  title: "24/7 Support",
                  description: "Our customer support team is available around the clock for any emergency."
                }
              ].map((feature, i) => (
                <div key={i} className="col-md-6 col-lg-4">
                  <div className="feature-card">
                    <div className="feature-icon">
                      {feature.icon}
                    </div>
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="how-it-works-section">
          <div className="container">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">
              Getting help is as easy as 1-2-3. We've simplified the process so you can focus on staying safe.
            </p>

            <div className="row">
              {[
                {
                  step: "01",
                  title: "Request Help",
                  description: "Open the website, share your location, describe your vehicle issue, and submit a request."
                },
                {
                  step: "02",
                  title: "Get Matched",
                  description: "We instantly connect you with available mechanics nearby. you can Choose based on ratings and ETA."
                },
                {
                  step: "03",
                  title: "Get Back on Road",
                  description: "Track your mechanic in real-time, chat or call them, and get your vehicle fixed quickly."
                }
              ].map((item, i) => (
                <div key={i} className="col-md-4">
                  <div className="step-card">
                    <div className="step-number">{item.step}</div>
                    <div className="step-content">
                      <h3 className="step-title">{item.title}</h3>
                      <p className="step-description">{item.description}</p>
                    </div>
                    {i < 2 && <div className="step-divider"></div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <div className="row">
              <div className="col-lg-8 mx-auto text-center">
                <h2 className="cta-title">Ready to Hit the Road with Confidence?</h2>
                <p className="cta-subtitle">
                  Join thousands of drivers who trust MechGO for their emergency roadside assistance needs.
                </p>
                <div className="d-flex flex-wrap gap-3 justify-content-center">
                  <button 
                    className="btn btn-primary-custom"
                    onClick={() => navigate('/Register/user')}
                  >
                    Sign Up as Driver
                  </button>
                  <button 
                    className="btn btn-primary-custom"
                    onClick={() => navigate('/Register/mechregister')}
                  >
                    Register as Mechanic
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer id="contact" className="footer-custom">
          <div className="container">
            <div className="row mb-5">
              <div className="col-md-3">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                  <div className="bi bi-wrench-adjustable" style={{ backgroundColor: '#e7f1ff' }}>
                   {/* <Car size={20} color="var(--primary-blue)" />*/}
                  </div>
                  <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--primary-blue)' }}>MechGO</span>
                </div>
                <p style={{ color: '#666', fontSize: '0.95rem' }}>
                  Your trusted partner for emergency roadside assistance. Available 24/7, anywhere you go.
                </p>
              </div>

              <div className="col-md-3">
                <h5 className="footer-title">Quick Links</h5>
                <a href="#" className="footer-link">About Us</a>
                <a href="#" className="footer-link">Services</a>
                <a href="#" className="footer-link">Pricing</a>
                <a href="#" className="footer-link">FAQs</a>
              </div>

              <div className="col-md-3">
                <h5 className="footer-title">For Mechanics</h5>
                <a href="#" className="footer-link">Join Our Network</a>
                <a href="#" className="footer-link">Partner Benefits</a>
                <a href="#" className="footer-link">Requirements</a>
                <a href="#" className="footer-link">Support</a>
              </div>

              <div className="col-md-3">
                <h5 className="footer-title">Contact</h5>
                <p style={{ color: '#333', fontSize: '0.95rem', marginBottom: '10px' }}>
                  <strong>Emergency:</strong>112
                </p>
                <p style={{ color: '#333', fontSize: '0.95rem', marginBottom: '10px' }}>
                  <strong>Email:</strong>mechgoproject5@gmail.com
                </p>
               {/* <p style={{ color: '#333', fontSize: '0.95rem' }}>
                  <strong>Hours:</strong> Available 24/7
                </p>*/}
              </div>
            </div>

            <div className="footer-bottom">
              © 2026 MechGO Team. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Interface;