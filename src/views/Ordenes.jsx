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
    console.log("Fetched pedidos:", data);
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

  return (
    <div className="p-6 bg-gradient-to-br from-gray-50 to-slate-100 min-h-screen">
      {/* Audio oculto */}
      <audio ref={audioRef} src="../../public/nueva-orden.mp3" preload="auto" />
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-indigo-700 flex items-center justify-center gap-2">
            <ShoppingBag className="w-8 h-8" />
            Órdenes
          </h1>
          <p className="text-xl text-gray-600 mt-2">
            Administra tus órdenes aquí
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {data?.data?.data?.length === 0 && (
            <div className="col-span-full text-center py-16">
              <p className="text-gray-400 text-lg">No hay órdenes registradas</p>
            </div>
          )}
          {data?.data?.map((pedido) => (
          <div
  key={pedido.id}
  className={`nueva-orden-anim relative bg-white rounded-2xl shadow-lg p-6 flex flex-col transition-shadow duration-300
    ${getMesaStyle(pedido.mesa)}
    ${!vistas.includes(pedido.id) ? "animate-[pulse_1s_ease-in-out]" : ""}
  `}
>

              <div className="absolute top-4 right-4">
                <CheckCircle
                  className={`w-7 h-7 ${
                    pedido.estado === "completado"
                      ? "text-emerald-500"
                      : "text-gray-300"
                  }`}
                />
              </div>
              <h2 className="text-lg font-bold text-slate-700 mb-2">
            <p className="text-sm text-gray-600 mb-2">
<div className="flex items-center gap-2 mb-2">
  <span className="px-2 py-1 text-xs font-bold rounded-full bg-indigo-100 text-indigo-700">
    {pedido?.mesa ? `Mesa ${pedido.mesa.numero}` : "Domicilio"}
  </span>

  {pedido?.mesa && (
    <span className="text-sm text-gray-600">
      {pedido.mesa.nombre}
    </span>
  )}
</div>

</p>

              </h2>
              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-500 mb-1">
                  Productos:
                </p>
                <ul className="divide-y divide-gray-100">
                  {pedido.productos.map((producto) => (
                    <li key={producto.id} className="py-2 flex justify-between">
                      <span className="font-medium text-gray-700">
                        {producto.nombre}
                      </span>
                      <span className="text-gray-500">{producto.pivot.observacion}</span>
                      <span className="text-xs text-gray-500">
                        x{producto.pivot.cantidad}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto">
                <p className="text-lg font-bold text-amber-500 mb-4">
                  Total:{" "}
                  <span className="font-normal">
                    {formatearDinero(pedido.total)}
                  </span>
                </p>
          <button
  type="button"
  onClick={() => handleClickCompletarPedido(pedido.id)}
  disabled={pedido.estado === "completado"}
  className={`
    w-full flex items-center justify-center gap-2 py-3 rounded-xl shadow-md
    font-semibold uppercase tracking-wide transition-colors
    text-white
    ${pedido.estado === "completado"
      ? "bg-gray-400 cursor-not-allowed"
      : "bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800"}
  `}
>
  <CheckCircle className="w-5 h-5" />
  {pedido.estado === "completado" ? "Completado" : "Completar Pedido"}
</button>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

