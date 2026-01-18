import { useReportesVentas } from "../hooks/useReporteVentas";
import { Calendar, User, CreditCard, Search, FileText, TrendingUp, Download, Filter } from "lucide-react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

// Reemplaza la sección de paginación actual con esto:
export default function ReportesVentas() {
  const {
    data,
    loading,
    filtros,
    setFiltros,
    usuarios,
    metodosPago,
    page,
    setPage
  } = useReportesVentas();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        
        {/* HEADER PROFESIONAL */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-3 rounded-xl shadow-lg">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-1">Reportes de Ventas</h1>
                <p className="text-gray-600">Analiza el rendimiento de tu negocio con reportes detallados</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors">
                <Download className="w-4 h-4" />
                Exportar
              </button>
            </div>
          </div>
        </div>

        {/* PANEL DE FILTROS MEJORADO */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Filter className="w-5 h-5 text-gray-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Filtros de Búsqueda</h2>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">

              {/* Fecha Desde */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  Fecha Desde
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  value={filtros.desde}
                  onChange={e =>
                    setFiltros(prev => ({ ...prev, desde: e.target.value }))
                  }
                />
              </div>

              {/* Fecha Hasta */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  Fecha Hasta
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  value={filtros.hasta}
                  onChange={e =>
                    setFiltros(prev => ({ ...prev, hasta: e.target.value }))
                  }
                />
              </div>

              {/* Usuario */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <User className="w-4 h-4 text-green-500" />
                  Usuario
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  value={filtros.user_id}
                  onChange={e =>
                    setFiltros(prev => ({ ...prev, user_id: e.target.value }))
                  }
                >
                  <option value="">Todos los usuarios</option>
                  {usuarios.map(u => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Método de pago */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <CreditCard className="w-4 h-4 text-purple-500" />
                  Método de Pago
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                  value={filtros.metodo_pago_id}
                  onChange={e =>
                    setFiltros(prev => ({ ...prev, metodo_pago_id: e.target.value }))
                  }
                >
                  <option value="">Todos los métodos</option>
                  {metodosPago.map(mp => (
                    <option key={mp.id} value={mp.id}>
                      {mp.nombre}
                    </option>
                  ))}
                </select>
              </div>

              {/* Cliente */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Search className="w-4 h-4 text-orange-500" />
                  Cliente
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar cliente..."
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    value={filtros.cliente}
                    onChange={e =>
                      setFiltros(prev => ({ ...prev, cliente: e.target.value }))
                    }
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* LOADING STATE MEJORADO */}
        {loading && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12">
            <div className="text-center">
              <div className="relative inline-block">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Generando Reporte</h3>
              <p className="text-gray-500">Procesando datos de ventas...</p>
            </div>
          </div>
        )}

        {/* RESULTADOS */}
        {data && (
          <>
            {/* TARJETAS DE RESUMEN */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              
              {/* Total General */}
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-medium">Total General</p>
                    <p className="text-3xl font-bold">
                      ${data.total_general.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-white/20 p-3 rounded-lg">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>

              {/* Total Registros */}
              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-medium">Total Pedidos</p>
                    <p className="text-3xl font-bold">
                      {data.total_registros}
                    </p>
                  </div>
                  <div className="bg-white/20 p-3 rounded-lg">
                    <FileText className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>

              {/* Promedio por Pedido */}
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm font-medium">Promedio por Pedido</p>
                    <p className="text-3xl font-bold">
                      ${data.total_registros > 0 ? Math.round(data.total_general / data.total_registros).toLocaleString() : 0}
                    </p>
                  </div>
                  <div className="bg-white/20 p-3 rounded-lg">
                    <CreditCard className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* TABLA MEJORADA */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">
                    Detalle de Ventas ({data.total_registros} registros)
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <FileText className="w-4 h-4" />
                    Resultados de la consulta
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Fecha
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Pedido
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Cliente
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Usuario
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Método Pago
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {data.pedidos.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(p.created_at).toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                            #{p.id}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {p.factura?.nombre ?? "Consumidor Final"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {p.user?.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                            {p.metodo_pago?.nombre}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 text-right">
                          ${p.total.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>



              </div>

              {/* PAGINACIÓN MEJORADA */}
              {data.pagination && data.pagination.total_pages > 1 && (
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    
                    {/* Info de resultados */}
                    <div className="flex-1 flex justify-between sm:hidden">
                      <button
                        onClick={() => setPage(page - 1)}
                        disabled={page === 1}
                        className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Anterior
                      </button>
                      <button
                        onClick={() => setPage(page + 1)}
                        disabled={page === data.pagination.total_pages}
                        className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Siguiente
                      </button>
                    </div>

                    {/* Paginación completa para desktop */}
                    <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm text-gray-700">
                          Mostrando{' '}
                          <span className="font-medium">{((page - 1) * 20) + 1}</span>
                          {' '}a{' '}
                          <span className="font-medium">
                            {Math.min(page * 20, data.pagination.total)}
                          </span>
                          {' '}de{' '}
                          <span className="font-medium">{data.pagination.total}</span>
                          {' '}resultados
                        </p>
                      </div>
                      
                      <div>
                        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                          
                          {/* Botón Anterior */}
                          <button
                            onClick={() => setPage(page - 1)}
                            disabled={page === 1}
                            className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </button>

                          {/* Números de página */}
                          {(() => {
                            const totalPages = data.pagination.total_pages;
                            const currentPage = page;
                            const pages = [];

                            // Siempre mostrar página 1
                            if (currentPage > 3) {
                              pages.push(
                                <button
                                  key={1}
                                  onClick={() => setPage(1)}
                                  className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                                >
                                  1
                                </button>
                              );
                              
                              if (currentPage > 4) {
                                pages.push(
                                  <span key="dots1" className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                                    <MoreHorizontal className="h-5 w-5" />
                                  </span>
                                );
                              }
                            }

                            // Páginas alrededor de la actual
                            const start = Math.max(1, currentPage - 2);
                            const end = Math.min(totalPages, currentPage + 2);

                            for (let i = start; i <= end; i++) {
                              pages.push(
                                <button
                                  key={i}
                                  onClick={() => setPage(i)}
                                  className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium transition-colors ${
                                    i === currentPage
                                      ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                                  }`}
                                >
                                  {i}
                                </button>
                              );
                            }

                            // Siempre mostrar última página
                            if (currentPage < totalPages - 2) {
                              if (currentPage < totalPages - 3) {
                                pages.push(
                                  <span key="dots2" className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                                    <MoreHorizontal className="h-5 w-5" />
                                  </span>
                                );
                              }
                              
                              pages.push(
                                <button
                                  key={totalPages}
                                  onClick={() => setPage(totalPages)}
                                  className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                                >
                                  {totalPages}
                                </button>
                              );
                            }

                            return pages;
                          })()}

                          {/* Botón Siguiente */}
                          <button
                            onClick={() => setPage(page + 1)}
                            disabled={page === data.pagination.total_pages}
                            className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </button>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Empty State */}
              {data.pedidos.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    No se encontraron resultados
                  </h3>
                  <p className="text-gray-600">
                    Ajusta los filtros para obtener datos de ventas
                  </p>
                </div>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
}