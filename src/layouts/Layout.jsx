import {  useEffect, useState } from "react";
import Modal from "react-modal";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Producto from "../components/Producto";
import useQuiosco from "../hooks/useQuiosco";
import ModalProducto from "../components/ModalProducto";
import { useMesaAuth } from "../hooks/useMesaAuth";
import { useParams } from "react-router-dom";
import { 
  Check, 
  LogOut, 
  ChefHat, 
  ShoppingCart, 

  Trash2,
  Menu,
  X,
  Grid3X3,
  Plus,
  Minus,

  Search
} from "lucide-react";
import useSWR from "swr";
import clienteAxios from "../config/axios.js";
import { formatearDinero } from "../helpers";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
    border: "none",
    borderRadius: "16px",
    padding: "0",
    background: "transparent",
    maxWidth: "90vw",
    maxHeight: "90vh",
  },
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    backdropFilter: "blur(4px)",
    zIndex: 1000,
  },
};

Modal.setAppElement("#root");

export default function Layout() {
  const { slug } = useParams();
  const { mesa, isLoading,  autorizado, cerrarMesa } = useMesaAuth(slug);
  const { 
    modal, 
    setMesa, 
    categorias, 
    categoriaActual, 
    handleClickCategoria,
    pedido,
    total,
    handleSubmitNuevaOrden,
    handleEditarCantidad,
    handleEliminarProductoPedido,
    obtenerCategorias
  } = useQuiosco();
  
  const [showSidebar, setShowSidebar] = useState(false);
  const [showResumen, setShowResumen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ LÓGICA DE PRODUCTOS MANTENIDA
  const mesa_token = localStorage.getItem("mesa_token");
  
  const fetcher = () =>
    clienteAxios("/api/productos-todos", {
      headers: {
        Authorization: `Bearer ${mesa_token}`,
      },
    }).then((data) => data.data);

  const { data, error, isLoading: productosLoading } = useSWR("/api/productos-todos", fetcher, {
    refreshInterval: 1000,
  });

  // ✅ FUNCIONES DEL RESUMEN MANTENIDAS
  const comprobarPedido = () => pedido.length === 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSubmitNuevaOrden();
  };

  // FUNCIÓN PARA MANEJAR CANTIDADES
  const manejarCantidad = (productoId, nuevaCantidad) => {
    if (nuevaCantidad <= 0) {
      handleEliminarProductoPedido(productoId);
    } else if (handleEditarCantidad) {
      handleEditarCantidad(productoId, nuevaCantidad);
    }
  };

  // FUNCIÓN PARA CERRAR SIDEBAR
  const cerrarSidebar = () => {
    setShowSidebar(false);
  };

  // FUNCIÓN PARA CERRAR RESUMEN
  const cerrarResumen = () => {
    setShowResumen(false);
  };


  useEffect(() => {
    obtenerCategorias('mesa');
}, []);


  useEffect(() => {
    if (mesa) {
      setMesa(mesa);
    }
  }, [mesa]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-white text-lg font-medium">Cargando mesa...</p>
        </div>
      </div>
    );
  }

  if (!autorizado) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-red-900 flex items-center justify-center">
        <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <div className="text-6xl mb-4">⚠️</div>
          <p className="text-white text-xl font-semibold">Mesa no autorizada o cerrada</p>
        </div>
      </div>
    );
  }

  // ✅ FILTRAR PRODUCTOS CON BÚSQUEDA
  const productos = data?.data?.filter(
    (producto) => 
      producto.categoria_id === categoriaActual?.id && 
      producto.disponible === 1 &&
      producto.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <>
      {/* 🎨 UI ESTILO PEDIDOMESERO */}
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        
        {/* HEADER MÓVIL RESPONSIVE ESTILO PEDIDOMESERO */}
        <div className="xl:hidden fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between p-2 sm:p-3 md:p-4">
            <button
              onClick={() => setShowSidebar(!showSidebar)}
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md sm:rounded-lg transition-colors text-xs sm:text-sm font-medium"
            >
              {showSidebar ? <X size={14} className="sm:w-4 sm:h-4" /> : <Menu size={14} className="sm:w-4 sm:h-4" />}
              <span className="hidden sm:inline">Menú</span>
            </button>

            <div className="flex items-center gap-1 sm:gap-2">
              <ChefHat className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              <span className="text-sm sm:text-base font-bold text-gray-900">Menú Digital</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowResumen(!showResumen)}
                className="relative flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 bg-green-600 hover:bg-green-700 text-white rounded-md sm:rounded-lg transition-colors text-xs sm:text-sm font-medium"
              >
                <ShoppingCart size={14} className="sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Pedido</span>
                {pedido.length > 0 && (
                  <div className="absolute -top-0.5 sm:-top-1 -right-0.5 sm:-right-1 w-3 h-3 sm:w-4 sm:h-4 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-white">{pedido.length}</span>
                  </div>
                )}
              </button>

              <button
                onClick={cerrarMesa}
                className="flex items-center gap-1 px-2 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors text-xs font-medium"
              >
                <LogOut size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* LAYOUT PRINCIPAL ULTRA RESPONSIVE ESTILO PEDIDOMESERO */}
        <div className="xl:grid xl:grid-cols-12 xl:gap-3 2xl:gap-4 xl:p-3 2xl:p-4 xl:h-screen">
          
          {/* SIDEBAR CATEGORÍAS - RESPONSIVE ESTILO PEDIDOMESERO */}
          <div className={`
            xl:col-span-2 2xl:col-span-2
            fixed xl:relative z-50 xl:z-auto
            w-72 sm:w-80 md:w-96 xl:w-full h-full xl:h-auto
            bg-white xl:bg-gray-900 xl:rounded-lg 2xl:rounded-xl shadow-xl xl:shadow-lg
            transform transition-transform duration-300 xl:transform-none
            ${showSidebar ? 'translate-x-0' : '-translate-x-full xl:translate-x-0'}
          `}>
            
            {/* Header Categorías Responsive */}
            <div className="p-3 sm:p-4 border-b border-gray-200 xl:border-gray-700 bg-gray-50 xl:bg-gray-800 xl:rounded-t-lg 2xl:rounded-t-xl">
              <div className="flex items-center justify-between xl:justify-center">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="p-1.5 sm:p-2 bg-blue-100 xl:bg-blue-900/50 rounded-md sm:rounded-lg">
                    <Grid3X3 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 xl:text-blue-400" />
                  </div>
                  <div className="xl:hidden 2xl:block">
                    <h3 className="text-sm sm:text-base font-bold text-gray-900 xl:text-white">Categorías</h3>
                    <p className="text-xs text-gray-500 xl:text-gray-400">Mesa {mesa?.numero}</p>
                  </div>
                </div>
                
                {/* BOTÓN CERRAR CATEGORÍAS */}
                <button
                  onClick={cerrarSidebar}
                  className="xl:hidden p-1 hover:bg-gray-200 xl:hover:bg-gray-700 rounded-lg transition-colors"
                  type="button"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 xl:text-gray-400" />
                </button>
              </div>
            </div>

            {/* Lista de Categorías Responsive */}
            <nav className="flex-1 overflow-y-auto p-2 sm:p-3 space-y-1 sm:space-y-2 max-h-[calc(100vh-100px)] sm:max-h-[calc(100vh-120px)] xl:max-h-none scrollbar-thin scrollbar-thumb-gray-300 xl:scrollbar-thumb-gray-600 scrollbar-track-transparent">
              {categorias.map((categoria) => (
                <button
                  key={categoria.id}
                  type="button"
                  onClick={() => {
                    handleClickCategoria(categoria.id);
                    // Cerrar sidebar en móvil al seleccionar categoría
                    if (window.innerWidth < 1280) {
                      setShowSidebar(false);
                    }
                  }}
                  className={`
                    relative w-full flex items-center gap-2 sm:gap-3 px-2 sm:px-3 py-2 sm:py-3 rounded-md sm:rounded-lg border transition-all duration-200 text-left
                    ${categoriaActual?.id === categoria.id
                      ? "bg-amber-500/90 xl:bg-amber-600 border-amber-600 shadow-md sm:shadow-lg ring-1 sm:ring-2 ring-amber-400/40"
                      : "bg-white xl:bg-gray-800 border-gray-200 xl:border-gray-600 hover:bg-amber-100 xl:hover:bg-gray-700 hover:border-amber-400"
                    }
                  `}
                >
                  {categoriaActual?.id === categoria.id && (
                    <span className="absolute left-0 top-1 bottom-1 w-0.5 sm:w-1 bg-amber-700 rounded-r-full" />
                  )}

                  <div className={`w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded transition-colors
                    ${categoriaActual?.id === categoria.id ? "bg-white/20" : "bg-gray-100 xl:bg-gray-700"}
                  `}>
                    <img src={categoria.icono} alt={categoria.nombre} className="w-3 h-3 sm:w-5 sm:h-5 object-contain" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold truncate text-xs sm:text-sm
                      ${categoriaActual?.id === categoria.id ? "text-white" : "text-gray-800 xl:text-gray-200"}
                    `}>
                      {categoria.nombre}
                    </p>
                  </div>

                  {categoriaActual?.id === categoria.id && (
                    <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  )}
                </button>
              ))}
            </nav>

            {/* Footer con botón cancelar - Solo Desktop */}
            <div className="hidden xl:block p-3 sm:p-4 border-t border-gray-700 bg-gray-800 xl:rounded-b-lg 2xl:rounded-b-xl">
              <button
                onClick={cerrarMesa}
                className="w-full flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-md sm:rounded-lg bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold transition-all duration-200 text-xs sm:text-sm"
              >
                <LogOut className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>Cancelar Orden</span>
              </button>
            </div>
          </div>

          {/* ÁREA PRINCIPAL DE PRODUCTOS - ULTRA RESPONSIVE */}
          <div className="xl:col-span-7 2xl:col-span-7 pt-12 sm:pt-14 md:pt-16 xl:pt-0 overflow-hidden">
            <div className="bg-white rounded-none xl:rounded-lg 2xl:rounded-xl shadow-none xl:shadow-lg border-0 xl:border border-gray-200 h-full flex flex-col">
              
              {/* Header Productos Responsive */}
              <div className="p-3 sm:p-4 xl:p-4 2xl:p-6 border-b border-gray-200 bg-gradient-to-r from-orange-50 to-red-50">
                <div className="flex flex-col gap-3 sm:gap-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="p-1.5 sm:p-2 bg-orange-100 rounded-md sm:rounded-lg">
                      <ChefHat className="w-4 h-4 sm:w-5 sm:h-5 xl:w-6 xl:h-6 text-orange-600" />
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg xl:text-xl 2xl:text-2xl font-bold text-gray-900">
                        {categoriaActual?.nombre || 'Selecciona una categoría'}
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-600">
                        {productos.length} productos disponibles
                      </p>
                    </div>
                  </div>

                  {/* Buscador Responsive */}
                  <div className="relative">
                    <Search className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Buscar productos..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-1.5 sm:py-2 border border-gray-300 rounded-md sm:rounded-lg text-xs sm:text-sm focus:ring-1 sm:focus:ring-2 focus:ring-orange-300 focus:border-orange-400"
                    />
                  </div>
                </div>
              </div>

              {/* Grid de Productos Ultra Responsive */}
              <div className="flex-1 overflow-y-auto p-2 sm:p-3 md:p-4 xl:p-4 2xl:p-6">
                {productosLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="animate-spin w-6 h-6 sm:w-8 sm:h-8 border-2 sm:border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto mb-2 sm:mb-4"></div>
                      <p className="text-gray-500 text-sm sm:text-base">Cargando productos...</p>
                    </div>
                  </div>
                ) : productos.length === 0 ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <ChefHat className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-3 sm:mb-4" />
                      <p className="text-gray-500 text-base sm:text-lg">No hay productos disponibles</p>
                      <p className="text-gray-400 text-sm">Selecciona otra categoría</p>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-2 sm:gap-3 md:gap-4 grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-2 2xl:grid-cols-3 3xl:grid-cols-4">
                    {productos.map((producto) => (
                      <div
                        key={producto.id}
                        className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group"
                      >
                        <Producto producto={producto} botonAgregar={true} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* PANEL RESUMEN DESKTOP - RESPONSIVE ESTILO PEDIDOMESERO */}
          <div className="hidden xl:block xl:col-span-3 2xl:col-span-3">
            <div className="bg-white rounded-lg 2xl:rounded-xl shadow-lg border border-gray-200 h-full flex flex-col">
              
              {/* Header Resumen Responsive */}
              <div className="p-3 xl:p-4 border-b border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg 2xl:rounded-t-xl">
                <div className="flex items-center gap-2 xl:gap-3">
                  <div className="p-1.5 xl:p-2 bg-green-100 rounded-lg">
                    <ShoppingCart className="w-4 h-4 xl:w-5 xl:h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-base xl:text-lg font-bold text-gray-900">Pedido Actual</h3>
                    <p className="text-xs text-gray-600">{pedido.length} productos</p>
                  </div>
                </div>
              </div>

              {/* Lista de Pedidos Responsive */}
              <div className="flex-1 overflow-y-auto p-3 xl:p-4 space-y-2 xl:space-y-3 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
                {pedido.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-6 xl:py-8">
                    <ShoppingCart className="w-10 h-10 xl:w-12 xl:h-12 text-gray-300 mb-2 xl:mb-3" />
                    <p className="text-gray-400 text-xs xl:text-sm">Tu pedido está vacío</p>
                    <p className="text-gray-400 text-xs">Agrega productos del menú</p>
                  </div>
                ) : (
                  pedido.map((producto) => (
                    <div key={producto.id} className="bg-gray-50 rounded-lg p-2 xl:p-3 border border-gray-100">
                      <div className="flex items-center gap-2 xl:gap-3">
                        <img
                          src={producto.imagen}
                          alt={producto.nombre}
                          className="w-10 h-10 xl:w-12 xl:h-12 object-cover rounded-md xl:rounded-lg"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-xs xl:text-sm text-gray-800 truncate">
                            {producto.nombre}
                          </h4>
                          <p className="text-xs text-gray-600">
                            {formatearDinero(producto.precio)}
                          </p>
                          {producto.observacion && (
                            <p className="text-xs text-orange-600 italic truncate">
                              {producto.observacion}
                            </p>
                          )}
                        </div>

                        {/* CONTROLES DE CANTIDAD */}
                        <div className="flex items-center gap-1 xl:gap-2">
                          <button
                            type="button"
                            onClick={() => manejarCantidad(producto.id, producto.cantidad - 1)}
                            className="p-0.5 xl:p-1 hover:bg-red-100 rounded transition-colors"
                          >
                            <Minus className="w-3 h-3 text-red-600" />
                          </button>
                          <span className="text-xs xl:text-sm font-semibold w-4 xl:w-6 text-center">
                            {producto.cantidad}
                          </span>
                          <button
                            type="button"
                            onClick={() => manejarCantidad(producto.id, producto.cantidad + 1)}
                            className="p-0.5 xl:p-1 hover:bg-green-100 rounded transition-colors"
                          >
                            <Plus className="w-3 h-3 text-green-600" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleEliminarProductoPedido(producto.id)}
                          className="p-0.5 xl:p-1 hover:bg-red-100 rounded transition-colors"
                        >
                          <Trash2 className="w-3 h-3 xl:w-4 xl:h-4 text-red-500" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer con Total y Botón Responsive */}
              {pedido.length > 0 && (
                <div className="p-3 xl:p-4 border-t border-gray-200 bg-gray-50 rounded-b-lg 2xl:rounded-b-xl">
                  <div className="mb-3 xl:mb-4">
                    <div className="flex justify-between items-center mb-1 xl:mb-2">
                      <span className="text-xs xl:text-sm text-gray-600">Subtotal:</span>
                      <span className="text-xs xl:text-sm font-semibold">{formatearDinero(total)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm xl:text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-orange-500">{formatearDinero(total)}</span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <button
                      type="submit"
                      disabled={comprobarPedido()}
                      className={`w-full py-2 xl:py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-1 xl:gap-2 text-xs xl:text-sm
                        ${comprobarPedido()
                          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                          : "bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white shadow-md hover:shadow-lg active:scale-[0.98]"
                        }`}
                    >
                      <Check className="w-3 h-3 xl:w-4 xl:h-4" />
                      Confirmar Pedido
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* PANEL RESUMEN MÓVIL - RESPONSIVE ESTILO PEDIDOMESERO */}
          <div className={`
            xl:hidden fixed right-0 top-0 z-50
            w-full sm:w-80 md:w-96 h-full bg-white shadow-xl
            transform transition-transform duration-300
            ${showResumen ? 'translate-x-0' : 'translate-x-full'}
          `}>
            <div className="h-full flex flex-col">
              <div className="p-3 sm:p-4 border-b border-gray-200 bg-green-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="p-1.5 sm:p-2 bg-green-100 rounded-lg">
                      <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900">Pedido Actual</h3>
                      <p className="text-xs sm:text-sm text-gray-600">{pedido.length} productos</p>
                    </div>
                  </div>
                  
                  {/* BOTÓN CERRAR RESUMEN */}
                  <button
                    onClick={cerrarResumen}
                    className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    type="button"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              {/* Contenido Resumen Móvil */}
              <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2 sm:space-y-3">
                {pedido.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-8">
                    <ShoppingCart className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mb-3 sm:mb-4" />
                    <p className="text-gray-400 text-sm sm:text-base">Tu pedido está vacío</p>
                    <p className="text-gray-400 text-xs sm:text-sm">Agrega productos del menú</p>
                  </div>
                ) : (
                  pedido.map((producto) => (
                    <div key={producto.id} className="bg-gray-50 rounded-lg p-3 sm:p-4 border border-gray-100">
                      <div className="flex items-center gap-3">
                        <img
                          src={producto.imagen}
                          alt={producto.nombre}
                          className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-lg"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm sm:text-base text-gray-800 truncate">
                            {producto.nombre}
                          </h4>
                          <p className="text-xs sm:text-sm text-gray-600">
                            {formatearDinero(producto.precio)}
                          </p>
                          {producto.observacion && (
                            <p className="text-xs text-orange-600 italic">
                              {producto.observacion}
                            </p>
                          )}
                        </div>

                        {/* CONTROLES DE CANTIDAD MÓVIL */}
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => manejarCantidad(producto.id, producto.cantidad - 1)}
                            className="p-1 sm:p-1.5 hover:bg-red-100 rounded transition-colors"
                          >
                            <Minus className="w-3 h-3 sm:w-4 sm:h-4 text-red-600" />
                          </button>
                          <span className="text-sm sm:text-base font-semibold w-6 sm:w-8 text-center">
                            {producto.cantidad}
                          </span>
                          <button
                            type="button"
                            onClick={() => manejarCantidad(producto.id, producto.cantidad + 1)}
                            className="p-1 sm:p-1.5 hover:bg-green-100 rounded transition-colors"
                          >
                            <Plus className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleEliminarProductoPedido(producto.id)}
                          className="p-1 sm:p-1.5 hover:bg-red-100 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
     
              {/* Footer Móvil */}
              {pedido.length > 0 && (
                <div className="p-3 sm:p-4 border-t border-gray-200 bg-gray-50">
                  <div className="mb-3 sm:mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Subtotal:</span>
                      <span className="font-semibold">{formatearDinero(total)}</span>
                    </div>
                    <div className="flex justify-between items-center text-base sm:text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-orange-500">{formatearDinero(total)}</span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <button
                      type="submit"
                      disabled={comprobarPedido()}
                      className={`w-full py-3 sm:py-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base
                        ${comprobarPedido()
                          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                          : "bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white shadow-md hover:shadow-lg active:scale-[0.98]"
                        }`}
                    >
                      <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                      Confirmar Pedido
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* OVERLAYS */}
        {(showSidebar || showResumen) && (
          <div 
            className="xl:hidden fixed inset-0 bg-black/40 z-40"
            onClick={() => {
              setShowSidebar(false);
              setShowResumen(false);
            }}
          />
        )}
      </div>

      {/* Modal producto */}
      <Modal isOpen={modal} style={customStyles}>
        <ModalProducto />
      </Modal>

      <ToastContainer 
        position="bottom-right" 
        theme="colored"
        toastClassName="!rounded-xl !shadow-2xl"
        progressClassName="!bg-gradient-to-r !from-indigo-500 !to-purple-500"
      />

      {/* 🎨 ESTILOS PERSONALIZADOS */}
      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #6366f1, #8b5cf6);
          border-radius: 2px;
        }
        
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
      `}</style>
    </>
  );
}