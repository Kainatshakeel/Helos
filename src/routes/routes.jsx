import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layout/Layout";
import Dashboard from "../pages/home/Dashboard";
import Talents from "../pages/talent/Talents";
import Reports from "../pages/reports/reportsCompanyLevel";
import Billing from "../pages/billing/Billing";
import Profile from "../pages/profile/Profile";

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
  {
    path: "/reports",
    element: (
      <AppLayout>
        <Reports/>
      </AppLayout>
    ),
  },
  {
    path: "/billing",
    element: (
      <AppLayout>
        <Billing/>
      </AppLayout>
    ),
  },
  {
    path: "/profile",
    element: (
      <AppLayout>
        <Profile/>
      </AppLayout>
    ),
  },
]);
 
export default router;
