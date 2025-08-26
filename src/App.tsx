import { Route, Routes } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";

import "./App.css";

function App() {
  return (
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </main>
  );
}

export default App;
