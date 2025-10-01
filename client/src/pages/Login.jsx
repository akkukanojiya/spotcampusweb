import { Link, Form, redirect, useActionData } from "react-router-dom";
import Wrapper from "../assets/wrappers/RegisterAndLoginPage";
import { FormRow, FormRowSelect, Logo, SubmitBtn } from "../components";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";
import { USER } from "../utils/constants";
import { useState } from "react";

// Define login URLs for each user type
const loginUrls = {
  [USER.University]: "/login/UniversityLogin",
  [USER.College]: "/login/CollegeLogin",
  [USER.TPO]: "/login/TPOLogin",
  [USER.Company]: "/login/CompanyLogin",
  [USER.Student]: "/login/StudentLogin",
};

// Define input fields for each user type
const inputFields = {
  [USER.University]: {
    email: "university_email",
    password: "university_password",
  },
  [USER.College]: { email: "college_email", password: "college_password" },
  [USER.TPO]: { email: "tpo_email", password: "tpo_password" },
  [USER.Company]: { email: "company_email", password: "company_password" },
  [USER.Student]: { email: "student_email", password: "student_password" },
};

export const action =
  (queryClient) =>
  async ({ request }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);
    try {
      // Determine login URL based on selected user type
      const loginUrl = loginUrls[data.type];
      await customFetch.post(loginUrl, data);
      queryClient.invalidateQueries();
      // await customFetch.post("/auth/login", data);
      // queryClient.invalidateQueries();
      toast.success("Login successful");
      return redirect("/DashboardLayout");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const Login = () => {
  const errors = useActionData();

  const [selectedType, setSelectedType] = useState(USER.Student); // Default selected type
  const handleTypeChange = (e) => {
    setSelectedType(e.target.value);
  };

  const renderInputFields = () => {
    const fields = inputFields[selectedType];
    return (
      <>
        <FormRow type="email" name={fields.email} labelText="Email" />
        <FormRow type="password" name={fields.password} labelText="Password" />
      </>
    );
  };

  return (
    <Wrapper>
      <Form method="post" className="form">
        <Logo />
        <p></p>
        <h4>Login</h4>
        <FormRowSelect
          name="type"
          labelText="Select Type"
          value={selectedType}
          onChange={handleTypeChange}
          list={Object.values(USER)}
        />
        {/* <FormRow type="email" name="email" labelText="Email" />
        <FormRow type="password" name="password" labelText="Password" /> */}
        {renderInputFields()}
        <SubmitBtn />
        <p>
          Not a member yet?
          <Link to="/register" className="member-btn">
            Register
          </Link>
        </p>
      </Form>
    </Wrapper>
  );
};

export default Login;
