# Configuración de GitHub

## Pasos para crear el repositorio en GitHub

### 1. Crear repositorio en GitHub

1. Ve a [GitHub](https://github.com/new)
2. Nombre del repositorio: `arquitectura-website` (o el nombre que prefieras)
3. Descripción: "Web profesional de arquitectura y renders - Next.js"
4. **NO** inicialices con README, .gitignore o licencia (ya los tenemos)
5. Haz clic en "Create repository"

### 2. Conectar repositorio local con GitHub

Una vez creado el repositorio en GitHub, ejecuta estos comandos:

```bash
cd /Users/projav23/Documents/Work/website

# Añadir el remote (reemplaza TU_USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU_USUARIO/arquitectura-website.git

# Cambiar a branch main (si no estás ya)
git branch -M main

# Hacer push del código
git push -u origin main
```

### 3. Verificar

Ve a tu repositorio en GitHub y deberías ver todos los archivos.

## Comandos útiles para el futuro

```bash
# Ver estado
git status

# Añadir cambios
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir cambios
git push

# Ver historial
git log --oneline
```

## Deployment automático con Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Conecta tu cuenta de GitHub
3. Importa el repositorio `arquitectura-website`
4. Vercel detectará automáticamente Next.js
5. Haz clic en "Deploy"
6. Cada push a `main` desplegará automáticamente

