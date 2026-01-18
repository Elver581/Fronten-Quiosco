import { formatearDinero } from "../helpers";
import useQuiosco from "../hooks/useQuiosco";

export default function Producto({
  producto,
  botonAgregar = false,
  botonDisponible = false,
  mutate
}) {
  const { nombre, imagen, precio, disponible } = producto;
  const {
    handleClicModal,
    handleSetProducto,
    handleClickProductoAgotado,
 
  } = useQuiosco();

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
      {/* Imagen del producto */}
      <div className="relative">
        <img
          src={imagen}
          alt={nombre}
          className="w-full h-48 sm:h-56 object-cover rounded-t-xl"
        />
        {!disponible && (
          <span className="absolute top-2 right-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded-md shadow-sm">
            Agotado
          </span>
        )}
      </div>

      {/* Contenido */}
      <div className="flex flex-col flex-1 justify-between p-4">
        <div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-800 line-clamp-2">
            {nombre}
          </h3>
          <p className="mt-2 text-amber-600 font-bold text-2xl sm:text-3xl">
            {formatearDinero(precio)}
          </p>
        </div>

        {/* Botones */}
        <div className="mt-4">
          {botonAgregar && (
            <button
              type="button"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm sm:text-base py-2.5 px-4 rounded-lg font-semibold uppercase transition-colors"
              onClick={() => {
                handleClicModal();
                handleSetProducto(producto);
              }}
            >
              Agregar al pedido
            </button>
          )}

          {botonDisponible && (
            <button
              type="button"
              className={`w-full mt-2 ${
                disponible
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-green-600 hover:bg-green-700"
              } text-white text-sm sm:text-base py-2.5 px-4 rounded-lg font-semibold uppercase transition-colors`}
           onClick={async () => {
  await handleClickProductoAgotado(producto.id);
  mutate(); // ⬅ SE REFRESCA LA LISTA AUTOMÁTICAMENTE
}}

            >
              {disponible ? "Marcar como Agotado" : "Habilitar Producto"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
