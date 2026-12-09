import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";
import { toast } from "react-toastify";

export default function LoginPage() {
  const { loginWithRedirect, isAuthenticated } = useAuth0();
  useEffect(() => {
    if (isAuthenticated) {
      toast.success("You are currently logged in");
    }
  }, [isAuthenticated]);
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
