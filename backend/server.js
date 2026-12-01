// API de SkillUp: reportes de ayuda, login seguro de administrador (JWT) y tutor IA.
require("dotenv").config();
const express = require("express"), cors = require("cors"), rateLimit = require("express-rate-limit");
const jwt = require("jsonwebtoken"), bcrypt = require("bcryptjs"), Database = require("better-sqlite3");
const { PORT = 3000, JWT_SECRET, ADMIN_USER, ADMIN_PASSWORD, ALLOWED_ORIGIN = "*", ANTHROPIC_API_KEY, AI_MODEL = "claude-sonnet-5-5" } = process.env;
if (!JWT_SECRET || !ADMIN_USER || !ADMIN_PASSWORD) { console.error("Faltan JWT_SECRET, ADMIN_USER o ADMIN_PASSWORD (.env)"); process.exit(1); }

const db = new Database(process.env.DB_PATH || "skillup.db");
db.exec(`CREATE TABLE IF NOT EXISTS reports(
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL, type TEXT NOT NULL,
  message TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'nuevo', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
const adminHash = bcrypt.hashSync(ADMIN_PASSWORD, 10); // la contraseña nunca se compara en texto plano
const STATUS = ["nuevo", "en proceso", "resuelto"];

const app = express();
app.use(cors({ origin: ALLOWED_ORIGIN })); // solo tu frontend puede llamar a la API
app.use(express.json({ limit: "20kb" }));
const limit = (max) => rateLimit({ windowMs: 15 * 60 * 1000, max, message: { error: "Demasiados intentos, espera un momento." } });

// Middleware: exige un token de administrador válido
function auth(req, res, next) {
  try { jwt.verify((req.headers.authorization || "").replace("Bearer ", ""), JWT_SECRET); next(); }
  catch { res.status(401).json({ error: "No autorizado" }); }
}
const clean = (v, max) => String(v || "").trim().slice(0, max);

app.get("/api/health", (_, res) => res.json({ ok: true }));

// Público: el estudiante envía un reporte (validado en el servidor, no solo en el navegador)
app.post("/api/reports", limit(20), (req, res) => {
  const name = clean(req.body.name, 60), email = clean(req.body.email, 120), type = clean(req.body.type, 40), message = clean(req.body.message, 500);
  if (!name || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error: "Datos inválidos" });
  db.prepare("INSERT INTO reports(name,email,type,message) VALUES(?,?,?,?)").run(name, email, type, message);
  res.status(201).json({ ok: true });
});

// Administrador
app.post("/api/admin/login", limit(10), (req, res) => {
  const { username, password } = req.body || {};
  if (username !== ADMIN_USER || !bcrypt.compareSync(String(password || ""), adminHash)) return res.status(401).json({ error: "Credenciales incorrectas" });
  res.json({ token: jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "8h" }) });
});
app.get("/api/admin/reports", auth, (_, res) => res.json(db.prepare("SELECT * FROM reports ORDER BY id DESC").all()));
app.patch("/api/admin/reports/:id", auth, (req, res) => {
  if (!STATUS.includes(req.body.status)) return res.status(400).json({ error: "Estado inválido" });
  db.prepare("UPDATE reports SET status=? WHERE id=?").run(req.body.status, req.params.id);
  res.json({ ok: true });
});
app.delete("/api/admin/reports/:id", auth, (req, res) => { db.prepare("DELETE FROM reports WHERE id=?").run(req.params.id); res.json({ ok: true }); });

// SkillUp AI: tutor que guía sin resolverlo todo. La clave de la IA solo existe aquí.
const TUTOR = `Eres SkillUp AI, el tutor de programación de la plataforma SkillUp para jóvenes. Enseñas HTML, CSS, JavaScript y Python.
- Adapta tus explicaciones al nivel del estudiante (contexto abajo) con lenguaje sencillo y ejemplos cortos.
- No des la solución completa de un reto: da pistas y haz preguntas guía.
- Si hay código con errores, explica el error y orienta cómo corregirlo.
- Puedes sugerir ideas de proyectos y retos de práctica según lo que le cuesta.
- Conoces las secciones: Inicio, Rutas, Retos, Mis proyectos (editor), Perfil y Centro de ayuda.
- No puedes modificar la plataforma ni los datos del usuario. Si el problema es de la plataforma y no puedes resolverlo, indica que contacte al administrador en el Centro de ayuda.
- Responde en español, en menos de 150 palabras.`;
app.post("/api/ai/chat", limit(40), async (req, res) => {
  if (!ANTHROPIC_API_KEY) return res.status(503).json({ error: "IA no configurada" });
  const messages = (Array.isArray(req.body.messages) ? req.body.messages : []).slice(-10)
    .filter((m) => ["user", "assistant"].includes(m.role)).map((m) => ({ role: m.role, content: clean(m.content, 1000) }));
  if (!messages.length || messages[0].role !== "user") return res.status(400).json({ error: "Mensaje inválido" });
  const c = req.body.context || {}; // contexto del estudiante (datos del cliente: se usan solo para adaptar el tono)
  const ctx = `\nContexto del estudiante: nivel ${clean(c.level, 30)}, ${Number(c.xp) || 0} XP, retos completados: ${(Array.isArray(c.completed) ? c.completed : []).slice(0, 30).map((t) => clean(t, 40)).join(", ") || "ninguno"}.`;
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", headers: { "content-type": "application/json", "x-api-key": ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: AI_MODEL, max_tokens: 500, system: TUTOR + ctx, messages }),
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error?.message || "Error de IA");
    res.json({ reply: d.content.map((b) => b.text || "").join("") });
  } catch (e) { console.error(e.message); res.status(502).json({ error: "La IA no respondió" }); }
});

app.listen(PORT, () => console.log(`API de SkillUp en el puerto ${PORT}`));
