import { Button, Form, Input, Modal, message } from "antd";
import "./Todo.css";
import { changePassword } from "../../api/userApi";
import { useState } from "react";

interface ChangePasswordForm {
  newpassword: string;
  currentpassword: string;
  confirmpassword: string;
}

interface ChangePasswordModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  visible,
  onClose,
  onSuccess,
}) => {
  const [form] = Form.useForm<ChangePasswordForm>();
  const [loading, setLoading] = useState<boolean>(false);

  const handleChangePassword = async (values: ChangePasswordForm) => {
    try {
      const res = await changePassword(
        values.currentpassword,
        values.newpassword,
        values.confirmpassword
      );

      if (res) {
        const data = (res as any).data;
        if (data?.accessToken) {
          localStorage.setItem("accessToken", data.accessToken);
          message.success({ content: "Password changed successfully!", duration: 2 });
          onSuccess();
          onClose(); 
        } else {
          message.error({
      content: "ChangePassword failed: No access token received.",
      duration: 2,
    });
        }
      } else {
        message.error({
      content: "ChangePassword failed: Unexpected response shape.",
      duration: 2,
    });
      }
    } catch (error) {
      console.error(error);
      message.error({ content: "An error occurred. Please try again.", duration: 2 });
      throw error;
    }
  };

  const onFinish = async (values: ChangePasswordForm) => {
    setLoading(true);
    try {
      await handleChangePassword(values);
      form.resetFields();
    } catch (error) {
      // Error is already handled in handleChangePassword
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Change Password"
      open={visible}
      onCancel={onClose}
      footer={null}
    >
      <Form form={form} onFinish={onFinish} layout="vertical">
        <Form.Item
          name="currentpassword"
          label="Current Password"
          rules={[
            { required: true, message: "Please input your current password!" },
          ]}
        >
          <Input.Password placeholder="Current Password" />
        </Form.Item>
        <Form.Item
          name="newpassword"
          label="New Password"
          rules={[
            { required: true, message: "Please input your new password!" },
            { min: 6, message: "Password must be at least 6 characters" },
          ]}
        >
          <Input.Password placeholder="New Password" />
        </Form.Item>
        <Form.Item
          name="confirmpassword"
          label="Confirm New Password"
          dependencies={["newpassword"]}
          hasFeedback
          rules={[
            { required: true, message: "Please confirm your new password!" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("newpassword") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(
                  new Error("The two passwords that you entered do not match!")
                );
              },
            }),
          ]}
        >
          <Input.Password placeholder="Confirm New Password" />
        </Form.Item>
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            className="changepw-form-button"
            loading={loading}
            block
          >
            Change Password
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ChangePasswordModal;

