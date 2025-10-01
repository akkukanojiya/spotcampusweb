import React, { useState, useEffect } from "react";
import { FormRow } from "../components";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { useLoaderData } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const singleTPOQuery = (id) => {
  return {
    queryKey: ["tpo", id],
    queryFn: async () => {
      const { data } = await customFetch.get(`/tpo/${id}`);
      return data;
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ params }) => {
    try {
      await queryClient.ensureQueryData(singleTPOQuery(params.id));
      return params.id;
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return redirect("/DashboardLayout/TPOList");
    }
  };
export const action =
  (queryClient) =>
  async ({ request, params }) => {
    const formData = await request.formData();

    const file = formData.get("tpo_image");
    if (file && file.size > 500000) {
      toast.error("Image size too large");
      return null;
    }

    try {
      await customFetch.patch(`/tpo/${params.id}`, formData);
      queryClient.invalidateQueries(["tpo"]);
      toast.success("TPO edited successfully");
      return redirect("/DashboardLayout/TPOList");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const EditTPO = () => {
  const id = useLoaderData();
  const {
    data: { tpo },
  } = useQuery(singleTPOQuery(id));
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
        <h4 className="form-title">Edit TPO</h4>
        <div className="form-center">
          <FormRow
            type="text"
            name="tpo_name"
            labelText="TPO Name"
            defaultValue={tpo.tpo_name}
            required
          />
          <FormRow
            type="email"
            name="tpo_email"
            labelText="Email"
            defaultValue={tpo.tpo_email}
            required
          />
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
            defaultValue={tpo.tpo_contact}
            labelText="Contact No."
            required
          />
          <FormRow
            type="file"
            id="tpo_image"
            name="tpo_image"
            className="form-input"
            labelText="Image (max 0.5 MB)"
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

export default EditTPO;
