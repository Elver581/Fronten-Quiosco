import { useState, useEffect } from 'react'
import useQuiosco from '../hooks/useQuiosco'
import { formatearDinero } from '../helpers'
import { PlusCircle, MinusCircle, XCircle } from 'lucide-react'

export default function ModalProducto() {
  const { producto, handleClicModal, handleAgregarPedido, pedido } = useQuiosco()
  const [cantidad, setCantidad] = useState(1)
  const [observacion, setObservacion] = useState("")
  const [edicion, setEdicion] = useState(false)
  

  useEffect(() => {
    const productoEdicion = pedido.find(p => p.id === producto.id)
    
    if (productoEdicion) {
      setCantidad(productoEdicion.cantidad)
      setObservacion(productoEdicion.observacion || "")
      setEdicion(true)
    }
  }, [pedido])

  return (
    <div className="
      w-full max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-4xl xl:max-w-5xl 
      mx-auto bg-white rounded-lg sm:rounded-xl md:rounded-2xl 
      p-3 sm:p-4 md:p-6 lg:p-8 
      shadow-xl md:shadow-2xl
      flex flex-col md:flex-row md:gap-6 lg:gap-10 md:items-center
      max-h-[90vh] overflow-y-auto
    ">
      
      {/* Imagen del producto - RESPONSIVE */}
      <div className="
        flex justify-center mb-4 md:mb-0 
        md:flex-1 md:flex md:justify-center
      ">
        <img
          src={producto.imagen}
          alt={`Imagen ${producto.nombre}`}
          className="
            rounded-lg sm:rounded-xl md:rounded-2xl 
            w-48 h-48 
            xs:w-56 xs:h-56 
            sm:w-64 sm:h-64 
            md:w-72 md:h-72 
            lg:w-80 lg:h-80 
            object-cover shadow-sm md:shadow-md
          "
        />
      </div>

      {/* Detalles del producto - RESPONSIVE */}
      <div className="
        md:w-2/3 lg:flex-1 
        flex flex-col justify-between
        space-y-3 sm:space-y-4 md:space-y-0
      ">
        
        {/* Botón Cerrar - RESPONSIVE */}
        <div className="flex justify-end mb-2 sm:mb-3">
          <button
            onClick={handleClicModal}
            className="
              text-slate-500 hover:text-red-500 transition-colors
              p-1 sm:p-2 rounded-full hover:bg-gray-100
            "
          >
            <XCircle 
              size={20} 
              className="sm:w-6 sm:h-6 md:w-7 md:h-7" 
            />
          </button>
        </div>

        {/* Nombre y precio - RESPONSIVE */}
        <div className="mb-3 sm:mb-4 md:mb-6">
          <h1 className="
            text-lg sm:text-xl md:text-2xl lg:text-3xl 
            font-bold text-gray-800 tracking-tight 
            mb-1 sm:mb-2 
            leading-tight
          ">
            {producto.nombre}
          </h1>
          <p className="
            text-2xl sm:text-3xl md:text-4xl 
            font-extrabold text-orange-500
          ">
            {formatearDinero(producto?.precio ?? 0)}
          </p>
        </div>

        {/* Campo de Observación - RESPONSIVE */}
        <div className="mb-4 sm:mb-5 md:mb-6">
          <label className="
            text-gray-700 font-semibold 
            text-xs sm:text-sm 
            block mb-1 sm:mb-2
          ">
            Observación (opcional)
          </label>
          <input
            type="text"
            placeholder="Ej: Sin cebolla, sin azúcar..."
            className="
              w-full border border-gray-300 rounded-md sm:rounded-lg 
              px-2 sm:px-3 py-1.5 sm:py-2 
              text-xs sm:text-sm md:text-base text-gray-700 
              focus:ring-1 sm:focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400
              transition-colors
            "
            value={observacion}
            onChange={(e) => setObservacion(e.target.value)}
          />
        </div>

        {/* Selector de cantidad - ULTRA RESPONSIVE */}
        <div className="
          flex items-center justify-center 
          gap-3 sm:gap-4 md:gap-6 
          mb-4 sm:mb-5 md:mb-6
          py-2 sm:py-3
        ">
          <button
            type="button"
            onClick={() => cantidad > 1 && setCantidad(cantidad - 1)}
            className="
              p-1 sm:p-1.5 md:p-2 
              text-gray-600 hover:text-red-500 
              transition-all duration-200
              hover:scale-110 active:scale-95
              rounded-full hover:bg-red-50
            "
          >
            <MinusCircle 
              size={24} 
              className="sm:w-7 sm:h-7 md:w-9 md:h-9 lg:w-10 lg:h-10" 
            />
          </button>

          <div className="
            bg-gray-50 rounded-lg sm:rounded-xl 
            px-3 sm:px-4 md:px-6 py-2 sm:py-3 
            border border-gray-200
            min-w-[60px] sm:min-w-[80px] text-center
          ">
            <p className="
              text-xl sm:text-2xl md:text-3xl 
              font-semibold text-gray-800
            ">
              {cantidad}
            </p>
          </div>

          <button
            type="button"
            onClick={() => cantidad < 5 && setCantidad(cantidad + 1)}
            className="
              p-1 sm:p-1.5 md:p-2 
              text-gray-600 hover:text-green-500 
              transition-all duration-200
              hover:scale-110 active:scale-95
              rounded-full hover:bg-green-50
            "
          >
            <PlusCircle 
              size={24} 
              className="sm:w-7 sm:h-7 md:w-9 md:h-9 lg:w-10 lg:h-10" 
            />
          </button>
        </div>

        {/* Botón guardar / agregar - RESPONSIVE */}
        <button
          onClick={() => {
            handleAgregarPedido(
              { 
                ...producto, 
                observacion: observacion.trim() || null
              }, 
              cantidad
            )
            handleClicModal()
          }}
          className="
            w-full 
            py-2.5 sm:py-3 md:py-4 
            bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800
            text-white font-bold uppercase 
            rounded-lg sm:rounded-xl 
            transition-all duration-200
            text-sm sm:text-base md:text-lg 
            tracking-wide shadow-md hover:shadow-lg
            transform hover:scale-[1.02] active:scale-[0.98]
            focus:ring-2 focus:ring-indigo-300 focus:outline-none
          "
        >
          {edicion ? 'Guardar Cambios' : 'Agregar al Pedido'}
        </button>
      </div>
    </div>
  )
}