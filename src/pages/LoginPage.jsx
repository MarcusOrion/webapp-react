import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";
import { toast } from "react-toastify";

export default function LoginPage() {
  const { loginWithRedirect, isAuthenticated, user } = useAuth0();
  useEffect(() => {
    if (isAuthenticated) {
      toast.success(`Hi ${user.nickname}! You are currently logged in`);
    }
  }, [loginWithRedirect, isAuthenticated, user]);
  return (
    <section className="container">
      <h1 className="text-center text-white text-bold text-uppercase fw-800 fs-1">
        Login
      </h1>
      <p className="text-center text-white fw-bold">
        Questa pagina serve per fare il login tramite il bottone
      </p>
      <button className="btn btn-info btn-sm" onClick={loginWithRedirect}>
        Login
      </button>
    </section>
  );
}
