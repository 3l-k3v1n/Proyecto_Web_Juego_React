# 📦 Configuración de Despliegue Automático - Portal del Dragón

## ✅ Archivos Creados

1. **firebase.json** - Configuración de Firebase Hosting
2. **.firebaserc** - Mapeo al proyecto Firebase
3. **.github/workflows/firebase-hosting-deploy.yml** - GitHub Actions para despliegue automático
4. **package.json** - Script `npm run deploy` agregado

## 🚀 Pasos de Configuración

### Paso 1: Obtener Firebase Token

```bash
# Instalar Firebase CLI globalmente
npm install -g firebase-tools

# Iniciar sesión en Firebase
firebase login

# Generar token de autenticación para GitHub Actions
firebase login:ci
```

Copia el token generado (será algo como `1/AbCdEfGhIjKlMnOpQrStUvWxYz`)

### Paso 2: Configurar Token en GitHub

1. Ve a tu repositorio en GitHub
2. Navigate a: **Settings** → **Secrets and variables** → **Actions**
3. Click en **New repository secret**
4. Nombre: `FIREBASE_TOKEN`
5. Valor: Pega el token que generaste en el Paso 1
6. Click en **Add secret**

### Paso 3: Subir cambios a GitHub

```bash
# Agregar archivos
git add .

# Hacer commit
git commit -m "Configurar despliegue automático con Firebase Hosting"

# Subir a GitHub
git push origin main
```

## 🎯 Funcionamiento

Una vez configurado:

1. Cada vez que hagas `git push origin main`
2. GitHub Actions ejecutará automáticamente:
   - ✅ Instalar Node.js
   - ✅ Instalar dependencias
   - ✅ Compilar el proyecto (npm run build)
   - ✅ Desplegar a Firebase Hosting
3. Tu sitio se actualizará automáticamente en ~2-3 minutos

## 🔗 URL de tu Proyecto

Tu aplicación se desplegará en:
```
https://login-react-bb275.web.app
```

## 📋 Verificar Estado de Despliegue

Para ver el historial de despliegues:
- GitHub: Repositorio → **Actions** tab
- Firebase: Console → **Hosting** section

## ⚡ Deployment Manual (Opcional)

Si prefieres desplegar manualmente sin esperar GitHub Actions:

```bash
npm run deploy
```

## 🔧 Solución de Problemas

### Error: "Firebase token not found"
- Verifica que el secret `FIREBASE_TOKEN` esté configurado en GitHub
- regenera el token con `firebase login:ci`

### Error: "Build failed"
- Ejecuta `npm run build` localmente para ver errores
- Verifica que no falten dependencias

### Error: "Project not found"
- Verifica que el proyecto `login-react-bb275` exista en Firebase Console
- Asegúrate de tener permisos de administrador en Firebase

