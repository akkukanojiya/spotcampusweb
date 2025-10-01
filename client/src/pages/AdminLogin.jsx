import { Form, redirect, useActionData, useNavigate } from "react-router-dom";
import Wrapper from "../assets/wrappers/RegisterAndLoginPage";
import { FormRow, Logo, SubmitBtn } from "../components";
import customFetch from "../utils/customFetch";
import { toast } from "react-toastify";

export const action =
  (queryClient) =>
  async ({ request }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);
    try {
      await customFetch.post("/login/AdminLogin", data);
      queryClient.invalidateQueries();
      toast.success("Login successful");
      return redirect("/DashboardLayout");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
      return error;
    }
  };

const Login = () => {
  const errors = useActionData();
  const navigate = useNavigate();
  const loginDemoUser = async () => {
    const data = {
      admin_email: "admin@gmail.com",
      admin_password: "12345678",
    };
    try {
      await customFetch.post("/login/AdminLogin", data);
      toast.success("take a test drive");
      navigate("/DashboardLayout");
    } catch (error) {
      toast.error(error?.response?.data?.msg);
    }
  };
  return (
    <Wrapper>
      <Form method="post" className="form">
        <Logo />
        {errors?.msg && <p style={{ color: "red" }}>{errors.msg}</p>}
        <p></p>
        <h4>Admin Login</h4>
        <FormRow type="email" name="admin_email" labelText="Email" />
        <FormRow type="password" name="admin_password" labelText="Password" />
        <SubmitBtn />
        {/* <button type="button" className="btn btn-block" onClick={loginDemoUser}>
          Explore The App
        </button> */}
      </Form>
    </Wrapper>
  );
};

export default Login;
