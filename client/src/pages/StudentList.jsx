import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import customFetch from "../utils/customFetch";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, Link } from "react-router-dom";
import { useDashboardContext } from "./DashboardLayout";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { FaEye, FaFilePdf, FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { RiFileExcel2Fill } from "react-icons/ri";

dayjs.extend(advancedFormat);

const studentQuery = {
  queryKey: ["student"],
  queryFn: async () => {
    try {
      const response = await customFetch.get("/student");
      return {
        students: response.data.students,
        degree: response.data.degree,
        branch: response.data.branch,
        college: response.data.college,
      };
    } catch (error) {
      throw new Error("Error fetching student data");
    }
  },
};

const Student = () => {
  const queryClient = useQueryClient();
  const { user } = useDashboardContext();
  const { data, isLoading, isError } = useQuery(studentQuery);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching data</div>;

  if (!Array.isArray(data.students) || data.students.length === 0) {
    return <div>No student data available</div>;
  }

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleStatusFilterChange = (event) => {
    setStatusFilter(event.target.value);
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

  const filteredStudents = data.students.filter((student) => {
    const collegeName = getCollegeName(student.college_id);
    const degreeName = getDegreeName(student.degree_id);
    const branchName = getBranchName(student.branch_id);

    const matchesSearchTerm =
      Object.values(student).some((value) =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      collegeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      degreeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branchName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatusFilter =
      statusFilter === "all" ||
      (statusFilter === "1" && student.student_status == 1) ||
      (statusFilter === "0" && student.student_status == 0);

    return matchesSearchTerm && matchesStatusFilter;
  });

  const handleSelectAll = () => {
    setSelectAll(!selectAll);
    if (!selectAll) {
      const selected = filteredStudents.map((student) => student._id);
      setSelectedStudents(selected);
      console.log("All students selected: ", selected);
    } else {
      setSelectedStudents([]);
      console.log("All students deselected");
    }
  };

  const handleSelectStudent = (studentId) => {
    setSelectedStudents((prevSelected) => {
      const updatedSelection = prevSelected.includes(studentId)
        ? prevSelected.filter((id) => id !== studentId)
        : [...prevSelected, studentId];
      console.log("Student selection updated: ", updatedSelection);
      return updatedSelection;
    });
  };

  const updateStudentStatus = async (status) => {
    try {
      console.log(
        "Updating student status to: ",
        status,
        " for students: ",
        selectedStudents
      );
      const response = await customFetch.patch(
        "/student/updateMultipleStatuses",
        {
          studentIds: selectedStudents,
          status,
        }
      );
      console.log("Status update response: ", response);
      queryClient.invalidateQueries(studentQuery.queryKey); // Refresh the data after update
    } catch (error) {
      console.error("Error updating student status:", error);
    }
  };

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      filteredStudents.map((student) => ({
        "Enrollment No.": student.student_enrollment,
        Name: student.student_name,
        Email: student.student_email,
        Contact: student.student_contact,
        "College Name": getCollegeName(student.college_id),
        Degree: getDegreeName(student.degree_id),
        Branch: getBranchName(student.branch_id),
        Semester: student.student_current_sem,
        Backlog: student.student_total_backlog,
        Status: student.student_status,
      }))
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
          "Status",
        ],
      ],
      body: filteredStudents.map((student) => [
        student.student_enrollment,
        student.student_name,
        student.student_email,
        student.student_contact,
        getCollegeName(student.college_id),
        getDegreeName(student.degree_id),
        getBranchName(student.branch_id),
        student.student_current_sem,
        student.student_total_backlog,
        student.student_status,
      ]),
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
        <h4 className="form-title">Student List</h4>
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
      {(user.role === "College" || user.role === "TPO") && (
        <select
          className="form-select m-2 col-2"
          value={statusFilter}
          onChange={handleStatusFilterChange}
        >
          <option value="all">All</option>
          <option value="1">Active</option>
          <option value="0">Deactive</option>
        </select>
      )}
      {(user.role === "College" || user.role === "TPO") && (
        <button
          onClick={() => updateStudentStatus(1)}
          className="btn status interview m-2"
        >
          Activate Selected
        </button>
      )}
      {(user.role === "College" || user.role === "TPO") && (
        <button
          onClick={() => updateStudentStatus(0)}
          className="btn status declined m-2"
        >
          Deactivate Selected
        </button>
      )}
      <div className="table-wrapper table-responsive">
        <table>
          <thead>
            <tr>
              {(user.role === "College" || user.role === "TPO") && (
                <th>
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAll}
                  />
                </th>
              )}
              <th>View</th>
              <th>Profile</th>
              <th>Enrollment No.</th>
              <th>Name</th>
              {user.role === "University" && <th>Email</th>}
              {user.role === "University" && <th>Contact</th>}
              {user.role === "University" && <th>College</th>}
              {/* {user.role === "University" && <th>Degree</th>} */}
              <th>Branch</th>
              {(user.role === "College" || user.role === "TPO") && <th>Sem</th>}
              {/* {(user.role === "College" || user.role === "TPO") && (
                <th>Backlog</th>
              )} */}
              {/* {(user.role === "College" || user.role === "TPO") && <th>CV</th>}
              {(user.role === "College" || user.role === "TPO") && (
                <th>Marksheet</th>
              )} */}
              {(user.role === "College" || user.role === "TPO") && (
                <th>Verified</th>
              )}
              {(user.role === "College" || user.role === "TPO") && (
                <th>Status</th>
              )}
              {(user.role === "College" || user.role === "TPO") && (
                <th>Edit</th>
              )}
              {(user.role === "College" || user.role === "TPO") && (
                <th>Delete</th>
              )}
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student._id}>
                {(user.role === "College" || user.role === "TPO") && (
                  <td className="CTableDataCell">
                    <input
                      type="checkbox"
                      checked={selectedStudents.includes(student._id)}
                      onChange={() => handleSelectStudent(student._id)}
                    />
                  </td>
                )}
                <td className="CTableDataCell">
                  <button
                    className="btn status interview"
                    onClick={() => handleViewMore(student)}
                  >
                    <FaEye />
                  </button>
                </td>
                <td className="CTableDataCell">
                  {student.student_image != null && (
                    <img
                      src={`/uploads/${student.student_image}`}
                      className="img-logo"
                    />
                  )}
                </td>
                <td className="CTableDataCell">{student.student_enrollment}</td>
                <td className="CTableDataCell">{student.student_name}</td>
                {user.role === "University" && (
                  <td className="CTableDataCell">{student.student_email}</td>
                )}
                {user.role === "University" && (
                  <td className="CTableDataCell">{student.student_contact}</td>
                )}
                {user.role === "University" && (
                  <td className="CTableDataCell">
                    {getCollegeName(student.college_id)}
                  </td>
                )}
                {/* {user.role === "University" && (
                  <td className="CTableDataCell">
                    {getDegreeName(student.degree_id)}
                  </td>
                )} */}
                <td className="CTableDataCell">
                  {getBranchName(student.branch_id)}
                </td>
                {(user.role === "College" || user.role === "TPO") && (
                  <td className="CTableDataCell">
                    {student.student_current_sem}
                  </td>
                )}
                {/* {(user.role === "College" || user.role === "TPO") && (
                  <td className="CTableDataCell">
                    {student.student_total_backlog}
                  </td>
                )} */}
                {/* {(user.role === "College" || user.role === "TPO") && (
                  <td className="CTableDataCell">
                    {student.student_cv != null && (
                      <a
                        href={`/uploads/${student.student_cv}`}
                        target="_blank"
                      >
                        <button className="btn status interview">View</button>
                      </a>
                    )}
                  </td>
                )}
                {(user.role === "College" || user.role === "TPO") && (
                  <td className="CTableDataCell">
                    {student.student_last_marksheet != null && (
                      <a
                        href={`/uploads/${student.student_last_marksheet}`}
                        target="_blank"
                      >
                        <button className="btn status interview">View</button>
                      </a>
                    )}
                  </td>
                )} */}
                {(user.role === "College" || user.role === "TPO") && (
                  <td className="CTableDataCell">
                    <Form method="post" action={`../student/${student._id}/1`}>
                      <button className="btn status interview m-1">✓</button>
                    </Form>
                    <Form method="post" action={`../student/${student._id}/2`}>
                      <button className="btn status declined m-1">☓</button>
                    </Form>
                  </td>
                )}
                {(user.role === "College" || user.role === "TPO") && (
                  <td className="CTableDataCell">
                    {student.student_status == 0 ? (
                      <button className="btn status pending">Pending</button>
                    ) : student.student_status == 1 ? (
                      <button className="btn status interview">Approved</button>
                    ) : (
                      <button className="btn status declined">Rejected</button>
                    )}
                  </td>
                )}
                {(user.role === "College" || user.role === "TPO") && (
                  <td className="CTableDataCell">
                    <Link
                      to={`../EditStudent/${student._id}`}
                      className="btn status pending"
                    >
                      <FaPen />
                    </Link>
                  </td>
                )}
                {(user.role === "College" || user.role === "TPO") && (
                  <td className="CTableDataCell">
                    <Form
                      method="post"
                      action={`../deleteStudent/${student._id}`}
                    >
                      <button type="submit" className="btn status declined">
                        <MdDelete />
                      </button>
                    </Form>
                  </td>
                )}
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
                    <strong>Enrollment Number:</strong>
                  </div>
                  <div className="col-6">
                    {selectedStudent.student_enrollment}
                  </div>
                </div>
                <div className="col-12 row mb-2">
                  <div className="col-6">
                    <strong>Student Name:</strong>
                  </div>
                  <div className="col-6">{selectedStudent.student_name}</div>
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
                    <strong>Total Backlog:</strong>
                  </div>
                  <div className="col-6">
                    {selectedStudent.student_total_backlog}
                  </div>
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
