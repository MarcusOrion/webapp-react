import { useAuth0 } from "@auth0/auth0-react";

export default function LoginPage() {
  const { loginWithRedirect } = useAuth0();
  return (
    <section className="container">
      <h1>Login</h1>
      <p>Questa pagina serve per fare il login tramite il bottone</p>
      <button className="btn btn-info btn-sm" onClick={loginWithRedirect}>
        Login in
      </button>
    </section>
  );
}
