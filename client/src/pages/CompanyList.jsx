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
import { MdDelete } from "react-icons/md";
import { FaFilePdf, FaPen } from "react-icons/fa";
import { RiFileExcel2Fill, RiFileExcel2Line } from "react-icons/ri";

dayjs.extend(advancedFormat);

const companyQuery = {
  queryKey: ["company"],
  queryFn: async () => {
    try {
      const response = await customFetch.get("/company");
      return response.data.companys;
    } catch (error) {
      throw new Error("Error fetching company data");
    }
  },
};

const Company = () => {
  const { user } = useDashboardContext();
  const { data, isLoading, isError } = useQuery(companyQuery);
  const [searchTerm, setSearchTerm] = useState("");

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching data</div>;

  if (!Array.isArray(data) || data.length === 0) {
    return <div>No company data available</div>;
  }

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredCompany = data.filter((company) => {
    return Object.values(company).some((value) =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      filteredCompany.map((company) => ({
        Name: company.company_name,
        Email: company.company_email,
        Contact: company.company_contact,
        Website: company.company_website,
        Address: company.company_address,
      }))
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Company");
    XLSX.writeFile(workbook, "company.xlsx");
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Company List", 20, 10);
    doc.autoTable({
      head: [["Name", "Email", "Contact", "Website", "Address"]],
      body: filteredCompany.map((company) => [
        company.company_name,
        company.company_email,
        company.company_contact,
        company.company_website,
        company.company_address,
      ]),
    });
    doc.save("company.pdf");
  };

  return (
    <Wrapper>
      <div>
        <h4 className="form-title">Company List</h4>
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
              <th>Company Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Contact No.</th>
              <th>Website</th>
              {user.role === "Admin" && <th>Verified</th>}
              {user.role === "Admin" && <th>Status</th>}
              {user.role === "Admin" && <th>Edit</th>}
              {user.role === "Admin" && <th>Delete</th>}
              {/* {user.role === "Admin" && <th>Create Date</th>}
              {user.role === "Admin" && <th>Last Update</th>} */}
            </tr>
          </thead>
          <tbody>
            {filteredCompany.map((company) => (
              <tr key={company._id}>
                <td className="CTableDataCell">
                  {company.company_logo != null && (
                    <img
                      src={`/uploads/${company.company_logo}`}
                      className="img-logo"
                    />
                  )}
                </td>
                <td className="CTableDataCell">{company.company_name}</td>
                <td className="CTableDataCell">{company.company_email}</td>
                <td className="CTableDataCell">{company.company_address}</td>
                <td className="CTableDataCell">{company.company_contact}</td>
                <td className="CTableDataCell">{company.company_website}</td>
                {user.role === "Admin" && (
                  <td className="CTableDataCell">
                    <Form method="post" action={`../company/${company._id}/1`}>
                      <button className="btn status interview">✓</button>
                    </Form>
                    <Form method="post" action={`../company/${company._id}/2`}>
                      <button className="btn status declined">☓</button>
                    </Form>
                  </td>
                )}
                {user.role === "Admin" && (
                  <td className="CTableDataCell">
                    {company.company_verified == 0 ? (
                      <button className="btn status pending">Pending</button>
                    ) : company.company_verified == 1 ? (
                      <button className="btn status interview">Approved</button>
                    ) : (
                      <button className="btn status declined">Rejected</button>
                    )}
                  </td>
                )}
                {user.role === "Admin" && (
                  <td className="CTableDataCell">
                    <Link
                      to={`../EditCompany/${company._id}`}
                      className="btn status interview"
                    >
                      <FaPen />
                    </Link>
                  </td>
                )}
                {user.role === "Admin" && (
                  <td className="CTableDataCell">
                    <Form
                      method="post"
                      action={`../deleteCompany/${company._id}`}
                    >
                      <button type="submit" className="btn status declined">
                        <MdDelete />
                      </button>
                    </Form>
                  </td>
                )}
                {/* {user.role === "Admin" && (
                  <td className="CTableDataCell">
                    {dayjs(company.createdAt).format("MMM Do, YYYY h:mm A")}
                  </td>
                )}
                {user.role === "Admin" && (
                  <td className="CTableDataCell">
                    {dayjs(company.updatedAt).format("MMM Do, YYYY h:mm A")}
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

export default Company;
