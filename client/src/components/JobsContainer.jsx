import React from "react";
import Job from "./Job";
import Wrapper from "../assets/wrappers/JobsContainer";
import { useAllJobsContext } from "../pages/AllJobs";
import PageBtnContainer from "./PageBtnContainer";

const JobsContainer = () => {
  const { data } = useAllJobsContext();
  const {
    jobs,
    company,
    totalJobs,
    numOfPages,
    CollegeJob,
    student,
    Application,
  } = data;

  // Filter CollegeJob based on student's college_id
  const filteredCollegeJobs = CollegeJob.filter(
    (cj) => cj.job_college_id === student.college_id
  );

  // Get job IDs from filtered CollegeJob
  const jobIds = filteredCollegeJobs.map((cj) => cj.job_id);

  // Filter jobs based on the job IDs and application status
  const filteredJobs = jobs.filter((job) => {
    const isApplied = Application.some(
      (app) => app.student_id === student._id && app.job_id === job._id
    );
    return jobIds.includes(job._id) && !isApplied;
  });

  // Get company IDs from filtered jobs
  const companyIds = filteredJobs.map((job) => job.job_company_id);

  // Filter companies based on the company IDs
  const filteredCompanies = company.filter((comp) =>
    companyIds.includes(comp._id)
  );

  if (filteredJobs.length === 0) {
    return (
      <Wrapper>
        <h5>No jobs to display...</h5>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <h5>
        {filteredJobs.length} job{filteredJobs.length > 1 && "s"} found
      </h5>
      <div className="jobs">
        {filteredJobs.map((job) => {
          const jobCompany = filteredCompanies.find(
            (comp) => comp._id === job.job_company_id
          );
          return <Job key={job._id} job={job} company={jobCompany} />;
        })}
      </div>
      {numOfPages > 1 && <PageBtnContainer />}
    </Wrapper>
  );
};

export default JobsContainer;
