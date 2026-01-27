import React from 'react';
// Importa tus imágenes aquí
import imgUrbana from "../../assets/urbana.jpg";
import imgPop from "../../assets/pop.jpeg";
import imgClasica from "../../assets/clasica.jpeg";

const Radio = () => {
  const estaciones = [
    { id: 1, nombre: "Radio Urbana", img: imgUrbana },
    { id: 2, nombre: "Radio Pop", img: imgPop },
    { id: 3, nombre: "Radio Clásica", img: imgClasica },
  ];

  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-slate-700 mb-12">Estaciones de Radio</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {estaciones.map((estacion) => (
            <div key={estacion.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
              {/* Contenedor de la imagen */}
              <div className="h-48 overflow-hidden">
                <img 
                  src={estacion.img} 
                  alt={estacion.nombre} 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Texto de la tarjeta */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800">{estacion.nombre}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Radio;