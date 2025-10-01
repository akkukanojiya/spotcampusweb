import React from "react";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { redirect } from "react-router-dom";

export const actionBranch =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.delete(`/branch/${params.id}`);
      queryClient.invalidateQueries(["branch"]);
      toast.success("Branch deleted successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/DegreeList");
  };

export const actionUniversity =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.delete(`/university/${params.id}`);
      queryClient.invalidateQueries(["university"]);
      toast.success("University deleted successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/UniversityList");
  };

export const actionCollege =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.delete(`/college/${params.id}`);
      queryClient.invalidateQueries(["college"]);
      toast.success("College deleted successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/CollegeList");
  };

export const actionCompany =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.delete(`/company/${params.id}`);
      queryClient.invalidateQueries(["company"]);
      toast.success("Company deleted successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/CompanyList");
  };

export const actionStudent =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.delete(`/student/${params.id}`);
      queryClient.invalidateQueries(["student"]);
      toast.success("Student deleted successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/StudentList");
  };

export const actionDegree =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.delete(`/degree/${params.id}`);
      queryClient.invalidateQueries(["degree"]);
      toast.success("Degree deleted successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/DegreeList");
  };

export const actionTPO =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.delete(`/tpo/${params.id}`);
      queryClient.invalidateQueries(["tpo"]);
      toast.success("TPO deleted successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/TPOList");
  };

export const actionJob =
  (queryClient) =>
  async ({ params }) => {
    try {
      await customFetch.delete(`/jobs/${params.id}`);
      queryClient.invalidateQueries(["jobs"]);
      toast.success("Job deleted successfully");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
    return redirect("/DashboardLayout/JobList");
  };
