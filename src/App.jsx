import { BrowserRouter, Routes, Route } from "react-router-dom";
import { navbarLinks } from './assets/data/data';
import Navbar from './components/Navbar';
import Home from "./components/secciones/Home";
import Novedades from "./components/secciones/Novedades";
import Radio from "./components/secciones/Radio";

const App = () => {
  return (
    <div className='overflow-x-hidden'>
      <BrowserRouter>
        <Navbar navbarLinks={navbarLinks} />
        <Routes>
          <Route path="/" element={<Home />} /> 
          <Route path="/novedades" element={<Novedades />} />
          <Route path="/radio" element={<Radio />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;