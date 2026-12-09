import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import AboutUs from "./pages/AboutUs";
import VaultPage from "./pages/VaultPage";
import AppLayout from "./layouts/AppLayout";
import NotFound from "./pages/NotFound";
import SingleGamePage from "./pages/SingleGamePage";
import NewGamePage from "./pages/NewGamePage";
import UpdateGamePage from "./pages/UpdateGamePage";
import LoginPage from "./pages/LoginPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/vault" element={<VaultPage />} />
          <Route path="/vault/:id" element={<SingleGamePage />} />
          <Route path="/new-game" element={<NewGamePage />} />
          <Route path="/update-game/:id" element={<UpdateGamePage />} />
          <Route path="/luce-tenebra-1003-1506" element={<LoginPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
