import React from "react";
import { useQuery } from "@tanstack/react-query";
import customFetch from "../utils/customFetch";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, Link } from "react-router-dom";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
import { FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
dayjs.extend(advancedFormat);

const universityQuery = {
  queryKey: ["university"],
  queryFn: async () => {
    try {
      const response = await customFetch.get("/university");
      return response.data.universitys; // Accessing the universitys array from the response
    } catch (error) {
      throw new Error("Error fetching university data");
    }
  },
};

const University = () => {
  const { data, isLoading, isError } = useQuery(universityQuery);

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching data</div>;

  if (!Array.isArray(data) || data.length === 0) {
    return <div>No university data available</div>;
  }

  return (
    <Wrapper>
      <div>
        <h4 className="form-title">University List</h4>
      </div>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Logo</th>
              <th>Establishment Year</th>
              <th>University Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Contact No.</th>
              <th>Website</th>
              <th>Status</th>
              <th>Edit</th>
              <th>Delete</th>
              {/* <th>Create Date</th> */}
              {/* <th>Last Update</th> */}
            </tr>
          </thead>
          <tbody>
            {data.map((university) => (
              <tr key={university._id}>
                <td className="CTableDataCell">
                  {university.university_logo != null && (
                    <img
                      src={`/uploads/${university.university_logo}`}
                      className="img-logo"
                    />
                  )}
                </td>
                <td className="CTableDataCell">
                  {university.university_establishment}
                </td>
                <td className="CTableDataCell">{university.university_name}</td>
                <td className="CTableDataCell">
                  {university.university_email}
                </td>
                <td className="CTableDataCell">
                  {university.university_address}
                </td>
                <td className="CTableDataCell">
                  {university.university_contact_no}
                </td>
                <td className="CTableDataCell">
                  {university.university_website}
                </td>
                <td className="CTableDataCell">
                  {university.university_status == 1 ? (
                    <Form
                      method="post"
                      action={`../university/${university._id}`}
                    >
                      <button className="btn status interview">Active</button>
                    </Form>
                  ) : (
                    <Form
                      method="post"
                      action={`../university/${university._id}`}
                    >
                      <button className="btn status declined">
                        Deactivate
                      </button>
                    </Form>
                  )}
                </td>
                <td className="CTableDataCell">
                  <Link
                    to={`../EditUniversity/${university._id}`}
                    className="btn status interview"
                  >
                    <FaPen />
                  </Link>
                </td>
                <td className="CTableDataCell">
                  <Form
                    method="post"
                    action={`../deleteUniversity/${university._id}`}
                  >
                    <button type="submit" className="btn status declined">
                      <MdDelete />
                    </button>
                  </Form>
                </td>
                {/* <td className="CTableDataCell">
                  {dayjs(university.createdAt).format("MMM Do, YYYY h:mm A")}
                </td> */}
                {/* <td className="CTableDataCell">
                  {dayjs(university.updatedAt).format("MMM Do, YYYY h:mm A")}
                </td> */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Wrapper>
  );
};

export default University;
