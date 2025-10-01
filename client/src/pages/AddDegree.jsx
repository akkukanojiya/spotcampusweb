import React, { useState } from "react";
import { FormRow } from "../components";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { MdAdd, MdDelete } from "react-icons/md";

export const action =
  (queryClient) =>
  async ({ request }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    // Extract branch details from the form data
    const branchDetails = [];
    for (const key in data) {
      if (key.startsWith("branch_code")) {
        const index = key.substring("branch_code".length);
        const branchCode = data[`branch_code${index}`];
        const branchName = data[`branch_name${index}`];
        branchDetails.push({
          branch_code: branchCode,
          branch_name: branchName,
        });
        delete data[`branch_code${index}`];
        delete data[`branch_name${index}`];
      }
    }

    try {
      // Send degree data along with branch details to the API
      await customFetch.post("/degree", { ...data, branches: branchDetails });
      // Invalidate queries and show success message
      queryClient.invalidateQueries(["degree"]);
      toast.success("Degree & Branch added successfully");
      return redirect("/DashboardLayout/DegreeList");
    } catch (error) {
      // Show error message if request fails
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const AddDegree = () => {
  // State for managing rows
  const [rows, setRows] = useState([{ branch_code: "", branch_name: "" }]);

  // Function to add a new row
  const addRow = () => {
    setRows([...rows, { branch_code: "", branch_name: "" }]);
  };

  // Function to delete a row
  const deleteRow = (index) => {
    if (rows.length === 1) {
      // If only one row, do nothing
      return;
    }
    const newRows = [...rows];
    newRows.splice(index, 1);
    setRows(newRows);
  };

  return (
    <Wrapper>
      <Form method="post" className="form">
        <h4 className="form-title">add Degree</h4>
        <div className="form-center">
          <FormRow
            type="text"
            name="degree_name"
            labelText="Degree Name"
            required
          />
          <FormRow
            type="text"
            name="degree_code"
            labelText="Degree Code"
            required
          />
          <FormRow
            type="text"
            name="degree_sem"
            labelText="Semester"
            required
          />
        </div>
        <div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Branch Code</th>
                  <th>Branch Name</th>
                  <th>Add/Delete</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index}>
                    <td className="CTableDataCell">
                      <input
                        type="text"
                        name={`branch_code${index}`} // Updated name attribute
                        value={row.branch_code}
                        onChange={(e) =>
                          setRows((prevRows) =>
                            prevRows.map((prevRow, i) =>
                              i === index
                                ? { ...prevRow, branch_code: e.target.value }
                                : prevRow
                            )
                          )
                        }
                        className="form-input"
                        required
                      />
                    </td>
                    <td className="CTableDataCell">
                      <input
                        type="text"
                        name={`branch_name${index}`} // Updated name attribute
                        value={row.branch_name}
                        onChange={(e) =>
                          setRows((prevRows) =>
                            prevRows.map((prevRow, i) =>
                              i === index
                                ? { ...prevRow, branch_name: e.target.value }
                                : prevRow
                            )
                          )
                        }
                        className="form-input"
                        required
                      />
                    </td>
                    <td className="CTableDataCell">
                      {index === rows.length - 1 && (
                        <button
                          className="btn status interview m-2"
                          onClick={() => addRow()}
                        >
                          <MdAdd />
                        </button>
                      )}
                      <button
                        className="btn status declined"
                        onClick={() => deleteRow(index)}
                        disabled={rows.length === 1}
                      >
                        <MdDelete />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <button type="submit" className="btn form-btn">
          Submit
        </button>
      </Form>
    </Wrapper>
  );
};

export default AddDegree;
