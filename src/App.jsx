import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Recover from "./pages/Recover";
import NewPassword from "./pages/NewPassword";
import Terms from "./pages/Terms";
import VerifyCode from "./pages/VerifyCode";
import Dashboard from "./pages/Dashboard";
import GamePage from "./pages/GamePage";

import "./styles/app.css";


function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>

          <Route path="/" element={<Navigate to="/login" />} />


          <Route path="/login" element={<div className="login-container"><Login /></div>} />
          <Route path="/register" element={<div className="login-container"><Register /></div>} />
          <Route path="/recover" element={<div className="login-container"><Recover /></div>} />
          <Route path="/new-password" element={<div className="login-container"><NewPassword /></div>} />
          <Route path="/terms" element={<div className="login-container"><Terms /></div>} />
          <Route path="/verify" element={<div className="login-container"><VerifyCode /></div>} />


          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />


          <Route
            path="/jugar"
            element={
              <PrivateRoute>
                <GamePage />
              </PrivateRoute>
            }
          />


          <Route
            path="/game"
            element={
              <PrivateRoute>
                <GamePage />
              </PrivateRoute>
            }
          />
        </Routes>
    </Router>
  );
}

export default App;
