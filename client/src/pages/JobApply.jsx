import React, { useState, useEffect } from "react";
import {
  FaBriefcase,
  FaRupeeSign,
  FaLocationArrow,
  FaGoogle,
  FaSortNumericDown,
} from "react-icons/fa";
import { useLoaderData } from "react-router-dom";
import { Form, redirect } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch";
import { useQuery } from "@tanstack/react-query";
import Wrapper from "../assets/wrappers/Job";
import JobInfo from "../components/JobInfo";
import { ImLocation, ImOffice } from "react-icons/im";
import { MdContactPage, MdEmail } from "react-icons/md";
import { BsGraphUpArrow, BsPersonWorkspace } from "react-icons/bs";
import { IoInformationCircleOutline, IoTimerOutline } from "react-icons/io5";
import { useDashboardContext } from "../pages/DashboardLayout";

const singleJobQuery = (id) => {
  return {
    queryKey: ["jobs", id],
    queryFn: async () => {
      const { data } = await customFetch.get(`/jobs/${id}`);
      return data;
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ params }) => {
    try {
      await queryClient.ensureQueryData(singleJobQuery(params.id));
      return params.id;
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return redirect("/DashboardLayout/all-jobs");
    }
  };

export const action =
  (queryClient) =>
  async ({ request, params }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);
    try {
      await customFetch.patch(`/jobs/${params.id}`, data);
      queryClient.invalidateQueries(["jobs"]);
      toast.success("Job Apply successfully");
      return redirect("/DashboardLayout/all-jobs");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const EditJob = () => {
  const id = useLoaderData();
  const {
    data: { job, company },
  } = useQuery(singleJobQuery(id));

  const [showApplyButton, setShowApplyButton] = useState(true);

  useEffect(() => {
    // Convert job_reg_end_date to a Date object
    const jobEndDate = new Date(job.job_reg_end_date);
    // Get current date
    const currentDate = new Date();

    // Compare job end date with current date
    if (jobEndDate <= currentDate) {
      setShowApplyButton(false);
    } else {
      setShowApplyButton(true);
    }
  }, [job.job_reg_end_date]);

  const { user } = useDashboardContext();

  return (
    <Wrapper>
      <header>
        <div className="main-logo">
          {company.company_logo != null && (
            <img
              src={`/uploads/${company.company_logo}`}
              className="img-logo"
            />
          )}
        </div>
        <div className="info">
          <div className="content">
            <div className="content-center">
              <JobInfo icon={<ImOffice />} text={company.company_name} />
              <JobInfo icon={<MdEmail />} text={company.company_email} />
              <JobInfo
                icon={<MdContactPage />}
                text={company.company_contact}
              />
              <JobInfo icon={<ImLocation />} text={company.company_address} />
              <JobInfo icon={<FaGoogle />} text={company.company_website} />
            </div>
          </div>
        </div>
      </header>
      <div className="content">
        <div className="content-center">
          <JobInfo icon={<FaLocationArrow />} text={job.job_title} />
          <JobInfo icon={<FaRupeeSign />} text={job.job_salary} />
          <JobInfo
            icon={<BsGraphUpArrow />}
            text={`Position:- ${job.job_position}`}
          />
          <JobInfo icon={<IoTimerOutline />} text={`Type:- ${job.job_type}`} />
          <JobInfo
            icon={<FaSortNumericDown />}
            text={`No of Position:- ${job.job_noofposition}`}
          />
          <JobInfo
            icon={<BsPersonWorkspace />}
            text={`Experience:- ${job.job_exp}`}
          />
          <JobInfo icon={<FaBriefcase />} text={`Skills:- ${job.job_skills}`} />
          <JobInfo
            icon={<IoInformationCircleOutline />}
            text={`Description:- ${job.job_desc}`}
          />
        </div>
        <footer className="actions">
          <Form method="post" action={`../ApplyJob/${job._id}`}>
            {showApplyButton &&
            job.job_status == 1 &&
            user.student_image &&
            user.student_current_sem &&
            user.student_cv &&
            user.student_last_marksheet &&
            user.student_status == 1 ? (
              <button type="submit" className="btn delete-btn">
                Apply
              </button>
            ) : (
              <button className="btn delete-btn" disabled>
                Please Complete Profile
              </button>
            )}
          </Form>
        </footer>
      </div>
    </Wrapper>
  );
};

export default EditJob;
