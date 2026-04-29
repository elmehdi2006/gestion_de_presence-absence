import React, { useEffect, useState } from "react";
import "./cempl.css";
import { useNavigate } from "react-router-dom";
import bg from "../assets/bg.jpg";



export default function EmployeePage() {
  const [time, setTime] = useState(new Date());
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState(null);
  const [checkOutTime, setCheckOutTime] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Load
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("pointage"));
    if (saved) {
      setIsCheckedIn(saved.isCheckedIn);
      setCheckInTime(saved.checkInTime);
      setCheckOutTime(saved.checkOutTime);
    }
  }, []);

  // Save
  const saveData = (data) => {
    localStorage.setItem("pointage", JSON.stringify(data));
  };

  const formatTime = (date) => {
    if (!date) return "--:--";
    return new Date(date).toLocaleTimeString("fr-FR");
  };

  const formatDate = (date) => {
    return date.toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // ✅ Check-in
  const handleCheckIn = () => {
    if (!isCheckedIn) {
      const now = new Date();
      setIsCheckedIn(true);
      setCheckInTime(now);
      setToast("Connexion réussie, nous vous souhaitons une journée réussie et un travail productif");


      saveData({
        isCheckedIn: true,
        checkInTime: now,
        checkOutTime: null,
      });

      setTimeout(() => setToast(""), 3000);
    }
  };

  // 🚪 Check-out
  const handleCheckOut = () => {
    if (isCheckedIn) {
      const now = new Date();
      setIsCheckedIn(false);
      setCheckOutTime(now);
      //setToast("تم تسجيل الخروج ");
setToast("Déconnexion réussie. Merci d’avoir utilisé notre service.")

;
      saveData({
        isCheckedIn: false,
        checkInTime,
        checkOutTime: now,
      });

      setTimeout(() => setToast(""), 3000);
    }
  };

  return (
    <div className="emp-container">

      {/* TOAST */}
      {toast && (
        <div className="emp-toast">
          {toast}
          <div className="emp-progress"></div>
        </div>
      )}

      {/* HEADER */}
      <div className="emp-header">
        <div className="emp-logo">
         <img src={bg} alt="logo" />
          <div>
            <h4>Ministère des habous et des affaires islamiques</h4>
    
          </div>
        </div>
        <button className="emp-logout-btn">Déconnecter</button>
      </div>

      {/* CLOCK */}
      <div className="emp-clock-box">
        <h1 className="emp-time">{formatTime(time)}</h1>
        <p>{formatDate(time)}</p>
      </div>

      {/* ACTIONS */}
      <div className="emp-actions">

        <div
          className={`emp-btn emp-checkin ${isCheckedIn ? "emp-success" : ""}`}
          onClick={handleCheckIn}
        >
          <span className="emp-icon">{isCheckedIn ? "" : ""}</span>
          <div>
            <h3>{isCheckedIn ? "Connexion réussie, nous vous souhaitons une journée réussie et un travail productif" : "Check-in"}</h3>
            <p>{isCheckedIn ? "Bienvenue !" : "Pointer l'entrée"}</p>
          </div>
        </div>

        <div className="emp-btn emp-checkout" onClick={handleCheckOut}>
          <span className="emp-icon"></span>
          <div>
            <h3>Check-out</h3>
            <p>Pointer la sortie</p>
          </div>
        </div>

      </div>

      {/* STATUS */}
      <div className="emp-status">
        <div className="emp-card">
          <p>Heure d’entrée</p>
          <h3 className="emp-green">{formatTime(checkInTime)}</h3>
        </div>

        <div className="emp-card">
          <p>Heure de sortie</p>
          <h3 className="emp-red">{formatTime(checkOutTime)}</h3>
        </div>

        <div className="emp-card">
          <p>Statut</p>
          <h3 className="emp-blue">
            {isCheckedIn ? "Présent" : "Sorti"}
          </h3>
        </div>
      </div>

    </div>
  );
}