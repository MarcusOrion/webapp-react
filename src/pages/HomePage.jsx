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
      <div>
        <button className="fw-bold vault-button text-white text-center">
          Esplora il vault
        </button>
      </div>
      <Link to="/luce-tenebra-1003-1506" className="btn btn-dark btn-sm">
        Fai login
      </Link>
    </>
  );
}
