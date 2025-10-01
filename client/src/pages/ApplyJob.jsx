import React from "react";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { redirect } from "react-router-dom";

export const actionApplyJob =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.post(`/application/${params.job_id}`);
      queryClient.invalidateQueries(["application"]);
      toast.success("Application add successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/ApplyList");
  };
