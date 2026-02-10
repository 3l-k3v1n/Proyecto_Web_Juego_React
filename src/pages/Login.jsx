import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";


const loginConfig = {
  colors: {
    primary: "#ff4d6d",
    primaryHover: "#e01e5a",
    secondary: "#ff6b8b",
    accent: "#ff8fa3",
    success: "#00ff88",
    error: "#ff4d6d",
  },
  backgrounds: {
    dark: "#1a0a1f",
    card: "rgba(30, 15, 40, 0.85)",
    input: "rgba(0, 0, 0, 0.3)",
  },
  text: {
    white: "#ffffff",
    muted: "#c9a0b5",
  },
  shadows: {
    card: "0 15px 35px rgba(0, 0, 0, 0.7)",
    glow: "0 0 15px rgba(255, 77, 109, 0.4)",
  }
};

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const email = e.target.username.value.trim();
    const password = e.target.password.value;

    if (!email || !password) {
      setError("Por favor completa todos los campos");
      setLoading(false);
      return;
    }

    try {
      // Usar la función login del contexto (usa signInWithEmailAndPassword internamente)
      await login(email, password);
      navigate("/dashboard");

    } catch (error) {
      console.error("Error en login:", error.code);

      switch (error.code) {
        case 'auth/invalid-email':
          setError("Correo electrónico no válido");
          break;
        case 'auth/user-disabled':
          setError("Esta cuenta ha sido deshabilitada");
          break;
        case 'auth/user-not-found':
          setError("No existe una cuenta con este correo");
          break;
        case 'auth/wrong-password':
          setError("Contraseña incorrecta");
          break;
        case 'auth/too-many-requests':
          setError("Demasiados intentos. Intenta más tarde");
          break;
        default:
          setError("Correo o contraseña incorrectos");
      }
    }

    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="floating-orbs">
        <div className="orb"></div>
        <div className="orb"></div>
        <div className="orb"></div>
      </div>

      <div className="auth-card">
        <div className="dragon-icon">
        </div>

        <h2>Portal del Dragón</h2>
        <p className="subtitle">Ingresa al reino místico</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Correo</label>
            <input
              type="email"
              id="username"
              name="username"
              autoComplete="email"
              placeholder="tu@correo.com"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="current-password"
              placeholder="Tu contraseña"
              required
            />
          </div>

          <div className="forgot-password">
            <Link to="/recover">¿Olvidaste tu contraseña?</Link>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Iniciando..." : "Iniciar Sesión"}
          </button>
        </form>

        <div className="register-link">
          ¿No tienes cuenta?{" "}
          <Link to="/register">Regístrate aquí</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;

