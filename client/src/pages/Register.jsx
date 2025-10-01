import React, { useState, useEffect } from "react";
import { Form, redirect, Link } from "react-router-dom";
import Wrapper from "../assets/wrappers/RegisterAndLoginPage";
import { Logo, FormRow, SubmitBtn } from "../components";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";

export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  try {
    await customFetch.post("/register/", data);
    toast.success("Registration successful");
    return redirect("/login");
  } catch (error) {
    toast.error(error?.response?.data?.msg);
    return error;
  }
};

const Register = () => {
  const [universities, setUniversities] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [branches, setBranches] = useState([]);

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

  const handleUniversityChange = async (universityId) => {
    try {
      const response = await customFetch.get(
        `/dropdown/college/${universityId}`
      );
      setColleges(response.data.colleges);
      setDegrees([]);
      setBranches([]);
    } catch (error) {
      toast.error("Failed to fetch colleges");
    }
  };

  const handleCollegeChange = async (collegeId) => {
    try {
      const response = await customFetch.get(`/dropdown/degree/${collegeId}`);
      setDegrees(response.data.degrees);
      setBranches([]);
    } catch (error) {
      toast.error("Failed to fetch degrees");
    }
  };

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
        <Logo />
        <h4>Register</h4>
        <FormRow
          type="text"
          name="student_name"
          labelText="Student Name"
          required
        />
        <FormRow
          type="text"
          name="student_enrollment"
          labelText="Enrollment"
          required
        />
        <FormRow type="email" name="student_email" labelText="Email" required />
        <FormRow
          type="text"
          name="student_contact"
          labelText="contact Number"
          required
        />
        <div className="form-row">
          <label htmlFor="university_id" className="form-label">
            University Name
          </label>
          <select
            name="university_id"
            id="university_id"
            className="form-select"
            onChange={(e) => handleUniversityChange(e.target.value)}
            required
          >
            <option>---Select University---</option>
            {universities.map((item) => (
              <option key={item._id} value={item._id}>
                {item.university_name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label htmlFor="college_id" className="form-label">
            College Name
          </label>
          <select
            name="college_id"
            id="college_id"
            className="form-select"
            onChange={(e) => handleCollegeChange(e.target.value)}
            required
          >
            <option>---Select College---</option>
            {colleges.map((item) => (
              <option key={item._id} value={item._id}>
                {item.college_name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label htmlFor="degree_id" className="form-label">
            Degree Name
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
          <select
            name="branch_id"
            id="branch_id"
            className="form-select"
            required
          >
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
          name="student_total_backlog"
          labelText="Total Backlog"
          required
        />
        {/* <FormRow
          type="text"
          name="student_current_sem"
          labelText="Current Semester"
          required
        /> */}
        <FormRow
          type="password"
          name="student_password"
          labelText="Password"
          required
        />
        <SubmitBtn />
        <p>
          Already a member?
          <Link to="/login" className="member-btn">
            Login
          </Link>
        </p>
      </Form>
    </Wrapper>
  );
};

export default Register;
