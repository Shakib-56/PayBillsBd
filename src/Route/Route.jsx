import { createBrowserRouter } from "react-router";
import MainLayOut from "../MainLayOut/MainLayOut";
import Home from "../Components/Home/Home";
import Login from "../Components/Login/Login";
import Register from "../Components/Register/Register";
import MyProfile from "../Components/MyProfile/MyProfile";
import Bills from "../Components/Bills/Bills";
import BillDetails from "../Components/BillDetails/BillDetails";
import ErrorLayOut from "../Components/Error/ErrorLayOut";
import PageError from "../Components/Error/PageError";
import PrivateRoute from "./PrivateRoute";
import UpdateProfile from "../Components/UpdateProfile/UpdateProfile";
const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayOut,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "my-profile",
        element: (
          <PrivateRoute>
            <MyProfile></MyProfile>
          </PrivateRoute>
        ),
      },
      {
        path: "bills",
        element: (
          <PrivateRoute>
            {" "}
            <Bills></Bills>
          </PrivateRoute>
        ),
      },
      {
        path: "bill-details",
        element: (
          <PrivateRoute>
            <BillDetails></BillDetails>
          </PrivateRoute>
        ),
      },
      {
        path: "update-profile",
        element: (
          <PrivateRoute>
            <UpdateProfile></UpdateProfile>
          </PrivateRoute>
        ),
      },
      {
        path: "*",
        element: (
          <ErrorLayOut>
            <PageError></PageError>
          </ErrorLayOut>
        ),
      },
    ],
  },
  {
    path: "*",
    element: <PageError></PageError>,
  },
]);

export default router;
