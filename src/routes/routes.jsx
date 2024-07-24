import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layout/Layout";
import Dashboard from "../pages/home/Dashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AppLayout>
        <Dashboard />
      </AppLayout>
    ),
  }, 
]);
 
export default router;
