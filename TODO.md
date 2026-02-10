# TODO - Corrección de Rutas y Firebase ✅ COMPLETADO

## [x] 1. Corregir App.jsx - Rutas agregadas
- [x] Agregar ruta `/jugar` (GamePage) - protegida
- [x] Agregar ruta `/game` (GamePage) - protegida
- [x] Eliminar AuthProvider duplicado (dejar solo en main.jsx)

## [x] 2. Corregir AuthContext.jsx - Funciones Firebase
- [x] login(email, password) - usa signInWithEmailAndPassword
- [x] register(email, password, username, fullname) - crea usuario y actualiza perfil
- [x] logout() - cierra sesión
- [x] resetPassword(email) - envía email de recuperación
- [x] verifyResetCode(code) - verifica código de acción
- [x] confirmNewPassword(code, newPassword) - confirma nueva contraseña
- [x] sendVerificationEmail() - envía email de verificación

## [x] 3. Corregir Login.jsx
- [x] Usa la función login() del contexto correctamente
- [x] Eliminado signInWithEmailAndPassword duplicado

## [x] 4. Corregir Register.jsx
- [x] Usa register() y sendVerificationEmail() del AuthContext
- [x] Eliminado duplicación de Firebase

## [x] 5. Corregir Recover.jsx
- [x] Usa resetPassword() del AuthContext
- [x] Mejores instrucciones para el usuario

## [x] 6. Corregir VerifyCode.jsx
- [x] Maneja códigos oobCode de Firebase
- [x] Redirige correctamente según el modo (resetPassword/verifyEmail)

## [x] 7. Corregir NewPassword.jsx
- [x] Extrae oobCode de la URL
- [x] Usa confirmNewPassword() del AuthContext
- [x] Maneja errores de Firebase correctamente

## [x] 8. Verificar main.jsx
- [x] AuthProvider está solo en main.jsx

## Flujo de autenticación completo:
1. Login → Dashboard
2. Register → Envía verificación → Login
3. Recover → Email con enlace → NewPassword (con oobCode) → Login
4. Dashboard → /jugar → GamePage (protegido)

