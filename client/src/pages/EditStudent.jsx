import React, { useState, useEffect } from "react";
import { FormRow } from "../components";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { useLoaderData, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const singleStudentQuery = (id) => {
  return {
    queryKey: ["student", id],
    queryFn: async () => {
      const { data } = await customFetch.get(`/student/${id}`);
      return data;
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ params }) => {
    try {
      await queryClient.ensureQueryData(singleStudentQuery(params.id));
      return params.id;
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return redirect("/DashboardLayout/StudentList");
    }
  };
export const action =
  (queryClient) =>
  async ({ request, params }) => {
    const formData = await request.formData();
    const data = {};

    // Iterate through formData entries
    for (const [key, value] of formData.entries()) {
      // Check if student_image is not empty
      if (key === "student_image" && value === "") {
        continue; // Skip adding it to the data object
      }
      // Add other fields to the data object
      data[key] = value;
    }
    try {
      await customFetch.patch(`/student/${params.id}`, data);
      queryClient.invalidateQueries(["student"]);
      toast.success("Student edited successfully");
      return redirect("/DashboardLayout/StudentList");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const EditStudent = () => {
  const id = useLoaderData();
  const {
    data: { student },
  } = useQuery(singleStudentQuery(id));
  const [degrees, setDegree] = useState([]);
  const [branches, setBranches] = useState([]);
  useEffect(() => {
    const fetchDegree = async () => {
      try {
        const response = await customFetch.get("degree");
        setDegree(response.data.degrees);
      } catch (error) {
        toast.error("Failed to fetch degree");
      }
    };
    fetchDegree();
  }, []);
  const handleDegreeChange = async (degreeId) => {
    try {
      const response = await customFetch.get(`/dropdown/branch/${degreeId}`);
      setBranches(response.data.branches);
    } catch (error) {
      toast.error("Failed to fetch branches");
    }
  };
  return (
    <Wrapper>
      <Form method="post" className="form">
        <h4 className="form-title">Edit Student</h4>
        <div className="form-center">
          <FormRow
            type="text"
            name="student_name"
            labelText="Student Name"
            defaultValue={student.student_name}
            required
          />
          <FormRow
            type="text"
            name="student_enrollment"
            labelText="Enrollment No"
            defaultValue={student.student_enrollment}
            required
          />
          <div className="form-row">
            <label htmlFor="degree_id" className="form-label">
              Degree
            </label>
            <select
              name="degree_id"
              id="degree_id"
              className="form-select"
              onChange={(e) => handleDegreeChange(e.target.value)}
              required
            >
              <option>---Select Degree---</option>
              {degrees.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.degree_name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-row">
            <label htmlFor="branch_id" className="form-label">
              Branch Name
            </label>
            <select name="branch_id" id="branch_id" className="form-select">
              <option>---Select Branch---</option>
              {branches.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.branch_name}
                </option>
              ))}
            </select>
          </div>
          <FormRow
            type="text"
            name="student_current_sem"
            labelText="Semester"
            defaultValue={student.student_current_sem}
            required
          />
          <FormRow
            type="text"
            name="student_total_backlog"
            labelText="Backlog"
            defaultValue={student.student_total_backlog}
            required
          />
        </div>
        <button type="submit" className="btn form-btn">
          Submit
        </button>
      </Form>
    </Wrapper>
  );
};

export default EditStudent;
