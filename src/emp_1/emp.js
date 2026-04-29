import React, { useState } from "react";
import "./emp.css";
import logo from "../assets/bg.jpg";
import { useNavigate } from "react-router-dom";

export default function Emp() {
  const [employes, setEmployes] = useState([]);

  const [form, setForm] = useState({
    nom: "",
    email: "",
    role: "",
    password: "",
  });
const [search, setSearch] = useState("");
const [filterRole, setFilterRole] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const employe = { nom: form.nom, email: form.email, role: form.role };

    setEmployes([...employes, employe]);
    setForm({ nom: "", email: "", role: "", password: "" });
  };

  return (
    <div className="app">
      <div className="sidebar">
        <img src={logo} className="logo" alt="logo" />

        <button className="menu" onClick={() => navigate("/om")}>
          Vue d'ensemble
        </button>
        <button className="menu active" onClick={() => navigate("/emp")}>
          Employés
        </button>
        <button className="menu" onClick={() => navigate("/hor")}>
          Horaires
        </button>
      <button className="menu" onClick={() => navigate("/ge")}>Gestion</button>
        <button className="menu"onClick={() => navigate("/des")}>Archive</button>
      </div>

      <div className="main">
        <div className="header">
          <h2>Gestion des employés</h2>
        </div>
{/* Stats Auto + Sorted + Colors */}
<div className="stats">

  {/* Total */}
  <div className="card total">
    <h4>Total employés</h4>
    <p>{employes.length}</p>
  </div>

  {Object.entries(
    employes.reduce((acc, emp) => {
      acc[emp.role] = (acc[emp.role] || 0) + 1;
      return acc;
    }, {})
  )
    // 🔝 ترتيب حسب العدد
    .sort((a, b) => b[1] - a[1])

    // 🎨 mapping
    .map(([role, count], i) => (
      <div
        className="card role"
        key={i}
        style={{
          borderTop: `4px solid hsl(${i * 60}, 70%, 55%)`,
        }}
      >
        <h4>{role}</h4>
        <p style={{ color: `hsl(${i * 60}, 70%, 45%)` }}>
          {count}
        </p>
      </div>
    ))}

</div>
        <div className="grid">
          <form onSubmit={handleSubmit}>
            <div className="box">
              <h3>Ajouter employé</h3>
              <input
                placeholder="Nom"
                name="nom"
                value={form.nom}
                onChange={(e) => setForm({ ...form, nom: e.target.value })}
                required
              />
              <input
                placeholder="Email"
                type="email"
                name="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <input
                placeholder="Role"
                name="role"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                required
              />
              <input
                placeholder="Mot de passe"
                name="password"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
              <button type="submit" className="primary">
                Ajouter
              </button>
            </div>
          </form>

        <div className="box employee-list">
            <h3>Liste employés</h3>

            {employes.length > 0 ? (
              employes.map((emp, i) => (
                <div className="user" key={i}>
                  <div className="avatar">
                    {emp.nom
                      .split(" ")
                      .map((word) => word[0])
                      .join("")
                      .toUpperCase()}
                  </div>

                  <div>
                    <p>{emp.nom}</p>
                    <span>{emp.email}</span>
                  </div>

                  <div className="badge">{emp.role}</div>
                </div>
              ))
            ) : (
              <p className="vide">employé vide</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}