import React, { useState } from "react";
import { FormRow, SubmitBtn } from "../components";
import Wrapper from "../assets/wrappers/DashboardFormPage";
import { Link, redirect, useOutletContext } from "react-router-dom";
import { Form } from "react-router-dom";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";
import { FaEye, FaFileAlt } from "react-icons/fa";
import { BsFillFileEarmarkSpreadsheetFill } from "react-icons/bs";

export const action =
  (queryClient) =>
  async ({ request }) => {
    const formData = await request.formData();

    try {
      await customFetch.patch("/users/update-user", formData);
      queryClient.invalidateQueries(["user"]);
      toast.success("Profile updated successfully");
      return redirect("/DashboardLayout");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return null;
    }
  };

const Profile = () => {
  const [selected, setSelected] = useState(null);
  const { user } = useOutletContext();
  const {
    role,
    student_email,
    student_image,
    student_name,
    student_total_backlog,
    student_enrollment,
    student_contact,
    student_cv,
    student_skills,
    student_last_marksheet,
    student_current_sem,
    university_email,
    university_contact_no,
    university_website,
    university_logo,
    university_address,
    university_name,
    university_establishment,
    college_code,
    college_name,
    college_email,
    college_contact,
    college_website,
    college_logo,
    college_address,
    tpo_email,
    tpo_contact,
    tpo_image,
    tpo_name,
    company_email,
    company_contact,
    company_website,
    company_logo,
    company_address,
    company_name,
  } = user;

  const handleViewMore = () => {
    setSelected(true);
  };

  const handleClosePopup = () => {
    setSelected(null);
  };

  return (
    <Wrapper>
      {role === "Student" && (
        <div>
          <div className="row">
            <div className="col-4">
              <div className="col-12 text-center mb-3">
                <img
                  src={`/uploads/${student_image}`}
                  height={120}
                  className="rounded-circle"
                />
              </div>
              <div className="col-12 text-center mb-3">
                <button
                  className="btn status interview"
                  onClick={handleViewMore}
                >
                  Edit
                </button>
              </div>
            </div>
            <div className="col-8">
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Enrollment Number:</strong>
                </div>
                <div className="col-6">{student_enrollment}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Student Name:</strong>
                </div>
                <div className="col-6">{student_name}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Email:</strong>
                </div>
                <div className="col-6">{student_email}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Contact:</strong>
                </div>
                <div className="col-6">{student_contact}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Semester:</strong>
                </div>
                <div className="col-6">{student_current_sem}</div>
              </div>
              <div className="col-12 row mb-3">
                <div className="col-6">
                  <strong>Total Backlog:</strong>
                </div>
                <div className="col-6">{student_total_backlog}</div>
              </div>
              <div className="col-12 row mb-3">
                <div className="col-6">
                  <strong>Skill:</strong>
                </div>
                <div className="col-6">{student_skills}</div>
              </div>
              <Link
                to={`/uploads/${student_cv}`}
                target="_blank"
                className="badge bg-primary m-3 fw-bolder text-white p-2"
              >
                <FaFileAlt /> CV
              </Link>
              <Link
                to={`/uploads/${student_last_marksheet}`}
                target="_blank"
                className="badge bg-primary m-3 fw-bolder text-white p-2"
              >
                <BsFillFileEarmarkSpreadsheetFill /> Mark sheet
              </Link>
            </div>
          </div>
        </div>
      )}
      {role === "University" && (
        <div>
          <div className="row">
            <div className="col-4">
              <div className="col-12 text-center mb-3">
                <img
                  src={`/uploads/${university_logo}`}
                  height={120}
                  className="rounded-circle"
                />
              </div>
              <div className="col-12 text-center mb-3">
                <button
                  className="btn status interview"
                  onClick={handleViewMore}
                >
                  Edit
                </button>
              </div>
            </div>
            <div className="col-8">
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Establishment:</strong>
                </div>
                <div className="col-6">{university_establishment}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Name:</strong>
                </div>
                <div className="col-6">{university_name}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Email:</strong>
                </div>
                <div className="col-6">{university_email}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Contact:</strong>
                </div>
                <div className="col-6">{university_contact_no}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Web site:</strong>
                </div>
                <div className="col-6">{university_website}</div>
              </div>
              <div className="col-12 row mb-3">
                <div className="col-6">
                  <strong>Address:</strong>
                </div>
                <div className="col-6">{university_address}</div>
              </div>
            </div>
          </div>
        </div>
      )}
      {role === "College" && (
        <div>
          <div className="row">
            <div className="col-4">
              <div className="col-12 text-center mb-3">
                <img
                  src={`/uploads/${college_logo}`}
                  height={120}
                  className="rounded-circle"
                />
              </div>
              <div className="col-12 text-center mb-3">
                <button
                  className="btn status interview"
                  onClick={handleViewMore}
                >
                  Edit
                </button>
              </div>
            </div>
            <div className="col-8">
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>College Code:</strong>
                </div>
                <div className="col-6">{college_code}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Name:</strong>
                </div>
                <div className="col-6">{college_name}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Email:</strong>
                </div>
                <div className="col-6">{college_email}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Contact:</strong>
                </div>
                <div className="col-6">{college_contact}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Web site:</strong>
                </div>
                <div className="col-6">{college_website}</div>
              </div>
              <div className="col-12 row mb-3">
                <div className="col-6">
                  <strong>Address:</strong>
                </div>
                <div className="col-6">{college_address}</div>
              </div>
            </div>
          </div>
        </div>
      )}
      {role === "TPO" && (
        <div>
          <div className="row">
            <div className="col-4">
              <div className="col-12 text-center mb-3">
                <img
                  src={`/uploads/${tpo_image}`}
                  height={120}
                  className="rounded-circle"
                />
              </div>
              <div className="col-12 text-center mb-3">
                <button
                  className="btn status interview"
                  onClick={handleViewMore}
                >
                  Edit
                </button>
              </div>
            </div>
            <div className="col-8">
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Name:</strong>
                </div>
                <div className="col-6">{tpo_name}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Email:</strong>
                </div>
                <div className="col-6">{tpo_email}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Contact:</strong>
                </div>
                <div className="col-6">{tpo_contact}</div>
              </div>
            </div>
          </div>
        </div>
      )}
      {role === "Company" && (
        <div>
          <div className="row">
            <div className="col-4">
              <div className="col-12 text-center mb-3">
                <img
                  src={`/uploads/${company_logo}`}
                  height={120}
                  className="rounded-circle"
                />
              </div>
              <div className="col-12 text-center mb-3">
                <button
                  className="btn status interview"
                  onClick={handleViewMore}
                >
                  Edit
                </button>
              </div>
            </div>
            <div className="col-8">
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Name:</strong>
                </div>
                <div className="col-6">{company_name}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Email:</strong>
                </div>
                <div className="col-6">{company_email}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Contact:</strong>
                </div>
                <div className="col-6">{company_contact}</div>
              </div>
              <div className="col-12 row mb-2">
                <div className="col-6">
                  <strong>Web site:</strong>
                </div>
                <div className="col-6">{company_website}</div>
              </div>
              <div className="col-12 row mb-3">
                <div className="col-6">
                  <strong>Address:</strong>
                </div>
                <div className="col-6">{company_address}</div>
              </div>
            </div>
          </div>
        </div>
      )}
      {selected && (
        <div>
          <div
            className={`popup-overlay ${selected ? "show" : ""}`}
            onClick={handleClosePopup}
          ></div>
          <div className={`popup col-6 ${selected ? "show" : ""}`}>
            <button className="close-btn" onClick={handleClosePopup}>
              X
            </button>
            <Form method="post" className="form" encType="multipart/form-data">
              <div className="form-center">
                {/* Student */}
                {role === "Student" && (
                  <div className="form-row">
                    <label htmlFor="student_enrollment" className="form-label">
                      Enrollment
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      defaultValue={student_enrollment}
                      readOnly
                    />
                  </div>
                )}
                {role === "Student" && (
                  <div className="form-row">
                    <label htmlFor="student_enrollment" className="form-label">
                      Name
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      defaultValue={student_name}
                      readOnly
                    />
                  </div>
                )}
                {role === "Student" && (
                  <div className="form-row">
                    <label htmlFor="student_enrollment" className="form-label">
                      Total Backlog
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      defaultValue={student_total_backlog}
                      readOnly
                    />
                  </div>
                )}
                {role === "Student" && (
                  <FormRow
                    type="text"
                    name="student_current_sem"
                    labelText="Current Semester"
                    defaultValue={student_current_sem}
                  />
                )}
                {role === "Student" && (
                  <FormRow
                    type="email"
                    name="student_email"
                    labelText="Email"
                    defaultValue={student_email}
                  />
                )}
                {role === "Student" && (
                  <FormRow
                    type="text"
                    name="student_contact"
                    labelText="Contact"
                    defaultValue={student_contact}
                  />
                )}
                {role === "Student" && (
                  <div className="form-row">
                    <label htmlFor="image" className="form-label">
                      Select Profile :
                    </label>
                    <input
                      type="file"
                      id="student_image"
                      name="student_image"
                      className="form-input"
                      accept="image/*"
                    />
                  </div>
                )}
                {role === "Student" && (
                  <div className="form-row">
                    <label htmlFor="image" className="form-label">
                      Upload CV
                    </label>
                    <input
                      type="file"
                      id="student_cv"
                      name="student_cv"
                      className="form-input"
                    />
                  </div>
                )}
                {role === "Student" && (
                  <div className="form-row">
                    <label
                      htmlFor="student_last_marksheet"
                      className="form-label"
                    >
                      Upload Last Mark-sheet
                    </label>
                    <input
                      type="file"
                      id="student_last_marksheet"
                      name="student_last_marksheet"
                      className="form-input"
                    />
                  </div>
                )}
                {role === "Student" && (
                  <FormRow
                    type="text"
                    name="student_skills"
                    labelText="Skills"
                    defaultValue={student_skills}
                  />
                )}
                {/* University */}
                {role === "University" && (
                  <div className="form-row">
                    <label htmlFor="image" className="form-label">
                      Select an Logo file :
                    </label>
                    <input
                      type="file"
                      id="university_logo"
                      name="university_logo"
                      className="form-input"
                      accept="image/*"
                    />
                  </div>
                )}
                {role === "University" && (
                  <FormRow
                    type="email"
                    name="university_email"
                    labelText="Email"
                    defaultValue={university_email}
                  />
                )}
                {role === "University" && (
                  <FormRow
                    type="text"
                    name="university_contact_no"
                    labelText="Contact"
                    defaultValue={university_contact_no}
                  />
                )}
                {role === "University" && (
                  <FormRow
                    type="text"
                    name="university_website"
                    labelText="Website"
                    defaultValue={university_website}
                  />
                )}
                {/* College */}
                {role === "College" && (
                  <div className="form-row">
                    <label htmlFor="image" className="form-label">
                      Select an Logo file :
                    </label>
                    <input
                      type="file"
                      id="college_logo"
                      name="college_logo"
                      className="form-input"
                      accept="image/*"
                    />
                  </div>
                )}
                {role === "College" && (
                  <FormRow
                    type="email"
                    name="college_email"
                    labelText="Email"
                    defaultValue={college_email}
                  />
                )}
                {role === "College" && (
                  <FormRow
                    type="text"
                    name="college_contact"
                    labelText="Contact"
                    defaultValue={college_contact}
                  />
                )}
                {role === "College" && (
                  <FormRow
                    type="text"
                    name="college_website"
                    labelText="Website"
                    defaultValue={college_website}
                  />
                )}
                {/* TPO */}
                {role === "TPO" && (
                  <div className="form-row">
                    <label htmlFor="image" className="form-label">
                      Select an Image file :
                    </label>
                    <input
                      type="file"
                      id="tpo_image"
                      name="tpo_image"
                      className="form-input"
                      accept="image/*"
                    />
                  </div>
                )}
                {role === "TPO" && (
                  <FormRow
                    type="email"
                    name="tpo_email"
                    labelText="Email"
                    defaultValue={tpo_email}
                  />
                )}
                {role === "TPO" && (
                  <FormRow
                    type="text"
                    name="tpo_contact"
                    labelText="Contact"
                    defaultValue={tpo_contact}
                  />
                )}
                {/* Company */}
                {role === "Company" && (
                  <div className="form-row">
                    <label htmlFor="image" className="form-label">
                      Select an Logo file :
                    </label>
                    <input
                      type="file"
                      id="company_logo"
                      name="company_logo"
                      className="form-input"
                      accept="image/*"
                    />
                  </div>
                )}
                {role === "Company" && (
                  <FormRow
                    type="email"
                    name="company_email"
                    labelText="Email"
                    defaultValue={company_email}
                  />
                )}
                {role === "Company" && (
                  <FormRow
                    type="text"
                    name="company_contact"
                    labelText="Contact"
                    defaultValue={company_contact}
                  />
                )}
                {role === "Company" && (
                  <FormRow
                    type="text"
                    name="company_website"
                    labelText="Website"
                    defaultValue={company_website}
                  />
                )}
                <SubmitBtn formBtn />
              </div>
            </Form>
          </div>
        </div>
      )}
    </Wrapper>
  );
};

export default Profile;
