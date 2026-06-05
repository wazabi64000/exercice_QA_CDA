import { useEffect, useState } from "react";
import { apiFetch } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

const emptyForm = {
  label: "",
  category: "",
  expense_date: "",
  amount: "",
};

export default function ExpensesPage() {
  const { user } = useAuth();
  const canWrite = user.role === "Administrateur" || user.role === "Comptable";
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  async function load() {
    const data = await apiFetch("/expenses");
    setExpenses(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const payload = { ...form, amount: Number(form.amount) };

    if (editingId) {
      await apiFetch(`/expenses/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
    } else {
      await apiFetch("/expenses", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    }

    setForm(emptyForm);
    setEditingId(null);
    await load();
  }

  function startEdit(expense) {
    setEditingId(expense.id);
    setForm({
      label: expense.label,
      category: expense.category,
      expense_date: expense.expense_date?.slice(0, 10) ?? "",
      amount: String(expense.amount),
    });
  }

  async function removeExpense(id) {
    await apiFetch(`/expenses/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <h1 className="h3 mb-4" data-testid="page-title">
        Dépenses
      </h1>

      {canWrite && (
        <form className="card card-body mb-4" onSubmit={handleSubmit} data-testid="expense-form">
          <h2 className="h5">{editingId ? "Modifier la dépense" : "Nouvelle dépense"}</h2>
          <div className="row g-2">
            <div className="col-md-3">
              <input
                className="form-control"
                placeholder="Libellé"
                value={form.label}
                onChange={(e) => setForm({ ...form, label: e.target.value })}
                data-testid="expense-label"
                required
              />
            </div>
            <div className="col-md-3">
              <input
                className="form-control"
                placeholder="Catégorie"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                data-testid="expense-category"
                required
              />
            </div>
            <div className="col-md-2">
              <input
                type="date"
                className="form-control"
                value={form.expense_date}
                onChange={(e) => setForm({ ...form, expense_date: e.target.value })}
                data-testid="expense-date"
                required
              />
            </div>
            <div className="col-md-2">
              <input
                type="number"
                step="0.01"
                className="form-control"
                placeholder="Montant"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                data-testid="expense-amount"
                required
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100" data-testid="expense-submit">
                {editingId ? "OK" : "Ajouter"}
              </button>
            </div>
          </div>
        </form>
      )}

      <table className="table table-striped" data-testid="expenses-table">
        <thead>
          <tr>
            <th>Libellé</th>
            <th>Catégorie</th>
            <th>Date</th>
            <th>Montant</th>
            {canWrite && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id} data-testid={`expense-row-${expense.id}`}>
              <td>{expense.label}</td>
              <td>{expense.category}</td>
              <td>{expense.expense_date?.slice(0, 10)}</td>
              <td>{Number(expense.amount).toFixed(2)} €</td>
              {canWrite && (
                <td>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => startEdit(expense)}
                    data-testid={`expense-edit-${expense.id}`}
                  >
                    Modifier
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removeExpense(expense.id)}
                    data-testid={`expense-delete-${expense.id}`}
                  >
                    Supprimer
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
