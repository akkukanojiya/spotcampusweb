import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import customFetch from "../utils/customFetch";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, Link } from "react-router-dom";
import { useDashboardContext } from "./DashboardLayout";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { FaFilePdf, FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { RiFileExcel2Fill } from "react-icons/ri";

dayjs.extend(advancedFormat);

const collegeQuery = {
  queryKey: ["college"],
  queryFn: async () => {
    try {
      const response = await customFetch.get("/college");
      return response.data.colleges;
    } catch (error) {
      throw new Error("Error fetching college data");
    }
  },
};

const College = () => {
  const { user } = useDashboardContext();
  const { data, isLoading, isError } = useQuery(collegeQuery);
  const [searchTerm, setSearchTerm] = useState("");

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching data</div>;

  if (!Array.isArray(data) || data.length === 0) {
    return <div>No college data available</div>;
  }

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredCollege = data.filter((college) => {
    return Object.values(college).some((value) =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      filteredCollege.map((college) => ({
        "College Code.": college.college_code,
        Name: college.college_name,
        Email: college.college_email,
        Contact: college.college_contact,
        Website: college.college_website,
      }))
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "College");
    XLSX.writeFile(workbook, "college.xlsx");
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("College List", 20, 10);
    doc.autoTable({
      head: [["College Code", "Name", "Email", "Contact", "Website"]],
      body: filteredCollege.map((college) => [
        college.college_code,
        college.college_name,
        college.college_email,
        college.college_contact,
        college.college_website,
      ]),
    });
    doc.save("college.pdf");
  };

  return (
    <Wrapper>
      <div>
        <h4 className="form-title">College List</h4>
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
              <th>Logo</th>
              <th>College Code</th>
              <th>College Name</th>
              <th>Email</th>
              <th>Contact No.</th>
              <th>Website</th>
              {user.role === "Admin" && <th>Status</th>}
              {user.role != "Company" && <th>Edit</th>}
              {user.role != "Company" && <th>Delete</th>}
              {/* {user.role === "Admin" && <th>Create Date</th>} */}
              {/* {user.role === "Admin" && <th>Last Update</th>} */}
            </tr>
          </thead>
          <tbody>
            {filteredCollege.map((college) => (
              <tr key={college._id}>
                <td className="CTableDataCell">
                  {college.college_logo != null && (
                    <img
                      src={`/uploads/${college.college_logo}`}
                      className="img-logo"
                    />
                  )}
                </td>
                <td className="CTableDataCell">{college.college_code}</td>
                <td className="CTableDataCell">{college.college_name}</td>
                <td className="CTableDataCell">{college.college_email}</td>
                <td className="CTableDataCell">{college.college_contact}</td>
                <td className="CTableDataCell">{college.college_website}</td>
                {user.role === "Admin" && (
                  <td className="CTableDataCell">
                    {college.college_status == 1 ? (
                      <Form method="post" action={`../college/${college._id}`}>
                        <button className="btn status interview">Active</button>
                      </Form>
                    ) : (
                      <Form method="post" action={`../college/${college._id}`}>
                        <button className="btn status declined">
                          Deactivate
                        </button>
                      </Form>
                    )}
                  </td>
                )}
                {user.role != "Company" && (
                  <td className="CTableDataCell">
                    <Link
                      to={`../EditCollege/${college._id}`}
                      className="btn status interview"
                    >
                      <FaPen />
                    </Link>
                  </td>
                )}
                {user.role != "Company" && (
                  <td className="CTableDataCell">
                    <Form
                      method="post"
                      action={`../deleteCollege/${college._id}`}
                    >
                      <button type="submit" className="btn status declined">
                        <MdDelete />
                      </button>
                    </Form>
                  </td>
                )}
                {/* {user.role === "Admin" && (
                  <td className="CTableDataCell">
                    {dayjs(college.createdAt).format("MMM Do, YYYY h:mm A")}
                  </td>
                )}
                {user.role === "Admin" && (
                  <td className="CTableDataCell">
                    {dayjs(college.updatedAt).format("MMM Do, YYYY h:mm A")}
                  </td>
                )} */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Wrapper>
  );
};

export default College;
