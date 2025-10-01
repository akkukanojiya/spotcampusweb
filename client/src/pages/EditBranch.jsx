import React, { useState } from "react";
import { Form, redirect, useLoaderData } from "react-router-dom";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import customFetch from "../utils/customFetch";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { MdAdd, MdDelete } from "react-icons/md";

const singleBranchQuery = (id) => {
  return {
    queryKey: ["branch", id],
    queryFn: async () => {
      const { data } = await customFetch.get(`/branch/branch/${id}`);
      return data;
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ params }) => {
    try {
      await queryClient.ensureQueryData(singleBranchQuery(params.id));
      return params.id;
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return redirect("/DashboardLayout/DegreeList");
    }
  };

export const action =
  (queryClient) =>
  async ({ request, params }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    const branchDetails = [];
    for (const key in data) {
      if (key.startsWith("branch_code")) {
        const index = key.substring("branch_code".length);
        const branchCode = data[`branch_code${index}`];
        const branchName = data[`branch_name${index}`];
        const branchId = data[`branch_id${index}`];
        branchDetails.push({
          branch_code: branchCode,
          branch_name: branchName,
          degree_id: params.id,
          branch_id: branchId,
        });
        delete data[`branch_code${index}`];
        delete data[`branch_name${index}`];
        delete data[`branch_id${index}`];
      }
    }
    if (branchDetails.length > 0) {
      try {
        await customFetch.patch(`/branch/update`, {
          branches: branchDetails,
        });
        queryClient.invalidateQueries(["branch"]);
        toast.success("Branch updated successfully");
        return redirect("/DashboardLayout/DegreeList");
      } catch (error) {
        toast.error(error?.response?.data?.msg);
        return error;
      }
    } else {
      return redirect("/DashboardLayout/DegreeList");
    }
  };

const EditBranch = () => {
  const [rows, setRows] = useState([]);
  const [branch, setBranch] = useState([]);

  const addRow = () => {
    const newRow = { branch_code: "", branch_name: "", branch_id: "" };
    setRows([...rows, newRow]);
    setBranch([...branch, newRow]);
  };

  const deleteBranchFromDB = async (branchId) => {
    try {
      await customFetch.delete(`/branch/${branchId}`);
      toast.success("Branch deleted successfully");
    } catch (error) {
      toast.error("Failed to delete branch");
    }
  };

  const deleteRow = async (index) => {
    const branchId = branch[index]._id;

    if (branchId) {
      await deleteBranchFromDB(branchId);
    }

    const newRows = [...rows];
    newRows.splice(index, 1);
    setRows(newRows);

    const newBranch = [...branch];
    newBranch.splice(index, 1);
    setBranch(newBranch);
  };

  const id = useLoaderData();
  const { data: { branch: fetchedBranch } = { branch: [] } } = useQuery(
    singleBranchQuery(id)
  );

  React.useEffect(() => {
    setBranch(fetchedBranch);
    setRows(fetchedBranch);
  }, [fetchedBranch]);

  return (
    <Wrapper>
      <Form method="post" className="form">
        <h4 className="form-title">Edit Branch</h4>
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
                {rows.map((branchData, index) => (
                  <tr key={index}>
                    <td className="CTableDataCell">
                      <input
                        type="text"
                        name={`branch_code${index}`}
                        value={branchData.branch_code || ""}
                        onChange={(e) => {
                          const updatedBranch = [...branch];
                          updatedBranch[index].branch_code = e.target.value;
                          setBranch(updatedBranch);
                        }}
                        className="form-input"
                      />
                      <input
                        type="hidden"
                        name={`branch_id${index}`}
                        value={branchData._id || ""}
                      />
                    </td>
                    <td className="CTableDataCell">
                      <input
                        type="text"
                        name={`branch_name${index}`}
                        value={branchData.branch_name || ""}
                        onChange={(e) => {
                          const updatedBranch = [...branch];
                          updatedBranch[index].branch_name = e.target.value;
                          setBranch(updatedBranch);
                        }}
                        className="form-input"
                      />
                    </td>
                    <td className="CTableDataCell">
                      {index === rows.length - 1 && (
                        <button
                          type="button"
                          className="btn status interview m-2"
                          onClick={() => addRow()}
                        >
                          <MdAdd />
                        </button>
                      )}
                      <button
                        type="button"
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

export default EditBranch;
