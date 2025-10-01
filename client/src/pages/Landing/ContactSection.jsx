// components/ContactSection.js
import React from "react";

function ContactSection() {
  return (
    <section id="contact" className="contact-section contact-style-3">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xxl-5 col-xl-5 col-lg-7 col-md-10">
            <div className="section-title text-center mb-50">
              <h3 className="mb-15  text-dark">Get in touch</h3>
              {/* <p className="text-dark">
                Stop wasting time and money designing and managing a website
                that doesn't get results. Happiness guaranteed!
              </p> */}
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-8">
            <div className="contact-form-wrapper">
              <form action="" method="POST">
                <div className="row text-dark">
                  <div className="col-md-6">
                    <div className="single-input">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-input text-dark"
                        placeholder="Name"
                      />
                      <i className="lni lni-user"></i>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="single-input">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-input text-dark"
                        placeholder="Email"
                      />
                      <i className="lni lni-envelope"></i>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="single-input">
                      <input
                        type="text"
                        id="number"
                        name="number"
                        className="form-input text-dark"
                        placeholder="Number"
                      />
                      <i className="lni lni-phone"></i>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="single-input">
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        className="form-input text-dark"
                        placeholder="Subject"
                      />
                      <i className="lni lni-text-format"></i>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="single-input">
                      <textarea
                        name="message"
                        id="message"
                        className=""
                        placeholder="Message"
                        rows="13"
                      ></textarea>
                      <i className="lni lni-comments-alt"></i>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="form-button">
                      <a className="button button-sm radius-50" href="/#home">
                        Submit
                      </a>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="left-wrapper">
              <div className="row">
                <div className="col-lg-12 col-md-6">
                  <div className="single-item">
                    <div className="icon">
                      <i className="lni lni-phone" />
                    </div>
                    <div className="text">
                      <p className="text-dark">Call to ask any question</p>
                      <p className="text-dark">+91 93277 48151</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-12 col-md-6">
                  <div className="single-item">
                    <div className="icon">
                      <i className="lni lni-envelope" />
                    </div>
                    <div className="text">
                      <p className="text-dark">info</p>
                      <p className="text-dark">@techcreaturesolution.com</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-12 col-md-6">
                  <div className="single-item">
                    <div className="icon">
                      <i className="lni lni-map-marker" />
                    </div>
                    <div className="text">
                      <p className="text-dark">
                        323, Baronet Complex, Nr. Sabaramati Metro Station,
                        Ahmadabad, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
