import React from "react";
import { FormRow } from "../components";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { useLoaderData, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const singleCompanyQuery = (id) => {
  return {
    queryKey: ["company", id],
    queryFn: async () => {
      const { data } = await customFetch.get(`/company/${id}`);
      return data;
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ params }) => {
    try {
      await queryClient.ensureQueryData(singleCompanyQuery(params.id));
      return params.id;
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return redirect("/DashboardLayout/CompanyList");
    }
  };
export const action =
  (queryClient) =>
  async ({ request, params }) => {
    const formData = await request.formData();

    const file = formData.get("company_logo");
    if (file && file.size > 500000) {
      toast.error("Image size too large");
      return null;
    }

    try {
      await customFetch.patch(`/company/${params.id}`, formData);
      queryClient.invalidateQueries(["company"]);
      toast.success("Company edited successfully");
      return redirect("/DashboardLayout/CompanyList");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const EditCompany = () => {
  const id = useLoaderData();
  const {
    data: { company },
  } = useQuery(singleCompanyQuery(id));
  return (
    <Wrapper>
      <Form method="post" className="form" encType="multipart/form-data">
        <h4 className="form-title">Edit Company</h4>
        <div className="form-center">
          <FormRow
            type="text"
            name="company_name"
            labelText="Company Name"
            defaultValue={company.company_name}
            required
          />
          <FormRow
            type="email"
            name="company_email"
            labelText="Email"
            defaultValue={company.company_email}
            required
          />
          <FormRow
            type="text"
            name="company_contact"
            labelText="Contact No."
            defaultValue={company.company_contact}
            required
          />
          <FormRow
            type="text"
            name="company_website"
            labelText="Website"
            defaultValue={company.company_website}
          />
          <FormRow
            type="text"
            name="company_address"
            labelText="Address"
            defaultValue={company.company_address}
            required
          />
          <FormRow
            type="file"
            name="company_logo"
            id="company_logo"
            labelText="Logo (max 0.5 MB):"
            className="form-input"
            accept="image/*"
          />
        </div>
        <button type="submit" className="btn form-btn">
          Submit
        </button>
      </Form>
    </Wrapper>
  );
};

export default EditCompany;
