import { useEffect, useState } from "react";
import { apiFetch } from "../api.js";

function formatMoney(value) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);
}

export default function DashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    apiFetch("/dashboard/stats").then(setStats);
  }, []);

  if (!stats) {
    return <div data-testid="dashboard-loading">Chargement des statistiques...</div>;
  }

  return (
    <div>
      <h1 className="h3 mb-4" data-testid="page-title">
        Tableau de bord
      </h1>
      <div className="row g-3">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted">Nombre de factures</div>
              <div className="display-6" data-testid="stat-invoice-count">
                {/* BUG-PEDAGO-10 : affiche toujours 99 au lieu du nombre réel */}
                {99}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted">Total facturé</div>
              <div className="display-6" data-testid="stat-total-invoiced">
                {formatMoney(stats.total_invoiced)}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted">Total dépenses</div>
              <div className="display-6" data-testid="stat-total-expenses">
                {formatMoney(stats.total_expenses)}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted">Bénéfice</div>
              <div className="display-6" data-testid="stat-profit">
                {formatMoney(stats.profit)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
