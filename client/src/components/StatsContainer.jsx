import React from "react";
import { FaUniversity, FaGraduationCap, FaUserGraduate } from "react-icons/fa";
import { ImOffice } from "react-icons/im";
import Wrapper from "../assets/wrappers/StatsContainer";
import StatItem from "./StatItem";
import { useDashboardContext } from "../pages/DashboardLayout";
import { MdOutlineWorkOutline, MdWork, MdWorkHistory } from "react-icons/md";

const StatsContainer = ({ defaultStats }) => {
  const { user } = useDashboardContext();

  let stats = [];

  if (user.role === "Admin") {
    stats = [
      {
        title: "University",
        count: defaultStats?.university || 0,
        icon: <FaUniversity />,
        color: "#de9c31",
        bcg: "#fef3c7",
      },
      {
        title: "College",
        count: defaultStats?.college || 0,
        icon: <FaGraduationCap />,
        color: "#0a4190",
        bcg: "#e0e8f9",
      },
      {
        title: "Company",
        count: defaultStats?.company || 0,
        icon: <ImOffice />,
        color: "#062f68",
        bcg: "#e0e8f9",
      },
    ];
  }
  if (user.role === "University") {
    stats = [
      {
        title: "College",
        count: defaultStats?.collegeUni || 0,
        icon: <FaGraduationCap />,
        color: "#de9c31",
        bcg: "#fef3c7",
      },
      {
        title: "Company",
        count: defaultStats?.company || 0,
        icon: <ImOffice />,
        color: "#0a4190",
        bcg: "#e0e8f9",
      },
      {
        title: "Student",
        count: defaultStats?.studentUni || 0,
        icon: <FaUserGraduate />,
        color: "#062f68",
        bcg: "#e0e8f9",
      },
    ];
  }

  if (user.role === "College") {
    stats = [
      {
        title: "Student",
        count: defaultStats?.studentClg || 0,
        icon: <FaUserGraduate />,
        color: "#de9c31",
        bcg: "#fef3c7",
      },
      {
        title: "Company",
        count: defaultStats?.company || 0,
        icon: <ImOffice />,
        color: "#0a4190",
        bcg: "#e0e8f9",
      },
      {
        title: "Job's",
        count: defaultStats?.job || 0,
        icon: <MdOutlineWorkOutline />,
        color: "#062f68",
        bcg: "#cbe1ff",
      },
    ];
  }

  if (user.role === "TPO") {
    stats = [
      {
        title: "Student",
        count: defaultStats?.studentTPO || 0,
        icon: <FaUserGraduate />,
        color: "#de9c31",
        bcg: "#fef3c7",
      },
      {
        title: "Company",
        count: defaultStats?.company || 0,
        icon: <ImOffice />,
        color: "#0a4190",
        bcg: "#e0e8f9",
      },
      {
        title: "Job's",
        count: defaultStats?.jobTPO || 0,
        icon: <MdOutlineWorkOutline />,
        color: "#062f68",
        bcg: "#e0e8f9",
      },
    ];
  }

  if (user.role === "Company") {
    stats = [
      {
        title: "College",
        count: defaultStats?.college || 0,
        icon: <FaGraduationCap />,
        color: "#de9c31",
        bcg: "#fef3c7",
      },
      {
        title: "Job's",
        count: defaultStats?.jobs || 0,
        icon: <MdWorkHistory />,
        color: "#0a4190",
        bcg: "#e0e8f9",
      },
      {
        title: "Students",
        count: defaultStats?.student || 0,
        icon: <FaUserGraduate />,
        color: "#062f68",
        bcg: "#e0e8f9",
      },
    ];
  }

  if (user.role === "Student") {
    stats = [
      {
        title: "Company",
        count: defaultStats?.company || 0,
        icon: <ImOffice />,
        color: "#de9c31",
        bcg: "#fef3c7",
      },
      {
        title: "Job Openings",
        count: defaultStats?.jobsOpe || 0,
        icon: <MdWorkHistory />,
        color: "#0a4190",
        bcg: "#e0e8f9",
      },
      {
        title: "Job Applied",
        count: defaultStats?.JobsApply || 0,
        icon: <MdWork />,
        color: "#062f68",
        bcg: "#e0e8f9",
      },
    ];
  }

  return (
    <Wrapper>
      {stats.map((item) => {
        return <StatItem key={item.title} {...item} />;
      })}
    </Wrapper>
  );
};

export default StatsContainer;
