import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/verify.css";

function VerifyCode() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("Verificando código...");
  const [error, setError] = useState(false);

  const oobCode = searchParams.get("oobCode");
  const mode = searchParams.get("mode");

  useEffect(() => {
    if (!oobCode) {
      // Si no hay código, verificar qué modo es
      if (mode === "resetPassword") {
        setMessage("Redirigiendo a la página de restablecimiento...");
        setTimeout(() => {
          navigate("/new-password");
        }, 1500);
      } else {
        setMessage("Código no proporcionado");
        setError(true);
      }
    } else {
      // Hay código - verificar el modo
      if (mode === "resetPassword") {
        setMessage("Código verificado. Redirigiendo...");
        setTimeout(() => {
          navigate(`/new-password?oobCode=${oobCode}`);
        }, 1500);
      } else if (mode === "verifyEmail") {
        setMessage("Verificando correo electrónico...");
        setTimeout(() => {
          navigate("/login?verified=true");
        }, 1500);
      } else {
        // Modo desconocido, redirigir a login
        setMessage("Modo no reconocido. Redirigiendo...");
        setTimeout(() => {
          navigate("/login");
        }, 1500);
      }
    }
  }, [oobCode, mode, navigate]);

  return (
    <>
      <div className="floating-orbs">
        <div className="orb"></div>
        <div className="orb"></div>
        <div className="orb"></div>
      </div>

      <div className="auth-card verify-card">
        <div className="dragon-icon">
        </div>

        <h2>Verificar Código</h2>
        <p className="subtitle">Procesando tu solicitud</p>

        {error ? (
          <div className="error-message">
            <h3>⚠️ Error</h3>
            <p>{message}</p>
          </div>
        ) : (
          <div className="success-message">
            <h3>✓ {message}</h3>
            <p>Por favor espera mientras procesamos tu solicitud...</p>
          </div>
        )}

        <div className="back-link">
          <Link to="/login">← Volver al inicio de sesión</Link>
        </div>
      </div>
    </>
  );
}

export default VerifyCode;

