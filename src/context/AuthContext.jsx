import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut, createUserWithEmailAndPassword, updateProfile, signInWithEmailAndPassword, sendPasswordResetEmail, verifyPasswordResetCode, confirmPasswordReset, sendEmailVerification } from "firebase/auth";
import { auth } from "../firebase/config";


const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  
  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

 
  const login = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return true;
    } catch (error) {
      console.error("Error en login:", error);
      throw error;
    }
  };

  
  const register = async (email, password, username, fullname) => {
    try {
      
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      
      await updateProfile(user, {
        displayName: username
      });

      
      setUser({ ...user, displayName: username });

      return user;
    } catch (error) {
      console.error("Error en register:", error);
      throw error;
    }
  };

  // Función para recuperar contraseña
  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (error) {
      console.error("Error en resetPassword:", error);
      throw error;
    }
  };

  // Función para verificar código de acción
  const verifyResetCode = async (code) => {
    try {
      const email = await verifyPasswordResetCode(auth, code);
      return email;
    } catch (error) {
      console.error("Error en verifyResetCode:", error);
      throw error;
    }
  };

  // Función para confirmar nueva contraseña
  const confirmNewPassword = async (code, newPassword) => {
    try {
      await confirmPasswordReset(auth, code, newPassword);
      return true;
    } catch (error) {
      console.error("Error en confirmNewPassword:", error);
      throw error;
    }
  };

  // Función para enviar correo de verificación
  const sendVerificationEmail = async () => {
    try {
      if (auth.currentUser) {
        await sendEmailVerification(auth.currentUser);
        return true;
      } else {
        throw new Error("No hay usuario autenticado");
      }
    } catch (error) {
      console.error("Error en sendVerificationEmail:", error);
      throw error;
    }
  };

  const value = {
    user,
    login,
    register,
    logout,
    resetPassword,
    verifyResetCode,
    confirmNewPassword,
    sendVerificationEmail,
    loading
  };

  if (loading) {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#1a0a1f",
        color: "#ff6b8b",
        fontSize: "24px"
      }}>
        Cargando...
      </div>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

