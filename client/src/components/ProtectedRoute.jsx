
import { Navigate } from "react-router-dom";



const ProtectedRoute = ({
  children,
  allowedRole,
}) => {
  const token = localStorage.getItem("token");
  // const role = localStorage.getItem("role");

  if (!token ) {
    return <Navigate to={`/${allowedRole.toLowerCase()}signin`} replace />;
  }


  return <>{children}</>;
};

export default ProtectedRoute;
