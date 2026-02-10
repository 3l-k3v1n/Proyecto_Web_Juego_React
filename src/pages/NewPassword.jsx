import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/newpassword.css";

function NewPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [strength, setStrength] = useState(0);
  const [passwordReset, setPasswordReset] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { confirmNewPassword } = useAuth();

  // Extraer oobCode de la URL (Firebase envía el código en el enlace)
  const oobCode = searchParams.get("oobCode");

  useEffect(() => {
    if (!oobCode) {
      setError("No se encontró el código de verificación. Usa el enlace de tu correo.");
    }
  }, [oobCode]);

  const requirements = [
    { text: "Mínimo 8 caracteres", regex: /.{8,}/ },
    { text: "Al menos una mayúscula", regex: /[A-Z]/ },
    { text: "Al menos una minúscula", regex: /[a-z]/ },
    { text: "Al menos un número", regex: /[0-9]/ },
    { text: "Al menos un carácter especial", regex: /[!@#$%^&*]/ }
  ];

  const checkStrength = (pass) => {
    let score = 0;
    requirements.forEach(req => {
      if (req.regex.test(pass)) score++;
    });
    setStrength(score);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    checkStrength(value);
  };

  const getStrengthClass = () => {
    if (strength <= 2) return "weak";
    if (strength <= 4) return "medium";
    return "strong";
  };

  const getStrengthText = () => {
    if (strength <= 2) return "Débil";
    if (strength <= 4) return "Media";
    return "Fuerte";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (strength < 5) {
      setError("La contraseña no cumple todos los requisitos");
      return;
    }

    if (!oobCode) {
      setError("No se encontró el código de verificación");
      return;
    }

    setLoading(true);

    try {
      // Usar la función confirmNewPassword del AuthContext
      await confirmNewPassword(oobCode, password);
      setPasswordReset(true);

      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (err) {
      console.error("Error al restablecer contraseña:", err);
      switch (err.code) {
        case 'auth/expired-action-code':
          setError("El código ha expirado. Solicita un nuevo restablecimiento.");
          break;
        case 'auth/invalid-action-code':
          setError("El código no es válido. Solicita un nuevo restablecimiento.");
          break;
        case 'auth/user-disabled':
          setError("Esta cuenta ha sido deshabilitada.");
          break;
        default:
          setError("Error al restablecer la contraseña: " + err.message);
      }
    }

    setLoading(false);
  };

  return (
    <>
      <div className="floating-orbs">
        <div className="orb"></div>
        <div className="orb"></div>
        <div className="orb"></div>
      </div>

      <div className="auth-card">
        <div className="dragon-icon">
        </div>

        <h2>Nueva Contraseña</h2>
        <p className="subtitle">
          Crea una contraseña segura para tu cuenta del Portal del Dragón
        </p>

        {passwordReset ? (
          <div className="success-message">
            <h3>✓ Contraseña Restablecida</h3>
            <p>
              ¡Tu contraseña ha sido cambiada exitosamente! Redirigiendo al login...
            </p>
          </div>
        ) : (
          <>
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <div className="requirements">
              <h4>Requisitos de la contraseña:</h4>
              <ul>
                {requirements.map((req, index) => (
                  <li
                    key={index}
                    className={req.regex.test(password) ? "valid" : ""}
                  >
                    {req.text}
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="newPassword">Nueva Contraseña</label>
                <div className="input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="newPassword"
                    value={password}
                    onChange={handlePasswordChange}
                    placeholder="Ingresa tu nueva contraseña"
                    required
                  />
                  <span
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </span>
                </div>

                {password && (
                  <>
                    <div className="password-strength">
                      <div
                        className={`password-strength-bar ${getStrengthClass()}`}
                        style={{ width: `${(strength / 5) * 100}%` }}
                      ></div>
                    </div>
                    <div className="strength-text">
                      Seguridad: {getStrengthText()}
                    </div>
                  </>
                )}
              </div>

              <div className="input-group">
                <label htmlFor="confirmPassword">Confirmar Contraseña</label>
                <div className="input-wrapper">
                  <input
                    type={showConfirm ? "text" : "password"}
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirma tu nueva contraseña"
                    required
                  />
                  <span
                    className="toggle-password"
                    onClick={() => setShowConfirm(!showConfirm)}
                  >
                    {showConfirm ? "🙈" : "👁️"}
                  </span>
                </div>
              </div>

              <button type="submit" disabled={loading || !oobCode}>
                {loading ? "Restableciendo..." : "Restablecer Contraseña"}
              </button>
            </form>
          </>
        )}

        <div className="back-link">
          <Link to="/login">← Volver al inicio de sesión</Link>
        </div>
      </div>
    </>
  );
}

export default NewPassword;
