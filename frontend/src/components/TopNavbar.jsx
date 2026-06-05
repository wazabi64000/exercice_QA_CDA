import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function TopNavbar() {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === "Administrateur";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-semibold" to={user ? "/dashboard" : "/cours"} data-testid="app-title">
          ComptaManager
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#topNav"
          aria-controls="topNav"
          aria-expanded="false"
          aria-label="Ouvrir la navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="topNav">
          <div className="navbar-nav me-auto">
            <NavLink className="nav-link" to="/cours" data-testid="nav-course">
              Cours
            </NavLink>

            {user ? (
              <>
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
                {isAdmin && (
                  <NavLink className="nav-link" to="/users" data-testid="nav-users">
                    Utilisateurs
                  </NavLink>
                )}
              </>
            ) : (
              <NavLink className="nav-link" to="/login" data-testid="nav-login">
                Connexion
              </NavLink>
            )}
          </div>

          {user && (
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
          )}
        </div>
      </div>
    </nav>
  );
}
