import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../../Hooks/useAuth";
import Loader from "../../Shared/Loader";

export default function ProtectRoute({ roles }) {
  const { user, loading } = useAuth();

  if (loading) return <Loader text="Checking access..." />;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/unauthorized" replace />;

  return <Outlet />;
}