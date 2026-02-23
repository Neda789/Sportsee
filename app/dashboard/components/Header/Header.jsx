"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuth } from "../../../../context/AuthContext";
import "./Header.css";

const Header = ({ onOpenCoach, onCloseCoach, isCoachOpen }) => {
  const { logout } = useAuth();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="main-header">
      <Image
        src="/images/Logo.png"
        alt="SportSee Logo"
        width={157}
        height={30}
        className="logo-img"
        priority
      />

      <nav className="header-nav-container">
        <ul className="header-nav-list">
          <li>
            <Link
              href="/dashboard"
              onClick={() => onCloseCoach && onCloseCoach()}
              className={pathname === "/dashboard" ? "active-link" : ""}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <button
              className={isCoachOpen ? "active-link coach-btn" : "coach-btn"}
              onClick={(e) => {
                e.preventDefault();
                if (typeof onOpenCoach === "function") onOpenCoach();
              }}
              style={{
                background: "none",
                border: "none",
                color: "#111111",
                cursor: "pointer",
                font: "#111111",
              }}
            >
              Coach AI
            </button>
          </li>
          <li>
            <Link
              href="/profil"
              className={pathname === "/profil" ? "active-link" : ""}
            >
              Mon profil
            </Link>
          </li>
          <li className="nav-separator"></li>
          <li>
            <Link href="/" className="logout-btn" onClick={handleLogout}>
              Se déconnecter
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
