import Categoria from "./Categoria";
import useQuiosco from "../hooks/useQuiosco";
import { LogOut } from "lucide-react";


export default function Sidebar({ cerrarMesa }) {
  const { categorias } = useQuiosco();


  return (
    <aside className="md:w-72 bg-slate-900 h-screen flex flex-col justify-between shadow-xl">
      {/* LOGO */}
      <div className="p-6 border-b border-slate-700 flex flex-col items-center">
        <img
          src="/img/ets.png"
          alt="ETS Technology Logo"
          className="w-32 mb-3"
        />
        <p className="text-slate-300 text-sm tracking-wide">Menú Digital</p>
      </div>


      {/* CATEGORÍAS */}
      <nav className="mt-8 flex-1 overflow-y-auto px-4 space-y-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900">
        {categorias.map((categoria) => (
          <Categoria key={categoria.id} categoria={categoria} />
        ))}
      </nav>
  {/* BOTÓN CANCELAR */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={cerrarMesa}
          className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl shadow-md transition-all duration-200"
        >
          <LogOut size={18} />
          Cancelar Orden
        </button>
      </div>
 
    </aside>
  );
}
