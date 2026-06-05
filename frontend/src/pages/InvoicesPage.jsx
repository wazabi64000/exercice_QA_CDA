import { useEffect, useState } from "react";
import { apiFetch } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

const STATUSES = ["Brouillon", "Payée", "En attente"];

const emptyForm = {
  invoice_number: "",
  client_name: "",
  invoice_date: "",
  amount: "",
  status: "Brouillon",
};

export default function InvoicesPage() {
  const { user } = useAuth();
  const canWrite = user.role === "Administrateur" || user.role === "Comptable";
  const [invoices, setInvoices] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  async function load() {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (statusFilter) params.set("status", statusFilter);
    const query = params.toString() ? `?${params}` : "";
    const data = await apiFetch(`/invoices${query}`);
    setInvoices(data);
  }

  useEffect(() => {
    load();
  }, [search, statusFilter]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const payload = { ...form, amount: Number(form.amount) };

    try {
      if (editingId) {
        await apiFetch(`/invoices/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        await apiFetch("/invoices", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }
      setForm(emptyForm);
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(invoice) {
    setEditingId(invoice.id);
    setForm({
      invoice_number: invoice.invoice_number,
      client_name: invoice.client_name,
      invoice_date: invoice.invoice_date?.slice(0, 10) ?? "",
      amount: String(invoice.amount),
      status: invoice.status,
    });
  }

  async function removeInvoice(id) {
    await apiFetch(`/invoices/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <h1 className="h3 mb-4" data-testid="page-title">
        Factures
      </h1>

      <div className="row g-2 mb-4">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Rechercher (numéro ou client)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-testid="invoice-search"
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            data-testid="invoice-status-filter"
          >
            <option value="">Tous les statuts</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {canWrite && (
        <form className="card card-body mb-4" onSubmit={handleSubmit} data-testid="invoice-form">
          <h2 className="h5">{editingId ? "Modifier la facture" : "Nouvelle facture"}</h2>
          {error && <div className="alert alert-danger">{error}</div>}
          <div className="row g-2">
            <div className="col-md-2">
              <input
                className="form-control"
                placeholder="Numéro"
                value={form.invoice_number}
                onChange={(e) => setForm({ ...form, invoice_number: e.target.value })}
                data-testid="invoice-number"
                required
              />
            </div>
            <div className="col-md-3">
              <input
                className="form-control"
                placeholder="Client"
                value={form.client_name}
                onChange={(e) => setForm({ ...form, client_name: e.target.value })}
                data-testid="invoice-client"
                required
              />
            </div>
            <div className="col-md-2">
              <input
                type="date"
                className="form-control"
                value={form.invoice_date}
                onChange={(e) => setForm({ ...form, invoice_date: e.target.value })}
                data-testid="invoice-date"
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
                data-testid="invoice-amount"
                required
              />
            </div>
            <div className="col-md-2">
              <select
                className="form-select"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                data-testid="invoice-status"
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-1">
              <button type="submit" className="btn btn-primary w-100" data-testid="invoice-submit">
                {editingId ? "OK" : "Ajouter"}
              </button>
            </div>
          </div>
        </form>
      )}

      <table className="table table-striped" data-testid="invoices-table">
        <thead>
          <tr>
            <th>Numéro</th>
            <th>Client</th>
            <th>Date</th>
            <th>Montant</th>
            <th>Statut</th>
            {canWrite && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice.id} data-testid={`invoice-row-${invoice.id}`}>
              <td>{invoice.invoice_number}</td>
              <td>{invoice.client_name}</td>
              <td>{invoice.invoice_date?.slice(0, 10)}</td>
              <td>{Number(invoice.amount).toFixed(2)} €</td>
              <td>{invoice.status}</td>
              {canWrite && (
                <td>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => startEdit(invoice)}
                    data-testid={`invoice-edit-${invoice.id}`}
                  >
                    Modifier
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removeInvoice(invoice.id)}
                    data-testid={`invoice-delete-${invoice.id}`}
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
