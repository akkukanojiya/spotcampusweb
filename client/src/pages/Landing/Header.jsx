// components/Header.js
import React from "react";
import logo from "../../assets/images/logo1.svg";
import heroImg from "../../assets/images/hero-img.svg";
import heroBg from "../../assets/images/hero-bg.svg";
function Header() {
  return (
    <section id="home" className="hero-section-wrapper-5">
      <header className="header header-6">
        <div className="navbar-area">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-12">
                <nav className="navbar navbar-expand-lg">
                  <a className="navbar-brand" href="/#home">
                    <img src={logo} alt="Logo" />
                  </a>
                  <button
                    className="navbar-toggler"
                    type="button"
                    data-toggle="collapse"
                    data-target="#navbarSupportedContent6"
                    aria-controls="navbarSupportedContent6"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                  >
                    <span className="toggler-icon"></span>
                    <span className="toggler-icon"></span>
                    <span className="toggler-icon"></span>
                  </button>

                  <div
                    className="collapse navbar-collapse sub-menu-bar"
                    id="navbarSupportedContent6"
                  >
                    <ul id="nav6" className="navbar-nav ms-auto">
                      <li className="nav-item">
                        <a className="page-scroll active" href="#home">
                          Home
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="page-scroll" href="#about">
                          About
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="page-scroll" href="#feature">
                          Feature
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="page-scroll" href="#pricing">
                          Pricing
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="page-scroll" href="#testimonials">
                          Testimonials
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="page-scroll" href="#contact">
                          Contact
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="d-flex">
                    <a className="button button-sm radius-50" href="/Login">
                      Login
                    </a>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div
        className="hero-section hero-style-5 img-bg"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="hero-content-wrapper">
                <h2
                  className="mb-30 wow fadeInUp  text-dark"
                  data-wow-delay=".2s"
                >
                  Welcome To The Spot Campus
                </h2>
                <p
                  className="mb-30 wow fadeInUp text-dark"
                  data-wow-delay=".4s"
                >
                  Unlock Your Future at The Spot Campus: Where Opportunities
                  Meet Ambition.
                </p>
                <a
                  href="#pricing"
                  className="button button-md radius-50 wow fadeInUp"
                  data-wow-delay=".6s"
                >
                  Get Started
                </a>
              </div>
            </div>
            <div className="col-lg-6 align-self-end">
              <div className="hero-image wow fadeInUp" data-wow-delay=".5s">
                <img src={heroImg} alt="hero" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Header;
