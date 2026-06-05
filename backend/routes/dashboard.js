import { Router } from "express";
import { pool } from "../db/pool.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);

router.get("/stats", async (_req, res) => {
  const [[invoiceStats]] = await pool.query(
    "SELECT COUNT(*) AS invoice_count, COALESCE(SUM(amount), 0) AS total_invoiced FROM invoices"
  );
  const [[expenseStats]] = await pool.query(
    "SELECT COALESCE(SUM(amount), 0) AS total_expenses FROM expenses"
  );

  const totalInvoiced = Number(invoiceStats.total_invoiced);
  const totalExpenses = Number(expenseStats.total_expenses);

  res.json({
    invoice_count: Number(invoiceStats.invoice_count),
    total_invoiced: totalInvoiced,
    total_expenses: totalExpenses,
    profit: totalInvoiced - totalExpenses,
  });
});

router.get("/reports", async (_req, res) => {
  const [invoices] = await pool.query(
    "SELECT status, COUNT(*) AS count, SUM(amount) AS total FROM invoices GROUP BY status"
  );
  const [expenses] = await pool.query(
    "SELECT category, COUNT(*) AS count, SUM(amount) AS total FROM expenses GROUP BY category"
  );

  res.json({ invoices, expenses });
});

export default router;
