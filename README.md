# SkillUp — Aprende creando
Plataforma educativa full stack para aprender HTML, CSS, JavaScript y Python con retos, XP, niveles, rachas, proyectos y un tutor con IA (SkillUp AI). Proyecto final de Jóvenes CreaTIvos.

## Estructura
- `frontend/` — sitio estático (HTML, CSS, JS) publicado en GitHub Pages. `admin.html` es el panel del administrador.
- `backend/` — API Node.js + Express + SQLite: reportes de ayuda, login de admin (JWT + bcrypt) y SkillUp AI.
- `.github/workflows/pages.yml` — publica `frontend/` en GitHub Pages en cada push a `main`.

## Ejecutar en local
1. `cd backend && cp .env.example .env` y completa los valores (contraseña de admin, clave de IA).
2. `npm install && npm start` (API en http://localhost:3000).
3. Abre `frontend/index.html` con Live Server. Panel admin: `frontend/admin.html`.

## Notas de seguridad y alcance
- El progreso de los estudiantes y el login de estudiante son de demostración y viven en `localStorage`. La autenticación real solo existe para el administrador.
