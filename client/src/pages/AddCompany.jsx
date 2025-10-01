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

    const file = formData.get("company_logo");
    if (file && file.size > 500000) {
      toast.error("Image size too large");
      return null;
    }

    try {
      await customFetch.post("/company", formData);
      queryClient.invalidateQueries(["/company"]);
      toast.success("Company added successfully");
      return redirect("/DashboardLayout/CompanyList");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const AddCompany = () => {
  return (
    <Wrapper>
      <Form method="post" className="form" encType="multipart/form-data">
        <h4 className="form-title">add Company</h4>
        <div className="form-center">
          <FormRow
            type="text"
            name="company_name"
            labelText="Company Name"
            required
          />
          <FormRow
            type="email"
            name="company_email"
            labelText="Email"
            required
          />
          <FormRow
            type="text"
            name="company_contact"
            labelText="Contact No."
            required
          />
          <FormRow type="text" name="company_website" labelText="Website" />
          <FormRow
            type="text"
            name="company_address"
            labelText="Address"
            required
          />
          <FormRow
            type="password"
            name="company_password"
            labelText="Password"
            required
          />
          <FormRow
            type="file"
            name="company_logo"
            id="company_logo"
            labelText="Logo (max 0.5 MB):"
            className="form-input"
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

export default AddCompany;
