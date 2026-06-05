import { useEffect, useState } from "react";
import { apiFetch } from "../api.js";

const ROLES = ["Administrateur", "Comptable", "Lecteur"];

const emptyForm = {
  email: "",
  password: "",
  full_name: "",
  role: "Comptable",
};

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  async function load() {
    const data = await apiFetch("/users");
    setUsers(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    if (editingId) {
      await apiFetch(`/users/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(form),
      });
    } else {
      await apiFetch("/users", {
        method: "POST",
        body: JSON.stringify(form),
      });
    }

    setForm(emptyForm);
    setEditingId(null);
    await load();
  }

  function startEdit(user) {
    setEditingId(user.id);
    setForm({
      email: user.email,
      password: "",
      full_name: user.full_name,
      role: user.role,
    });
  }

  async function removeUser(id) {
    await apiFetch(`/users/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div>
      <h1 className="h3 mb-4" data-testid="page-title">
        Utilisateurs
      </h1>

      <form className="card card-body mb-4" onSubmit={handleSubmit} data-testid="user-form">
        <h2 className="h5">{editingId ? "Modifier l'utilisateur" : "Nouvel utilisateur"}</h2>
        <div className="row g-2">
          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              data-testid="user-email"
              required
            />
          </div>
          <div className="col-md-2">
            <input
              type="password"
              className="form-control"
              placeholder={editingId ? "Nouveau MDP (opt.)" : "Mot de passe"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              data-testid="user-password"
              required={!editingId}
            />
          </div>
          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Nom complet"
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              data-testid="user-fullname"
              required
            />
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              data-testid="user-role"
            >
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary w-100" data-testid="user-submit">
              {editingId ? "OK" : "Ajouter"}
            </button>
          </div>
        </div>
      </form>

      <table className="table table-striped" data-testid="users-table">
        <thead>
          <tr>
            <th>Email</th>
            <th>Nom</th>
            <th>Rôle</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} data-testid={`user-row-${user.id}`}>
              <td>{user.email}</td>
              <td>{user.full_name}</td>
              <td>{user.role}</td>
              <td>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary me-2"
                  onClick={() => startEdit(user)}
                  data-testid={`user-edit-${user.id}`}
                >
                  Modifier
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => removeUser(user.id)}
                  data-testid={`user-delete-${user.id}`}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
