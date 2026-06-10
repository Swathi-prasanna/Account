import React from "react";
import "./AboutSection.css";
import logo from "../assets/logo.png";
import image9 from "../assets/image9.png";
import image10 from "../assets/image10.png";
import image15 from "../assets/image15.png";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaPlay,
} from "react-icons/fa";

function AboutSection() {
  return (
    <>
  <div className="hero-wrapper">
    <div className="topbar">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-lg-8">
            <div className="topbar-left">
              <span><FaMapMarkerAlt /> Jones Street, New York, USA</span>
              <span><FaEnvelope /> info@example.com</span>
              <span><FaPhoneAlt /> +70 264 566 579</span>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="topbar-social">
              <FaFacebookF />
              <FaLinkedinIn />
              <FaTwitter />
              <FaInstagram />
            </div>
          </div>

        </div>
      </div>
    </div>
    <div className="container">
      <nav className="navbar navbar-expand-lg custom-navbar">
        <a className="navbar-brand d-flex align-items-center" href="/">
          <div className="logo">
            <img src={logo} alt="logo" />
          </div>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav mx-auto">

            <li className="nav-item"><a className="nav-link active" href="/">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="/">About</a></li>
            <li className="nav-item"><a className="nav-link" href="/">Services</a></li>
            <li className="nav-item"><a className="nav-link" href="/">Pages</a></li>
            <li className="nav-item"><a className="nav-link" href="/">Blog</a></li>
            <li className="nav-item"><a className="nav-link" href="/">Contact</a></li>

          </ul>

          <button className="quote-btn">Get A Free Quote</button>
        </div>
      </nav>
    </div>
    <section className="about-banner-area">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-lg-6">
            <h1 className="about-page-title">About</h1>
          </div>

          <div className="col-lg-6 text-lg-end">
            <div className="about-breadcrumb-box">
              <a href="/">Home</a>
              <span> / </span>
              <strong>About</strong>
            </div>
          </div>

        </div>
      </div>
    </section>
    <section className="about-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="about-image-wrapper">

              <div className="shape-lines">
                <span></span><span></span><span></span><span></span>
              </div>

              <img src={image9} alt="Main Team" className="main-image" />

              <div className="small-image-box">
                <img src={image10} alt="Small Team" />
              </div>

            </div>
          </div>
          <div className="col-lg-6">

            <h6 className="about-subtitle">About Your Company</h6>

            <h2 className="about-title">
              We Execute Our Ideas <br />
              From The Start To Finish
            </h2>

            <p className="about-text">
              Solve Business Problems And Automate Workflows With Artificial Intelligence-Based Solutions.
              Unlock The Hidden Power Of The Data You Already Have And Enhance Creativity.
            </p>

            <ul className="about-list">
              <li><i className="bi bi-check-square-fill"></i>Development of Financial Models</li>
              <li><i className="bi bi-check-square-fill"></i>Nifty team is a diverse network of consultants</li>
              <li><i className="bi bi-check-square-fill"></i>Industry professionals with a global mindset</li>
            </ul>
            <a href="/" className="about-btn">Read More</a>
          </div>
        </div>
      </div>
    </section>
  </div>
  <section className="business-section">

      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <span className="business-subtitle">
              Business Process
            </span>
            <h2 className="business-title">
              Easy Way Build Success your Business Plan
            </h2>
            <p className="business-text">
              Solve Business Problems And Automate Workflows With
              Artificial Intelligence-Based Solutions. Unlock The
              Hidden Power Of The Data You Already Have.
            </p>
            <div className="progress-item">
              <div className="progress-top">
                <span>Productivity</span>
                <span>80%</span>
              </div>
              <div className="custom-progress">
                <div className="progress-bar-fill" style={{ width: "80%" }}></div>
              </div>
            </div>
            <div className="progress-item">
              <div className="progress-top">
                <span>Digital Marketing</span>
                <span>75%</span>
              </div>
              <div className="custom-progress">
                <div className="progress-bar-fill" style={{ width: "75%" }}></div>
              </div>
            </div>
            <div className="progress-item">
              <div className="progress-top">
                <span>Technology</span>
                <span>90%</span>
              </div>
              <div className="custom-progress">
                <div className="progress-bar-fill"></div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 text-center">
            <div className="business-image">
              <img src={image15} alt="Business" />
            </div>
          </div>

        </div>
        <div className="counter-box">
          <div className="row text-center">
            <div className="col-lg-4 col-md-4">
              <div className="counter-item">
                <i className="bi bi-people"></i>
                <h3>200+</h3>
                <p>Team Member</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-4">
              <div className="counter-item">
                <i className="bi bi-briefcase"></i>
                <h3>25K+</h3>
                <p>Complete Project</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-4">
              <div className="counter-item">
                <i className="bi bi-chat-dots"></i>
                <h3>18K+</h3>
                <p>Client Review</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section> 
</>
  );
}

export default AboutSection;