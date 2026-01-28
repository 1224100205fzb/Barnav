import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";

const MenuResponsivo = ({ open, setOpen }) => {
  const animacion = {
    initial: { opacity: 0, y: -100 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -100 },
    transition: { duration: 0.3 },
  };

  return (
    <AnimatePresence mode="await">
      {open && (
        <motion.div {...animacion} className="absolute top-20 left-0 w-full h-screen z-20">
          <div className="text-xl font-semibold uppercase bg-primary text-white rounded-b-md py-7 m-6">
            <ul className="flex flex-col justify-center items-center gap-10">
              {/* Usamos motion.li para las animaciones individuales */}
              {["Inicio", "Novedades", "Radio"].map((text) => {
                const path = text === "Inicio" ? "/" : `/${text.toLowerCase()}`;
                return (
                  <motion.li 
                    key={text}
                    whileHover={{ scale: 1.2, color: "#cbd5e1" }} // Crece un 20% y cambia a gris claro
                    whileTap={{ scale: 0.9 }} // Se encoge un poco al dar clic (efecto botón)
                    transition={{ type: "spring", stiffness: 300 }} // Movimiento elástico
                  >
                    <Link 
                      to={path} 
                      onClick={() => setOpen(false)}
                      className="transition-colors"
                    >
                      {text}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MenuResponsivo;