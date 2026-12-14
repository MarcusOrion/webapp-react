import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";
import { ToastContainer } from "react-toastify/unstyled";
import ChatWidget from "../components/ChatWidget";

export default function AppLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <AppHeader />
      <main className="flex-grow-1">
        <Outlet />
        <ToastContainer position="bottom-right" theme="dark" autoClose={4000} />
      </main>
      <AppFooter />
      <ChatWidget />
    </div>
  );
}
