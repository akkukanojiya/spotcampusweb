import React from "react";
import "./Landing/assets/css/bootstrap-5.0.0-beta1.min.css";
import "./Landing/assets/css/LineIcons.2.0.css";
import "./Landing/assets/css/tiny-slider.css";
import "./Landing/assets/css/animate.css";
import "./Landing/assets/css/lindy-uikit.css";
import "./Landing/assets/js/bootstrap-5.0.0-beta1.min.js";
import "./Landing/assets/js/tiny-slider.js";
import "./Landing/assets/js/wow.min.js";
import "./Landing/assets/js/main.js";
import Header from "../pages/Landing/Header";
import FeatureSection from "../pages/Landing/FeatureSection";
import AboutSection from "../pages/Landing/AboutSection";
import PricingSection from "../pages/Landing/PricingSection";
import ContactSection from "../pages/Landing/ContactSection";
import ClientsLogoSection from "../pages/Landing/ClientsLogoSection";
import Testimonials from "../pages/Landing/Testimonials";
import Footer from "../pages/Landing/Footer";

const Landing = () => {
  return (
    <div className="App">
      <div className="preloader">
        <div className="loader">
          <div className="spinner">
            <div className="spinner-container">
              <div className="spinner-rotator">
                <div className="spinner-left">
                  <div className="spinner-circle"></div>
                </div>
                <div className="spinner-right">
                  <div className="spinner-circle"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Header />
      <AboutSection />
      <FeatureSection />
      <PricingSection />
      <Testimonials />
      {/* <ClientsLogoSection /> */}
      <ContactSection />
      <Footer />
      <a href="#" className="scroll-top">
        <i className="lni lni-chevron-up"></i>
      </a>
    </div>
  );
};

export default Landing;
