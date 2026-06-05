import { Router } from "express";
import { pool } from "../db/pool.js";
import { authenticate, canWrite } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/", async (req, res) => {
  const { search = "", status = "" } = req.query;
  let sql = "SELECT * FROM invoices WHERE 1=1";
  const params = [];

  if (search) {
    sql += " AND (invoice_number LIKE ? OR client_name LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }
  if (status) {
    sql += " AND status = ?";
    params.push(status);
  }

  sql += " ORDER BY invoice_date DESC";
  const [rows] = await pool.query(sql, params);
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM invoices WHERE id = ?", [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: "Facture introuvable" });
  res.json(rows[0]);
});

router.post("/", async (req, res) => {
  if (!canWrite(req)) {
    return res.status(403).json({ error: "Modification non autorisée pour votre rôle" });
  }

  const { invoice_number, client_name, invoice_date, amount, status } = req.body;
  if (!invoice_number || !client_name || !invoice_date || amount == null) {
    return res.status(400).json({ error: "Champs obligatoires manquants" });
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO invoices (invoice_number, client_name, invoice_date, amount, status, created_by)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [invoice_number, client_name, invoice_date, amount, status || "Brouillon", req.user.id]
    );
    const [rows] = await pool.query("SELECT * FROM invoices WHERE id = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "Numéro de facture déjà existant" });
    }
    throw error;
  }
});

router.put("/:id", async (req, res) => {
  if (!canWrite(req)) {
    return res.status(403).json({ error: "Modification non autorisée pour votre rôle" });
  }

  const { invoice_number, client_name, invoice_date, amount, status } = req.body;
  const [result] = await pool.query(
    `UPDATE invoices
     SET invoice_number = ?, client_name = ?, invoice_date = ?, amount = ?, status = ?
     WHERE id = ?`,
    [invoice_number, client_name, invoice_date, amount, status, req.params.id]
  );

  if (!result.affectedRows) return res.status(404).json({ error: "Facture introuvable" });
  const [rows] = await pool.query("SELECT * FROM invoices WHERE id = ?", [req.params.id]);
  res.json(rows[0]);
});

router.delete("/:id", async (req, res) => {
  if (!canWrite(req)) {
    return res.status(403).json({ error: "Modification non autorisée pour votre rôle" });
  }

  const [result] = await pool.query("DELETE FROM invoices WHERE id = ?", [req.params.id]);
  if (!result.affectedRows) return res.status(404).json({ error: "Facture introuvable" });
  res.json({ message: "Facture supprimée" });
});

export default router;
