import React, { useEffect, useState } from "react";
import "./des.css";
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

        <button className="menu" onClick={() => navigate("/om")}>Vue d'ensemble</button>
        <button className="menu" onClick={() => navigate("/emp")}>Employés</button>
        <button className="menu" onClick={() => navigate("/hor")}>Horaires</button>
        <button className="menu" onClick={() => navigate("/ge")}>Gestion</button>
        <button className="menu active"onClick={() => navigate("/des")}>Archive</button>
      </div>

      {/* ===== MAIN ===== */}
      <div className="main">

       

       

        {/* CONTROLS */}
        <div className="controls">
          <input
            placeholder="Rechercher..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* TABLE */}
        <div className="tableBox">
          <h2>Liste des employés archive</h2>

          <table border={0}>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Rôle</th>
                <th>Email</th>
            <th>Désarchive lemployés</th>
                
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
                 
                  <td>
                    <span >
                      <button  className={`status`}>Désarchive</button>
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