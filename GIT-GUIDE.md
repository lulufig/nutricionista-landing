# 📦 Guía para Subir a GitHub

## Pasos para Subir tu Proyecto

### 1. Agregar todos los archivos

```bash
git add .
```

### 2. Hacer el primer commit

```bash
git commit -m "Initial commit: Landing page nutricionista"
```

### 3. Cambiar a rama main (si estás en master)

```bash
git branch -M main
```

### 4. Crear repositorio en GitHub

1. Ve a [github.com](https://github.com) e inicia sesión
2. Click en el botón **"+"** (arriba derecha) → **"New repository"**
3. Nombre del repositorio: `nutricionista-landing` (o el que prefieras)
4. Descripción (opcional): "Landing page moderna para nutricionista"
5. **NO marques** "Add a README file" (ya tienes uno)
6. **NO marques** "Add .gitignore" (ya tienes uno)
7. Click en **"Create repository"**

### 5. Conectar tu repositorio local con GitHub

GitHub te mostrará comandos. Usa estos (reemplaza `tu-usuario` con tu nombre de usuario):

```bash
git remote add origin https://github.com/tu-usuario/nutricionista-landing.git
```

### 6. Subir el código

```bash
git push -u origin main
```

Si te pide autenticación:
- Usa tu **Personal Access Token** (no tu contraseña)
- O configura SSH si lo prefieres

## ✅ ¡Listo!

Tu código estará en GitHub. Ahora puedes:
- Compartir el repositorio
- Hacer deploy en Vercel
- Continuar trabajando y haciendo commits

## 🔄 Comandos Útiles para el Futuro

```bash
# Ver estado de cambios
git status

# Agregar archivos modificados
git add .

# Hacer commit
git commit -m "Descripción del cambio"

# Subir cambios
git push
```
