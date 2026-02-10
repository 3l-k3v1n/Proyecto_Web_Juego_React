import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/register.css";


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

function Register() {
  const [accountCreated, setAccountCreated] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [debugInfo, setDebugInfo] = useState("");

  const navigate = useNavigate();
  const { register, sendVerificationEmail } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setDebugInfo("");
    setLoading(true);

    const fullname = e.target.fullname.value.trim();
    const email = e.target.email.value.trim();
    const username = e.target.username.value.trim();
    const password = e.target.password.value;


    if (fullname.length < 3) {
      setError("El nombre debe tener al menos 3 caracteres");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres");
      setLoading(false);
      return;
    }

    try {
      console.log("Intentando registrar usuario:", email);


      // Usar la función register del AuthContext (que ya incluye updateProfile)
      const user = await register(email, password, username, fullname);

      console.log("Usuario creado exitosamente:", user.uid);

      // Enviar correo de verificación
      await sendVerificationEmail();
      console.log("Correo de verificación enviado");

      setVerificationSent(true);
      setAccountCreated(true);


      setTimeout(() => {
        navigate("/login");
      }, 3000);

    } catch (error) {
      console.error("Error completo:", error);
      console.error("Error code:", error.code);
      console.error("Error message:", error.message);

      setDebugInfo(`${error.code}: ${error.message}`);


      switch (error.code) {
        case 'auth/email-already-in-use':
          setError("Este correo ya está registrado");
          break;
        case 'auth/invalid-email':
          setError("Correo electrónico no válido");
          break;
        case 'auth/weak-password':
          setError("La contraseña es muy débil");
          break;
        case 'auth/operation-not-allowed':
          setError("El registro está desactivado. Debes habilitar Email/Password en Firebase Console");
          break;
        case 'auth/network-request-failed':
          setError("Error de conexión. Verifica tu internet");
          break;
        case 'auth/too-many-requests':
          setError("Demasiados intentos. Espera unos minutos");
          break;
        default:
          setError(`Error: ${error.message}`);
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

        <h2>Únete al Reino</h2>
        <p className="subtitle">Crea tu cuenta de guardián</p>

        {accountCreated ? (
          <div className="success-message">
            <span className="success-icon">🎉</span>
            {verificationSent ? (
              <>
                <p>¡Cuenta creada exitosamente!</p>
                <p style={{ fontSize: '14px', marginTop: '10px' }}>
                  Se ha enviado un correo de verificación a tu email.
                </p>
                <p style={{ fontSize: '12px', marginTop: '10px', color: '#aaa' }}>
                  Redirigiendo al login...
                </p>
              </>
            ) : (
              <>
                <p>¡Cuenta creada exitosamente!</p>
                <p>Redirigiendo al login...</p>
              </>
            )}
          </div>
        ) : (
          <>
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {debugInfo && (
              <div style={{ 
                background: '#333', 
                padding: '10px', 
                borderRadius: '5px', 
                fontSize: '10px',
                marginBottom: '10px',
                wordBreak: 'break-all',
                color: '#aaa'
              }}>
                <strong>Debug:</strong> {debugInfo}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="fullname">Nombre Completo</label>
                <input
                  type="text"
                  id="fullname"
                  name="fullname"
                  placeholder="Tu nombre completo"
                  pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,50}"
                  required
                />
              </div>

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

              <div className="input-group">
                <label htmlFor="username">Usuario</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  placeholder="Elige un nombre de usuario"
                  pattern="[A-Za-z0-9_]{4,20}"
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="password">Contraseña</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Crea una contraseña segura"
                  minLength="8"
                  required
                />
                <div className="password-hint">
                  <small>La contraseña debe tener al menos 8 caracteres</small>
                </div>
              </div>

              <div className="form-actions">
                <div className="checkbox-group">
                  <input type="checkbox" id="terms" required />
                  <label htmlFor="terms">
                    Acepto los{" "}
                    <Link to="/terms">Términos y Condiciones</Link>
                  </label>
                </div>

                <button type="submit" disabled={loading}>
                  {loading ? "Creando..." : "Crear Cuenta"}
                </button>
              </div>
            </form>

            <div className="auth-divider">
              <span>Ó</span>
            </div>

            <div className="login-link">
              ¿Ya tienes cuenta?{" "}
              <Link to="/login">Inicia Sesión</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Register;

