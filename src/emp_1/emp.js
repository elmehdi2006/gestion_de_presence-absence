import React from "react";
import "./emp.css";
import logo from "../assets/bg.jpg";
import { useNavigate } from "react-router-dom";

const users = [
  { name: "Ahmed Benali", email: "ahmed@mail.com", role: "Employé" },
  { name: "Sara Khalil", email: "sara@mail.com", role: "RH" },
  { name: "Mahdi Mazouz", email: "mahdi@mail.com", role: "Admin" },
];

export default function Emp() {
  const navigate = useNavigate();

  return (
    <div className="app">

      <div className="sidebar">
        <img src={logo} className="logo" alt="logo" />

        <button className="menu" onClick={() => navigate("/om")}>Vue d'ensemble</button>
        <button className="menu active" onClick={() => navigate("/emp")}>Employés</button>
        <button className="menu" onClick={() => navigate("/hor")}>Horaires</button>
        <button className="menu">Gestion</button>
        <button className="menu">Archive</button>
      </div>

      <div className="main">

        <div className="header">
          <h2>Gestion des employés</h2>
          
        </div>

        <div className="grid">

          <div className="box">
            <h3>Ajouter employé</h3>
            <input placeholder="Nom" />
            <input placeholder="Email" />
            <input placeholder="Role" />
            <input placeholder="Mot de passe" type="password" />
            <button className="primary">Ajouter</button>
          </div>

          <div className="box">
            <h3>Liste employés</h3>

            {users.map((u, i) => (
              <div className="user" key={i}>
                <div className="avatar">
                  {u.name.split(" ")[0][0] + u.name.split(" ")[1][0]}
                </div>

                <div>
                  <p>{u.name}</p>
                  <span>{u.email}</span>
                </div>

                <div className="badge">{u.role}</div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}