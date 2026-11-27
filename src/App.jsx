import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import AboutUs from "./pages/AboutUs";
import BlogPage from "./pages/BlogPage";
import AppLayout from "./layouts/AppLayout";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
       <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/blog" element={<BlogPage />}/>
        <Route path="*" element={<NotFound />}/>
       </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
