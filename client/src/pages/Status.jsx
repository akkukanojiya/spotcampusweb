import React from "react";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { redirect } from "react-router-dom";

export const actionUniversity =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.patch(`/university/updateStatus/${params.id}`);
      queryClient.invalidateQueries(["university"]);
      toast.success("University Update successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/UniversityList");
  };

export const actionCollege =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.patch(`/college/updateStatus/${params.id}`);
      queryClient.invalidateQueries(["college"]);
      toast.success("College Update successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/CollegeList");
  };

export const actionJob =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.patch(`/jobs/updateStatus/${params.id}`);
      queryClient.invalidateQueries(["jobs"]);
      toast.success("Job Update successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/JobList");
  };

export const actionCompany =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.patch(
        `/company/updateStatus/${params.id}/${params.status}`
      );
      queryClient.invalidateQueries(["company"]);
      toast.success("Company Update successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/CompanyList");
  };

export const actionStudent =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.patch(
        `/student/updateStatus/${params.id}/${params.status}`
      );
      queryClient.invalidateQueries(["student"]);
      toast.success("Student Update successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/StudentList");
  };

export const actionApplication =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.patch(
        `/application/updateStatus/${params.id}/${params.status}`
      );
      queryClient.invalidateQueries(["application"]);
      toast.success("Application Update successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect(`/DashboardLayout/JobApplyList/${params.job_id}`);
  };

export const actionDecision =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.patch(
        `/application/updateDecision/${params.id}/${params.status}`
      );
      queryClient.invalidateQueries(["application"]);
      toast.success("Application Update successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/ApplyList");
  };

export const actionTPO =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.patch(`/TPO/updateStatus/${params.id}`);
      queryClient.invalidateQueries(["TPO"]);
      toast.success("TPO Update successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/TPOList");
  };
