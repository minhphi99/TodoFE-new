import { Button, Form, Input, Typography, message } from "antd";
import { resetPassword } from "../../api/userApi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const handleForgot = async (values: { email: string }) => {
    try {
      const res = await resetPassword(values);
      if (res.data) {
        messageApi.open({
          type: "success",
          content: "An email has been sent to you!",
          duration: 2,
        });
        navigate("/login");
      } else {
        messageApi.open({
          type: "error",
          content: "Something went wrong!",
          duration: 2,
        });
        navigate("/login");
      }
    } catch (error) {
      console.error(error);
      messageApi.open({
        type: "error",
        content: "Something went wrong!",
        duration: 2,
      });
      return error;
    }
  };

  const onFinish = async (values: { email: string }) => {
    setLoading(true);
    try {
      await handleForgot(values);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-container">
      <Typography.Title level={2}>Forgot Password</Typography.Title>
      <Form form={form} onFinish={onFinish}>
        <Form.Item
          name="email"
          rules={[{ required: true, message: "Please input your Email!" }]}
        >
          <Input placeholder="Email" />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            className="forgot-form-button"
            loading={loading}
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default ForgotPassword;
