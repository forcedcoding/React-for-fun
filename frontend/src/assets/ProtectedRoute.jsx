import { Navigate } from "react-router-dom";
import { useGlobal } from "../context/GlobalContext";

const ProtectedRoute = ({ children }) => {
  const { username } = useGlobal();

  // If username does not exist, redirect to login
  if (!username) {
    return <Navigate to="/login" replace />;
  }

  // Otherwise allow component to render
  return children;
};

export default ProtectedRoute;
