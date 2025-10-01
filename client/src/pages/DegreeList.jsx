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

const DegreeQuery = {
  queryKey: ["degree"],
  queryFn: async () => {
    try {
      const response = await customFetch.get("/degree");
      return {
        degrees: response.data.degrees,
        branches: response.data.branch,
      };
    } catch (error) {
      throw new Error("Error fetching Degree data");
    }
  },
};

const Degree = () => {
  const { data, isLoading, isError } = useQuery(DegreeQuery);

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching data</div>;

  if (!Array.isArray(data.degrees) || data.degrees.length === 0) {
    return <div>No Degree data available</div>;
  }

  return (
    <Wrapper>
      <div>
        <h4 className="form-title">Degree List</h4>
      </div>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Degree Codes</th>
              <th>Degree Name</th>
              <th>Semester</th>
              <th>Branch Codes</th>
              <th>Branch Names</th>
              <th>Edit Degree</th>
              <th>Edit Branches</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {data.degrees.map((Degree) => (
              <tr key={Degree._id}>
                <td className="CTableDataCell">{Degree.degree_code}</td>
                <td className="CTableDataCell">{Degree.degree_name}</td>
                <td className="CTableDataCell">{Degree.degree_sem}</td>
                <td className="CTableDataCell">
                  {Array.isArray(data.branches) &&
                    data.branches
                      .filter((branch) => branch.degree_id === Degree._id)
                      .map((branch) => (
                        <span key={branch._id}>
                          {branch.branch_code}
                          <br />
                        </span>
                      ))}
                </td>
                <td className="CTableDataCell">
                  {Array.isArray(data.branches) &&
                    data.branches
                      .filter((branch) => branch.degree_id === Degree._id)
                      .map((branch) => (
                        <span key={branch._id}>
                          {branch.branch_name}
                          <br />
                        </span>
                      ))}
                </td>
                <td className="CTableDataCell">
                  <Link
                    to={`../EditDegree/${Degree._id}`}
                    className="btn status interview"
                  >
                    <FaPen />
                  </Link>
                </td>
                <td className="CTableDataCell">
                  <Link
                    to={`../EditBranch/${Degree._id}`}
                    className="btn status interview"
                  >
                    <FaPen />
                  </Link>
                </td>
                <td className="CTableDataCell">
                  <Form method="post" action={`../deleteDegree/${Degree._id}`}>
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

export default Degree;
