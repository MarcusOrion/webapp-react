import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

export default function DeletePost({ id }) {
  const navigate = useNavigate();
  const { getAccessTokenSilently } = useAuth0();
  async function handleDelete(e) {
    e.preventDefault();
    // Conferma il delete del post
    const hasAccepted = confirm("Do you want delete this post?");
    // Esce dalla finestra di conferma se l'utente clicca Annulla o fuori dalla casella
    if (!hasAccepted) return;
    try {
      const token = await getAccessTokenSilently();
      // CHiamata HTTP per la delete con id
      const response = await fetch(`http:localhost:3000/videogames/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // Validazioni
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Post not found");
        } else if (response.status === 401) {
          throw new Error("The request is unauthorized");
        } else {
          throw new Error("Operation not available. Please, try later");
        }
      }
      navigate("/vault");
      toast.success("Game deleted succesfully");
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    // Tasto per l'eliminazione del gioco
    <form onSubmit={handleDelete}>
      <button className="btn btn-danger btn-sm">Delete Post</button>
    </form>
  );
}
