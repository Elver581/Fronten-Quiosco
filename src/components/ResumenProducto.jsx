import useQuiosco from '../hooks/useQuiosco'
import { formatearDinero } from '../helpers'
import { Edit3, Trash2 } from 'lucide-react'


export default function ResumenProducto({ producto }) {

  const { handleEditarCantidad, handleEliminarProductoPedido } = useQuiosco()
  const { id, nombre, precio, cantidad } = producto
  return (
   <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 p-5 mb-4">
      {/* Información principal */}
      <div className="space-y-2 mb-3">
        <h3 className="text-lg font-semibold text-gray-800 tracking-tight">
          {nombre}
        </h3>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <span className="font-medium">
            Cantidad: <span className="text-gray-800 font-semibold">{cantidad}</span>
          </span>
          <span className="font-medium">
            Precio: <span className="text-indigo-600 font-bold">{formatearDinero(precio)}</span>
          </span>
        </div>

        <p className="text-sm text-gray-500 mt-1">
          Subtotal:
          <span className="ml-1 text-orange-600 font-semibold">
            {formatearDinero(precio * cantidad)}
          </span>
        </p>
      </div>

      {/* Botones de acción */}
      <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
        <button
          type="button"
          onClick={() => handleEditarCantidad(id)}
          className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm font-semibold shadow-sm transition-all"
        >
          <Edit3 className="w-4 h-4" />
          Editar
        </button>

        <button
          type="button"
          onClick={() => handleEliminarProductoPedido(id)}
          className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg text-sm font-semibold shadow-sm transition-all"
        >
          <Trash2 className="w-4 h-4" />
          Eliminar
        </button>
      </div>
    </div>
  )
}
