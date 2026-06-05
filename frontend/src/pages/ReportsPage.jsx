import { useEffect, useState } from "react";
import { apiFetch } from "../api.js";

export default function ReportsPage() {
  const [reports, setReports] = useState(null);

  useEffect(() => {
    apiFetch("/dashboard/reports").then(setReports);
  }, []);

  if (!reports) {
    return <div data-testid="reports-loading">Chargement des rapports...</div>;
  }

  return (
    <div>
      <h1 className="h3 mb-4" data-testid="page-title">
        Rapports
      </h1>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">Factures par statut</div>
            <table className="table mb-0" data-testid="reports-invoices">
              <thead>
                <tr>
                  <th>Statut</th>
                  <th>Nombre</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {reports.invoices.map((row) => (
                  <tr key={row.status}>
                    <td>{row.status}</td>
                    <td>{row.count}</td>
                    <td>{Number(row.total).toFixed(2)} €</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">Dépenses par catégorie</div>
            <table className="table mb-0" data-testid="reports-expenses">
              <thead>
                <tr>
                  <th>Catégorie</th>
                  <th>Nombre</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {reports.expenses.map((row) => (
                  <tr key={row.category}>
                    <td>{row.category}</td>
                    <td>{row.count}</td>
                    <td>{Number(row.total).toFixed(2)} €</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
