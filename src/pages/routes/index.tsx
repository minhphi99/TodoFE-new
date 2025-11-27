import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../../components/Layout"; 
import Login from "../Auth/Login";
import Signup from "../Auth/Signup";
import ForgotPassword from "../Auth/ForgotPassword";
import TodoDetail from "../Todo/TodoDetail";
import TodoList from "../Todo/TodoList"; 
import ResetPassword from "../Auth/ResetPassword";
import EditTodo from "../Todo/EditTodo";
import LoginWithGoogle from "../Google OAuth/LoginWithGoogle";
import Profile from "../Todo/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />, 
    children: [
      {
        index: true, 
        element: <TodoList />,
      },
      {
        path: "/todo",
        element: <TodoList />,
      },
      {
        path: "/todo/:id",
        element: <TodoDetail />,
      },
      {
        path: "/todo/edit/:id",
        element: <EditTodo />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/auth/google/callback",
    element: <LoginWithGoogle />,
  },
  {
    path: "/forgotpw",
    element: <ForgotPassword />,
  },
  {
    path: "/resetpw/:token",
    element: <ResetPassword />,
  },
]);
