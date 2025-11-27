import { Button, Form, Input, Typography, message } from "antd";
import { GoogleLoginButton } from "react-social-login-buttons";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";
import { useState } from "react";
import { registerUser } from "../../api/userApi";

export interface ISignUpFormValue {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const Signup = () => {
  const [form] = Form.useForm<ISignUpFormValue>();
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSignUp = async (value: ISignUpFormValue) => {
    try {
      const res = await registerUser(
        value.username,
        value.email,
        value.password,
        value.confirmPassword
      );
      if (res === 200) {
        message.success({
      content: "Sign up successfully! Please login.",
      duration: 2,
    });
        navigate("/login");
      }
    } catch (error) {
      console.error(error);
      message.error({ content: "Something went wrong!", duration: 2 });
      return error;
    }
  };

  const onFinish = async (value: ISignUpFormValue) => {
    setLoading(true);
    try {
      await handleSignUp(value);
    } catch (error) {
      // error is already handled in handleSignUp
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    window.location.href = import.meta.env.VITE_GOOGLE_LOGIN;
  };

  return (
    <div className="signup-container">
      <Typography.Title level={2}>Get Started Now</Typography.Title>
      <Form form={form} onFinish={onFinish}>
        <Form.Item
          name="username"
          rules={[{ required: true, message: "Please input your Username!" }]}
        >
          <Input placeholder="Username" />
        </Form.Item>
        <Form.Item
          name="email"
          rules={[{ required: true, message: "Please input your Email!" }]}
        >
          <Input placeholder="Email" />
        </Form.Item>
        <Form.Item
          name="password"
          rules={[{ required: true, message: "Please input your Password!" }]}
        >
          <Input.Password placeholder="Password" />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          dependencies={["password"]}
          hasFeedback
          rules={[
            {
              required: true,
              message: "Please confirm your password!",
            },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(
                  new Error("The two passwords that you entered do not match!")
                );
              },
            }),
          ]}
        >
          <Input.Password placeholder="Confirm Password" />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            className="signup-form-button"
            loading={loading}
          >
            Sign up
          </Button>
          Or <Link to="/login">login now!</Link>
        </Form.Item>
        <GoogleLoginButton onClick={handleGoogleSignUp} />
      </Form>
    </div>
  );
};

export default Signup;
