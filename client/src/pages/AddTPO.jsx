import React, { useState, useEffect } from "react";
import { FormRow } from "../components";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";

export const action =
  (queryClient) =>
  async ({ request }) => {
    const formData = await request.formData();

    const file = formData.get("tpo_image");
    if (file && file.size > 500000) {
      toast.error("Image size too large");
      return null;
    }

    try {
      await customFetch.post("/tpo", formData);
      queryClient.invalidateQueries(["/tpo"]);
      toast.success("TPO added successfully");
      return redirect("/DashboardLayout/TPOList");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const AddTPO = () => {
  const [degrees, setDegree] = useState([]);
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
  return (
    <Wrapper>
      <Form method="post" className="form" encType="multipart/form-data">
        <h4 className="form-title">add TPO</h4>
        <div className="form-center">
          <FormRow type="text" name="tpo_name" labelText="TPO Name" required />
          <FormRow type="email" name="tpo_email" labelText="Email" required />
          <div className="form-row">
            <label htmlFor="college_university_id" className="form-label">
              Degree
            </label>
            <select
              name="tpo_degree"
              id="tpo_degree"
              className="form-select"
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
          <FormRow
            type="text"
            name="tpo_contact"
            labelText="Contact No."
            required
          />
          <FormRow
            type="password"
            name="tpo_password"
            labelText="Password"
            required
          />
          <FormRow
            type="file"
            id="tpo_image"
            name="tpo_image"
            className="form-input"
            labelText="Image (max 0.5 MB)"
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

export default AddTPO;
