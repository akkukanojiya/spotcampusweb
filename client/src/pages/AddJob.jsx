import React, { useState, useEffect } from "react";
import { FormRow, FormRowSelect } from "../components";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { JOB_TYPE } from "../utils/constants";
import { MdAdd, MdDelete } from "react-icons/md";

export const action =
  (queryClient) =>
  async ({ request }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    // Extract level details from the form data
    const levelDetails = [];
    for (const key in data) {
      if (key.startsWith("level_type")) {
        const index = key.substring("level_type".length);
        const leveltype = data[`level_type${index}`];
        const levelname = data[`level_name${index}`];
        levelDetails.push({
          level_type: leveltype,
          level_name: levelname,
        });
        delete data[`level_type${index}`];
        delete data[`level_name${index}`];
      }
    }

    // Extract university, college, degree, and branch details from the form data
    const entryDetails = [];
    for (const key in data) {
      if (key.startsWith("job_university_id")) {
        const index = key.substring("job_university_id".length);
        const universityId = data[`job_university_id${index}`];
        const collegeId = data[`job_college_id${index}`];
        const degreeId = data[`job_degree_id${index}`];
        const branchId = data[`job_branch_id${index}`];
        entryDetails.push({
          job_university_id: universityId,
          job_college_id: collegeId,
          job_degree_id: degreeId,
          job_branch_id: branchId,
        });
        delete data[`job_university_id${index}`];
        delete data[`job_college_id${index}`];
        delete data[`job_degree_id${index}`];
        delete data[`job_branch_id${index}`];
      }
    }

    try {
      await customFetch.post("/jobs", {
        ...data,
        joblevel: levelDetails,
        jobEntries: entryDetails,
      });
      queryClient.invalidateQueries(["jobs"]);
      toast.success("Job added successfully");
      return redirect("/DashboardLayout/jobList");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const AddJob = () => {
  // State for managing rows
  const [rows, setRows] = useState([{ level_type: "", level_name: "" }]);
  const [entries, setEntries] = useState([
    {
      university: "",
      colleges: [],
      college: "",
      degrees: [],
      degree: "",
      branches: [],
      branch: "",
    },
  ]);

  // Function to add a new row
  const addRow = () => {
    setRows([...rows, { level_type: "", level_name: "" }]);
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

  // Function to add a new entry
  const addEntry = () => {
    setEntries([
      ...entries,
      {
        university: "",
        colleges: [],
        college: "",
        degrees: [],
        degree: "",
        branches: [],
        branch: "",
      },
    ]);
  };

  // Function to delete an entry
  const deleteEntry = (index) => {
    if (entries.length === 1) {
      // If only one entry, do nothing
      return;
    }
    const newEntries = [...entries];
    newEntries.splice(index, 1);
    setEntries(newEntries);
  };

  const [universities, setUniversities] = useState([]);

  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        const response = await customFetch.get("dropdown/universities");
        setUniversities(response.data.universities);
      } catch (error) {
        toast.error("Failed to fetch universities");
      }
    };
    fetchUniversities();
  }, []);

  const handleUniversityChange = async (universityId, entryIndex) => {
    try {
      const response = await customFetch.get(
        `/dropdown/college/${universityId}`
      );
      const updatedEntries = entries.map((entry, index) =>
        index === entryIndex
          ? {
              ...entry,
              university: universityId,
              colleges: response.data.colleges,
              college: "",
              degrees: [],
              degree: "",
              branches: [],
              branch: "",
            }
          : entry
      );
      setEntries(updatedEntries);
    } catch (error) {
      toast.error("Failed to fetch colleges");
    }
  };

  const handleCollegeChange = async (collegeId, entryIndex) => {
    try {
      const response = await customFetch.get(`/dropdown/degree/${collegeId}`);
      const updatedEntries = entries.map((entry, index) =>
        index === entryIndex
          ? {
              ...entry,
              college: collegeId,
              degrees: response.data.degrees,
              degree: "",
              branches: [],
              branch: "",
            }
          : entry
      );
      setEntries(updatedEntries);
    } catch (error) {
      toast.error("Failed to fetch degrees");
    }
  };

  const handleDegreeChange = async (degreeId, entryIndex) => {
    try {
      const response = await customFetch.get(`/dropdown/branch/${degreeId}`);
      const updatedEntries = entries.map((entry, index) =>
        index === entryIndex
          ? {
              ...entry,
              degree: degreeId,
              branches: response.data.branches,
              branch: "",
            }
          : entry
      );
      setEntries(updatedEntries);
    } catch (error) {
      toast.error("Failed to fetch branches");
    }
  };

  const handleBranchChange = (branchId, entryIndex) => {
    const updatedEntries = entries.map((entry, index) =>
      index === entryIndex ? { ...entry, branch: branchId } : entry
    );
    setEntries(updatedEntries);
  };

  return (
    <Wrapper>
      <Form method="post" className="form">
        <h4 className="form-title">add job</h4>
        <div className="form-center">
          <FormRow
            type="text"
            name="job_title"
            labelText="Job Title"
            required
          />
          <FormRow
            type="text"
            name="job_position"
            labelText="Job Position"
            required
          />
          <FormRow type="text" name="job_skills" labelText="Job Skill" />
          <FormRowSelect
            labelText="Job Type"
            name="job_type"
            defaultValue={JOB_TYPE.FULL_TIME}
            list={Object.values(JOB_TYPE)}
            required
          />
          <FormRow
            type="date"
            name="job_reg_end_date"
            labelText="End Date"
            required
          />
          <FormRow type="text" name="job_salary" labelText="Salary" required />
          <FormRow
            type="text"
            name="job_noofposition"
            labelText="No of Position"
          />
          <FormRow type="text" name="job_exp" labelText="Experience" />
        </div>
        <div>
          <div className="form-row">
            <label htmlFor="job_desc" className="form-label">
              Job Description
            </label>
            <input
              type="text"
              id="job_desc"
              name="job_desc"
              className="form-textarea"
              required
            />
          </div>
        </div>
        <div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>University</th>
                  <th>College</th>
                  <th>Degree</th>
                  <th>Branch</th>
                  <th>Add/Delete</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, index) => (
                  <tr key={index}>
                    <td className="CTableDataCell">
                      <select
                        name={`job_university_id${index}`}
                        id={`job_university_id${index}`}
                        className="form-select"
                        onChange={(e) =>
                          handleUniversityChange(e.target.value, index)
                        }
                        value={entry.university}
                        required
                      >
                        <option>---Select University---</option>
                        {universities.map((item) => (
                          <option key={item._id} value={item._id}>
                            {item.university_name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="CTableDataCell">
                      <select
                        name={`job_college_id${index}`}
                        id={`job_college_id${index}`}
                        className="form-select"
                        onChange={(e) =>
                          handleCollegeChange(e.target.value, index)
                        }
                        value={entry.college}
                        required
                      >
                        <option>---Select College---</option>
                        {entry.colleges.map((item) => (
                          <option key={item._id} value={item._id}>
                            {item.college_name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="CTableDataCell">
                      <select
                        name={`job_degree_id${index}`}
                        id={`job_degree_id${index}`}
                        className="form-select"
                        onChange={(e) =>
                          handleDegreeChange(e.target.value, index)
                        }
                        value={entry.degree}
                        required
                      >
                        <option>---Select Degree---</option>
                        {entry.degrees.map((item) => (
                          <option key={item._id} value={item._id}>
                            {item.degree_name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="CTableDataCell">
                      <select
                        name={`job_branch_id${index}`}
                        id={`job_branch_id${index}`}
                        className="form-select"
                        onChange={(e) =>
                          handleBranchChange(e.target.value, index)
                        }
                        value={entry.branch}
                        required
                      >
                        <option>---Select Branch---</option>
                        {entry.branches.map((item) => (
                          <option key={item._id} value={item._id}>
                            {item.branch_name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="CTableDataCell">
                      {index === entries.length - 1 && (
                        <button
                          type="button"
                          className="btn status interview m-1"
                          onClick={addEntry}
                        >
                          <MdAdd />
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn status declined"
                        onClick={() => deleteEntry(index)}
                        disabled={entries.length === 1}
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
        <div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Round No</th>
                  <th>Round Name</th>
                  <th>Add/Delete</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index}>
                    <td className="CTableDataCell">
                      <input
                        type="text"
                        name={`level_type${index}`}
                        value={row.level_type}
                        onChange={(e) =>
                          setRows((prevRows) =>
                            prevRows.map((prevRow, i) =>
                              i === index
                                ? { ...prevRow, level_type: e.target.value }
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
                        name={`level_name${index}`}
                        value={row.level_name}
                        onChange={(e) =>
                          setRows((prevRows) =>
                            prevRows.map((prevRow, i) =>
                              i === index
                                ? { ...prevRow, level_name: e.target.value }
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
                          type="button"
                          className="btn status interview m-2"
                          onClick={addRow}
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

export default AddJob;
