import React from "react";
import Link from "next/link";
import Image from "next/image";
import "./Header.css";

// On ajoute onCloseCoach dans les props
const Header = ({ onOpenCoach, onCloseCoach }) => {
  return (
    <header className="main-header">
      <Image
        src="/images/Logo.png"
        alt="SportSee Logo"
        width={32}
        height={32}
        className="logo-img"
        priority
      />

      <nav className="header-nav-container">
        <ul className="header-nav-list">
          <li>
            {/* Quand on clique sur Dashboard, on ferme la section Coach */}
            <Link href="/dashboard" onClick={() => onCloseCoach()}>
              Dashboard
            </Link>
          </li>
          <li>
            <button 
              onClick={(e) => { e.preventDefault(); onOpenCoach(); }}
              style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', font: 'inherit' }}
            >
              Coach AI
            </button>
          </li>
          <li>
            <Link href="/profil">Mon profil</Link>
          </li>
          <li className="nav-separator"></li>
          <li>
            <Link href="/logout" className="logout-btn">
              Se déconnecter
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;