import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Todo.css";
import { logoutUser, userInfo } from "../../api/userApi";
import ChangePasswordModal from "./ChangePasswordModal";
import { Button, message } from "antd";

interface User {
  email: string;
  username: string;
  profilePicture: string;
  loginType: string;
}

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [isChangePasswordModalVisible, setIsChangePasswordModalVisible] =
    useState(false);

  // Placeholder for user data (single user or null before load)
  const [user, setUser] = useState<User | null>(null);

  const fetchUser = async () => {
    try {
      const res = await userInfo();
      if (res) {
        setUser(res as User);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      const res = await logoutUser();
      if ((res as any)?.data) {
        console.log("User logged out successfully");
      }
    } catch (error) {
      console.error(error);
    } finally {
      navigate("/login");
    }
  };

  const showChangePasswordModal = () => {
    setIsChangePasswordModalVisible(true);
  };

  const handleChangePasswordModalClose = () => {
    setIsChangePasswordModalVisible(false);
  };

  const handleChangePasswordSuccess = () => {
    message.success({ content: "Password changed successfully!", duration: 2 });
    setIsChangePasswordModalVisible(false);
  };

  return (
    <div className="profile-container">
      <h2>User Profile</h2>

      <div className="profile-picture-section">
        <img
          src={user?.profilePicture}
          alt="Profile"
          className="profile-picture"
        />
      </div>

      <div className="profile-details">
        <p>
          <strong>Name:</strong> {user?.username}
        </p>
        <p>
          <strong>Email:</strong> {user?.email}
        </p>
      </div>

      <div className="profile-actions">
        {user?.loginType === "local" ? (
          <Button type="primary" onClick={showChangePasswordModal}>
            Change Password
          </Button>
        ) : null}
        <Button onClick={handleLogout} danger>
          Logout
        </Button>
      </div>

      <ChangePasswordModal
        visible={isChangePasswordModalVisible}
        onClose={handleChangePasswordModalClose}
        onSuccess={handleChangePasswordSuccess}
      />
    </div>
  );
};

export default Profile;
