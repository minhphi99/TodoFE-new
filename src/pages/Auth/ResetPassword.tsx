import { Button, Form, Input, Typography, message } from "antd";
import "./Auth.css";
import { forgotPassword } from "../../api/userApi";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const ResetPassword = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(false);
  const { token } = useParams();
  const navigate = useNavigate();

  const handleResetPW = async (password: string) => {
    try {
      const res = await forgotPassword(token as string, password);
      if (res.data) {
        console.log(res.data.message);
        message.success({
          content: "Reset password successfully!",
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

  const onFinish = async ({ password }: { password: string }) => {
    setLoading(true);
    try {
      await handleResetPW(password);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Typography.Title level={2}>Welcome back</Typography.Title>
      <Form form={form} onFinish={onFinish}>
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
            className="login-form-button"
            loading={loading}
          >
            Reset
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default ResetPassword;
