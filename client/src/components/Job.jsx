import React, { useState, useEffect } from "react";
import { FaBriefcase, FaCalendarAlt, FaRupeeSign } from "react-icons/fa";
import { ImLocation, ImOffice } from "react-icons/im";

import { Link } from "react-router-dom";
import Wrapper from "../assets/wrappers/Job";
import JobInfo from "./JobInfo";

const Job = ({ job, company }) => {
  const {
    _id,
    job_position,
    job_title,
    job_type,
    job_reg_end_date,
    job_salary,
    job_status,
  } = job;

  const [showApplyButton, setShowApplyButton] = useState(true);

  useEffect(() => {
    // Convert job_reg_end_date to a Date object
    const jobEndDate = new Date(job_reg_end_date);
    // Get current date
    const currentDate = new Date();

    // Compare job end date with current date
    if (jobEndDate <= currentDate) {
      setShowApplyButton(false);
    } else {
      setShowApplyButton(true);
    }
  }, [job_reg_end_date]);

  return (
    <Wrapper>
      <header>
        <div className="main-icon">{job_title.charAt(0)}</div>
        <div className="info">
          <h5>{job_title}</h5>
          <p>{job_position}</p>
        </div>
      </header>
      <div className="content">
        <div className="content-center">
          <JobInfo icon={<ImOffice />} text={company.company_name} />
          <JobInfo icon={<ImLocation />} text={company.company_address} />
        </div>
        <div className="content-center">
          <JobInfo icon={<FaRupeeSign />} text={job_salary} />
          <JobInfo icon={<FaCalendarAlt />} text={job_reg_end_date} />
          <JobInfo icon={<FaBriefcase />} text={job_type} />
          {job_status == 1 ? (
            <div className={`status interview`}>Active</div>
          ) : (
            <div className={`status declined`}>Deactivate</div>
          )}
        </div>
        <footer className="actions">
          {showApplyButton && job_status == 1 && (
            <Link to={`../JobApply/${_id}`} className="btn edit-btn">
              Apply
            </Link>
          )}
        </footer>
      </div>
    </Wrapper>
  );
};

export default Job;
