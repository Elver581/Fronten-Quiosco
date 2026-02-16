import { usePedidoMesero } from "../hooks/usePedidoMesero";
import useQuiosco from "../hooks/useQuiosco";
import useSWR from "swr";
import clienteAxios from "../config/axios";
import { formatearDinero } from "../helpers";
import { useEffect, useState } from "react";
import { 
  Menu, 
  X, 
  ShoppingCart, 
  Grid3X3, 
  ChefHat, 
  Plus,
  Minus,
  Trash2,
  Star,

  Check,
  Search
} from "lucide-react";
import ModalProducto from "./ModalProducto";
import { useMesas } from "../hooks/useMesas";
import Select from "react-select";

import Swal from "sweetalert2";
import useCreatePedidoFacturas from "../hooks/useCreatPedidoFacturas";
import { set } from "react-hook-form";


export default function PedidosMesero() {
  const { enviarPedidoMesero } = usePedidoMesero();
const [showDomicilioModal, setShowDomicilioModal] = useState(false);

   const { mesas, loading } = useMesas();
//  console.log(mesas);
  const {
    modal,
    categorias,
    categoriaActual,
    handleClickCategoria,
    pedido,
    total,
    handleClicModal,
    handleSetProducto,
    handleEditarCantidad,
    handleEliminarProductoPedido,
    limpiarPedido,
    obtenerCategorias
    

  } = useQuiosco();


  const {
    formData,
    setFormData,
    loading:loadingFactura,
    errors,
    createPedidoFactura,
    UpdatePedidoFactura
    
  } = useCreatePedidoFacturas();

  const [showSidebar, setShowSidebar] = useState(false);
  const [showResumen, setShowResumen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [mesaSeleccionada, setMesaSeleccionada] = useState(null);
  const [origenSeleccionado, setOrigenSeleccionado] = useState(null);
const [pedidoFacturaDraftId, setPedidoFacturaDraftId] = useState(null);

  // Fetch productos
  const token = localStorage.getItem("AUTH_TOKEN");
  const fetcher = () =>
    clienteAxios("/api/productos-todos-mesero", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((data) => data.data);

  const { data, error, isLoading } = useSWR("/api/productos-todos-mesero", fetcher, {
    refreshInterval: 1000,
  });

  // Filtrar productos
  const productos = data?.data?.filter(
    (producto) => 
      producto.categoria_id === categoriaActual?.id &&
      producto.disponible === 1 &&
      producto.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const comprobarPedido = () => pedido.length === 0;
const handleSubmit = async (e) => {
  e.preventDefault();

  if (origenSeleccionado?.value === "DOMICILIO" && !pedidoFacturaDraftId) {
    Swal.fire({
      icon: "warning",
      title: "Faltan datos de domicilio",
      text: "Debes ingresar los datos del domicilio primero",
    });
    return;
  }

  const payload = {
    origen: origenSeleccionado?.value,
    mesa_id: mesaSeleccionada?.value,
    total,
    productos: pedido.map((item) => ({
      id: item.id,
      cantidad: item.cantidad,
      observacion: item.observacion || "",
    })),
  };

  const response = await enviarPedidoMesero(payload);
  //console.log("Respuesta del servidor:", response);
  const pedidoId= response.pedido_id;

  // 🔗 ENLAZAR FACTURA CON PEDIDO
  if (origenSeleccionado?.value === "DOMICILIO") {
if (origenSeleccionado?.value === "DOMICILIO") {
  const res =await UpdatePedidoFactura(pedidoId, {
    documento: formData.documento,
    nombre: formData.nombre,
    email: formData.email,
    telefono: formData.telefono,
    direccion: formData.direccion,
  });
  //  ABRIR TICKET EN NUEVA PESTAÑA
  //console.log("Respuesta al actualizar factura:", res);
if (res.data.ticket_url) {
  window.open(res.data.ticket_url, "_blank");

}
//Limpiar el formulario
setFormData({
  documento: "",
  nombre: "",
  email: "",
  telefono: "",
  direccion: "",
});

}
  }
  

  Swal.fire({
    icon: "success",
    title: "Operacion Exitosa",
     
    text: response.message,
  });
  limpiarPedido();
};



  // FUNCIÓN PARA MANEJAR CANTIDADES (SI NO EXISTE EN EL HOOK)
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
    obtenerCategorias('AUTH_TOKEN');
}, []);


useEffect(() => {
  if (origenSeleccionado?.value === "DOMICILIO") {
    setMesaSeleccionada(null);
    setShowDomicilioModal(true);
  }
}, [origenSeleccionado]);

const esDomicilio = origenSeleccionado?.value === "DOMICILIO";

  const opcionesMesas = mesas?.map((mesa) => ({
  value: mesa.id,
  label: `Mesa ${mesa.numero} - ${mesa.nombre}`,
}));

//console.log("categorias", categorias);
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      
      {/* HEADER MÓVIL RESPONSIVE */}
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
            <span className="text-sm sm:text-base font-bold text-gray-900">Panel Mesero</span>
          </div>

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
        </div>
      </div>

      {/* LAYOUT PRINCIPAL ULTRA RESPONSIVE */}
      <div className="xl:grid xl:grid-cols-12 xl:gap-3 2xl:gap-4 xl:p-3 2xl:p-4 xl:h-screen">
        
        {/* SIDEBAR CATEGORÍAS - RESPONSIVE */}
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
                  <p className="text-xs text-gray-500 xl:text-gray-400">Selecciona una categoría</p>
                </div>
              </div>
              
              {/* BOTÓN CERRAR CATEGORÍAS ARREGLADO */}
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
              {isLoading ? (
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
                      {/* Imagen Responsive */}
                      <div className="relative overflow-hidden rounded-t-lg sm:rounded-t-xl">
                        <img
                          src={producto.imagen}
                          alt={producto.nombre}
                          className="w-full h-24 xs:h-32 sm:h-40 md:h-44 xl:h-36 2xl:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-1 sm:top-2 right-1 sm:right-2">
                          <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
                        </div>
                      </div>

                      {/* Contenido Responsive */}
                      <div className="flex flex-col flex-1 justify-between p-2 sm:p-3 md:p-4">
                        <div>
                          <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-800 line-clamp-2 mb-1 sm:mb-2">
                            {producto.nombre}
                          </h3>
                          <p className="text-orange-600 font-bold text-sm sm:text-base md:text-lg xl:text-xl">
                            {formatearDinero(producto.precio)}
                          </p>
                        </div>

                        <button
                          type="button"
                          className="mt-2 sm:mt-3 md:mt-4 w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs sm:text-sm py-1.5 sm:py-2 md:py-2.5 px-2 sm:px-3 md:px-4 rounded-md sm:rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-1 sm:gap-2 group"
                          onClick={() => {
                            handleClicModal();
                            handleSetProducto(producto);
                          }}
                        >
                          <Plus className="w-3 h-3 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" />
                          <span className="hidden sm:inline">Agregar</span>
                          <span className="sm:hidden">+</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* PANEL RESUMEN DESKTOP - RESPONSIVE */}
        <div className="hidden xl:block xl:col-span-3 2xl:col-span-3">
          <div className="bg-white rounded-lg 2xl:rounded-xl shadow-lg border border-gray-200 h-full flex flex-col">
            
            {/* Header Resumen Responsive */}
            <div className="p-3 xl:p-4 border-b border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg 2xl:rounded-t-xl">
              <div className="flex items-center gap-2 xl:gap-3">
                <div className="p-1.5 xl:p-2 bg-green-100 rounded-lg">
                  <ShoppingCart className="w-4 h-4 xl:w-5 xl:h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="text-base xl:text-lg font-bold text-gray-900">Mi Pedido</h3>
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

                      {/* CONTROLES DE CANTIDAD ARREGLADOS */}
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
               {/* Selección de Origen */}
               <div className="mt-4">
                 <h4 className="font-semibold text-gray-800">Selecciona un Origen</h4>
                 <Select
                   options={[
                  
                     { value: 'MESERO', label: 'Mesero' },
                     { value: 'DOMICILIO', label: 'Domicilio' },
                   ]}
                   isLoading={loading}
                   onChange={(opcion) => {
                     console.log(opcion);
                     setOrigenSeleccionado(opcion);
                   }}
                   placeholder="Selecciona un origen"
                   className="mt-2"
                 />
               </div>

                    {/* Selección de Mesa */}
            <div className="mt-4">
              <h4 className="font-semibold text-gray-800">Selecciona una Mesa</h4>
              <Select
                options={opcionesMesas}
                isDisabled={esDomicilio}
                isLoading={loading}
                onChange={(opcion) => {
                  console.log(opcion);
                  setMesaSeleccionada(opcion);
                }}
                placeholder="Selecciona una mesa"
                className="mt-2"
              />
            </div>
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
                    <span className="text-green-600">{formatearDinero(total)}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <button
                    type="submit"
                    disabled={comprobarPedido()}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-300 disabled:to-gray-400 text-white py-2 xl:py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-1 xl:gap-2 text-xs xl:text-sm"
                  >
                    <Check className="w-3 h-3 xl:w-4 xl:h-4" />
                    Confirmar Pedido
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* PANEL RESUMEN MÓVIL - RESPONSIVE */}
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
                    <h3 className="text-base sm:text-lg font-bold text-gray-900">Mi Pedido</h3>
                    <p className="text-xs sm:text-sm text-gray-600">{pedido.length} productos</p>
                  </div>
                </div>
                
                {/* BOTÓN CERRAR RESUMEN ARREGLADO */}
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

                      {/* CONTROLES DE CANTIDAD MÓVIL ARREGLADOS */}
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
             {/*Origen si MESERO, Domicilio si no*/}
            <div className="mt-4">
              <h4 className="font-semibold text-gray-800">Tipo de Pedido</h4>
              <div className="mt-2 flex flex-col gap-2">
                <label className="inline-flex items-center">Selecciona un Origen</label>
                <Select
                  options={[
                  
                    { value: 'MESERO', label: 'Mesero' },
                    { value: 'DOMICILIO', label: 'Domicilio' },
                  ]}
                  isLoading={loading}

                  onChange={(opcion) => {
                    console.log(opcion);
                    setOrigenSeleccionado(opcion);
                  }}
                  placeholder="Selecciona un origen"
                  className="mt-2"
                />
              </div>
            </div>

                       {/* Selección de Mesa */}
            <div className="mt-4">
              <h4 className="font-semibold text-gray-800">Selecciona una Mesa</h4>
              <Select
                options={opcionesMesas}
                isDisabled={esDomicilio}
                isLoading={loading}
                onChange={(opcion) => {
                  console.log(opcion);
                  setMesaSeleccionada(opcion);
                }}
                placeholder="Selecciona una mesa"
                className="mt-2"
              />
            </div>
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
                    <span className="text-green-600">{formatearDinero(total)}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <button
                    type="submit"
                    disabled={comprobarPedido()}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-300 disabled:to-gray-400 text-white py-3 sm:py-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base"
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

      {/* MODAL PRODUCTO */}
      {modal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <ModalProducto variant="mesero" />
        </div>
      )}

{showDomicilioModal && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-xl w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
      
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Datos de Entrega</h3>
            <p className="text-sm text-gray-500">Completa la información del domicilio</p>
          </div>
        </div>
        
        <button
          type="button"
          onClick={() => setShowDomicilioModal(false)}
          className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg p-2 transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Form */}
      <form
        onSubmit={async (e) => {
          e.preventDefault();

          try {
            const response = await createPedidoFactura(formData);
            setPedidoFacturaDraftId(response.data.id);
            setShowDomicilioModal(false);

            Swal.fire({
              icon: "success",
              title: "Datos guardados",
              timer: 1500,
              showConfirmButton: false,
            });
          } catch {
            Swal.fire({
              icon: "error",
              title: "Error",
              text: "Revisa los datos ingresados",
            });
          }
        }}
        className="p-6 space-y-4"
      >
        
        {/* Campos de entrada mejorados */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Documento <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors placeholder-gray-400"
              placeholder="Número de documento"
              value={formData.documento}
              onChange={(e) => setFormData({ ...formData, documento: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre completo <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors placeholder-gray-400"
              placeholder="Nombre y apellidos"
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors placeholder-gray-400"
                placeholder="correo@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Teléfono <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors placeholder-gray-400"
                placeholder="300 123 4567"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Dirección completa <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors placeholder-gray-400"
              placeholder="Calle, número, barrio, ciudad"
              value={formData.direccion}
              onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
              required
            />
          </div>
        </div>

        {/* Mensajes de error */}
        {Object.keys(errors).length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.996-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p className="text-sm font-medium text-red-800">
                Por favor corrige los siguientes campos:
              </p>
            </div>
            <ul className="text-sm text-red-700 space-y-1 ml-6">
              {Object.values(errors).map((error, index) => (
                <li key={index} className="list-disc">{error}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Botones de acción */}
        <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
          <button
            type="button"
            onClick={() => setShowDomicilioModal(false)}
            className="px-6 py-3 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
          >
            Cancelar
          </button>

          <button
            type="submit"
            disabled={loadingFactura}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium transition-colors flex items-center gap-2 min-w-[120px] justify-center"
          >
            {loadingFactura ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Guardando...</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>Guardar</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  </div>
)}

    </div>
  );
}