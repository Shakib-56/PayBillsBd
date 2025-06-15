import {
  createBrowserRouter
} from "react-router";
import MainLayOut from "../MainLayOut/MainLayOut";
import Home from "../Components/Home/Home";
import Login from "../Components/Login/Login";
import Register from "../Components/Register/Register";
import MyProfile from "../Components/MyProfile/MyProfile";
import Bills from "../Components/Bills/Bills";
import BillDetails from "../Components/BillDetails/BillDetails";
import ErrorLayOut from "../Components/Error/ErrorLayOut";
import PageError from "../Components/Error/PageError";
const router = createBrowserRouter([
  {
    path: "/",
    Component:MainLayOut,
    children:[
        {
            index:true,
            Component:Home
        },
        {
            path:"login",
            Component:Login
        },{
            path:"register",
            Component:Register
        },{
           path:"my-profile",
          Component:MyProfile
        },{
           path:"bills",
           Component:Bills
        },
        {
           path:"bill-details",
           Component:BillDetails
           
        },
    
        {
          path:"*",
          element:<ErrorLayOut><PageError></PageError></ErrorLayOut>
        }
        
    ]
  },
  {
    path:"*",
    element:<PageError></PageError>
  }
]);

export default router;