import React from "react";
import Navbar from "../components/Navbar";

const Home = () => {
  const isLoggedIn = localStorage.getItem("token");
  return (
    <>
      <Navbar />

      {/* ===== IMAGE SLIDER ===== */}
      <div id="cityCarousel" className="carousel slide" data-bs-ride="carousel">

        <div className="carousel-inner">

          {[
            "https://images.unsplash.com/photo-1561114601-5c8f97072146?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            "https://img-cdn.publive.online/filters:format(webp)/english-betterindia/media/post_attachments/uploads/2017/05/we-mean-to-clean-1-500x500.jpg",
            "https://images.unsplash.com/photo-1494526585095-c41746248156",
            "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df",
            "https://images.unsplash.com/photo-1751139545076-5048c46b955f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          ].map((img, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? "active" : ""}`}
            >
              <img
                src={img}
                className="d-block  w-100 slider-img"
                alt="City Slide"
                
              />
            </div>
          ))}

        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#cityCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#cityCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>

      {/* ===== HERO SECTION ===== */}
    <section className="text-center py-5 bg-gradient text-yellow hero-section">
  <div className="container">
    <h1 className="fw-bold display-4">
      Smart City Complaint Management
    </h1>

    <p className="lead mt-3">
      Raise civic issues, track complaints & contribute to city improvement.
    </p>

    {/* Buttons only if NOT logged in */}
   {!isLoggedIn ? (
  <div className="mt-4">
    <a href="/register" className="btn btn-warning btn-lg me-3 px-4">
      Get Started
    </a>

    <a href="/login" className="btn btn-outline-dark btn-lg px-4">
      Login
    </a>
  </div>
) : (
  <div className="mt-4">
    <a href="/user-dashboard" className="btn btn-success btn-lg px-4">
      Go to Dashboard
    </a>
  </div>
)}

  </div>
</section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-4">
              <div className="card shadow-sm p-4 border-0 h-100">
                <h4>Raise Complaint</h4>
                <p>Report issues related to roads, water, electricity & sanitation easily.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm p-4 border-0 h-100">
                <h4>Track Status</h4>
                <p>Monitor your complaint progress from submission to resolution.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm p-4 border-0 h-100">
                <h4>Transparency</h4>
                <p>View complaint statistics for better governance transparency.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-4">
              <h2 className="fw-bold">12,000+</h2>
              <p>Total Complaints</p>
            </div>

            <div className="col-md-4">
              <h2 className="fw-bold text-success">8,500+</h2>
              <p>Resolved</p>
            </div>

            <div className="col-md-4">
              <h2 className="fw-bold text-warning">3,500+</h2>
              <p>Pending</p>
            </div>

          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-secondary text-white text-center py-3">
        © 2026 CityCare | Smart Governance Platform
      </footer>

      {/* ===== CUSTOM CSS ===== */}
      <style>{`
        .slider-img {
          height: 500px;
          object-fit: cover;
        }

        .hero-section {
          background: linear-gradient(135deg,#0f2027,#203a43,#2c5364);
          // background: linear-gradient(135deg, #ffd000, #80ebfe);
        }
      `}</style>
    </>
  );
};

export default Home;