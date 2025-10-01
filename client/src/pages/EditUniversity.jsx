import React from "react";
import { FormRow } from "../components";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { useLoaderData } from "react-router-dom";
import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { useQuery } from "@tanstack/react-query";

const singleUniversityQuery = (id) => {
  return {
    queryKey: ["university", id],
    queryFn: async () => {
      const { data } = await customFetch.get(`/university/${id}`);
      return data;
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ params }) => {
    try {
      await queryClient.ensureQueryData(singleUniversityQuery(params.id));
      return params.id;
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return redirect("/DashboardLayout/UniversityList");
    }
  };

export const action =
  (queryClient) =>
  async ({ request, params }) => {
    const formData = await request.formData();

    const file = formData.get("college_logo");
    if (file && file.size > 500000) {
      toast.error("Image size too large");
      return null;
    }

    try {
      await customFetch.patch(`/university/${params.id}`, formData);
      queryClient.invalidateQueries(["university"]);
      toast.success("University edited successfully");
      return redirect("/DashboardLayout/UniversityList");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const EditUniversity = () => {
  const id = useLoaderData();
  const {
    data: { university },
  } = useQuery(singleUniversityQuery(id));
  return (
    <Wrapper>
      <Form method="post" className="form" encType="multipart/form-data">
        <h4 className="form-title">Edit University</h4>
        <div className="form-center">
          <FormRow
            type="text"
            name="university_establishment"
            labelText="Establishment Year"
            defaultValue={university.university_establishment}
            required
          />
          <FormRow
            type="text"
            name="university_name"
            labelText="University Name"
            defaultValue={university.university_name}
            required
          />
          <FormRow
            type="email"
            name="university_email"
            labelText="Email"
            defaultValue={university.university_email}
            required
          />
          <FormRow
            type="text"
            name="university_contact_no"
            labelText="Contact No."
            defaultValue={university.university_contact_no}
            required
          />
          <FormRow
            type="text"
            name="university_website"
            defaultValue={university.university_website}
            labelText="Website"
          />
          <FormRow
            type="text"
            name="university_address"
            labelText="Address"
            defaultValue={university.university_address}
            required
          />
          <FormRow
            type="file"
            id="university_logo"
            name="university_logo"
            className="form-input"
            labelText="Logo (max 0.5 MB)"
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

export default EditUniversity;
