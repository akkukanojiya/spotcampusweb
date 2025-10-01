import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import customFetch from "../utils/customFetch";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { toast } from "react-toastify";
import { Form, Link, redirect } from "react-router-dom";
import { useLoaderData } from "react-router-dom";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { FaEye, FaFilePdf, FaPen } from "react-icons/fa";
import { RiFileExcel2Fill } from "react-icons/ri";
dayjs.extend(advancedFormat);

const studentQuery = (id) => {
  return {
    queryKey: ["application", id],
    queryFn: async () => {
      const response = await customFetch.get(`/application/getAllApply/${id}`);
      return {
        applications: response.data.applications,
        student: response.data.student,
        college: response.data.college,
        degree: response.data.degree,
        branch: response.data.branch,
      };
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ params }) => {
    try {
      await queryClient.ensureQueryData(studentQuery(params.id));
      return params.id;
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return redirect("/DashboardLayout/JobList");
    }
  };

const Student = () => {
  const id = useLoaderData();
  const { data, isLoading, isError } = useQuery(studentQuery(id));
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching data</div>;

  if (!Array.isArray(data.student) || data.student.length === 0) {
    return <div>No application data available</div>;
  }

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const getStudent = (studentId) => {
    const student = data.student.find((student) => student._id === studentId);
    return student ? student : {};
  };

  const getCollegeName = (collegeId) => {
    return (
      data.college.find((clg) => clg._id === collegeId)?.college_name || ""
    );
  };

  const getDegreeName = (degreeId) => {
    return data.degree.find((deg) => deg._id === degreeId)?.degree_name || "";
  };

  const getBranchName = (branchId) => {
    return data.branch.find((br) => br._id === branchId)?.branch_name || "";
  };

  const filteredStudents = data.applications.filter((applications) => {
    const student = getStudent(applications.student_id);
    const collegeName = getCollegeName(student.college_id);
    const degreeName = getDegreeName(student.degree_id);
    const branchName = getBranchName(student.branch_id);

    return (
      Object.values(applications).some((value) =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      Object.values(student).some((value) =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      collegeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      degreeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branchName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      filteredStudents.map((applications) => {
        const student = getStudent(applications.student_id);
        const collegeName = getCollegeName(student.college_id);
        const degreeName = getDegreeName(student.degree_id);
        const branchName = getBranchName(student.branch_id);
        return {
          "Enrollment No.": student.student_enrollment,
          Name: student.student_name,
          Email: student.student_email,
          Contact: student.student_contact,
          "College Name": collegeName,
          Degree: degreeName,
          Branch: branchName,
          Semester: student.student_current_sem,
          Backlog: student.student_total_backlog,
          skill: student.student_skills,
          Round: applications.application_status,
          "Your Reason": applications.company_reason,
          "Student Reason": applications.student_reason,
          "Student Decision": applications.student_decision,
        };
      })
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    XLSX.writeFile(workbook, "students.xlsx");
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Student List", 20, 10);
    doc.autoTable({
      head: [
        [
          "Enrollment No.",
          "Name",
          "Email",
          "Contact",
          "College Name",
          "Degree",
          "Branch",
          "Semester",
          "Backlog",
          "Skill",
          "Round",
          "Your Reason",
          "Student Reason",
          "Student Decision",
        ],
      ],
      body: filteredStudents.map((applications) => {
        const student = getStudent(applications.student_id);
        const collegeName = getCollegeName(student.college_id);
        const degreeName = getDegreeName(student.degree_id);
        const branchName = getBranchName(student.branch_id);
        return [
          student.student_enrollment,
          student.student_name,
          student.student_email,
          student.student_contact,
          collegeName,
          degreeName,
          branchName,
          student.student_current_sem,
          student.student_total_backlog,
          student.student_skills,
          applications.application_status,
          applications.company_reason,
          applications.student_reason,
          applications.student_decision,
        ];
      }),
    });
    doc.save("students.pdf");
  };

  const handleViewMore = (student) => {
    setSelectedStudent(student);
  };

  const handleClosePopup = () => {
    setSelectedStudent(null);
  };

  return (
    <Wrapper>
      <div>
        <h4 className="form-title">Job Applied List</h4>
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
              <th>Image</th>
              {/* <th>Enrollment No.</th> */}
              <th>Name</th>
              {/* <th>Email</th> */}
              {/* <th>Contact</th> */}
              {/* <th>College</th> */}
              {/* <th>Degree</th> */}
              {/* <th>Branch</th> */}
              {/* <th>Backlog</th> */}
              {/* <th>CV</th> */}
              {/* <th>Mark-sheet</th> */}
              {/* <th>Skills</th> */}
              <th>Action</th>
              <th>Status</th>
              <th>Round</th>
              <th>Your Reason</th>
              <th>Student Reason</th>
              <th>Student Decision</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((applications) => (
              <tr key={applications._id}>
                <td className="CTableDataCell">
                  <button
                    className="btn status interview"
                    onClick={() =>
                      handleViewMore(getStudent(applications.student_id))
                    }
                  >
                    <FaEye />
                  </button>
                </td>
                <td className="CTableDataCell">
                  {getStudent(applications.student_id).student_image !=
                    null && (
                    <img
                      src={`/uploads/${
                        getStudent(applications.student_id).student_image
                      }`}
                      className="img-logo"
                    />
                  )}
                </td>
                {/* <td className="CTableDataCell">
                  {getStudent(applications.student_id).student_enrollment}
                </td> */}
                <td className="CTableDataCell">
                  {getStudent(applications.student_id).student_name}
                </td>
                {/* <td className="CTableDataCell">
                  {getStudent(applications.student_id).student_email}
                </td>
                <td className="CTableDataCell">
                  {getStudent(applications.student_id).student_contact}
                </td>
                <td className="CTableDataCell">
                  {Array.isArray(data.student) &&
                    data.student
                      .filter(
                        (student) => student._id === applications.student_id
                      )
                      .map((student) => (
                        <React.Fragment key={student._id}>
                          {Array.isArray(data.college) &&
                            data.college
                              .filter(
                                (college) => college._id === student.college_id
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
                  {Array.isArray(data.student) &&
                    data.student
                      .filter(
                        (student) => student._id === applications.student_id
                      )
                      .map((student) => (
                        <React.Fragment key={student._id}>
                          {Array.isArray(data.degree) &&
                            data.degree
                              .filter(
                                (degree) => degree._id === student.degree_id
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
                  {Array.isArray(data.student) &&
                    data.student
                      .filter(
                        (student) => student._id === applications.student_id
                      )
                      .map((student) => (
                        <React.Fragment key={student._id}>
                          {Array.isArray(data.branch) &&
                            data.branch
                              .filter(
                                (branch) => branch._id === student.branch_id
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
                <td className="CTableDataCell">
                  {getStudent(applications.student_id).student_total_backlog}
                </td>
                <td className="CTableDataCell">
                  <a
                    href={`/uploads/${
                      getStudent(applications.student_id).student_cv
                    }`}
                    target="_blank"
                  >
                    <button className="btn status interview">View</button>
                  </a>
                </td>
                <td className="CTableDataCell">
                  <a
                    href={`/uploads/${
                      getStudent(applications.student_id).student_last_marksheet
                    }`}
                    target="_blank"
                  >
                    <button className="btn status interview">View</button>
                  </a>
                </td>
                <td className="CTableDataCell">
                  {getStudent(applications.student_id).student_skills}
                </td> */}
                <td className="CTableDataCell">
                  <Form
                    method="post"
                    action={`../applications/${applications._id}/1/${applications.job_id}`}
                  >
                    <button className="btn status interview">✓</button>
                  </Form>
                  <Form
                    method="post"
                    action={`../applications/${applications._id}/2/${applications.job_id}`}
                  >
                    <button className="btn status declined">☓</button>
                  </Form>
                </td>
                <td className="CTableDataCell">
                  {applications.application_current_status == 0 ? (
                    <button className="btn status pending">Pending</button>
                  ) : applications.application_current_status == 1 ? (
                    <button className="btn status interview">Approved</button>
                  ) : (
                    <button className="btn status declined">Rejected</button>
                  )}
                </td>
                <td className="CTableDataCell">
                  {applications.application_status == 0 ? (
                    <button className="btn status pending">Pending</button>
                  ) : applications.application_status == 1 ? (
                    <button className="btn status interview">Selected</button>
                  ) : (
                    applications.application_status
                  )}
                </td>
                <td className="CTableDataCell">
                  {applications.company_reason}
                </td>
                <td className="CTableDataCell">
                  {applications.student_reason}
                </td>
                <td className="CTableDataCell">
                  {applications.student_decision == 0 ? (
                    <button className="btn status pending">Pending</button>
                  ) : applications.student_decision == 1 ? (
                    <button className="btn status interview">Selected</button>
                  ) : (
                    <button className="btn status declined">Rejected</button>
                  )}
                </td>
                <td className="CTableDataCell">
                  <Link
                    to={`../UpdateLevel/${applications._id}/${applications.job_id}`}
                    className="btn status interview"
                  >
                    <FaPen />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedStudent && (
        <div>
          <div
            className={`popup-overlay ${selectedStudent ? "show" : ""}`}
            onClick={handleClosePopup}
          ></div>
          <div className={`popup col-6 ${selectedStudent ? "show" : ""}`}>
            <button className="close-btn" onClick={handleClosePopup}>
              X
            </button>
            <h3>Student Details</h3>
            <div className="row">
              <div className="col-4">
                <div className="col-12 text-center mb-3">
                  <img
                    src={`/uploads/${selectedStudent.student_image}`}
                    className="img-profile"
                  />
                </div>
              </div>
              <div className="col-8">
                <div className="col-12 row mb-2">
                  <div className="col-6">
                    <strong>Enrollment:</strong>
                  </div>
                  <div className="col-6">
                    {selectedStudent.student_enrollment}
                  </div>
                </div>
                <div className="col-12 row mb-2">
                  <div className="col-6">
                    <strong>Name:</strong>
                  </div>
                  <div className="col-6">{selectedStudent.student_name}</div>
                </div>
                <div className="col-12 row mb-2">
                  <div className="col-6">
                    <strong>College:</strong>
                  </div>
                  <div className="col-6">
                    {Array.isArray(data.college) &&
                      data.college
                        .filter(
                          (college) =>
                            college._id === selectedStudent.college_id
                        )
                        .map((college) => (
                          <span key={college._id}>
                            {college.college_name}
                            <br />
                          </span>
                        ))}
                  </div>
                </div>
                <div className="col-12 row mb-2">
                  <div className="col-6">
                    <strong>Degree:</strong>
                  </div>
                  <div className="col-6">
                    {Array.isArray(data.degree) &&
                      data.degree
                        .filter(
                          (degree) => degree._id === selectedStudent.degree_id
                        )
                        .map((degree) => (
                          <span key={degree._id}>
                            {degree.degree_name}
                            <br />
                          </span>
                        ))}
                  </div>
                </div>
                <div className="col-12 row mb-2">
                  <div className="col-6">
                    <strong>Branch:</strong>
                  </div>
                  <div className="col-6">
                    {Array.isArray(data.branch) &&
                      data.branch
                        .filter(
                          (branch) => branch._id === selectedStudent.branch_id
                        )
                        .map((branch) => (
                          <span key={branch._id}>
                            {branch.branch_name}
                            <br />
                          </span>
                        ))}
                  </div>
                </div>
                <div className="col-12 row mb-2">
                  <div className="col-6">
                    <strong>Email:</strong>
                  </div>
                  <div className="col-6">{selectedStudent.student_email}</div>
                </div>
                <div className="col-12 row mb-2">
                  <div className="col-6">
                    <strong>Contact:</strong>
                  </div>
                  <div className="col-6">{selectedStudent.student_contact}</div>
                </div>
                <div className="col-12 row mb-2">
                  <div className="col-6">
                    <strong>Semester:</strong>
                  </div>
                  <div className="col-6">
                    {selectedStudent.student_current_sem}
                  </div>
                </div>
                <div className="col-12 row mb-3">
                  <div className="col-6">
                    <strong>Backlog:</strong>
                  </div>
                  <div className="col-6">
                    {selectedStudent.student_total_backlog}
                  </div>
                </div>
                <div className="col-12 row mb-3">
                  <div className="col-6">
                    <strong>Skills:</strong>
                  </div>
                  <div className="col-6">{selectedStudent.student_skills}</div>
                </div>
                <a
                  href={`/uploads/${selectedStudent.student_cv}`}
                  target="_blank"
                  className="m-3"
                >
                  <button className="btn status">CV</button>
                </a>
                <a
                  href={`/uploads/${selectedStudent.student_last_marksheet}`}
                  target="_blank"
                  className="m-3"
                >
                  <button className="btn status">Mark sheet</button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </Wrapper>
  );
};

export default Student;
