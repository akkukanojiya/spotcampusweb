import React from "react";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Form, redirect, useOutletContext } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { useLoaderData } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const singleApplicationQuery = (id) => {
  return {
    queryKey: ["application", id],
    queryFn: async () => {
      const { data } = await customFetch.get(`/application/${id}`);
      return data;
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ params }) => {
    try {
      await queryClient.ensureQueryData(singleApplicationQuery(params.id));
      return params.id;
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return redirect(`/DashboardLayout/JobApplyList/${params.job_id}`);
    }
  };
export const action =
  (queryClient) =>
  async ({ request, params }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);
    try {
      await customFetch.patch(`/application/${params.id}`, data);
      queryClient.invalidateQueries(["application"]);
      toast.success("Application Update successfully");
      if (data.application_status) {
        return redirect(`/DashboardLayout/JobApplyList/${params.job_id}`);
      } else {
        return redirect("/DashboardLayout/ApplyList");
      }
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const UpdateLevel = () => {
  const id = useLoaderData();
  const {
    data: { application, joblevel },
  } = useQuery(singleApplicationQuery(id));
  const { user } = useOutletContext();
  const { role } = user;
  return (
    <Wrapper>
      <Form method="post" className="form">
        <h4 className="form-title">
          {role === "Company" ? "Update Application" : "Add Your Reason"}
        </h4>
        {role === "Company" ? (
          <div className="form-center">
            <div className="form-row">
              <label htmlFor="company_reason" className="form-label">
                Your Reason
              </label>
              <input
                type="text"
                id="company_reason"
                name="company_reason"
                className="form-textarea"
                defaultValue={application.company_reason}
              />
            </div>
            <div className="form-row">
              <label htmlFor="application_status" className="form-label">
                Application Level
              </label>
              <select
                name="application_status"
                id="application_status"
                className="form-select"
              >
                <option key="0" value="0">
                  ----Select----
                </option>
                {joblevel.map((joblevel) => (
                  <option
                    key={joblevel._id}
                    value={`${joblevel.level_type}-${joblevel.level_name}`}
                  >
                    {joblevel.level_type}-{joblevel.level_name}
                  </option>
                ))}
                <option key="1" value="1">
                  ----Selected----
                </option>
              </select>
            </div>
          </div>
        ) : (
          <div className="form-center">
            <div className="form-row">
              <label htmlFor="student_reason" className="form-label">
                Your Reason
              </label>
              <input
                type="text"
                id="student_reason"
                name="student_reason"
                className="form-textarea"
                defaultValue={application.student_reason}
              />
            </div>
          </div>
        )}
        <button type="submit" className="btn form-btn">
          Submit
        </button>
      </Form>
    </Wrapper>
  );
};

export default UpdateLevel;
