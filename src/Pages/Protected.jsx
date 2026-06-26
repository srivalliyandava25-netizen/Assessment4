import { Navigate } from "react-router-dom";

function Protected({ children, isLoggedIn }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default Protected;