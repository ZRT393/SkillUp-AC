# SkillUp — Aprende creando
Plataforma educativa full stack para aprender HTML, CSS, JavaScript y Python con retos, XP, niveles, rachas, proyectos y un tutor con IA (SkillUp AI). Proyecto final de Jóvenes CreaTIvos.

## Estructura
- `frontend/` — sitio estático (HTML, CSS, JS) publicado en GitHub Pages. `admin.html` es el panel del administrador.
- `backend/` — API Node.js + Express + SQLite: reportes de ayuda, login de admin (JWT + bcrypt) y SkillUp AI.
- `.github/workflows/pages.yml` — publica `frontend/` en GitHub Pages en cada push a `main`.

## Requisitos del proyecto final
| Requisito | Dónde está |
|---|---|
| Home con marca propia | `frontend/index.html` (marca SkillUp) |
| Catálogo | Rutas de aprendizaje y retos |
| Formulario de contacto real | Centro de ayuda → API → base de datos |
| Panel admin con login | `frontend/admin.html` + `/api/admin/*` |
| IA personalizada | SkillUp AI (`/api/ai/chat`), adaptada al nivel y retos del estudiante |
| Frontend y backend separados, API y BD | `frontend/`, `backend/`, SQLite |
| Responsive, animaciones, estados de carga y errores | CSS y `script.js` |

## Ejecutar en local
1. `cd backend && cp .env.example .env` y completa los valores (contraseña de admin, clave de IA).
2. `npm install && npm start` (API en http://localhost:3000).
3. Abre `frontend/index.html` con Live Server. Panel admin: `frontend/admin.html`.

## Publicar
1. **Backend** (Render o Railway): directorio raíz `backend`, comando `npm start`. Define las variables de `.env.example` en el servicio y pon `ALLOWED_ORIGIN` con la URL de GitHub Pages (sin barra final). La base SQLite necesita un disco persistente; si el plan gratuito no lo ofrece, los reportes se pierden al reiniciar.
2. Pon la URL del backend en `frontend/config.js` y haz commit.
3. **Frontend:** en GitHub → Settings → Pages → Source: **GitHub Actions**. Cada push a `main` lo publica.

## Notas de seguridad y alcance
- Nunca subas `.env` ni la clave de la IA (ya están en `.gitignore`).
- El progreso de los estudiantes y el login de estudiante son de demostración y viven en `localStorage`. La autenticación real solo existe para el administrador.
