// components/PricingSection.js
import React from "react";

function PricingSection() {
  return (
    <section id="pricing" className="pricing-section pricing-style-4 bg-light">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-4 col-lg-6">
            <div className="section-title mb-60">
              <h3 className="mb-15 wow fadeInUp text-dark" data-wow-delay=".2s">
                Pricing Plan
              </h3>
              <p
                className="wow fadeInUp text-dark"
                style={{ textAlign: "justify" }}
                data-wow-delay=".4s"
              >
                At The Spot Campus, we offer flexible pricing plans tailored to
                meet the diverse needs of educational institutions and
                recruiters. Whether you're a small college or a multinational
                corporation, our plans provide access to comprehensive
                recruitment tools, robust analytics, and dedicated support to
                optimize your hiring process effectively. Choose the plan that
                suits your organizational goals and elevate your recruitment
                efforts with confidence.
              </p>
            </div>
          </div>
          <div className="col-xl-4 col-lg-6">
            <div
              className="pricing-active-wrapper wow fadeInUp"
              data-wow-delay=".4s"
            >
              <div className="pricing-active">
                {/* Repeat this block for each pricing plan */}
                <div className="single-pricing-wrapper">
                  <div className="single-pricing">
                    <h4 className=" text-dark">Standard Plan</h4>
                    <h3>₹249/-</h3> <h6>6 Month</h6>
                    <ul className="text-dark">
                      <li>✓ All features in the Premium Plan</li>
                      <li>✓ User-Friendly Registration and Profile Creation</li>
                      <li>✓ Job Search and Filters</li>
                      <li>✓ Application Tracking</li>
                      <li>✓ Job Alerts</li>
                    </ul>
                    <a href="#0" className="button radius-30">
                      Get Started
                    </a>
                  </div>
                </div>
                {/* End of pricing plan block */}
              </div>
            </div>
          </div>
          <div className="col-xl-4 col-lg-6">
            <div
              className="pricing-active-wrapper wow fadeInUp"
              data-wow-delay=".4s"
            >
              <div className="pricing-active">
                {/* Repeat this block for each pricing plan */}
                <div className="single-pricing-wrapper">
                  <div className="single-pricing">
                    <h4 className=" text-dark">Premium Plan</h4>
                    <h3>₹399/-</h3>
                    <h6>1 Year</h6>
                    <ul className="text-dark">
                      <li>✓ All features in the Premium Plan</li>
                      <li>✓ User-Friendly Registration and Profile Creation</li>
                      <li>✓ Job Search and Filters</li>
                      <li>✓ Application Tracking</li>
                      <li>✓ Job Alerts</li>
                    </ul>
                    <a href="#0" className="button radius-30">
                      Get Started
                    </a>
                  </div>
                </div>
                {/* End of pricing plan block */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
