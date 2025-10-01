import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import customFetch from "../utils/customFetch";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
import { Form, Link } from "react-router-dom";
import { FaEye, FaPen } from "react-icons/fa";

dayjs.extend(advancedFormat);

const applicationQuery = {
  queryKey: ["application"],
  queryFn: async () => {
    try {
      const response = await customFetch.get("/application");
      return {
        applications: response.data.applications,
        company: response.data.company,
        jobs: response.data.jobs,
        decision: response.data.decision,
      };
    } catch (error) {
      throw new Error("Error fetching application data");
    }
  },
};

const JobList = () => {
  const { data, isLoading, isError } = useQuery(applicationQuery);
  const [selectedJob, setSelectedJob] = useState(null);

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching data</div>;

  if (!Array.isArray(data.applications) || data.applications.length === 0) {
    return <div>No application data available</div>;
  }

  const handleViewMore = (job) => {
    setSelectedJob(job);
  };

  const handleClosePopup = () => {
    setSelectedJob(null);
  };

  return (
    <Wrapper>
      <div>
        <h4 className="form-title">Applied Job</h4>
        <p className="form-title" style={{ color: "red" }}>
          "If you select one job in the final round, then you cannot select any
          other job."
        </p>
      </div>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>View</th>
              <th>Company Name</th>
              <th>Job Title</th>
              {/* <th>Position</th>
              <th>Type</th>
              <th>Salary</th> */}
              <th>Status</th>
              <th>Current Round</th>
              {/* <th>Company Reason</th> */}
              <th>Add Reason</th>
              {/* <th>Your Reason</th> */}
              <th>Action</th>
              <th>Decision</th>
            </tr>
          </thead>
          <tbody>
            {data.applications.map((application) => (
              <tr key={application._id}>
                <td className="CTableDataCell">
                  <button
                    className="btn status interview"
                    onClick={() => handleViewMore(application)}
                  >
                    <FaEye />
                  </button>
                </td>
                <td className="CTableDataCell">
                  {data.jobs
                    .filter((job) => job._id === application.job_id)
                    .map((job) => (
                      <React.Fragment key={job._id}>
                        {data.company
                          .filter(
                            (company) => company._id === job.job_company_id
                          )
                          .map((company) => (
                            <span key={company._id}>
                              {company.company_name}
                            </span>
                          ))}
                      </React.Fragment>
                    ))}
                </td>
                <td className="CTableDataCell">
                  {
                    data.jobs.find((jobs) => jobs._id === application.job_id)
                      ?.job_title
                  }
                </td>
                {/* <td className="CTableDataCell">
                  {
                    data.jobs.find((jobs) => jobs._id === application.job_id)
                      ?.job_position
                  }
                </td>
                <td className="CTableDataCell">
                  {
                    data.jobs.find((jobs) => jobs._id === application.job_id)
                      ?.job_type
                  }
                </td>
                <td className="CTableDataCell">
                  {
                    data.jobs.find((jobs) => jobs._id === application.job_id)
                      ?.job_salary
                  }
                </td> */}
                <td className="CTableDataCell">
                  {application.application_current_status == 0 ? (
                    <button className="btn status pending">Pending</button>
                  ) : application.application_current_status == 1 ? (
                    <button className="btn status interview">Approved</button>
                  ) : (
                    <button className="btn status declined">Rejected</button>
                  )}
                </td>
                <td className="CTableDataCell">
                  {application.application_status == 0 ? (
                    <button className="btn status pending">Pending</button>
                  ) : (
                    application.application_status
                  )}
                </td>
                {/* <td className="CTableDataCell">{application.company_reason}</td> */}
                <td className="CTableDataCell">
                  <Link
                    to={`../UpdateLevel/${application._id}/${application.job_id}`}
                    className="btn status interview"
                  >
                    <FaPen />
                  </Link>
                </td>
                {/* <td className="CTableDataCell">{application.student_reason}</td> */}
                <td className="CTableDataCell">
                  {application.application_status == 1 &&
                  data.decision[0] != null ? (
                    <React.Fragment>
                      <Form
                        method="post"
                        action={`../decision/${application._id}/1`}
                      >
                        <button className="btn status interview">✓</button>
                      </Form>
                      <Form
                        method="post"
                        action={`../decision/${application._id}/2`}
                      >
                        <button className="btn status declined">☓</button>
                      </Form>
                    </React.Fragment>
                  ) : (
                    <button className="btn status declined">!</button>
                  )}
                </td>
                <td className="CTableDataCell">
                  {application.student_decision == 0 ? (
                    <button className="btn status pending">Pending</button>
                  ) : application.student_decision == 1 ? (
                    <button className="btn status interview">Selected</button>
                  ) : (
                    <button className="btn status declined">Rejected</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedJob && (
        <div>
          <div
            className={`popup-overlay ${selectedJob ? "show" : ""}`}
            onClick={handleClosePopup}
          ></div>
          <div className={`popup col-6 ${selectedJob ? "show" : ""}`}>
            <button className="close-btn" onClick={handleClosePopup}>
              X
            </button>
            <h3>Job Details</h3>
            <div className="col-12 row mb-2">
              <div className="col-4">
                <strong>Company:</strong>
              </div>
              <div className="col-8">
                {data.jobs
                  .filter((job) => job._id === selectedJob.job_id)
                  .map((job) => (
                    <React.Fragment key={job._id}>
                      {data.company
                        .filter((company) => company._id === job.job_company_id)
                        .map((company) => (
                          <span key={company._id}>
                            {company.company_name} - {company.company_address}
                          </span>
                        ))}
                    </React.Fragment>
                  ))}
              </div>
            </div>
            <div className="col-12 row mb-2">
              <div className="col-4">
                <strong>Job Title:</strong>
              </div>
              <div className="col-8">
                {
                  data.jobs.find((job) => job._id === selectedJob.job_id)
                    ?.job_title
                }
              </div>
            </div>
            <div className="col-12 row mb-2">
              <div className="col-4">
                <strong>Position:</strong>
              </div>
              <div className="col-8">
                {
                  data.jobs.find((job) => job._id === selectedJob.job_id)
                    ?.job_position
                }
              </div>
            </div>
            <div className="col-12 row mb-2">
              <div className="col-4">
                <strong>Type:</strong>
              </div>
              <div className="col-8">
                {
                  data.jobs.find((job) => job._id === selectedJob.job_id)
                    ?.job_type
                }
              </div>
            </div>
            <div className="col-12 row mb-2">
              <div className="col-4">
                <strong>Salary:</strong>
              </div>
              <div className="col-8">
                {
                  data.jobs.find((job) => job._id === selectedJob.job_id)
                    ?.job_salary
                }
              </div>
            </div>
            <div className="col-12 row mb-2">
              <div className="col-4">
                <strong>Company Reason:</strong>
              </div>
              <div className="col-8">{selectedJob.company_reason}</div>
            </div>
            <div className="col-12 row mb-2">
              <div className="col-4">
                <strong>Your Reason:</strong>
              </div>
              <div className="col-8">{selectedJob.student_reason}</div>
            </div>
          </div>
        </div>
      )}
    </Wrapper>
  );
};

export default JobList;
