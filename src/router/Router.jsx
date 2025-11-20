import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import MainLayout from "../layout/MainLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AddVolunteerPost from "../pages/AddVolunteePost";
import MyVolunteerPosts from "../pages/MyVolunteerPosts";
import PrivateRoute from "./PrivateRoute";
import VolunteerPostDetails from "../pages/VolunteerPostDetails";
import AllVolunteerPost from "../pages/AllVolunteerPost";
import BeAVolunteer from "../pages/BeAVolunteer";
import Aplicants from "../pages/Aplicants";
import UpdateVolunteerPost from "../pages/UpdateVolunteerPost";
import MyProfile from "../pages/MyProfile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement: <h1>404</h1>,
    children: [
      { index: true, path: "/", element: <Home></Home> },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/register",
        element: <Register></Register>,
      },
      {
        path: "/add-volunteer-post",
        element: (
          <PrivateRoute>
            <AddVolunteerPost></AddVolunteerPost>
          </PrivateRoute>
        ),
      },
      {
        path: "/my-volunteer-posts",
        element: (
          <PrivateRoute>
            <MyVolunteerPosts></MyVolunteerPosts>
          </PrivateRoute>
        ),
      },
      {
        path: "/volunteer-post-details/:id",
        element: (
          <PrivateRoute>
            <VolunteerPostDetails></VolunteerPostDetails>
          </PrivateRoute>
        ),
      },
      {
        path: "/all-volunteer-post",
        element: <AllVolunteerPost></AllVolunteerPost>,
      },
      {
        path: "/be-a-volunteer/:id",
        element: (
          <PrivateRoute>
            <BeAVolunteer></BeAVolunteer>
          </PrivateRoute>
        ),
      },
      {
        path: "/volunteer-post-applicants/:id",
        element: (
          <PrivateRoute>
            <Aplicants></Aplicants>
          </PrivateRoute>
        ),
      },
      {
        path: "/update-volunteer-post/:id",
        element: (
          <PrivateRoute>
            <UpdateVolunteerPost></UpdateVolunteerPost>
          </PrivateRoute>
        ),
      },
      {
        path: "/my-profile",
        element: (
          <PrivateRoute>
            <MyProfile></MyProfile>
          </PrivateRoute>
        ),
      },
    ],
  },
]);
export default router;
