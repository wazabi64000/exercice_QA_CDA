import { Router } from "express";
import { pool } from "../db/pool.js";
import { authenticate, canWrite } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/", async (_req, res) => {
  const [rows] = await pool.query("SELECT * FROM expenses ORDER BY expense_date DESC");
  res.json(rows);
});

router.post("/", async (req, res) => {
  if (!canWrite(req)) {
    return res.status(403).json({ error: "Modification non autorisée pour votre rôle" });
  }

  const { label, category, expense_date, amount } = req.body;
  if (!label || !category || !expense_date || amount == null) {
    return res.status(400).json({ error: "Champs obligatoires manquants" });
  }

  const [result] = await pool.query(
    `INSERT INTO expenses (label, category, expense_date, amount, created_by)
     VALUES (?, ?, ?, ?, ?)`,
    [label, category, expense_date, amount, req.user.id]
  );
  const [rows] = await pool.query("SELECT * FROM expenses WHERE id = ?", [result.insertId]);
  res.status(201).json(rows[0]);
});

router.put("/:id", async (req, res) => {
  if (!canWrite(req)) {
    return res.status(403).json({ error: "Modification non autorisée pour votre rôle" });
  }

  const { label, category, expense_date, amount } = req.body;
  const [result] = await pool.query(
    `UPDATE expenses SET label = ?, category = ?, expense_date = ?, amount = ? WHERE id = ?`,
    [label, category, expense_date, amount, req.params.id]
  );

  if (!result.affectedRows) return res.status(404).json({ error: "Dépense introuvable" });
  const [rows] = await pool.query("SELECT * FROM expenses WHERE id = ?", [req.params.id]);
  res.json(rows[0]);
});

router.delete("/:id", async (req, res) => {
  if (!canWrite(req)) {
    return res.status(403).json({ error: "Modification non autorisée pour votre rôle" });
  }

  const [result] = await pool.query("DELETE FROM expenses WHERE id = ?", [req.params.id]);
  if (!result.affectedRows) return res.status(404).json({ error: "Dépense introuvable" });
  res.json({ message: "Dépense supprimée" });
});

export default router;
