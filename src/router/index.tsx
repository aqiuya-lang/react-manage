import { createBrowserRouter, Navigate } from "react-router-dom";
import Home from "@/components/Home";
import Add from "@/components/Add";
import Error404 from "@/views/404";
import Error403 from "@/views/403";
import Login from "@/views/Login";
const routes = [
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/add",
    element: <Add />,
  },
  {
    path: "*",
    element: <Navigate to='/404'/>,
  },
  {
    path: "/404",
    element: <Error404 />,
  },
  {
    path: "/403",
    element: <Error403 />,
  },
];


export default createBrowserRouter(routes);
