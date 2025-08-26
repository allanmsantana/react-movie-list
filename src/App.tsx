import { Route, Routes } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";

// Components
import NavBar from "./components/NavBar";

// Contexts
import { MovieProvider } from "./contexts/MovieContext";

import "./App.css";

function App() {
  return (
    <MovieProvider>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;
