import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";

export default function AppLayout() {
  return (
    <div>
        <AppHeader />
        <main>
            <Outlet />
        </main>
        <AppFooter />
    </div>

  )
}
