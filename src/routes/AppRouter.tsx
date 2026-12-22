import { useRoutes, Navigate } from "react-router-dom";
import ErrorPage from "../layout/error-page";
import HomePage from "@/pages/Home";

export const AppRoutes = () =>
  useRoutes([
    { path: "/", element: <HomePage /> },
    { path: "/home", element: <Navigate to="/" replace /> },
    { path: "*", element: <ErrorPage /> },
  ]);
