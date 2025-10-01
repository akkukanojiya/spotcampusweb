import React, { useState } from "react";
import { FormRow } from "../components";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, redirect, useLoaderData } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { useQuery } from "@tanstack/react-query";

const singleDegreeQuery = (id) => {
  return {
    queryKey: ["degree", id],
    queryFn: async () => {
      const { data } = await customFetch.get(`/degree/${id}`);
      return data;
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ params }) => {
    try {
      await queryClient.ensureQueryData(singleDegreeQuery(params.id));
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
    try {
      await customFetch.patch(`/degree/${params.id}`, data);
      queryClient.invalidateQueries(["degree"]);
      toast.success("Degree edited successfully");
      return redirect("/DashboardLayout/DegreeList");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const EditDegree = () => {
  const id = useLoaderData();
  const {
    data: { degree },
  } = useQuery(singleDegreeQuery(id));

  return (
    <Wrapper>
      <Form method="post" className="form">
        <h4 className="form-title">Edit Degree</h4>
        <div className="form-center">
          <FormRow
            type="text"
            name="degree_name"
            labelText="Degree Name"
            defaultValue={degree.degree_name}
            required
          />
          <FormRow
            type="text"
            name="degree_code"
            labelText="Degree Code"
            defaultValue={degree.degree_code}
            required
          />
          <FormRow
            type="text"
            name="degree_sem"
            labelText="Semester"
            defaultValue={degree.degree_sem}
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

export default EditDegree;
