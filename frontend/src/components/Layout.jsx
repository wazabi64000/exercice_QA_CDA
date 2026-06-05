import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Layout() {
  const { user, logout } = useAuth();
  const canWrite = user.role === "Administrateur" || user.role === "Comptable";

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand" to="/dashboard" data-testid="app-title">
            ComptaManager
          </Link>
          <div className="navbar-nav me-auto">
            <NavLink className="nav-link" to="/dashboard" data-testid="nav-dashboard">
              Tableau de bord
            </NavLink>
            <NavLink className="nav-link" to="/invoices" data-testid="nav-invoices">
              Factures
            </NavLink>
            <NavLink className="nav-link" to="/expenses" data-testid="nav-expenses">
              Dépenses
            </NavLink>
            <NavLink className="nav-link" to="/reports" data-testid="nav-reports">
              Rapports
            </NavLink>
            {user.role === "Administrateur" && (
              <NavLink className="nav-link" to="/users" data-testid="nav-users">
                Utilisateurs
              </NavLink>
            )}
          </div>
          <div className="d-flex align-items-center gap-3 text-white">
            <span data-testid="user-info">
              {user.fullName} ({user.role})
            </span>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={logout}
              data-testid="logout-button"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </nav>

      <main className="container py-4">
        {!canWrite && (
          <div className="alert alert-info" data-testid="read-only-banner">
            Mode lecture seule — aucune modification autorisée.
          </div>
        )}
        <Outlet />
      </main>
    </div>
  );
}
