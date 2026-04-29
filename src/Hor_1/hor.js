import React from "react";
import "./hor.css";
import logo from "../assets/bg.jpg";
import { useNavigate } from "react-router-dom";

export default function Hor() {
  const navigate = useNavigate();

  return (
    <div className="app">

      <div className="sidebar">
        <img src={logo} className="logo" alt="logo" />

        <button className="menu" onClick={() => navigate("/om")}>Vue d'ensemble</button>
        <button className="menu" onClick={() => navigate("/emp")}>Employés</button>
        <button className="menu active" onClick={() => navigate("/hor")}>Horaires</button>
        <button className="menu " onClick={() => navigate("/ge")}>Gestion</button>
        <button className="menu" onClick={() => navigate("/des")}>Archive</button>
      </div>

      <div className="main">

        <div className="schedule-card">
          <h2>Horaires de travail</h2>

          <div className="time-grid">
            <div className="time-box">
              <label>Arrivée</label>
              <input type="time" />
            </div>

            <div className="time-box">
              <label>Sortie</label>
              <input type="time" />
            </div>
          </div>

          <div className="info">
          un message
          </div>

          <button className="btn">Sauvegarder</button>
        </div>

      </div>
    </div>
  );
}