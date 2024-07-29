import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layout/Layout";
import Dashboard from "../pages/home/Dashboard";
import Talents from "../pages/talent/Talents";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AppLayout>
        <Dashboard />
      </AppLayout>
    ),
  }, 
  {
    path: "/talents",
    element: (
      <AppLayout>
        <Talents/>
      </AppLayout>
    ),
  },
]);
 
export default router;
