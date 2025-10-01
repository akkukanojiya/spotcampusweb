import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import {
  HomeLayout,
  AddJob,
  Admin,
  AllJobs,
  DashboardLayout,
  Error,
  Landing,
  Login,
  Profile,
  Register,
  Stats,
  EditJob,
  AdminLogin,
  AddUniversity,
  AddCompany,
  AddCollege,
  AddTPO,
  AddDegree,
  CollegeList,
  UniversityList,
  CompanyList,
  StudentList,
  OpeningListClg,
  JobList,
  TPOList,
  DegreeList,
  StudentApplyList,
  JobApplyList,
  ApplyList,
  EditUniversity,
  EditCollege,
  EditTPO,
  EditCompany,
  EditStudent,
  EditDegree,
  EditBranch,
  JobApply,
  UpdateLevel,
  ChangePassword,
} from "./pages";

import { action as registerAction } from "./pages/Register";
import { action as loginAction } from "./pages/Login";
import { action as adminLogin } from "./pages/AdminLogin";
import { loader as dashboardLoader } from "./pages/DashboardLayout";
import { action as addJobAction } from "./pages/AddJob";
import { action as JobApplyAction } from "./pages/JobApply";
import { loader as JobApplyLoader } from "./pages/JobApply";
import { loader as allJobsLoader } from "./pages/AllJobs";
import { loader as editJobLoader } from "./pages/EditJob";
import { action as editJobAction } from "./pages/EditJob";
import { loader as adminLoader } from "./pages/Admin";
import { action as profileAction } from "./pages/Profile";
import { action as ChangePasswordAction } from "./pages/ChangePassword";
import { loader as statsLoader } from "./pages/Stats";
import { action as addUniversityAction } from "./pages/AddUniversity";
import { action as addCompanyAction } from "./pages/AddCompany";
import { action as addCollegeAction } from "./pages/AddCollege";
import { action as addTPOAction } from "./pages/AddTPO";
import { action as addDegreeAction } from "./pages/AddDegree";
import ErrorElement from "./components/ErrorElement";
import { loader as editUniversityLoader } from "./pages/EditUniversity";
import { action as editUniversityAction } from "./pages/EditUniversity";
import { loader as editCollegeLoader } from "./pages/EditCollege";
import { action as editCollegeAction } from "./pages/EditCollege";
import { loader as editTPOLoader } from "./pages/EditTPO";
import { action as editTPOAction } from "./pages/EditTPO";
import { loader as editCompanyLoader } from "./pages/EditCompany";
import { action as editCompanyAction } from "./pages/EditCompany";
import { loader as editStudentLoader } from "./pages/EditStudent";
import { action as editStudentAction } from "./pages/EditStudent";
import { loader as JobApplyListLoader } from "./pages/JobApplyList";
import { loader as StudentApplyListLoader } from "./pages/StudentApplyList";
import { loader as editDegreeLoader } from "./pages/EditDegree";
import { action as editDegreeAction } from "./pages/EditDegree";
import { loader as editBranchLoader } from "./pages/EditBranch";
import { action as editBranchAction } from "./pages/EditBranch";
import { actionBranch as deleteBranchAction } from "./pages/Delete";
import { actionUniversity as deleteUniversityAction } from "./pages/Delete";
import { actionCollege as deleteCollegeAction } from "./pages/Delete";
import { actionCompany as deleteCompanyAction } from "./pages/Delete";
import { actionStudent as deleteStudentAction } from "./pages/Delete";
import { actionDegree as deleteDegreeAction } from "./pages/Delete";
import { actionTPO as deleteTPOAction } from "./pages/Delete";
import { actionJob as deleteJobAction } from "./pages/Delete";
import { actionUniversity as UpdateUniversity } from "./pages/Status";
import { actionCollege as UpdateCollege } from "./pages/Status";
import { actionJob as UpdateJob } from "./pages/Status";
import { actionCompany as UpdateCompany } from "./pages/Status";
import { actionStudent as UpdateStudent } from "./pages/Status";
import { actionApplication as UpdateApplication } from "./pages/Status";
import { actionDecision as UpdateDecision } from "./pages/Status";
import { actionTPO as UpdateTPO } from "./pages/Status";
import { actionApplyJob as ApplyJob } from "./pages/ApplyJob";
import { loader as UpdateLevelLoader } from "./pages/UpdateLevel";
import { action as UpdateLevelAction } from "./pages/UpdateLevel";

