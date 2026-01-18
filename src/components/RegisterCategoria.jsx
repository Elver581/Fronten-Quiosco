
import { createRef, useState } from "react"
import { useProduct } from "../hooks/useProduct"
import Alerta from "./Alerta.jsx";

export default function RegisterCategoria() {
   const nombreRef = createRef()
   const iconoRef = createRef()
  const [errores, setErrores]= useState([])
  const [cargando, setCargando] = useState(false)

  const {registroCategoria}=useProduct()

  const handleSubmit = async e =>{
    e.preventDefault()
    setCargando(true)
    
    const formData ={
      nombre: nombreRef.current.value,
      icono: iconoRef.current.files[0]
    }

    try {
      await registroCategoria(formData, setErrores)
      nombreRef.current.value = "";
      iconoRef.current.value = null; 
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center mb-6">
        <div className="bg-green-100 rounded-full p-3 mr-4">
          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Nueva Categoría</h2>
          <p className="text-gray-600">Añade una nueva categoría de productos</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Error Messages */}
        {errores?.length > 0 && (
          <div className="space-y-2">
            {errores.map((error, i) => (
              <Alerta key={i}>{error}</Alerta>
            ))}
          </div>
        )}

        {/* Nombre de la categoría */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="nombre">
            Nombre de la Categoría
          </label>
          <div className="relative">
            <input
              type="text"
              id="nombre"
              name="nombre"
              ref={nombreRef}
              placeholder="Ej: Bebidas, Comidas, Postres..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                       focus:ring-2 focus:ring-green-500 focus:border-green-500 
                       transition duration-200 bg-gray-50 hover:bg-white
                       placeholder-gray-400"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
          </div>
          {errores.nombre && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errores.nombre}
            </p>
          )}
        </div>

        {/* Icono de la categoría */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="icono">
            Icono de la Categoría
          </label>
          <div className="relative">
            <input
              type="file"
              id="icono"
              name="icono"
              accept="image/*"
              ref={iconoRef}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                       focus:ring-2 focus:ring-green-500 focus:border-green-500 
                       transition duration-200 bg-gray-50 hover:bg-white
                       file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0
                       file:text-sm file:font-semibold file:bg-green-50 file:text-green-700
                       hover:file:bg-green-100 file:cursor-pointer"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            Sube un icono representativo para la categoría (PNG, JPG, SVG)
          </p>
          {errores.icono && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errores.icono}
            </p>
          )}
        </div>

        {/* Botón de envío */}
        <button
          type="submit"
          disabled={cargando}
          className={`
            w-full py-3 px-4 rounded-lg text-white font-semibold text-lg
            transition duration-200 flex items-center justify-center space-x-2
            focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
            ${cargando 
              ? 'bg-green-400 cursor-not-allowed' 
              : 'bg-green-600 hover:bg-green-700'
            }
          `}
        >
          {cargando ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Guardando...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>Guardar Categoría</span>
            </>
          )}
        </button>
      </form>
    </div>
  )
}