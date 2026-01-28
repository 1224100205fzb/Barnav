import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/secciones/Home";
import Novedades from "./components/secciones/Novedades";
import Radio from "./components/secciones/Radio";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Aquí es donde se conectan los botones con los archivos */}
        <Route path="/" element={<Home />} />
        <Route path="/novedades" element={<Novedades />} />
        <Route path="/radio" element={<Radio />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;