import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import customFetch from "../utils/customFetch";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { FaEye, FaFilePdf } from "react-icons/fa";
import { RiFileExcel2Fill } from "react-icons/ri";

dayjs.extend(advancedFormat);

const openingQuery = {
  queryKey: ["jobs"],
  queryFn: async () => {
    try {
      const response = await customFetch.get("/jobs/getAllJobsClg");
      return {
        jobs: response.data.jobs,
        company: response.data.company,
        jobCollege: response.data.jobCollege,
      };
    } catch (error) {
      throw new Error("Error fetching Opening data");
    }
  },
};

const Opening = () => {
  const { data, isLoading, isError } = useQuery(openingQuery);
  const [searchTerm, setSearchTerm] = useState("");

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching data</div>;
  if (!Array.isArray(data.jobCollege) || data.jobCollege.length === 0) {
    return <div>No Opening data available</div>;
  }

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const getCompanyName = (companyId) => {
    return (
      data.company.find((cmp) => cmp._id === companyId)?.company_name || ""
    );
  };

  const getJobDetails = (jobId) => {
    const job = data.jobs.find((job) => job._id === jobId);
    return job ? job : {};
  };

  const filteredJobs = data.jobCollege.filter((jobCollege) => {
    const job = getJobDetails(jobCollege.job_id);
    const companyName = getCompanyName(job.job_company_id);
    return (
      Object.values(jobCollege).some((value) =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      Object.values(job).some((value) =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      companyName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      filteredJobs.map((jobCollege) => {
        const job = getJobDetails(jobCollege.job_id);
        const companyName = getCompanyName(job.job_company_id);
        return {
          "Company Name": companyName,
          "Job Title": job.job_title,
          Position: job.job_position,
          Type: job.job_type,
          "End Date": job.job_reg_end_date,
          Salary: job.job_salary,
          Vacancies: job.job_noofposition,
          Experience: job.job_exp,
        };
      })
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Jobs");
    XLSX.writeFile(workbook, "OpeningList.xlsx");
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Job List", 20, 10);
    doc.autoTable({
      head: [
        [
          "Company Name",
          "Job Title",
          "Position",
          "Type",
          "End Date",
          "Salary",
          "Vacancies",
          "Experience",
        ],
      ],
      body: filteredJobs.map((jobCollege) => {
        const job = getJobDetails(jobCollege.job_id);
        const companyName = getCompanyName(job.job_company_id);
        return [
          companyName,
          job.job_title,
          job.job_position,
          job.job_type,
          job.job_reg_end_date,
          job.job_salary,
          job.job_noofposition,
          job.job_exp,
        ];
      }),
    });
    doc.save("OpeningList.pdf");
  };

  return (
    <Wrapper>
      <div>
        <h4 className="form-title">Opening List</h4>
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
              <th>View</th>
              <th>Company</th>
              <th>Job Title</th>
              <th>Position</th>
              <th>Type</th>
              <th>End Date</th>
              <th>Salary</th>
              <th>Vacancies</th>
              <th>Experience</th>
            </tr>
          </thead>
          <tbody>
            {filteredJobs.map((jobCollege) => (
              <tr key={jobCollege._id}>
                <td className="CTableDataCell">
                  <Link
                    to={`../StudentApplyList/${jobCollege.job_id}`}
                    className="btn status interview"
                  >
                    <FaEye />
                  </Link>
                </td>
                <td className="CTableDataCell">
                  {Array.isArray(data.jobs) &&
                    data.jobs
                      .filter((jobs) => jobs._id === jobCollege.job_id)
                      .map((jobs) => (
                        <React.Fragment key={jobs._id}>
                          {Array.isArray(data.company) &&
                            data.company
                              .filter(
                                (company) => company._id === jobs.job_company_id
                              )
                              .map((company) => (
                                <span key={company._id}>
                                  {company.company_name}
                                  <br />
                                </span>
                              ))}
                        </React.Fragment>
                      ))}
                </td>
                <td className="CTableDataCell">
                  {
                    data.jobs.find((jobs) => jobs._id === jobCollege.job_id)
                      ?.job_title
                  }
                </td>
                <td className="CTableDataCell">
                  {
                    data.jobs.find((jobs) => jobs._id === jobCollege.job_id)
                      ?.job_position
                  }
                </td>
                <td className="CTableDataCell">
                  {
                    data.jobs.find((jobs) => jobs._id === jobCollege.job_id)
                      ?.job_type
                  }
                </td>
                <td className="CTableDataCell">
                  {
                    data.jobs.find((jobs) => jobs._id === jobCollege.job_id)
                      ?.job_reg_end_date
                  }
                </td>
                <td className="CTableDataCell">
                  {
                    data.jobs.find((jobs) => jobs._id === jobCollege.job_id)
                      ?.job_salary
                  }
                </td>
                <td className="CTableDataCell">
                  {
                    data.jobs.find((jobs) => jobs._id === jobCollege.job_id)
                      ?.job_noofposition
                  }
                </td>
                <td className="CTableDataCell">
                  {
                    data.jobs.find((jobs) => jobs._id === jobCollege.job_id)
                      ?.job_exp
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Wrapper>
  );
};

export default Opening;
