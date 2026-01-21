import { navbarLinks } from './assets/data/data';
import Navbar from './components/Navbar';

// 1. Definimos el Banner fuera del componente principal
const Banner = () => (
  <div className="bg-primary/20 py-20 flex justify-center items-center"> 
    <div className="text-center">
      <h1 className="text-5xl font-bold mb-4 text-secondary">¡Bienvenidos a MaybackMusic!</h1>
      <button className="mt-6 bg-secondary text-white px-6 py-3 rounded-full hover:scale-110 duration-300">
        Explorar Musica
      </button>
    </div>
  </div>
);

const App = () => {
  return (
    <div className='overflow-x-hidden'>
      {}
      <Navbar navbarLinks={navbarLinks} />
      <Banner />
    </div>
  );
};

export default App;