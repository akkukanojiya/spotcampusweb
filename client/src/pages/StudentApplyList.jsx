import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import customFetch from "../utils/customFetch";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { redirect, useLoaderData } from "react-router-dom";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

dayjs.extend(advancedFormat);

const studentQuery = (id) => {
  return {
    queryKey: ["application", id],
    queryFn: async () => {
      const { data } = await customFetch.get(
        `/application/StudentAllApply/${id}`
      );
      return data;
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
      return redirect("/DashboardLayout/OpeningListClg");
    }
  };

const Student = () => {
  const id = useLoaderData();
  const { data, isLoading, isError } = useQuery(studentQuery(id));
  const [searchTerm, setSearchTerm] = useState("");

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching data</div>;

  if (!Array.isArray(data.applications) || data.applications.length === 0) {
    return <div>No student data available</div>;
  }

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const getApplicationRoll = (applicationId) => {
    return (
      data.applications.find((app) => app._id === applicationId)
        ?.application_current_status || ""
    );
  };

  const getStudent = (studentId) => {
    const student = data.students.find((student) => student._id === studentId);
    return student ? student : {};
  };

  const filteredStudents = data.applications.filter((info) => {
    const StudentData = getStudent(info.student_id);
    const ApplicationRole = getApplicationRoll(info._id);

    return (
      Object.values(StudentData).some((value) =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      ) || ApplicationRole.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      filteredStudents.map((info) => {
        const StudentData = getStudent(info.student_id);
        return {
          "Enrollment No.": StudentData.student_enrollment,
          Name: StudentData.student_name,
          Email: StudentData.student_email,
          Contact: StudentData.student_contact,
          Semester: StudentData.student_current_sem,
          Backlog: StudentData.student_total_backlog,
          Status: StudentData.student_status,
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
          "Semester",
          "Backlog",
          "Status",
        ],
      ],
      body: filteredStudents.map((info) => {
        const StudentData = getStudent(info.student_id);
        return [
          StudentData.student_enrollment,
          StudentData.student_name,
          StudentData.student_email,
          StudentData.student_contact,
          StudentData.student_current_sem,
          StudentData.student_total_backlog,
          info.application_current_status, // Assuming status is from application
        ];
      }),
    });
    doc.save("students.pdf");
  };

  return (
    <Wrapper>
      <div>
        <h4 className="form-title">Student Applied List</h4>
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
              <th>Image</th>
              <th>Enrollment No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Company Decision</th>
              <th>Student Decision</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((application) => {
              const student = data.students.find(
                (student) => student._id === application.student_id
              );
              return (
                <tr key={student._id}>
                  <td className="CTableDataCell">
                    {student.student_image && (
                      <img
                        src={`/uploads/${student.student_image}`}
                        className="img-logo"
                      />
                    )}
                  </td>
                  <td className="CTableDataCell">
                    {student.student_enrollment}
                  </td>
                  <td className="CTableDataCell">{student.student_name}</td>
                  <td className="CTableDataCell">{student.student_email}</td>
                  <td className="CTableDataCell">{student.student_contact}</td>
                  <td className="CTableDataCell">
                    {application.application_status == 0 ? (
                      <button className="btn status pending">Pending</button>
                    ) : application.application_status == 1 ? (
                      <button className="btn status interview">Selected</button>
                    ) : (
                      application.application_status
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
              );
            })}
          </tbody>
        </table>
      </div>
    </Wrapper>
  );
};

export default Student;
