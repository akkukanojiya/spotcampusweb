import React from "react";
import { useDashboardContext } from "../pages/DashboardLayout";
import links from "../utils/links";
import { NavLink } from "react-router-dom";

const NavLinks = ({ isBigSidebar }) => {
  const { toggleSidebar, user } = useDashboardContext();
  return (
    <div className="nav-links">
      {links.map((link) => {
        const { text, path, icon } = link;
        const { role } = user;
        if (
          (path === "AddUniversity" && role !== "Admin") ||
          (path === "UniversityList" && role !== "Admin") ||
          (path === "TPOList" && role !== "College") ||
          (path === "AddTPO" && role !== "College") ||
          (path === "DegreeList" && role !== "College") ||
          (path === "AddDegree" && role !== "College") ||
          (path === "AddCollege" &&
            role !== "Admin" &&
            role !== "University") ||
          (path === "CollegeList" &&
            role !== "Admin" &&
            role !== "University" &&
            role !== "Company") ||
          (path === "AddCompany" &&
            role !== "Admin" &&
            role !== "University" &&
            role !== "College" &&
            role !== "TPO") ||
          (path === "CompanyList" &&
            role !== "Admin" &&
            role !== "University" &&
            role !== "College" &&
            role !== "TPO" &&
            role !== "Student") ||
          (path === "StudentList" &&
            role !== "University" &&
            role !== "College" &&
            role !== "TPO") ||
          (path === "OpeningListClg" &&
            role !== "College" &&
            role !== "TPO" &&
            role !== "University") ||
          (path === "AddJob" && role !== "Company") ||
          (path === "JobList" && role !== "Company") ||
          (path === "All-Jobs" && role !== "Student") ||
          (path === "ApplyList" && role !== "Student")
        )
          return null;
        return (
          <NavLink
            to={path}
            key={text}
            className="nav-link"
            onClick={isBigSidebar ? null : toggleSidebar}
            end
          >
            <span className="icon">{icon}</span>
            {text}
          </NavLink>
        );
      })}
    </div>
  );
};

export default NavLinks;
