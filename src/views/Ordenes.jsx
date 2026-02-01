import { useEffect, useRef, useState } from "react";
import useSWR from "swr";
import useQuiosco from "../hooks/useQuiosco";
import clienteAxios from "../config/axios";
import { formatearDinero } from "../helpers";
import { CheckCircle, ShoppingBag } from "lucide-react";

export default function Ordenes() {
const { handleClickCompletarPedido } = useQuiosco();

const token = localStorage.getItem("AUTH_TOKEN");

const fetcher = async () => {
  try {
    const { data } = await clienteAxios("/api/pedidos-todos", {
      headers: { Authorization: `Bearer ${token}` },
    });
   // console.log("Fetched pedidos:", data);
    return data;
  } catch (error) {
    console.error("Error fetching pedidos:", error);
    throw error; // SWR captura el error
  }
};

const { data, error, isLoading } = useSWR(
  "/api/pedidos-todos",
  fetcher,
  { refreshInterval: 2000 }
);


  // Estado para IDs de órdenes ya vistas
  const [vistas, setVistas] = useState([]);
  const audioRef = useRef(null);

  // Detectar nuevas órdenes
  useEffect(() => {
    if (data?.data) {
      const idsActuales = data.data.map((p) => p.id);
      const nuevas = idsActuales.filter((id) => !vistas.includes(id));
      if (nuevas.length > 0) {
        // Sonido
        if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play();
        }
        // Actualizar vistas
        setVistas(idsActuales);
      }
    }
  }, [data]);

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent mr-4"></div>
        <span className="text-lg text-gray-600">Cargando órdenes...</span>
      </div>
    );

  // IDs de órdenes actuales
  const idsActuales = data?.data?.map((p) => p.id) || [];
const getMesaStyle = (mesa) => {
  if (!mesa) return "";

  switch (mesa.nombre?.toLowerCase()) {
    case "vip":
      return "border-2 border-purple-500 shadow-purple-300";
    case "terraza":
      return "border-2 border-emerald-500 shadow-emerald-300";
    case "general":
      return "border-2 border-blue-500 shadow-blue-300";
    default:
      return "border border-gray-200";
  }
};

 // ...existing code...

return (
  <div className="p-2 sm:p-4 bg-gradient-to-br from-gray-50 to-slate-100 min-h-screen">
    {/* Audio oculto */}
    <audio ref={audioRef} src="../../public/nueva-orden.mp3" preload="auto" />
    
    <div className="max-w-7xl mx-auto">
      {/* Header compacto */}
      <div className="mb-4 text-center">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-indigo-700 flex items-center justify-center gap-2">
          <ShoppingBag className="w-6 h-6 sm:w-8 sm:h-8" />
          Órdenes ({data?.data?.length || 0})
        </h1>
        <p className="text-sm sm:text-lg text-gray-600 mt-1">
          Administra tus órdenes aquí
        </p>
      </div>

      {/* Grid optimizado para 50+ pedidos */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-2 sm:gap-4">
        {data?.data?.length === 0 && (
          <div className="col-span-full text-center py-16">
            <p className="text-gray-400 text-lg">No hay órdenes registradas</p>
          </div>
        )}
        
        {data?.data?.map((pedido) => (
          <div
            key={pedido.id}
            className={`nueva-orden-anim relative bg-white rounded-lg shadow-md p-3 flex flex-col transition-all duration-300 hover:shadow-lg hover:scale-[1.02]
              ${getMesaStyle(pedido.mesa)}
              ${!vistas.includes(pedido.id) ? "animate-[pulse_1s_ease-in-out] ring-2 ring-blue-400" : ""}
            `}
          >
            {/* Header compacto */}
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                {/* Mesa/Domicilio */}
                <div className="flex flex-col gap-1">
                  <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-indigo-100 text-indigo-700 truncate">
                    {pedido?.mesa ? `Mesa ${pedido.mesa.numero}` : "Domicilio"}
                  </span>
                  {pedido?.mesa && (
                    <span className="text-xs text-gray-500 truncate">
                      {pedido.mesa.nombre}
                    </span>
                  )}
                </div>
              </div>

              {/* Estado */}
              <CheckCircle
                className={`w-5 h-5 flex-shrink-0 ${
                  pedido.estado === "completado"
                    ? "text-emerald-500"
                    : "text-gray-300"
                }`}
              />
            </div>

            {/* Productos compactos */}
            <div className="mb-3 flex-1">
              <div className="max-h-24 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300">
                <ul className="space-y-1">
                  {pedido.productos.map((producto) => (
                    <li key={producto.id} className="flex items-center justify-between text-xs">
                      <div className="flex-1 min-w-0">
                        <span className="font-medium text-gray-700 truncate block">
                          {producto.nombre}
                        </span>
                        {producto.pivot.observacion && (
                          <span className="text-red-400 text-xs truncate block">
                            {producto.pivot.observacion}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-500 ml-1 flex-shrink-0">
                        x{producto.pivot.cantidad}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Total y botón */}
            <div className="mt-auto">
              <p className="text-sm font-bold text-amber-500 mb-2 text-center">
                {formatearDinero(pedido.total)}
              </p>
              
              <button
                type="button"
                onClick={() => handleClickCompletarPedido(pedido.id)}
                disabled={pedido.estado === "completado"}
                className={`
                  w-full flex items-center justify-center gap-1 py-2 rounded-lg shadow-sm
                  font-semibold text-xs uppercase tracking-wide transition-colors
                  text-white
                  ${pedido.estado === "completado"
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800"}
                `}
              >
                <CheckCircle className="w-3 h-3" />
                {pedido.estado === "completado" ? "OK" : "Completar"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ...existing code...
}

