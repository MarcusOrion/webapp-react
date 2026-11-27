import { Frown } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="text-center container">
        <Frown size={100} />
        <h1 className="my-3">404 - Page not found</h1>
        <Link className="btn btn-info "to="/">Back to home</Link>
    </section>
  )
}