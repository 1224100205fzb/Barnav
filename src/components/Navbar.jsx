import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CiSearch } from "react-icons/ci";
import { FaMusic } from "react-icons/fa";
import { MdMenu } from "react-icons/md";
import { PiShoppingCartLight } from "react-icons/pi";
import MenuResponsivo from "./MenuResponsivo";

const Navbar = () => {
  const [abierto, setAbierto] = useState(false); 

  return (
    <>
      <nav>
        <div className='container flex justify-between font-bold items-center py-8'>
          {/* Sección Logo */}
          <div className='text-2xl flex items-center gap-2 uppercase'>
            <FaMusic />
            <p>MaybackMusic</p>
            <p className='text-secondary'>Canciones</p>
          </div>

          {/* Sección Menú Escritorio - Corregida para horizontal y visible */}
<div className="hidden md:block">
  <ul className="flex flex-row items-center gap-8 font-bold text-slate-700 uppercase">
    <li>
      <Link to="/" className="hover:text-primary duration-300">Inicio</Link>
    </li>
    <li>
      <Link to="/novedades" className="hover:text-primary duration-300">Novedades</Link>
    </li>
    <li>
      <Link to="/radio" className="hover:text-primary duration-300">Radio</Link>
    </li>
  </ul>
</div>

          {/* Sección Iconos */}
          <div className="flex items-center gap-4">
            <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-300">
              <CiSearch />
            </button>
            <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-300">
              <PiShoppingCartLight />
            </button>
            <button className="hover:bg-primary font-semibold rounded-md text-white bg-secondary px-4 py-2 duration-300 border-primary hidden md:block">
              Ingresar
            </button>
          </div>

          {/* Icono Móvil */}
          <div className="md:hidden">
            <MdMenu onClick={() => setAbierto(!abierto)} className="text-4xl cursor-pointer" />
          </div>
        </div>
      </nav>
      {/* Invocación del menú responsivo */}
      <MenuResponsivo open={abierto} setOpen={setAbierto} />
    </>
  );
};
export default Navbar; //