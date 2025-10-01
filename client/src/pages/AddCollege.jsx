import React, { useState, useEffect } from "react";
import { FormRow } from "../components";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { useDashboardContext } from "./DashboardLayout";

export const action =
  (queryClient) =>
  async ({ request }) => {
    const formData = await request.formData();

    const file = formData.get("college_logo");
    if (file && file.size > 500000) {
      toast.error("Image size too large");
      return null;
    }

    try {
      await customFetch.post("/college", formData);
      queryClient.invalidateQueries(["/college"]);
      toast.success("College added successfully");
      return redirect("/DashboardLayout/CollegeList");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const AddCollege = () => {
  const { user } = useDashboardContext();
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
  return (
    <Wrapper>
      <Form method="post" className="form" encType="multipart/form-data">
        <h4 className="form-title">add College</h4>
        <div className="form-center">
          <FormRow
            type="text"
            name="college_code"
            labelText="College Code"
            required
          />
          <FormRow
            type="text"
            name="college_name"
            labelText="College Name"
            required
          />
          {user.role === "Admin" && (
            <div className="form-row">
              <label htmlFor="college_university_id" className="form-label">
                University Name
              </label>
              <select
                name="college_university_id"
                id="college_university_id"
                className="form-select"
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
          )}
          {user.role === "University" && (
            <input
              type="text"
              id={user._id}
              name="college_university_id"
              defaultValue={user._id}
              className="form-input"
              required
              hidden
            />
          )}
          <FormRow
            type="email"
            name="college_email"
            labelText="Email"
            required
          />
          <FormRow
            type="text"
            name="college_contact"
            labelText="Contact No."
            required
          />
          <FormRow type="text" name="college_website" labelText="Website" />
          <FormRow
            type="text"
            name="college_address"
            labelText="Address"
            required
          />
          <FormRow
            type="password"
            name="college_password"
            labelText="Password"
            required
          />
          <FormRow
            type="file"
            id="college_logo"
            name="college_logo"
            className="form-input"
            labelText="Logo (max 0.5 MB)"
            accept="image/*"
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

export default AddCollege;
