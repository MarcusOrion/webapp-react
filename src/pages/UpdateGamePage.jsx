import { useParams } from "react-router";
import PostForm from "../components/features/PostForm";

export default function UpdateGamePage() {
  const { id } = useParams();
  return (
    <section>
      <h1>Update your game {id}</h1>
      <PostForm updateId={id} />
    </section>
  );
}
