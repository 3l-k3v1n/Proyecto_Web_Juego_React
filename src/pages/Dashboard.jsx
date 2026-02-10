import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

function Dashboard() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="dashboard-wrapper">
      <div className="floating-orbs">
        <div className="orb"></div>
        <div className="orb"></div>
        <div className="orb"></div>
      </div>

      <header className="dashboard-header">
        <div className="logo">
          <svg viewBox="0 0 100 100" fill="none">
            <path
              d="M50 10 L60 30 L80 25 L65 45 L85 55 L60 60 L65 80 L50 65 L35 80 L40 60 L15 55 L35 45 L20 25 L40 30 Z"
              fill="#ff4d6d"
              stroke="#ff6b8b"
              strokeWidth="2"
            />
            <circle cx="50" cy="50" r="15" fill="#1a0a1f" stroke="#ff4d6d" strokeWidth="2" />
            <circle cx="50" cy="50" r="8" fill="#ff4d6d" />
          </svg>
          <h1>Portal del Dragón</h1>
        </div>

        <div className="user-info">
          <div className="user-avatar">
            {user?.username?.charAt(0).toUpperCase() || "G"}
          </div>
          <span className="username">{user?.username || "Guardián"}</span>
          <Link to="/login" onClick={handleLogout} className="logout-btn">
            Cerrar Sesión
          </Link>
        </div>
      </header>

      <main className="dashboard-content">
        <section className="welcome-section">
          <h2>
            ¡Bienvenido de nuevo, <span className="username-text">{user?.username || "Guardián"}</span>!
          </h2>
          <p>
            Estás en el panel principal del Portal del Dragón. Aquí puedes gestionar
            todas tus actividades.
          </p>
        </section>

        <section className="cards-grid">
          <div className="card">
            <div className="card-icon">👤</div>
            <h3>Mi Perfil</h3>
            <p>Configura tu información personal y preferencias del portal.</p>
          </div>

          <div className="card">
            <div className="card-icon">🔮</div>
            <h3>Biblioteca de Juegos</h3>
            <p>Descubre todo el contenido disponible en el reino.</p>
          </div>

          <div className="card">
            <div className="card-icon">⚙️</div>
            <h3>Configuración</h3>
            <p>Ajusta las opciones de tu cuenta y seguridad.</p>
          </div>
        </section>

        <section className="game-section">
          <div className="game-icon">🎮</div>
          <h2>¡El Reino te Espera!</h2>
          <p>
            Entra al mundo místico del dragón y comienza tu aventura épica
          </p>
          <Link to="/jugar" className="game-button">
            <span className="game-text">ENTRAR AL JUEGO</span>
            <span className="game-arrow">→</span>
          </Link>
        </section>

        <section className="cards-grid">
          <div className="card">
            <div className="card-icon">📊</div>
            <h3>Estadísticas</h3>
            <div className="card-stats">
              <div className="stat">
                <div className="stat-value">12</div>
                <div className="stat-label">Días Activo</div>
              </div>
              <div className="stat">
                <div className="stat-value">48</div>
                <div className="stat-label">Actividades</div>
              </div>
              <div className="stat">
                <div className="stat-value">95%</div>
                <div className="stat-label">Progreso</div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-icon">🏆</div>
            <h3>Logros</h3>
            <p>
              Has desbloqueado 3 de 20 logros disponibles. ¡Sigue explorando!
            </p>
            <div className="achievement-stars">⭐⭐⭐</div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
