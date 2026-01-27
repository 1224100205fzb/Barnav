import React from 'react';
// Usamos ../ para salir de 'pages' y entrar a 'assets'
import Fondoinicio from "../assets/Fondoinicio.jpg"; 
import Home from "../components/secciones/Home";

const InicioPage = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <img 
          src={Fondoinicio} 
          alt="Fondo Mayback" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
      </div>
      <div className="container mx-auto px-6 relative z-10">
         <Home />
      </div>
    </section>
  );
};

export default InicioPage;