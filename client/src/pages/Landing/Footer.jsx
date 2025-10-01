// components/Footer.js
import React from "react";
import logo from "../../assets/images/logo1.svg";

function Footer() {
  return (
    <footer className="footer footer-style-4">
      <div className="container">
        <div className="widget-wrapper">
          <div className="row">
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="footer-widget wow fadeInUp" data-wow-delay=".2s">
                <div className="logo">
                  <a href="#home">
                    <img src={logo} width="200" height="90" alt="logo" />
                  </a>
                </div>
                {/* <p className="desc">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Facilisis nulla placerat amet amet congue.
                </p> */}
              </div>
            </div>
            {/* More footer columns here */}
            <div className="col-xl-2 offset-xl-1 col-lg-2 col-md-6 col-sm-6">
              <div className="footer-widget wow fadeInUp" data-wow-delay=".3s">
                <ul className="links">
                  <li>
                    <a href="#home">Home</a>
                  </li>
                  <li>
                    <a href="#about">About</a>
                  </li>
                  <li>
                    <a href="#feature">Feature</a>
                  </li>
                  <li>
                    <a href="#pricing">Pricing</a>
                  </li>
                  <li>
                    <a href="#testimonials">Testimonial</a>
                  </li>
                  <li>
                    <a href="#contact">Contact</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6">
              <div className="footer-widget wow fadeInUp" data-wow-delay=".4s">
                <p className="desc text-dark">
                  Unlock Your Future at The Spot Campus: Where Opportunities
                  Meet Ambition.
                </p>
                <ul className="socials">
                  <li>
                    <a
                      href="https://www.facebook.com/people/Tech-Creature-Solution/100086777220578/"
                      target="_abc"
                    >
                      <i className="lni lni-facebook-filled"></i>
                    </a>
                  </li>
                  <li>
                    <a href="#0">
                      <i className="lni lni-twitter-filled"></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Ftechcreaturesolution%2F&is_from_rle"
                      target="_abc"
                    >
                      <i className="lni lni-instagram-filled"></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://in.linkedin.com/company/tech-creature-solution"
                      target="_abc"
                    >
                      <i className="lni lni-linkedin-original"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-lg-3 col-md-6">
              <div className="footer-widget wow fadeInUp" data-wow-delay=".5s">
                <ul className="download-app">
                  <li>
                    <a href="#0">
                      <span className="icon">
                        <i className="lni lni-apple"></i>
                      </span>
                      <span className="text">
                        Download on the <b>App Store</b>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="#0">
                      <span className="icon">
                        <i className="lni lni-play-store"></i>
                      </span>
                      <span className="text">
                        GET IT ON <b>Play Store</b>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="copyright-wrapper wow fadeInUp" data-wow-delay=".2s">
          <p className="text-dark">
            Design and Developed by&nbsp;
            <a
              href="https://www.techcreaturesolution.com/"
              rel="nofollow"
              target="_blank"
            >
              Tech Creature Solution
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
