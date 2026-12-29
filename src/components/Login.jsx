import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getAuthErrorMessage } from "../utils/authErrorMessage";

function Login() {
  const { login, resetPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from =
    location.state?.from ||
    (location.pathname === "/checkout" ? "/checkout" : undefined);
  const redirectTo = from || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await login(email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = async () => {
    setError(null);
    setNotice(null);
    if (!email.trim()) {
      setError("Escribí tu email para recuperar la contraseña.");
      return;
    }
    try {
      await resetPassword(email.trim());
      setNotice("Si hay una cuenta con ese email, vas a recibir un enlace para cambiar la contraseña. Revisá también el spam.");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", padding: "20px", backgroundColor: "white", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Iniciar sesión</h2>
      {from && (
        <p style={{ marginBottom: "15px", color: "#666" }}>
          Tenés que iniciar sesión para continuar con la compra.
        </p>
      )}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          style={{ padding: "8px" }}
        />
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          style={{ padding: "8px" }}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          style={{ padding: "10px 20px", backgroundColor: "#61dafb", border: "none", borderRadius: "5px", fontWeight: "bold", cursor: "pointer" }}
        >
          {submitting ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
      <button
        type="button"
        onClick={handleReset}
        style={{ display: "block", margin: "15px auto 0", background: "none", border: "none", color: "#0b6e99", textDecoration: "underline", cursor: "pointer" }}
      >
        ¿Olvidaste tu contraseña?
      </button>
      {notice && <p style={{ marginTop: "10px", color: "#1e7e34" }}>{notice}</p>}
      <p style={{ marginTop: "15px", textAlign: "center" }}>
        ¿No tenés cuenta? <Link to="/register" state={{ from }}>Registrate</Link>
      </p>
    </div>
  );
}

export default Login;