import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db/pool.js";
import { config } from "../config.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email et mot de passe requis" });
  }

  const [rows] = await pool.query(
    `SELECT u.id, u.email, u.password_hash, u.full_name, r.name AS role
     FROM users u
     JOIN roles r ON r.id = u.role_id
     WHERE u.email = ?`,
    [email]
  );

  if (!rows.length) {
    return res.status(401).json({ error: "Identifiants invalides" });
  }

  const user = rows[0];
  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    return res.status(401).json({ error: "Identifiants invalides" });
  }

  const shortSession = req.headers["x-test-short-session"] === "true";
  const expiresIn = shortSession ? config.jwt.expiresInTest : config.jwt.expiresIn;

  const token = jwt.sign({ userId: user.id, role: user.role }, config.jwt.secret, {
    expiresIn,
  });

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      fullName: user.full_name,
      role: user.role,
    },
  });
});

router.get("/me", authenticate, (req, res) => {
  res.json({
    id: req.user.id,
    email: req.user.email,
    fullName: req.user.full_name,
    role: req.user.role,
  });
});

router.post("/logout", authenticate, (_req, res) => {
  res.json({ message: "Déconnexion réussie" });
});

export default router;
