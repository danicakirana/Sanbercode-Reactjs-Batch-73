import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import JobVacancy from "../pages/JobVacancy";
import JobDetail from "../pages/JobDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/job-vacancy",
        element: <JobVacancy />,
      },
      {
        path: "/job-vacancy/:id",
        element: <JobDetail />,
      },
    ],
  },
]);

export default router;
