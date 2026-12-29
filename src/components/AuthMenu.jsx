import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AuthMenu() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return null;
  }

  if (!user) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <NavLink to="/login" style={{ color: "white", textDecoration: "none", fontWeight: 500 }}>
          Ingresar
        </NavLink>
        <NavLink to="/register" style={{ color: "white", textDecoration: "none", fontWeight: 500 }}>
          Registrarme
        </NavLink>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
      <span style={{ fontSize: "0.9rem", overflowWrap: "anywhere" }}>{user.email}</span>
      <button
        onClick={logout}
        style={{ padding: "6px 12px", backgroundColor: "#e74c3c", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
      >
        Cerrar sesión
      </button>
    </div>
  );
}

export default AuthMenu;