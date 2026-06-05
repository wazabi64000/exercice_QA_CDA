import { Router } from "express";
import bcrypt from "bcryptjs";
import { pool } from "../db/pool.js";
import { authenticate, requireRoles } from "../middleware/auth.js";

const router = Router();

router.use(authenticate, requireRoles("Administrateur"));

router.get("/", async (_req, res) => {
  const [rows] = await pool.query(
    `SELECT u.id, u.email, u.full_name, r.name AS role, u.created_at
     FROM users u
     JOIN roles r ON r.id = u.role_id
     ORDER BY u.full_name`
  );
  res.json(rows);
});

router.post("/", async (req, res) => {
  const { email, password, full_name, role } = req.body;
  if (!email || !password || !full_name || !role) {
    return res.status(400).json({ error: "Champs obligatoires manquants" });
  }

  const [roleRows] = await pool.query("SELECT id FROM roles WHERE name = ?", [role]);
  if (!roleRows.length) return res.status(400).json({ error: "Rôle invalide" });

  const hash = await bcrypt.hash(password, 10);
  const [result] = await pool.query(
    "INSERT INTO users (email, password_hash, full_name, role_id) VALUES (?, ?, ?, ?)",
    [email, hash, full_name, roleRows[0].id]
  );

  const [rows] = await pool.query(
    `SELECT u.id, u.email, u.full_name, r.name AS role
     FROM users u JOIN roles r ON r.id = u.role_id WHERE u.id = ?`,
    [result.insertId]
  );
  res.status(201).json(rows[0]);
});

router.put("/:id", async (req, res) => {
  const { email, password, full_name, role } = req.body;
  const [roleRows] = await pool.query("SELECT id FROM roles WHERE name = ?", [role]);
  if (!roleRows.length) return res.status(400).json({ error: "Rôle invalide" });

  if (password) {
    const hash = await bcrypt.hash(password, 10);
    await pool.query(
      "UPDATE users SET email = ?, password_hash = ?, full_name = ?, role_id = ? WHERE id = ?",
      [email, hash, full_name, roleRows[0].id, req.params.id]
    );
  } else {
    await pool.query(
      "UPDATE users SET email = ?, full_name = ?, role_id = ? WHERE id = ?",
      [email, full_name, roleRows[0].id, req.params.id]
    );
  }

  const [rows] = await pool.query(
    `SELECT u.id, u.email, u.full_name, r.name AS role
     FROM users u JOIN roles r ON r.id = u.role_id WHERE u.id = ?`,
    [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ error: "Utilisateur introuvable" });
  res.json(rows[0]);
});

router.delete("/:id", async (req, res) => {
  if (Number(req.params.id) === req.user.id) {
    return res.status(400).json({ error: "Impossible de supprimer votre propre compte" });
  }

  const [result] = await pool.query("DELETE FROM users WHERE id = ?", [req.params.id]);
  if (!result.affectedRows) return res.status(404).json({ error: "Utilisateur introuvable" });
  res.json({ message: "Utilisateur supprimé" });
});

export default router;
