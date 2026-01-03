import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("access_token");
  const profileComplete = localStorage.getItem("profile_complete") === "true";
  const location = useLocation();

  if (!token) {
    return <Navigate to="/" replace />;
  }

  
  if (!profileComplete && location.pathname !== "/account-setup") {
    return <Navigate to="/account-setup" replace />;
  }

  return children;
}
