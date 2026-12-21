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
          Ogni avventura merita di essere ricordata. Raccogli tutti i tuoi
          videogiochi in un unico spazio e dai vita alla tua collezione
          personale.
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
