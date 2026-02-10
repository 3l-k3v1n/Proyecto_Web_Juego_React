import { Link } from "react-router-dom";
import "../styles/terms.css";

function Terms() {
  return (
    <>
      <div className="floating-orbs">
        <div className="orb"></div>
        <div className="orb"></div>
        <div className="orb"></div>
      </div>

      <div className="terms-container">
        <div className="header">
          <h1>Términos y Condiciones</h1>
          <p className="last-update">Última actualización: 19 de enero de 2026</p>
        </div>

        <div className="content">
          <div className="section">
            <h2>1. Aceptación de los Términos</h2>
            <p>
              Al usar el Portal del Dragón, aceptas estos términos. Si no estás de acuerdo, no utilices nuestros
              servicios.
            </p>
          </div>

          <div className="section">
            <h2>2. Uso del Servicio</h2>
            <p>Al registrarte te comprometes a:</p>
            <ul>
              <li>Ser mayor de 18 años o tener consentimiento parental</li>
              <li>Proporcionar información veraz</li>
              <li>Mantener tu cuenta segura y confidencial</li>
              <li>No realizar actividades ilegales</li>
            </ul>
          </div>

          <div className="section">
            <h2>3. Privacidad</h2>
            <p>
              Protegemos tu información personal. Al usar nuestros servicios, aceptas nuestra recopilación y uso de
              datos según nuestra Política de Privacidad.
            </p>
          </div>

          <div className="section">
            <h2>4. Conducta Prohibida</h2>
            <p>
              No está permitido acosar usuarios, publicar contenido ofensivo, acceder sin autorización a cuentas
              ajenas, ni usar bots sin permiso.
            </p>
          </div>

          <div className="section">
            <h2>5. Responsabilidad</h2>
            <p>El servicio se proporciona "tal cual". No nos hacemos responsables por daños derivados del uso del Portal.</p>
          </div>

          <div className="section">
            <h2>6. Contacto</h2>
            <p>
              Para consultas: <span className="highlight">guardianes@portaldeldragon.com</span>
            </p>
          </div>
        </div>

        <Link to="/register" className="accept-button">
          Aceptar y Continuar
        </Link>

        <div className="back-link">
          <Link to="/register">← Volver al registro</Link>
        </div>
      </div>
    </>
  );
}

export default Terms;
