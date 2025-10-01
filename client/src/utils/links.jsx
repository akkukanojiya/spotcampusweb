import React from "react";
import { IoBarChartSharp, IoBookOutline } from "react-icons/io5";
import {
  MdOutlineWorkOutline,
  MdWorkHistory,
  MdWork,
  MdOutlinePassword,
} from "react-icons/md";
import {
  FaRegListAlt,
  FaGraduationCap,
  FaUniversity,
  FaUserCheck,
  FaUserGraduate,
} from "react-icons/fa";
import { ImOffice } from "react-icons/im";

const links = [
  {
    text: "Dashboard",
    path: ".",
    icon: <IoBarChartSharp />,
  },
  //only admin
  {
    text: "Add University",
    path: "AddUniversity",
    icon: <FaUniversity />,
  },
  //only admin
  {
    text: "Manage University",
    path: "UniversityList",
    icon: <FaRegListAlt />,
  },
  // university, admin
  {
    text: "Add College",
    path: "AddCollege",
    icon: <FaGraduationCap />,
  },
  // university, admin, company
  {
    text: "College List",
    path: "CollegeList",
    icon: <FaRegListAlt />,
  },
  // college
  {
    text: "Add TPO",
    path: "AddTPO",
    icon: <FaUserCheck />,
  },
  // college
  {
    text: "Manage TPO",
    path: "TPOList",
    icon: <FaRegListAlt />,
  },
  // admin,college,university,tpo
  {
    text: "Add Company",
    path: "AddCompany",
    icon: <ImOffice />,
  },
  // admin,college,university,tpo,student
  {
    text: "Company List",
    path: "CompanyList",
    icon: <FaRegListAlt />,
  },
  // college,university,tpo
  {
    text: "Student's",
    path: "StudentList",
    icon: <FaUserGraduate />,
  },
  // college
  {
    text: "Add Degree",
    path: "AddDegree",
    icon: <IoBookOutline />,
  },
  // college
  {
    text: "Manage Degree",
    path: "DegreeList",
    icon: <FaRegListAlt />,
  },
  // college,tpo
  {
    text: "New Openings",
    path: "OpeningListClg",
    icon: <MdOutlineWorkOutline />,
  },
  // company
  {
    text: "Add Job",
    path: "AddJob",
    icon: <MdWorkHistory />,
  },
  // company
  {
    text: "Manage Job",
    path: "JobList",
    icon: <FaRegListAlt />,
  },
  // student
  {
    text: "Job Openings",
    path: "All-Jobs",
    icon: <MdWorkHistory />,
  },
  // student
  {
    text: "Applied Job",
    path: "ApplyList",
    icon: <MdWork />,
  },
  //For All
  {
    text: "Change Password",
    path: "ChangePassword",
    icon: <MdOutlinePassword />,
  },
  // {
  //   text: "stats",
  //   path: "stats",
  //   icon: <IoBarChartSharp />,
  // },
  // {
  //   text: "profile",
  //   path: "profile",
  //   icon: <ImProfile />,
  // },
  // {
  //   text: "admin",
  //   path: "admin",
  //   icon: <MdAdminPanelSettings />,
  // },
];

export default links;
