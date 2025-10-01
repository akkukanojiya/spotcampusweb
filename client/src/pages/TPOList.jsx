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

const TPOQuery = {
  queryKey: ["tpo"],
  queryFn: async () => {
    try {
      const response = await customFetch.get("/tpo");
      return {
        tpos: response.data.tpos,
        degree: response.data.degree,
      };
    } catch (error) {
      throw new Error("Error fetching TPO data");
    }
  },
};

const TPO = () => {
  const { data, isLoading, isError } = useQuery(TPOQuery);

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching data</div>;

  if (!Array.isArray(data.tpos) || data.tpos.length === 0) {
    return <div>No TPO data available</div>;
  }

  return (
    <Wrapper>
      <div>
        <h4 className="form-title">TPO List</h4>
      </div>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>TPO Name</th>
              <th>Email</th>
              <th>Contact No.</th>
              <th>Degree</th>
              <th>Status</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {data.tpos.map((TPO) => (
              <tr key={TPO._id}>
                <td className="CTableDataCell">
                  {TPO.tpo_image != null && (
                    <img
                      src={`/uploads/${TPO.tpo_image}`}
                      className="img-logo"
                    />
                  )}
                </td>
                <td className="CTableDataCell">{TPO.tpo_name}</td>
                <td className="CTableDataCell">{TPO.tpo_email}</td>
                <td className="CTableDataCell">{TPO.tpo_contact}</td>
                <td className="CTableDataCell">
                  {
                    data.degree.find((deg) => deg._id === TPO.tpo_degree)
                      ?.degree_name
                  }
                </td>
                <td className="CTableDataCell">
                  {TPO.tpo_status == 1 ? (
                    <Form method="post" action={`../TPO/${TPO._id}`}>
                      <button className="btn status interview">Active</button>
                    </Form>
                  ) : (
                    <Form method="post" action={`../TPO/${TPO._id}`}>
                      <button className="btn status declined">
                        Deactivate
                      </button>
                    </Form>
                  )}
                </td>
                <td className="CTableDataCell">
                  <Link
                    to={`../EditTPO/${TPO._id}`}
                    className="btn status interview"
                  >
                    <FaPen />
                  </Link>
                </td>
                <td className="CTableDataCell">
                  <Form method="post" action={`../deleteTPO/${TPO._id}`}>
                    <button type="submit" className="btn status declined">
                      <MdDelete />
                    </button>
                  </Form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Wrapper>
  );
};

export default TPO;
