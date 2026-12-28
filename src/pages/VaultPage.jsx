import { Link } from "react-router";
import { useEffect } from "react";
import { useState } from "react";
import placeholder from "../assets/no-image.jpg";
import Alert from "../ui/Alert";
import { useAuth0 } from "@auth0/auth0-react";
export default function VaultPage() {
  const [videogame, setVideogame] = useState([]);
  const [error, setError] = useState("");
  const { isAuthenticated } = useAuth0();
  // Fetch dei videogiochi nel vault
  useEffect(() => {
    async function fetchGames() {
      try {
        const response = await fetch("http://localhost:3000/videogames");
        if (!response.ok) {
          throw new Error("Errore nel recupero dei videogiochi");
        }
        const data = await response.json();
        setVideogame(data);
      } catch (error) {
        setError(error.message);
      }
    }
    fetchGames();
  }, []);
  return (
    <section className="container">
      <h1 className="text-center text-white text-bold text-uppercase fw-800 fs-1">
        Questo è il tuo Vault di videogiochi
      </h1>
      <p className="text-center text-white fw-bold">
        Esplora la tua collezione di videogiochi, scopri i dettagli di ogni
        titolo e ripercorri tutte le avventure che hai vissuto.
      </p>

      {error && <Alert type="danger">{error}</Alert>}

      <div className="row row-cols-2 g-4 mb-5">
        {
          /* fare conditional rendering per gli errori */
          videogame.map((game) => (
            <div className="col" key={game.id}>
              <div className="card h-100">
                <img
                  className="card-img-top"
                  src={
                    game.image
                      ? "http://localhost:3000/" + game.image
                      : placeholder
                  }
                  alt={game.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
                <div className="card-body">
                  <h3 className="h5 text-white">{game.title}</h3>
                </div>
                <div className="card-footer">
                  <Link to={`/vault/${game.id}`} className="read-button">
                    Read more
                  </Link>
                </div>
              </div>
            </div>
          ))
        }
      </div>
      {isAuthenticated && (
        <div className="d-flex justify-content-center mb-3">
          <Link
            to="/new-game"
            className="fw-bold text-black text-center redirect-btn"
          >
            Aggiungi un gioco
          </Link>
        </div>
      )}
    </section>
  );
}
