import { Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Layout() {
  const { user } = useAuth();
  const canWrite = user.role === "Administrateur" || user.role === "Comptable";

  return (
    <main className="container py-4">
      {!canWrite && (
        <div className="alert alert-info" data-testid="read-only-banner">
          Mode lecture seule — aucune modification autorisée.
        </div>
      )}
      <Outlet />
    </main>
  );
}
