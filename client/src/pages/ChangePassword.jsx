import React from "react";
import { SubmitBtn } from "../components";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { redirect, useOutletContext } from "react-router-dom";
import { Form } from "react-router-dom";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";

export const action =
  (queryClient) =>
  async ({ request }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);
    try {
      await customFetch.patch("/users/updatePassword", data);
      queryClient.invalidateQueries(["user"]);
      toast.success("Password updated successfully");
      return redirect("/DashboardLayout");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return null;
    }
  };

const Profile = () => {
  const { user } = useOutletContext();
  const { role } = user;
  return (
    <Wrapper>
      <Form method="post" className="form" encType="multipart/form-data">
        <h4 className="form-title">Password Change</h4>
        <div className="form-center">
          {/* Student */}
          {role === "Student" && (
            <div className="form-row">
              <label htmlFor="old_password" className="form-label">
                Old Password
              </label>
              <input
                type="password"
                name="old_password"
                className="form-input"
              />
            </div>
          )}
          {role === "Student" && (
            <div className="form-row">
              <label htmlFor="new_password" className="form-label">
                New Password
              </label>
              <input
                type="password"
                name="new_password"
                className="form-input"
              />
            </div>
          )}
          {role === "Student" && (
            <div className="form-row">
              <label htmlFor="confirm_password" className="form-label">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirm_password"
                className="form-input"
              />
            </div>
          )}
          {/* University */}
          {role === "University" && (
            <div className="form-row">
              <label htmlFor="old_password" className="form-label">
                Old Password
              </label>
              <input
                type="password"
                name="old_password"
                className="form-input"
              />
            </div>
          )}
          {role === "University" && (
            <div className="form-row">
              <label htmlFor="new_password" className="form-label">
                New Password
              </label>
              <input
                type="password"
                name="new_password"
                className="form-input"
              />
            </div>
          )}
          {role === "University" && (
            <div className="form-row">
              <label htmlFor="confirm_password" className="form-label">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirm_password"
                className="form-input"
              />
            </div>
          )}
          {/* College */}
          {role === "College" && (
            <div className="form-row">
              <label htmlFor="old_password" className="form-label">
                Old Password
              </label>
              <input
                type="password"
                name="old_password"
                className="form-input"
              />
            </div>
          )}
          {role === "College" && (
            <div className="form-row">
              <label htmlFor="new_password" className="form-label">
                New Password
              </label>
              <input
                type="password"
                name="new_password"
                className="form-input"
              />
            </div>
          )}
          {role === "College" && (
            <div className="form-row">
              <label htmlFor="confirm_password" className="form-label">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirm_password"
                className="form-input"
              />
            </div>
          )}
          {/* TPO */}
          {role === "TPO" && (
            <div className="form-row">
              <label htmlFor="old_password" className="form-label">
                Old Password
              </label>
              <input
                type="password"
                name="old_password"
                className="form-input"
              />
            </div>
          )}
          {role === "TPO" && (
            <div className="form-row">
              <label htmlFor="new_password" className="form-label">
                New Password
              </label>
              <input
                type="password"
                name="new_password"
                className="form-input"
              />
            </div>
          )}
          {role === "TPO" && (
            <div className="form-row">
              <label htmlFor="confirm_password" className="form-label">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirm_password"
                className="form-input"
              />
            </div>
          )}
          {/* Company */}
          {role === "Company" && (
            <div className="form-row">
              <label htmlFor="old_password" className="form-label">
                Old Password
              </label>
              <input
                type="password"
                name="old_password"
                className="form-input"
              />
            </div>
          )}
          {role === "Company" && (
            <div className="form-row">
              <label htmlFor="new_password" className="form-label">
                New Password
              </label>
              <input
                type="password"
                name="new_password"
                className="form-input"
              />
            </div>
          )}
          {role === "Company" && (
            <div className="form-row">
              <label htmlFor="confirm_password" className="form-label">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirm_password"
                className="form-input"
              />
            </div>
          )}
          {/* Admin */}
          {role === "Admin" && (
            <div className="form-row">
              <label htmlFor="old_password" className="form-label">
                Old Password
              </label>
              <input
                type="password"
                name="old_password"
                className="form-input"
              />
            </div>
          )}
          {role === "Admin" && (
            <div className="form-row">
              <label htmlFor="new_password" className="form-label">
                New Password
              </label>
              <input
                type="password"
                name="new_password"
                className="form-input"
              />
            </div>
          )}
          {role === "Admin" && (
            <div className="form-row">
              <label htmlFor="confirm_password" className="form-label">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirm_password"
                className="form-input"
              />
            </div>
          )}
          <SubmitBtn formBtn />
        </div>
      </Form>
    </Wrapper>
  );
};

export default Profile;
