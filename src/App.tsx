import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import SocialIconBar from "./components/SocialIconBar";
import ThemeContextProvider from "./context/ThemeContextProvider";
import About from "./pages/About";
import Contacts from "./pages/Contacts";
import Experience from "./pages/Experience";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";

function AppLayout() {
  const location = useLocation();
  const hideChrome =
    location.pathname === "/" ||
    location.pathname === "/about" ||
    location.pathname === "/experience" ||
    location.pathname === "/skills" ||
    location.pathname === "/projects";

  return (
    <>
      {!hideChrome && <Navbar />}
      {!hideChrome && <SocialIconBar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <ThemeContextProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </ThemeContextProvider>
  );
}

export default App;