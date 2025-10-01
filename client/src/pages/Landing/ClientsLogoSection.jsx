// components/ClientsLogoSection.js
import React from "react";
import tch from "../../assets/images/logo1.svg";

function ClientsLogoSection() {
  return (
    <section className="section clients-logo-section pt-100 pb-100">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="client-logo wow fadeInUp" data-wow-delay=".2s">
              <img src={tch} alt="client logos" className="w-25" />
              <img src={tch} alt="client logos" className="w-25" />
              <img src={tch} alt="client logos" className="w-25" />
              <img src={tch} alt="client logos" className="w-25" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ClientsLogoSection;
