import React, { useEffect, useState } from "react";
import "./om.css";
import { useNavigate } from "react-router-dom";
import bg from "../assets/bg.jpg";

const data = [
  { name: "Ahmed Benali", role: "Développeur", email: "ahmed@mail.com", in: "08:30", out: "17:00", status: "Présent" },
  { name: "Sara Khalil", role: "RH", email: "sara@mail.com", in: "09:15", out: "17:00", status: "Retard" },
  { name: "Mahdi Mazouz", role: "Manager", email: "mahdi@mail.com", in: "--", out: "--", status: "Absent" },
];

export default function Om() {
  const [time, setTime] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tous");

  const navigate = useNavigate();

  // ===== TIME =====
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // ===== FILTER =====
  const employees = data.filter((e) => {
    const matchSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase());

    const matchFilter = filter === "Tous" || e.status === filter;

    return matchSearch && matchFilter;
  });

  // ===== STATS =====
  const stats = {
    present: data.filter(e => e.status === "Présent").length,
    retard: data.filter(e => e.status === "Retard").length,
    absent: data.filter(e => e.status === "Absent").length,
  };

  return (
    <div className="app">

      {/* ===== SIDEBAR ===== */}
      <div className="sidebar">
        <div className="logo">
          <img src={bg} alt="logo" />
        </div>

        <button className="menu active" onClick={() => navigate("/om")}>
          Vue d'ensemble
        </button>

        <button className="menu" onClick={() => navigate("/emp")}>
          Employés
        </button>

        <button className="menu" onClick={() => navigate("/hor")}>
          Horaires
        </button>
 <button className="menu" onClick={() => navigate("/ge")}>
         Gestion
        </button>
         <button className="menu" onClick={() => navigate("/des")}>
         Archive
        </button>
       </div>

      {/* ===== MAIN ===== */}
      <div className="main">

        {/* HEADER */}
        <div className="header">
          <div className="time">{time}</div>
          <button className="logout">Déconnexion</button>
        </div>

        {/* CARDS */}
        <div className="cards">
          <div className="card green">
            <h3>Présents</h3>
            <p>{stats.present}</p>
          </div>

          <div className="card orange">
            <h3>Retard</h3>
            <p>{stats.retard}</p>
          </div>

          <div className="card red">
            <h3>Absents</h3>
            <p>{stats.absent}</p>
          </div>
        </div>

        {/* CONTROLS */}
        <div className="controls">
          <input
            placeholder="Rechercher..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select onChange={(e) => setFilter(e.target.value)}>
            <option value="Tous">Tous</option>
            <option value="Présent">Présent</option>
            <option value="Retard">Retard</option>
            <option value="Absent">Absent</option>
          </select>
        </div>

        {/* TABLE */}
        <div className="tableBox">
          <h2>Liste des employés</h2>

          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Rôle</th>
                <th>Email</th>
                <th>Entrée</th>
                <th>Sortie</th>
                <th>Statut</th>
              </tr>
            </thead>

            {/* KEY مهم باش animation تعاود */}
            <tbody key={search + filter}>
              {employees.map((e, i) => (
                <tr
                  key={i}
                  className="rowAnim"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <td>{e.name}</td>
                  <td>{e.role}</td>
                  <td>{e.email}</td>
                  <td>{e.in}</td>
                  <td>{e.out}</td>
                  <td>
                    <span className={`status ${e.status.toLowerCase()}`}>
                      {e.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}