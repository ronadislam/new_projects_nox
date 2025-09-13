import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";  // <-- এখন এইটা ইউজ হবে
import "./index.css";   // <-- Tailwind styles এখানে ইমপোর্ট করতে হবে

import Home from "./pages/Home";
import About from "./pages/About";
import Tools from "./pages/Tools";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,   // <-- এখানে App এর জায়গায় MainLayout বসাও
    children: [
      { index: true, element: <Home /> },   // ডিফল্ট পেজ
      { path: "about", element: <About /> },
      { path: "tools", element: <Tools /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
