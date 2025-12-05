import { createBrowserRouter } from "react-router-dom";
import Register from "../pages/auth/Register";
import Login from "../pages/auth/Login";

const Element = [
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
];

export const routes = createBrowserRouter(Element);
