import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";


const authConfig = {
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

function Recover() {
  const [emailSent, setEmailSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { resetPassword } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const email = e.target.email.value.trim();

    try {
      // Usar la función resetPassword del AuthContext (usa sendPasswordResetEmail internamente)
      await resetPassword(email);
      setEmailSent(true);

      setTimeout(() => {
        navigate("/login");
      }, 5000);
    } catch (error) {
      console.error("Error al enviar correo:", error.code);

      switch (error.code) {
        case 'auth/invalid-email':
          setError("Correo electrónico no válido");
          break;
        case 'auth/user-not-found':
          setError("No existe una cuenta con este correo");
          break;
        case 'auth/too-many-requests':
          setError("Demasiados intentos. Intenta más tarde");
          break;
        default:
          setError("Error al enviar el correo de recuperación");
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

        <h2>Recuperar Contraseña</h2>
        <p className="subtitle">
          Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña
        </p>

        {emailSent ? (
          <div className="success-message">
            <h3>✓ Correo Enviado</h3>
            <p>
              Hemos enviado un enlace de recuperación a tu correo.
              <br /><br />
              <strong>Instrucciones:</strong>
              <br />1. Revisa tu bandeja de entrada y carpeta de spam
              <br />2. Haz clic en el enlace de recuperación
              <br />3. Serás redirigido automáticamente para crear tu nueva contraseña
              <br /><br />
              Si no recibes el correo en unos minutos, solicita otro.
            </p>
            <p style={{ fontSize: '12px', marginTop: '10px', color: '#aaa' }}>
              Redirigiendo al login...
            </p>
          </div>
        ) : (
          <>
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <div className="info-box">
              <p>
                💡 Recibirás un enlace de recuperación que será válido por 1 hora.
                Si no recibes el correo, revisa tu carpeta de spam.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="email">Correo Electrónico</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="guerrero@correo.com"
                  required
                />
              </div>

              <button type="submit" disabled={loading}>
                {loading ? "Enviando..." : "Enviar Enlace de Recuperación"}
              </button>
            </form>
          </>
        )}

        <div className="back-link">
          <Link to="/login">← Volver al inicio de sesión</Link>
        </div>
      </div>
    </div>
  );
}

export default Recover;

