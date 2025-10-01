import React from "react";
import { FaUserCircle, FaCaretDown } from "react-icons/fa";
import Wrapper from "../assets/wrappers/LogoutContainer";
import { useState } from "react";
import { useDashboardContext } from "../pages/DashboardLayout";
import { Link } from "react-router-dom";

const LogoutContainer = () => {
  const [showLogout, setShowLogout] = useState(false);
  const { user, logoutUser } = useDashboardContext();

  return (
    <Wrapper>
      <button
        type="button"
        className="btn logout-btn"
        onClick={() => setShowLogout(!showLogout)}
      >
        {user.role === "College" && user.college_logo ? (
          <img
            src={`/uploads/${user.college_logo}`}
            alt="college"
            className="img"
          />
        ) : user.role === "University" && user.university_logo ? (
          <img
            src={`/uploads/${user.university_logo}`}
            alt="university"
            className="img"
          />
        ) : user.role === "Company" && user.company_logo ? (
          <img
            src={`/uploads/${user.company_logo}`}
            alt="company"
            className="img"
          />
        ) : user.role === "TPO" && user.tpo_image ? (
          <img src={`/uploads/${user.tpo_image}`} alt="tpo" className="img" />
        ) : user.role === "Student" && user.student_image ? (
          <img
            src={`/uploads/${user.student_image}`}
            alt="student"
            className="img"
          />
        ) : (
          <FaUserCircle />
        )}

        {user?.role}
        <FaCaretDown />
      </button>
      <div className={showLogout ? "dropdown show-dropdown" : "dropdown"}>
        {user.role != "Admin" && (
          <Link to="/DashboardLayout/profile">
            <button type="button" className="dropdown-btn">
              Profile
            </button>
          </Link>
        )}
        <button type="button" className="dropdown-btn" onClick={logoutUser}>
          Logout
        </button>
      </div>
    </Wrapper>
  );
};

export default LogoutContainer;
