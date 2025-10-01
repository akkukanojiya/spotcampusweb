// components/AboutSection.js
import React from "react";
import aboutImg from "../../assets/images/about-img.svg";

function AboutSection() {
  return (
    <section id="about" className="about-section about-style-4">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-5 col-lg-6">
            <div className="about-content-wrapper">
              <div className="section-title mb-30">
                <h3
                  className="mb-25 wow fadeInUp text-dark"
                  data-wow-delay=".2s"
                >
                  Our Mission
                </h3>
                <p
                  className="wow fadeInUp text-dark"
                  style={{ textAlign: "justify" }}
                  data-wow-delay=".3s"
                >
                  Our mission at The Spot Campus is to revolutionize career
                  placement by seamlessly connecting students and graduates with
                  employers through innovative technology and personalized
                  support. We are dedicated to empowering individuals to achieve
                  their professional aspirations, fostering a dynamic platform
                  where talent meets opportunity, and shaping the future of
                  work.
                </p>
              </div>
              <a
                href="#0"
                className="button button-md radius-10 wow fadeInUp"
                data-wow-delay=".5s"
              >
                Learn More
              </a>
            </div>
          </div>
          <div className="col-xl-7 col-lg-6">
            <div
              className="about-image text-lg-right wow fadeInUp"
              data-wow-delay=".5s"
            >
              <img src={aboutImg} alt="about" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
