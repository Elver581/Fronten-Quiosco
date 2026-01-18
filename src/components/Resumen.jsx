import { ShoppingCart } from "lucide-react";
import { formatearDinero } from "../helpers";
import useQuiosco from "../hooks/useQuiosco";
import ResumenProducto from "./ResumenProducto";


export default function Resumen() {
  const { pedido, total, handleSubmitNuevaOrden } = useQuiosco();
  const comprobarPedido = () => pedido.length === 0;
 

  const handleSubmit = (e) => {
    e.preventDefault();
handleSubmitNuevaOrden();
  };

  return (
    <aside
      className="w-full md:w-80 h-auto md:h-screen bg-white border-t md:border-t-0 md:border-l 
                 border-gray-200 shadow-md md:shadow-lg flex flex-col justify-between 
                 rounded-t-2xl md:rounded-none transition-all duration-300"
    >
      {/* Encabezado */}
                 {/* Header Resumen */}
              <div className="p-6 border-b border-gray-200 bg-green-50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <ShoppingCart className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Pedido Actual</h3>
                    <p className="text-sm text-gray-600">Revisa tu orden</p>
                  </div>
                </div>
              </div>

      {/* Lista de productos */}
      <div
        className="flex-1 overflow-y-auto p-4 md:p-5 space-y-3 md:space-y-4 
                   scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
      >
        {pedido.length === 0 ? (
          <p className="text-center text-gray-400 text-sm mt-6 md:mt-10">
            No hay elementos en tu pedido aún
          </p>
        ) : (
          pedido.map((producto) => (
            <ResumenProducto key={producto.id} producto={producto} />
          ))
        )}
      </div>

      {/* Total y botón */}
      <div className="p-5 md:p-6 border-t border-gray-100 bg-gray-50 sticky bottom-0">
        <p className="text-base md:text-lg font-semibold text-gray-700 mb-3 text-center md:text-left">
          Total:{" "}
          <span className="text-orange-500 font-bold">
            {formatearDinero(total)}
          </span>
        </p>

        <form onSubmit={handleSubmit}>
    <input
  type="submit"
  value="Confirmar Pedido"
  disabled={comprobarPedido()}
  className={`w-full text-center py-3 rounded-xl font-bold uppercase tracking-wide text-sm md:text-base transition-all duration-300
    ${
      comprobarPedido()
        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
        : "bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white shadow-md hover:shadow-lg active:scale-[0.98]"
    }`}
 />

        </form>
      </div>
    </aside>
  );
}
