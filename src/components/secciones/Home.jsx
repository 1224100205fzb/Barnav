import React from 'react';
// Ruta corregida: subimos dos niveles (..) para llegar a assets
import Fondoinicio from "../../assets/Fondoinicio.jpg";

const Home = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Capa de la imagen de fondo */}
      <div className="absolute inset-0 z-0">
        <img 
          src={Fondoinicio} 
          alt="Fondo Mayback Music" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Texto centrado */}
      <div className="relative z-10 text-center text-blue-400">
        <h1 className="text-6xl md:text-8xl font-black">
          MAYBACK <span className="text-blue-400">MUSIC</span>
        </h1>
        <p className="text-xl mt-4 font-light tracking-widest uppercase">
          Siente la pasión por cada nota
        </p>
      </div>
    </section>
  );
};

export default Home;