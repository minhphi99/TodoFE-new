import { Button, Checkbox, Form, Input, Typography, message } from "antd";
import { GoogleLoginButton } from "react-social-login-buttons";
import { Link } from "react-router-dom";
import "./Auth.css";
import { loginWithId } from "../../api/userApi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface ILoginFormValue {
  username: string;
  password: string;
}

const Login = () => {
  const [form] = Form.useForm<ILoginFormValue>();
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleLogin = async (value: ILoginFormValue) => {
    try {
      const res = await loginWithId(value.username, value.password);
      if (res) {
        localStorage.setItem("accessToken", res.accessToken);
        message.success({ content: "Login successfully!", duration: 2 });
        navigate("/todo");
      } else {
        message.error({
      content: "Login failed: Invalid username or password.",
      duration: 2,
    });
      }
    } catch (error) {
      console.error(error);
      message.error({ content: "An error occurred. Please try again.", duration: 2 });
      return error;
    }
  };

  const handleGoogleLogin = async () => {
    window.location.href = import.meta.env.VITE_GOOGLE_LOGIN;
  };

  const onFinish = async (value: ILoginFormValue) => {
    setLoading(true);
    try {
      await handleLogin(value);
    } catch (error) {
      // error is already handled in handleLogin
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Typography.Title level={2}>Welcome back</Typography.Title>
      <Form form={form} onFinish={onFinish}>
        <Form.Item
          name="username"
          rules={[{ required: true, message: "Please input your Username!" }]}
        >
          <Input placeholder="Username" />
        </Form.Item>
        <Form.Item
          name="password"
          rules={[{ required: true, message: "Please input your Password!" }]}
        >
          <Input.Password placeholder="Password" />
        </Form.Item>
        <Form.Item>
          <Form.Item name="remember" valuePropName="checked" noStyle>
            <Checkbox>Remember me</Checkbox>
          </Form.Item>

          <Link className="login-form-forgot" to="/forgotpw">
            Forgot Password
          </Link>
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            className="login-form-button"
            loading={loading}
          >
            Log in
          </Button>
          Or <Link to="/signup">register now!</Link>
        </Form.Item>
        <GoogleLoginButton onClick={handleGoogleLogin} />
      </Form>
    </div>
  );
};

export default Login;
