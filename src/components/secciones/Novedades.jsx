import React from 'react';
// Importa las imágenes de tus lanzamientos
import album1 from "../../assets/album1.jpeg";
import album2 from "../../assets/album2.jpeg";
import album3 from "../../assets/album3.jpeg";

const Novedades = () => {
  const lanzamientos = [
    { id: 1, titulo: "Dont Be Dumb", artista: "A$AP ROCKY", img: album1 },
    { id: 2, titulo: "Roy", artista: "Nsqk", img: album2 },
    { id: 3, titulo: "Blond", artista: "Frank Ocean", img: album3 },
  ];

  return (
    <section className="py-20 bg-white min-h-screen">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-slate-800 mb-4">Novedades Musicales</h2>
        <p className="text-gray-600 mb-12">Descubre los últimos lanzamientos y tendencias aquí.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {lanzamientos.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl shadow-xl mb-4">
                <img 
                  src={item.img} 
                  alt={item.titulo} 
                  className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{item.titulo}</h3>
              <p className="text-primary font-medium">{item.artista}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Novedades;