export const checkDefaultTheme = () => {
  const isDarkTheme = localStorage.getItem("darkTheme") === "true";
  document.body.classList.toggle("dark-theme", isDarkTheme);
  return isDarkTheme;
};
checkDefaultTheme();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
    },
  },
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Landing />,
      },
      {
        path: "Login",
        element: <Login />,
        action: loginAction(queryClient),
      },
      {
        path: "AdminLogin",
        element: <AdminLogin />,
        action: adminLogin(queryClient),
      },
      {
        path: "Register",
        element: <Register />,
        action: registerAction,
      },
      {
        path: "DashboardLayout",
        element: <DashboardLayout queryClient={queryClient} />,
        loader: dashboardLoader(queryClient),
        children: [
          {
            index: true,
            element: <Stats />,
            loader: statsLoader(queryClient),
            errorElement: <ErrorElement />,
          },
          {
            path: "AddJob",
            element: <AddJob />,
            action: addJobAction(queryClient),
            errorElement: <ErrorElement />,
          },
          {
            path: "JobApply/:id",
            element: <JobApply />,
            loader: JobApplyLoader(queryClient),
            action: JobApplyAction(queryClient),
            errorElement: <ErrorElement />,
          },
          {
            path: "AddUniversity",
            element: <AddUniversity />,
            action: addUniversityAction(queryClient),
            errorElement: <ErrorElement />,
          },
          {
            path: "CollegeList",
            element: <CollegeList />,
            errorElement: <ErrorElement />,
          },
          {
            path: "UniversityList",
            element: <UniversityList />,
            errorElement: <ErrorElement />,
          },
          {
            path: "CompanyList",
            element: <CompanyList />,
            errorElement: <ErrorElement />,
          },
          {
            path: "StudentList",
            element: <StudentList />,
            errorElement: <ErrorElement />,
          },
          {
            path: "OpeningListClg",
            element: <OpeningListClg />,
            errorElement: <ErrorElement />,
          },
          {
            path: "JobList",
            element: <JobList />,
            errorElement: <ErrorElement />,
          },
          {
            path: "TPOList",
            element: <TPOList />,
            errorElement: <ErrorElement />,
          },
          {
            path: "DegreeList",
            element: <DegreeList />,
            errorElement: <ErrorElement />,
          },
          {
            path: "StudentApplyList/:id",
            element: <StudentApplyList />,
            loader: StudentApplyListLoader(queryClient),
            errorElement: <ErrorElement />,
          },
          {
            path: "JobApplyList/:id",
            element: <JobApplyList />,
            loader: JobApplyListLoader(queryClient),
            errorElement: <ErrorElement />,
          },
          {
            path: "ApplyList",
            element: <ApplyList />,
            errorElement: <ErrorElement />,
          },
          {
            path: "AddCompany",
            element: <AddCompany />,
            action: addCompanyAction(queryClient),
            errorElement: <ErrorElement />,
          },
          {
            path: "AddCollege",
            element: <AddCollege />,
            action: addCollegeAction(queryClient),
            errorElement: <ErrorElement />,
          },
          {
            path: "AddTPO",
            element: <AddTPO />,
            action: addTPOAction(queryClient),
            errorElement: <ErrorElement />,
          },
          {
            path: "AddDegree",
            element: <AddDegree />,
            action: addDegreeAction(queryClient),
            errorElement: <ErrorElement />,
          },
          {
            path: "all-jobs",
            element: <AllJobs />,
            loader: allJobsLoader(queryClient),
            errorElement: <ErrorElement />,
          },
          {
            path: "profile",
            element: <Profile />,
            action: profileAction(queryClient),
          },
          {
            path: "ChangePassword",
            element: <ChangePassword />,
            action: ChangePasswordAction(queryClient),
          },
          {
            path: "admin",
            element: <Admin />,
            loader: adminLoader,
          },
          {
            path: "EditUniversity/:id",
            element: <EditUniversity />,
            loader: editUniversityLoader(queryClient),
            action: editUniversityAction(queryClient),
          },
          {
            path: "EditCollege/:id",
            element: <EditCollege />,
            loader: editCollegeLoader(queryClient),
            action: editCollegeAction(queryClient),
          },
          {
            path: "EditTPO/:id",
            element: <EditTPO />,
            loader: editTPOLoader(queryClient),
            action: editTPOAction(queryClient),
          },
          {
            path: "UpdateLevel/:id/:job_id",
            element: <UpdateLevel />,
            loader: UpdateLevelLoader(queryClient),
            action: UpdateLevelAction(queryClient),
          },
          {
            path: "EditCompany/:id",
            element: <EditCompany />,
            loader: editCompanyLoader(queryClient),
            action: editCompanyAction(queryClient),
          },
          {
            path: "EditStudent/:id",
            element: <EditStudent />,
            loader: editStudentLoader(queryClient),
            action: editStudentAction(queryClient),
          },
          {
            path: "EditDegree/:id",
            element: <EditDegree />,
            loader: editDegreeLoader(queryClient),
            action: editDegreeAction(queryClient),
          },
          {
            path: "EditBranch/:id",
            element: <EditBranch />,
            loader: editBranchLoader(queryClient),
            action: editBranchAction(queryClient),
          },
          {
            path: "edit-job/:id",
            element: <EditJob />,
            loader: editJobLoader(queryClient),
            action: editJobAction(queryClient),
          },
          {
            path: "deleteBranch/:id",
            action: deleteBranchAction(queryClient),
          },
          {
            path: "deleteUniversity/:id",
            action: deleteUniversityAction(queryClient),
          },
          {
            path: "deleteCollege/:id",
            action: deleteCollegeAction(queryClient),
          },
          {
            path: "deleteCompany/:id",
            action: deleteCompanyAction(queryClient),
          },
          {
            path: "deleteStudent/:id",
            action: deleteStudentAction(queryClient),
          },
          {
            path: "deleteDegree/:id",
            action: deleteDegreeAction(queryClient),
          },
          {
            path: "deleteTPO/:id",
            action: deleteTPOAction(queryClient),
          },
          {
            path: "deleteJob/:id",
            action: deleteJobAction(queryClient),
          },
          {
            path: "university/:id",
            action: UpdateUniversity(queryClient),
          },
          {
            path: "college/:id",
            action: UpdateCollege(queryClient),
          },
          {
            path: "company/:id/:status",
            action: UpdateCompany(queryClient),
          },
          {
            path: "student/:id/:status",
            action: UpdateStudent(queryClient),
          },
          {
            path: "applications/:id/:status/:job_id",
            action: UpdateApplication(queryClient),
          },
          {
            path: "decision/:id/:status",
            action: UpdateDecision(queryClient),
          },
          {
            path: "TPO/:id",
            action: UpdateTPO(queryClient),
          },
          {
            path: "job/:id",
            action: UpdateJob(queryClient),
          },
          {
            path: "ApplyJob/:job_id",
            action: ApplyJob(queryClient),
          },
        ],
      },
    ],
  },
]);

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};

export default App;
