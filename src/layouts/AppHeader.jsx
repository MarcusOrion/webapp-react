import { Link, NavLink } from "react-router";
import logo from "../assets/logo.svg";
import { useAuth0 } from "@auth0/auth0-react";

const navLinks = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "About",
    path: "/about",
  },
  {
    label: "Vault",
    path: "/vault",
  },
  {
    label: "New Game",
    path: "/new-game",
  },
];

export default function AppHeader() {
  const { logout } = useAuth0();
  return (
    <header className="d-flex justify-content-between align-items-center px-4 py-2 mb-4 bg-header">
      {/* Logo */}
      <div className="d-flex justify-content-between">
        <Link
          to="/"
          className="d-flex align-items-center text-decoration-none text-white fs-3 fw-bold"
        >
          <img src={logo} alt="Logo di GameVault" width={100} height={100} />
          <span>GameVault</span>
        </Link>
      </div>
      {/* Menu di navigazione */}
      <div>
        <ul className="d-flex gap-3 list-unstyled mb-0 gap-2 align-items-center">
          {navLinks.map((item) => (
            <li key={item.path}>
              <NavLink
                className="text-white text-decoration-none"
                to={item.path}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            <button className="btn btn-dark btn-sm" onClick={logout}>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
