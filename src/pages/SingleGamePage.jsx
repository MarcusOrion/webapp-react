import { Link, useParams } from "react-router";
import { useState } from "react";
import { useEffect } from "react";
import { Loader } from "lucide-react";
import Alert from "../ui/Alert";
import DeletePost from "../components/features/DeletePost";
import { useAuth0 } from "@auth0/auth0-react";

export default function SingleGamePage() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const { isAuthenticated } = useAuth0();
  const [isLoading, setisLoading] = useState(false);
  const [error, setError] = useState("");
  // Permette di prendere i dati dall'API
  useEffect(() => {
    async function fetchGame() {
      try {
        setisLoading(true);
        const response = await fetch(`http://localhost:3000/videogames/${id}`);
        const data = await response.json();
        if (!response.ok) {
          throw new Error("Error fetching data, please try later");
        }
        setGame(data);
      } catch (e) {
        setError(e.mesage);
      } finally {
        setisLoading(false);
      }
    }
    fetchGame();
  }, [id]);
  return (
    <section className="container">
      {isLoading && <Loader />}
      {error !== "" && <Alert type="danger">{error}</Alert>}
      {game !== null && (
        <>
          <h1 className="text-center text-white text-bold text-uppercase fw-800 fs-1">
            {game.title}
          </h1>
          <div>
            <span className="badge text-bg-info text-uppercase">
              {game.category.name}
            </span>
          </div>
          <div className="card game-card">
            <div className="card-body">
              <div className="card-title h3 text-center text-white">
                Sinossi & Dettagli
              </div>
              {isAuthenticated && (
                <>
                  <Link
                    to={`/update-game/${id}`}
                    className="btn btn-warning btn-sm"
                  >
                    Edit game
                  </Link>
                  <DeletePost id={id} />
                </>
              )}
              {game.image && (
                <img
                  className="img-fluid mb-3"
                  src={"http://localhost:3000/" + game.image}
                  alt={game.title}
                />
              )}
              <div className="card-text">
                <p className="text-center text-white fw-bold mt-4">
                  {game.description}
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
