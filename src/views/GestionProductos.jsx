import { useState, createRef } from "react";
import useQuiosco from "../hooks/useQuiosco";
import { useProduct } from "../hooks/useProduct";
import Producto from "../components/Producto";
import Alerta from "../components/Alerta";
import Swal from "sweetalert2";

export default function GestionProductos() {
  const {
    // Estados
    search,
    currentPage,
    totalRecords,
    totalPages,
    perPage,

    // Datos
    productos,

    // Estados de carga
    isLoading,
    error,

    // Funciones
    setSearch,
    handlePageChange,
    getPageNumbers,
    clearSearch,
    mutate,
    registroCategoria,
    registroProducto,
    actualizarProducto,
    eliminarProducto,
    // Flags
    hasResults,
    hasSearch,
    isEmpty,
  } = useProduct();

  const { categorias, obtenerCategorias } = useQuiosco();

  // Estados para los modales
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Estados para formularios
  const [formData, setFormData] = useState({
    nombre: "",
    precio: "",
    categoria_id: "",
    imagen: null,
  });
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);

  // Refs para el formulario de categoría
  const nombreCategoriaRef = createRef();
  const iconoCategoriaRef = createRef();
  const [erroresCategoria, setErroresCategoria] = useState([]);
  const [cargandoCategoria, setCargandoCategoria] = useState(false);

  // Función para abrir modal de crear producto
  const handleCreateProduct = () => {
    setEditingProduct(null);
    setFormData({
      nombre: "",
      precio: "",
      categoria_id: "",
      imagen: null,
    });
    setErrores({});
    setShowProductModal(true);
  };

  // Función para abrir modal de crear categoría
  const handleCreateCategory = () => {
    setErroresCategoria([]);
    setShowCategoryModal(true);
  };

  // Función para abrir modal de editar
  const handleEditProduct = (producto) => {
    setEditingProduct(producto);
    setFormData({
      nombre: producto.nombre,
      precio: producto.precio,
      categoria_id: producto.categoria_id,
      imagen: null,
    });
    setErrores({});
    setShowProductModal(true);
  };

  // Función para cerrar modal de producto
  const closeProductModal = () => {
    setShowProductModal(false);
    setEditingProduct(null);
    setFormData({
      nombre: "",
      precio: "",
      categoria_id: "",
      imagen: null,
    });
    setErrores({});
  };

  // Función para cerrar modal de categoría
  const closeCategoryModal = () => {
    setShowCategoryModal(false);
    setErroresCategoria([]);
    if (nombreCategoriaRef.current) nombreCategoriaRef.current.value = "";
    if (iconoCategoriaRef.current) iconoCategoriaRef.current.value = null;
  };

  // Manejar cambios en el formulario de producto
  const handleInputChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "imagen") {
      setFormData((prev) => ({
        ...prev,
        imagen: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Enviar formulario de producto
  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    setCargando(true);

    const fd = new FormData();
    fd.append("nombre", formData.nombre);
    fd.append("precio", formData.precio);
    fd.append("categoria_id", formData.categoria_id);

    if (formData.imagen) {
      fd.append("imagen", formData.imagen);
    }

    try {
      if (editingProduct) {
        await actualizarProducto(editingProduct.id, fd, setErrores);
      } else {
        await registroProducto(fd, setErrores);
      }

      await mutate();
      closeProductModal();
    } finally {
      setCargando(false);
    }
  };

  // Enviar formulario de categoría
  const handleSubmitCategory = async (e) => {
    e.preventDefault();
    setCargandoCategoria(true);

    const fd = new FormData();
    fd.append("nombre", nombreCategoriaRef.current.value);
    fd.append("icono", iconoCategoriaRef.current.files[0]);

    try {
      await registroCategoria(fd, setErroresCategoria);
      await obtenerCategorias();
      closeCategoryModal();
    } finally {
      setCargandoCategoria(false);
    }
  };

  // Eliminar producto
  const handleDeleteProduct = async (productoId) => {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "No podrás deshacer esta acción",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await eliminarProducto(productoId);
        await mutate();
      }
    });
  };

  // Estados de carga
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="flex justify-between items-center">
              <div className="h-10 bg-gray-200 rounded-lg w-1/3"></div>
              <div className="h-10 bg-gray-200 rounded-lg w-32"></div>
            </div>
            <div className="h-12 bg-gray-200 rounded-lg w-full"></div>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
                >
                  <div className="h-48 bg-gray-200 rounded-lg"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-10 bg-gray-200 rounded-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center text-center p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
          <div className="bg-red-100 rounded-full p-4 mx-auto mb-4 w-16 h-16 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Error al cargar los datos
          </h2>
          <p className="text-gray-600 mb-6">
            Verifica tu conexión o intenta nuevamente.
          </p>
          <button
            onClick={() => mutate()}
            className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 
                     transition duration-200 font-semibold"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-3">
                Gestión de Productos
              </h1>
              <p className="text-lg text-gray-600">
                Administra el catálogo completo de productos y categorías
              </p>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-3">
              <button
                onClick={handleCreateCategory}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 
                         transition duration-200 font-semibold flex items-center gap-2 
                         focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                  />
                </svg>
                Nueva Categoría
              </button>

              <button
                onClick={handleCreateProduct}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 
                         transition duration-200 font-semibold flex items-center gap-2 
                         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                Nuevo Producto
              </button>
            </div>
          </div>
        </div>

        {/* Barra de búsqueda */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg
                  className="h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Buscar productos por nombre..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                         transition duration-200 bg-gray-50 hover:bg-white
                         placeholder-gray-400 text-gray-900"
              />
            </div>

            {hasSearch && (
              <div className="flex items-center gap-2 px-3 py-2 bg-indigo-50 rounded-lg">
                <span className="text-sm text-indigo-700 font-medium">
                  Buscando: {search}
                </span>
                <button
                  onClick={clearSearch}
                  className="text-indigo-500 hover:text-indigo-700"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {/* Estadísticas */}
          <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
            <span>
              {totalRecords} producto{totalRecords !== 1 ? "s" : ""} encontrado
              {totalRecords !== 1 ? "s" : ""}
            </span>
            <span className="text-gray-500">
              {categorias?.length || 0} categoría
              {(categorias?.length || 0) !== 1 ? "s" : ""} disponible
              {(categorias?.length || 0) !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {/* Contenido principal */}
        {isEmpty ? (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12 text-center">
            <div className="bg-gray-100 rounded-full p-6 mx-auto mb-4 w-20 h-20 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {hasSearch
                ? "No se encontraron resultados"
                : "No hay productos disponibles"}
            </h3>
            <p className="text-gray-600 mb-4">
              {hasSearch
                ? `No hay productos que coincidan con "${search}"`
                : "Comienza creando tu primer producto"}
            </p>
            {hasSearch ? (
              <button
                onClick={clearSearch}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 
                         transition duration-200 font-medium"
              >
                Limpiar búsqueda
              </button>
            ) : (
              <div className="flex gap-3 justify-center">
                <button
                  onClick={handleCreateCategory}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 
                           transition duration-200 font-medium"
                >
                  Crear primera categoría
                </button>
                <button
                  onClick={handleCreateProduct}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 
                           transition duration-200 font-medium"
                >
                  Crear primer producto
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
         {/* Grid de productos */}
<div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 mb-8">
  {productos.map((producto) => (
    <div key={producto.id} className="relative group">
      <Producto
        producto={producto}
        botonDisponible={true}
        mutate={mutate}
      />
  
      {/* ✅ Botones de acción - solo visibles en hover */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 flex gap-1">
        <button
          onClick={() => handleEditProduct(producto)}
          className="p-1.5 bg-yellow-500/95 text-white rounded-md hover:bg-yellow-600 
                   transition-all duration-200 shadow-lg backdrop-blur-sm
                   border border-white/20 hover:scale-105"
          title="Editar producto"
        >
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </button>

        <button
          onClick={() => handleDeleteProduct(producto.id)}
          className="p-1.5 bg-red-500/95 text-white rounded-md hover:bg-red-600 
                   transition-all duration-200 shadow-lg backdrop-blur-sm
                   border border-white/20 hover:scale-105"
          title="Eliminar producto"
        >
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  ))}
</div>

            {/* Paginación */}
            {totalPages > 1 && (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-sm text-gray-600 order-2 sm:order-1">
                    Mostrando{" "}
                    <span className="font-semibold text-gray-900">
                      {(currentPage - 1) * perPage + 1} -{" "}
                      {Math.min(currentPage * perPage, totalRecords)}
                    </span>{" "}
                    de{" "}
                    <span className="font-semibold text-gray-900">
                      {totalRecords}
                    </span>{" "}
                    productos
                  </div>

                  <div className="flex items-center gap-2 order-1 sm:order-2">
                    <button
                      onClick={() =>
                        handlePageChange(Math.max(currentPage - 1, 1))
                      }
                      disabled={currentPage === 1}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg 
                               disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed
                               hover:bg-gray-200 transition duration-200 font-medium"
                    >
                      Anterior
                    </button>

                    <div className="flex gap-1">
                      {getPageNumbers().map((page) => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`px-4 py-2 rounded-lg font-medium transition duration-200 ${
                            currentPage === page
                              ? "bg-indigo-600 text-white shadow-lg"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          {page}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() =>
                        handlePageChange(Math.min(currentPage + 1, totalPages))
                      }
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg 
                               disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed
                               hover:bg-gray-200 transition duration-200 font-medium"
                    >
                      Siguiente
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal para crear/editar producto */}
      {showProductModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header del modal */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingProduct ? "Editar Producto" : "Nuevo Producto"}
                </h2>
                <button
                  onClick={closeProductModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Formulario de producto */}
              <form onSubmit={handleSubmitProduct} className="space-y-4">
                {/* Errores */}
                {Object.keys(errores).length > 0 && (
                  <div className="space-y-2">
                    {Object.values(errores).map((error, i) => (
                      <Alerta key={i}>{error}</Alerta>
                    ))}
                  </div>
                )}

                {/* Nombre */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre del Producto
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    placeholder="Ej: Hamburguesa Clásica"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                             transition duration-200"
                    required
                  />
                </div>

                {/* Precio */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Precio
                  </label>
                  <input
                    type="number"
                    name="precio"
                    value={formData.precio}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                             transition duration-200"
                    required
                  />
                </div>

                {/* Categoría */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Categoría
                  </label>
                  <select
                    name="categoria_id"
                    value={formData.categoria_id}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                             transition duration-200"
                    required
                  >
                    <option value="">Selecciona una categoría</option>
                    {categorias?.map((categoria) => (
                      <option key={categoria.id} value={categoria.id}>
                        {categoria.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Imagen */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Imagen del Producto
                  </label>
                  <input
                    type="file"
                    name="imagen"
                    onChange={handleInputChange}
                    accept="image/*"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                             transition duration-200"
                    {...(!editingProduct && { required: true })}
                  />
                  {editingProduct && (
                    <p className="text-sm text-gray-500 mt-1">
                      Deja vacío para mantener la imagen actual
                    </p>
                  )}
                </div>

                {/* Botones */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={closeProductModal}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg 
                             hover:bg-gray-50 transition duration-200 font-medium"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={cargando}
                    className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-lg 
                             hover:bg-indigo-700 disabled:bg-indigo-400 
                             transition duration-200 font-medium flex items-center justify-center"
                  >
                    {cargando ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        {editingProduct ? "Actualizando..." : "Guardando..."}
                      </>
                    ) : editingProduct ? (
                      "Actualizar"
                    ) : (
                      "Guardar"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal para crear categoría */}
      {showCategoryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header del modal */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="bg-green-100 rounded-full p-3 mr-4">
                    <svg
                      className="w-6 h-6 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Nueva Categoría
                    </h2>
                    <p className="text-gray-600">
                      Añade una nueva categoría de productos
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeCategoryModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Formulario de categoría */}
              <form
                onSubmit={handleSubmitCategory}
                noValidate
                className="space-y-6"
              >
                {/* Error Messages */}
                {erroresCategoria?.length > 0 && (
                  <div className="space-y-2">
                    {erroresCategoria.map((error, i) => (
                      <Alerta key={i}>{error}</Alerta>
                    ))}
                  </div>
                )}

                {/* Nombre de la categoría */}
                <div>
                  <label
                    className="block text-sm font-semibold text-gray-700 mb-2"
                    htmlFor="nombre"
                  >
                    Nombre de la Categoría
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      ref={nombreCategoriaRef}
                      placeholder="Ej: Bebidas, Comidas, Postres..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                               focus:ring-2 focus:ring-green-500 focus:border-green-500 
                               transition duration-200 bg-gray-50 hover:bg-white
                               placeholder-gray-400"
                    />

                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <svg
                        className="h-5 w-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Icono de la categoría */}
                <div>
                  <label
                    className="block text-sm font-semibold text-gray-700 mb-2"
                    htmlFor="icono"
                  >
                    Icono de la Categoría
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      id="icono"
                      name="icono"
                      accept="image/*"
                      ref={iconoCategoriaRef}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                               focus:ring-2 focus:ring-green-500 focus:border-green-500 
                               transition duration-200 bg-gray-50 hover:bg-white
                               file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0
                               file:text-sm file:font-semibold file:bg-green-50 file:text-green-700
                               hover:file:bg-green-100 file:cursor-pointer"
                      required
                    />
                  </div>
                  <p className="mt-1 text-sm text-gray-500">
                    Sube un icono representativo para la categoría (PNG, JPG,
                    SVG)
                  </p>
                </div>

                {/* Botones */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={closeCategoryModal}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg 
                             hover:bg-gray-50 transition duration-200 font-medium"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={cargandoCategoria}
                    className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg 
                             hover:bg-green-700 disabled:bg-green-400 
                             transition duration-200 font-medium flex items-center justify-center"
                  >
                    {cargandoCategoria ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Guardando...
                      </>
                    ) : (
                      <>
                        <svg
                          className="w-5 h-5 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        Guardar Categoría
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
