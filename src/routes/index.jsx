import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  Outlet,
} from "react-router-dom";
import LayoutHome from "../layouts/LayoutHome";
import NotFound from "../pages/NotFound";
import AdminRoute from "../components/admin/AdminRoute";
import AdminDashboard from "../pages/AdminDashboard";
import UserDashboard from "../pages/Admin/UserDashboard";
import UserSetup from "../pages/Admin/UserSetup";
import Projects from "../pages/Admin/Projects";
import Blogs from "../pages/Admin/Blogs";
import ClientInfo from "../pages/Admin/ClientInfo";
import ClientSetup from "../pages/Admin/ClientSetup";
import BillingInv from "../pages/Admin/BillingInv";
import Contact from "../pages/Admin/Contact";

export const WebRouter = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Outlet />}>
      <Route element={<LayoutHome />}>
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="admin" element={<AdminRoute />}>
        <Route index element={<AdminDashboard />} />
        <Route path="user-dashboard" element={<UserDashboard />} />
        <Route path="user-setup" element={<UserSetup />} />
        <Route path="projects" element={<Projects />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="client-info" element={<ClientInfo />} />
        <Route path="client-setup" element={<ClientSetup />} />
        <Route path="billing-inv" element={<BillingInv />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Route>
  )
);
