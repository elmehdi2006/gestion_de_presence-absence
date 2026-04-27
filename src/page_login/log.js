import React from "react";
import "./log.css";

import img from "../assets/5.jpg";
import bg from "../assets/bg.jpg";
export default function Login() {
  return (
    <div
      className="login-container"
      style={{ backgroundImage: `url(${img})` }}
    >
      {/* Overlay */}
      <div className="overlay"></div>

      {/* Card */}
      <div className="login-card">

        {/* Image فوق الفورم */}
        <div className="header-image">
          <img src={bg} alt="header" />
        </div>

        <div className="card-content">
          <h2>Ministère des habous et des affaires islamiques</h2>
          <p className="subtitle">Bienvenue, veuillez vous connecter</p>

          <form>
            <div className="input-group">
              <label>Nom d'utilisateur</label>
              <input type="text" placeholder="Entrez votre nom d'utilisateur" />
            </div>

            <div className="input-group">
              <label>Mot de passe</label>
              <input type="password" placeholder="Entrez votre mot de passe" />
            </div>

            <div className="options">
              <label>
                <input type="checkbox" /> Se souvenir de moi
              </label>
              <a href="#">Mot de passe oublié ?</a>
            </div>

            <button type="submit" className="btn-primary">
              Se connecter
            </button>

            <div className="divider">ou</div>

            <button type="button" className="btn-secondary">
              Contacter l'administrateur
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        © 2026 ELMEHDI MAZOUZ
      </footer>
    </div>
  );
}