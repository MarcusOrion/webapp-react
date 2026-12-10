import { Link, NavLink } from "react-router";
import { useState } from "react";
import logo from "../assets/logo.svg";
import { useAuth0 } from "@auth0/auth0-react";

const navLinks = [
  {
    label: "Home",
    path: "/",
    auth: false, // Visibile a tutti
  },
  {
    label: "About",
    path: "/about",
    auth: false, // Visibile a tutti
  },
  {
    label: "Vault",
    path: "/vault",
    auth: false, // Visibile a tutti
  },
];
const burgerLinks = [
  {
    label: "Login",
    path: "/luce-tenebra-1003-1506",
    auth: false,
  },
  {
    label: "New Game",
    path: "/new-game",
    auth: true, // Visibile solo a chi è loggato
  },
];

export default function AppHeader() {
  // Booleano per capire se il menu burger è aperto o chiuso
  const [isOpen, setIsOpen] = useState(false);
  // Per autenticare il login dell'utente
  const { isAuthenticated, logout } = useAuth0();
  return (
    <header className="d-flex justify-content-between align-items-center px-4 py-2 mb-4 bg-header">
      {/* Logo */}
      <div className="header-side">
        <Link
          to="/"
          className="d-flex align-items-center text-decoration-none text-white fs-3 fw-bold"
        >
          <img src={logo} alt="Logo di GameVault" width={100} height={100} />
          <span>GameVault</span>
        </Link>
      </div>
      {/* Menu di navigazione */}
      <div className="d-flex align-items-center gap-3">
        <ul className="nav-pill d-flex align-items-center gap-2 list-unstyled mb-0 p-1">
          {navLinks.map(
            (item) =>
              (!item.auth ||
                isAuthenticated) /* conditional rendering se si è loggati o no */ && (
                <li key={item.path}>
                  <NavLink
                    className="nav-pill-link text-white text-decoration-none"
                    to={item.path}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ),
          )}
        </ul>
        ,{/* Tasto del login */}
        <div className="header-side text-end position-relative">
          <button
            className="burger-button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Apri o chiudi il menu"
          >
            ☰
          </button>
          {isOpen && (
            <ul className="burger-menu list-unstyled mb-0">
              {burgerLinks.map(
                (item) =>
                  (!item.auth || isAuthenticated) && (
                    <li key={item.path}>
                      <NavLink
                        className="burger-link"
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ),
              )}
              {isAuthenticated && (
                <li>
                  <button className="burger-link" onClick={() => logout}>
                    Logout
                  </button>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
}
