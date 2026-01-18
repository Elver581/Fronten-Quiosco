import useQuiosco from "../hooks/useQuiosco";
import Categoria from "./Categoria";



export default function SidebarMesero() {
  const { categorias } = useQuiosco();


  return (
    <aside className="md:w-72 h-screen flex flex-col justify-between shadow-xl">
 

      {/* CATEGORÍAS */}
      <nav className="mt-8 flex-1 overflow-y-auto px-4 space-y-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900">
        {categorias.map((categoria) => (
          <Categoria key={categoria.id} categoria={categoria} />
        ))}
      </nav>
  
 
    </aside>
  );
}
