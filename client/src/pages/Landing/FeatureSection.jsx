// components/FeatureSection.js
import React from "react";
import { FcBusiness, FcBusinessman, FcLibrary } from "react-icons/fc";

function FeatureSection() {
  return (
    <section id="feature" className="section feature-section feature-style-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xxl-5 col-xl-8 col-lg-7 col-md-8">
            <div className="section-title text-center mb-60">
              <h3
                className="mb-15 wow fadeInUp  text-dark"
                data-wow-delay=".2s"
              >
                Our Awesome Features
              </h3>
              <p className="text-dark">
                At The Spot Campus, we empower your career journey with
                personalized guidance and exclusive opportunities from top
                recruiters. Explore our innovative platform designed to match
                your skills with the perfect job.
              </p>
            </div>
          </div>
        </div>

        <div className="row">
          {/* Repeat this block for each feature */}
          <div className="col-lg-4 col-md-6">
            <div className="single-feature wow fadeInUp" data-wow-delay=".2s">
              <div className="icon">
                <FcLibrary style={{ fontSize: "100px" }} />
              </div>
              <div className="content">
                <h5 className=" text-dark">For Universities and Colleges</h5>
                <p className="text-dark">
                  Efficiently manage and track placement records, ensuring a
                  smooth process for both administrators and students.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="single-feature wow fadeInUp" data-wow-delay=".2s">
              <div className="icon">
                <FcBusinessman style={{ fontSize: "100px" }} />
              </div>
              <div className="content">
                <h5 className=" text-dark">For Students</h5>
                <p className="text-dark">
                  Explore a diverse range of companies, understand their
                  placement processes, and secure top internships to kickstart
                  your career.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="single-feature wow fadeInUp" data-wow-delay=".2s">
              <div className="icon">
                <FcBusiness style={{ fontSize: "100px" }} />
              </div>
              <div className="content">
                <h5 className=" text-dark">For Companies</h5>
                <p className="text-dark">
                  Connect with a pool of talented students and streamline your
                  recruitment process through our platform
                </p>
              </div>
            </div>
          </div>
          {/* End of feature block */}
        </div>
      </div>
    </section>
  );
}

export default FeatureSection;
