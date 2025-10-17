import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import MainLayout from "./layouts/MainLayout"; 
import "./index.css";   

import Home from "./pages/Home";
import About from "./pages/About";
// import Tools from "./pages/Tools";
import ToolsLimit from "./pages/ToolsLimit";
import singleTools from "./pages/singleTools";
import Login from "./pages/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,  
    children: [
      { index: true, element: <Home /> },  
      { path: "about", element: <About /> },
      // { path: "tools", element: <Tools /> },
      { path: "tools-limit", element: <ToolsLimit></ToolsLimit>},
      { path: "single-tools", Component: singleTools},
      { path: "login", element: <Login></Login>}
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
