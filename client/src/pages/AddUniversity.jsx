import React from "react";
import { FormRow } from "../components";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";

export const action =
  (queryClient) =>
  async ({ request }) => {
    const formData = await request.formData();

    const file = formData.get("university_logo");
    if (file && file.size > 500000) {
      toast.error("Image size too large");
      return null;
    }

    try {
      await customFetch.post("/university", formData);
      queryClient.invalidateQueries(["/university"]);
      toast.success("University added successfully");
      return redirect("/DashboardLayout/UniversityList");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const AddUniversity = () => {
  return (
    <Wrapper>
      <Form method="post" className="form" encType="multipart/form-data">
        <h4 className="form-title">add University</h4>
        <div className="form-center">
          <FormRow
            type="text"
            name="university_establishment"
            labelText="Establishment Year"
            required
          />
          <FormRow
            type="text"
            name="university_name"
            labelText="University Name"
            required
          />
          <FormRow
            type="email"
            name="university_email"
            labelText="Email"
            required
          />
          <FormRow
            type="text"
            name="university_contact_no"
            labelText="Contact No."
            required
          />
          <FormRow type="text" name="university_website" labelText="Website" />
          <FormRow
            type="text"
            name="university_address"
            labelText="Address"
            required
          />
          <FormRow
            type="password"
            name="university_password"
            labelText="Password"
            required
          />
          <FormRow
            type="file"
            id="university_logo"
            name="university_logo"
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

export default AddUniversity;
