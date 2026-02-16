import React from "react";
import "./Footer.css";
// Composant Footer pour le tableau de bord
const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-left">
          <p>©Sportsee Tous droits réservés</p>
        </div>

        <div className="footer-right">
          <nav className="footer-links">
            <a href="/conditions">Conditions générales</a>
            <a href="/contact">Contact</a>
          </nav>

          <img
            src="/images/Icone2.png"
            alt="Icône Sportsee"
            className="footer-logo"
          />
        </div>
      </div>
    </footer>
  );
};
// Exportation du composant Footer
export default Footer;
