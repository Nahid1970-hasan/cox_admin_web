import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import LayoutAdmin from "../../layouts/LayoutAdmin";

export default function AdminRoute() {
  const { login, role } = useSelector((s) => s.user);
  const location = useLocation();

  if (!login || role !== "admin") {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <LayoutAdmin />;
}
