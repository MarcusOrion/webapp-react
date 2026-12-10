import { Link } from "react-router";

export default function HomePage() {
  return (
    <>
      <section className="container">
        <h1 className="text-center text-white text-bold text-uppercase fw-800 fs-1">
          Il tuo santuario videoludico
        </h1>
        <br />
        <h1 className="text-center text-bold text-uppercase fw-800 fs-1 primary-text mt-6">
          personale ed evoluto
        </h1>
        <p className="text-center text-white fw-bold">
          Qui devo inserire un testo che descrive il mio progetto
        </p>
      </section>
      <div className="d-flex justify-content-center">
        <Link to="/vault" className="fw-bold text-black text-center vault-btn">
          Esplora il vault
        </Link>
        <Link to="/about" className="fw-bold text-black text-center about-btn">
          About me
        </Link>
      </div>
    </>
  );
}
