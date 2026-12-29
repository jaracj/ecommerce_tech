import { useAuth } from "../context/AuthContext";
import Login from "./Login";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Verificando sesión...</p>;
  }

  if (!user) {
    return <Login />;
  }

  return children;
}

export default ProtectedRoute;