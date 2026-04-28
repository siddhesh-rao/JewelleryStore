import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fbf6ef]">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#a45a42]">Loading</p>
          <p className="mt-3 text-2xl text-[#4b281b]">Preparing admin workspace...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login?mode=admin" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
