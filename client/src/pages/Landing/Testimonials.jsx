// components/FeatureSection.js
import React from "react";

function FeatureSection() {
  return (
    <section
      id="testimonials"
      className="section feature-section feature-style-5"
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xxl-5 col-xl-5 col-lg-7 col-md-8">
            <div className="section-title text-center mb-60">
              <h3
                className="mb-15 wow fadeInUp  text-dark"
                data-wow-delay=".2s"
              >
                Testimonials
              </h3>
              <p className="text-dark">
                We were able to connect with top talent from various colleges
                seamlessly. Spot Campus is a game-changer for our recruitment
                needs
              </p>
            </div>
          </div>
        </div>

        <div className="row">
          {/* Repeat this block for each feature */}
          <div className="col-lg-4 col-md-6">
            <div className="single-feature wow fadeInUp" data-wow-delay=".2s">
              <div className="content">
                <p className="text-dark">
                  Spot Campus has revolutionized how we manage placement
                  records. The platform is intuitive and has significantly
                  reduced the administrative burden on our staff.
                </p>
                <h5 className=" text-dark">
                  <br />- College
                </h5>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="single-feature wow fadeInUp" data-wow-delay=".2s">
              <div className="content">
                <p className="text-dark">
                  Thanks to Spot Campus, I secured my dream job after
                  graduation. The platform made it so easy to find and apply for
                  opportunities. Highly recommend it to all students!
                </p>
                <h5 className=" text-dark">
                  <br />- Student
                </h5>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="single-feature wow fadeInUp" data-wow-delay=".2s">
              <div className="content">
                <p className="text-dark">
                  Using Spot Campus, we've been able to connect with highly
                  qualified candidates from various universities. The platform
                  has streamlined our recruitment process.
                </p>
                <h5 className=" text-dark">
                  <br />- Company
                </h5>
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
