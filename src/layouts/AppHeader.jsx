import { Link } from "react-router"
import logo from "../assets/logo.svg"

const navLinks = [
  {
    label: 'Home',
    path: "/"
  },
  {
    label: 'About',
    path: "/about"
  },
  {
    label: 'Blog',
    path: "/blog"
  }
];

export default function AppHeader() {
  return (
    <header className="container-fluid bg-header py-6">
      {/* Logo */}
      <div className="d-flex justify-content-between px-4 mb-4">
        <Link to="/" className="d-flex align-items-center text-decoration-none text-white fs-3 fw-bold">
        <img src={logo} alt="Logo di GameVault" width={100} height={100}/>
        <span>GameVault</span>
        </Link>
      </div>
      {/* Menu di navigazione */}
      <div>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/blog">Blog</Link>
          </li>
        </ul>
      </div>
    </header>
  )
}