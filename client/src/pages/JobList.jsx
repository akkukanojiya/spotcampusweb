import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import customFetch from "../utils/customFetch";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, Link } from "react-router-dom";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { MdDelete } from "react-icons/md";
import { FaEye, FaFilePdf } from "react-icons/fa";
import { RiFileExcel2Fill } from "react-icons/ri";

dayjs.extend(advancedFormat);

const openingQuery = {
  queryKey: ["jobs"],
  queryFn: async () => {
    try {
      const response = await customFetch.get("/jobs");
      return {
        jobs: response.data.jobs,
        jobcollege: response.data.jobcollege,
        joblevel: response.data.joblevel,
        college: response.data.college,
        degree: response.data.degree,
        branch: response.data.branch,
      };
    } catch (error) {
      throw new Error("Error fetching Opening data");
    }
  },
};

const JobList = () => {
  const { data, isLoading, isError } = useQuery(openingQuery);
  const [searchTerm, setSearchTerm] = useState("");

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching data</div>;

  if (!Array.isArray(data.jobs) || data.jobs.length === 0) {
    return <div>No Opening data available</div>;
  }

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const getCollegeJob = (jobId) => {
    const jobcollege = data.jobcollege.find((jc) => jc.job_id === jobId);
    return jobcollege ? jobcollege : {};
  };

  const getCollege = (collegeId) => {
    return (
      data.college.find((clg) => clg._id === collegeId)?.college_name || ""
    );
  };

  const getDegree = (degreeId) => {
    return (
      data.degree.find((degree) => degree._id === degreeId)?.degree_name || ""
    );
  };

  const getBranch = (branchId) => {
    return (
      data.branch.find((branch) => branch._id === branchId)?.branch_name || ""
    );
  };

  const getlevel = (levelId) => {
    const joblevel = data.joblevel.find(
      (joblevel) => joblevel.job_id === levelId
    );
    return joblevel ? joblevel : {};
  };

  const filteredJobs = data.jobs.filter((job) => {
    const Job = getCollegeJob(job._id);
    const college = getCollege(Job.job_college_id);
    const degree = getDegree(Job.job_degree_id);
    const branch = getBranch(Job.job_branch_id);
    const joblevel = getlevel(job._id);
    return (
      Object.values(job).some((value) =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      college.toLowerCase().includes(searchTerm.toLowerCase()) ||
      degree.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.toLowerCase().includes(searchTerm.toLowerCase()) ||
      Object.values(joblevel).some((value) =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  });

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      filteredJobs.map((job) => {
        const Job = getCollegeJob(job._id);
        const college = getCollege(Job.job_college_id);
        const degree = getDegree(Job.job_degree_id);
        const branch = getBranch(Job.job_branch_id);
        return {
          "Job Title": job.job_title,
          Position: job.job_position,
          Type: job.job_type,
          College: college,
          Degree: degree,
          Branch: branch,
          "End Date": job.job_reg_end_date,
          Vacancies: job.job_noofposition,
          Round: getlevel(job._id).level_name, // Assuming getlevel returns an object}
        };
      })
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Jobs");
    XLSX.writeFile(workbook, "jobs.xlsx");
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Job List", 20, 10);
    doc.autoTable({
      head: [
        [
          "Job Title",
          "Position",
          "Type",
          "College Name",
          "Degree",
          "Branch",
          "End Date",
          "Vacancies",
          "Round",
        ],
      ],
      body: filteredJobs.map((job) => {
        const Job = getCollegeJob(job._id);
        const college = getCollege(Job.job_college_id);
        const degree = getDegree(Job.job_degree_id);
        const branch = getBranch(Job.job_branch_id);
        return [
          job.job_title,
          job.job_position,
          job.job_type,
          college,
          degree,
          branch,
          job.job_reg_end_date,
          job.job_noofposition,
          getlevel(job._id).level_name, // Assuming getlevel returns an object
        ];
      }),
    });
    doc.save("jobs.pdf");
  };

  return (
    <Wrapper>
      <div>
        <h4 className="form-title">Job List</h4>
      </div>
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        className="search-input m-2"
        onChange={handleSearchChange}
      />
      <button onClick={downloadExcel} className="btn status interview m-2">
        <RiFileExcel2Fill size={20} />
      </button>
      <button onClick={downloadPDF} className="btn status interview m-2">
        <FaFilePdf size={20} />
      </button>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Position</th>
              <th>Type</th>
              <th>College</th>
              <th>Degree</th>
              <th>Branch</th>
              <th>End Date</th>
              {/* <th>Vacancies</th> */}
              <th>Round</th>
              <th>Status</th>
              {/* <th>Edit</th> */}
              <th>Delete</th>
              <th>View</th>
            </tr>
          </thead>
          <tbody>
            {filteredJobs.map((opening) => (
              <tr key={opening._id}>
                <td className="CTableDataCell">{opening.job_title}</td>
                <td className="CTableDataCell">{opening.job_position}</td>
                <td className="CTableDataCell">{opening.job_type}</td>
                <td className="CTableDataCell">
                  {Array.isArray(data.jobcollege) &&
                    data.jobcollege
                      .filter((jobcollege) => jobcollege.job_id === opening._id)
                      .map((jobcollege) => (
                        <React.Fragment key={jobcollege._id}>
                          {Array.isArray(data.college) &&
                            data.college
                              .filter(
                                (college) =>
                                  college._id === jobcollege.job_college_id
                              )
                              .map((college) => (
                                <span key={college._id}>
                                  {college.college_name}
                                  <br />
                                </span>
                              ))}
                        </React.Fragment>
                      ))}
                </td>
                <td className="CTableDataCell">
                  {Array.isArray(data.jobcollege) &&
                    data.jobcollege
                      .filter((jobcollege) => jobcollege.job_id === opening._id)
                      .map((jobcollege) => (
                        <React.Fragment key={jobcollege._id}>
                          {Array.isArray(data.degree) &&
                            data.degree
                              .filter(
                                (degree) =>
                                  degree._id === jobcollege.job_degree_id
                              )
                              .map((degree) => (
                                <span key={degree._id}>
                                  {degree.degree_name}
                                  <br />
                                </span>
                              ))}
                        </React.Fragment>
                      ))}
                </td>
                <td className="CTableDataCell">
                  {Array.isArray(data.jobcollege) &&
                    data.jobcollege
                      .filter((jobcollege) => jobcollege.job_id === opening._id)
                      .map((jobcollege) => (
                        <React.Fragment key={jobcollege._id}>
                          {Array.isArray(data.branch) &&
                            data.branch
                              .filter(
                                (branch) =>
                                  branch._id === jobcollege.job_branch_id
                              )
                              .map((branch) => (
                                <span key={branch._id}>
                                  {branch.branch_name}
                                  <br />
                                </span>
                              ))}
                        </React.Fragment>
                      ))}
                </td>
                <td className="CTableDataCell">{opening.job_reg_end_date}</td>
                {/* <td className="CTableDataCell">{opening.job_noofposition}</td> */}
                <td className="CTableDataCell">
                  {Array.isArray(data.joblevel) &&
                    data.joblevel
                      .filter((joblevel) => joblevel.job_id === opening._id)
                      .map((joblevel) => (
                        <span key={joblevel._id}>
                          {joblevel.level_type}
                          {joblevel.level_name}
                          <br />
                        </span>
                      ))}
                </td>
                <td>
                  {opening.job_status == 1 ? (
                    <Form method="post" action={`../job/${opening._id}`}>
                      <button className="btn status interview">Active</button>
                    </Form>
                  ) : (
                    <Form method="post" action={`../job/${opening._id}`}>
                      <button className="btn status declined">
                        Deactivate
                      </button>
                    </Form>
                  )}
                </td>
                {/* <td className="CTableDataCell">
                  <Link
                    to={`../EditJob/${opening._id}`}
                    className="btn edit-btn"
                  >
                    Edit
                  </Link>
                </td> */}
                <td className="CTableDataCell">
                  <Form method="post" action={`../deleteJob/${opening._id}`}>
                    <button type="submit" className="btn status declined">
                      <MdDelete />
                    </button>
                  </Form>
                </td>
                <td className="CTableDataCell">
                  <Link
                    to={`../JobApplyList/${opening._id}`}
                    className="btn status interview"
                  >
                    <FaEye />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Wrapper>
  );
};

export default JobList;
