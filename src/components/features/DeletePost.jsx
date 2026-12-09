import { useNavigate } from "react-router";
import { toast } from "react-toastify";

export default function DeletePost({ id }) {
  const navigate = useNavigate();
  async function handleDelete(e) {
    e.preventDefault();
    // Conferma il delete del post
    const hasAccepted = confirm("Do you want delete this post?");
    // Esce dalla finestra di conferma se l'utente clicca Annulla o fuori dalla casella
    if (!hasAccepted) return;
    // CHiamata HTTP per la delete con id
    const response = await fetch(`http:localhost:3000/videogames/${id}`, {
      method: "DELETE",
    });
    // Validazioni
    if (!response.ok) {
      throw new Error("Errore durante il recupero videogiochi");
    }
    navigate("/vault");
    toast.success("Game deleted succesfully");
  }

  return (
    <form onSubmit={handleDelete}>
      <button className="btn btn-danger btn-sm">Delete Post</button>
    </form>
  );
}
