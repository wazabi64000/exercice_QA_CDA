import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import Layout from "./components/Layout.jsx";
import TopNavbar from "./components/TopNavbar.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import CoursePage from "./pages/CoursePage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import InvoicesPage from "./pages/InvoicesPage.jsx";
import ExpensesPage from "./pages/ExpensesPage.jsx";
import UsersPage from "./pages/UsersPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";

function PrivateRoute({ children, roles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="container py-5" data-testid="loading">
        Chargement...
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default function App() {
  return (
    <div className="min-vh-100 bg-light">
      <TopNavbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cours" element={<CoursePage />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="invoices" element={<InvoicesPage />} />
          <Route path="expenses" element={<ExpensesPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route
            path="users"
            element={
              <PrivateRoute roles={["Administrateur"]}>
                <UsersPage />
              </PrivateRoute>
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/cours" replace />} />
      </Routes>
    </div>
  );
}
