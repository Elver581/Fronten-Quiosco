import { useMetodosPago } from '../hooks/useMetodosPago';
import { useState } from 'react';
import { Edit2, Plus, Check, X, CreditCard, Activity, Users, AlertCircle, Search } from 'lucide-react';

export default function MetodosPago() {
  const { 
    metodos, 
    loading, 
    error, 
    registrarMetodos, 
    formData, 
    setFormData,
    editarMetodo
  } = useMetodosPago();

  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await editarMetodo(editingId, {
        nombre: formData.nombre,
        descripcion: formData.descripcion,
      });
      setEditingId(null);
    } else {
      await registrarMetodos({
        nombre: formData.nombre,
        descripcion: formData.descripcion,
      });
    }

    setFormData({ nombre: "", descripcion: "" });
  };

  const handleEdit = (metodo) => {
    setFormData({
      nombre: metodo.nombre,
      descripcion: metodo.descripcion,
    });
    setEditingId(metodo.id);
  };

  const handleCancelEdit = () => {
    setFormData({ nombre: "", descripcion: "" });
    setEditingId(null);
  };

  const filteredMetodos = metodos.filter(m => 
    m.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        
        {/* Header mejorado */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Métodos de Pago</h1>
              </div>
              <p className="text-gray-600">Gestiona las formas de pago disponibles en tu sistema</p>
            </div>
            
            {/* Badge resumen */}
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                {metodos.length} métodos
              </span>
              <span className="px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                {metodos.filter(m => m.activo).length} activos
              </span>
            </div>
          </div>
        </div>

        {/* Stats Cards mejoradas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Métodos</p>
                <p className="text-2xl font-bold text-gray-900">{metodos.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Activos</p>
                <p className="text-2xl font-bold text-green-600">{metodos.filter(m => m.activo).length}</p>
              </div>
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Inactivos</p>
                <p className="text-2xl font-bold text-gray-500">{metodos.filter(m => !m.activo).length}</p>
              </div>
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-gray-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-12 gap-6">
          
          {/* Form Section mejorada */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 sticky top-6 overflow-hidden">
              
              {/* Header del form */}
              <div className="px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    editingId ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {editingId ? <Edit2 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">
                      {editingId ? 'Editar Método' : 'Nuevo Método'}
                    </h2>
                    <p className="text-sm text-gray-600">
                      {editingId ? 'Actualiza la información' : 'Completa los datos'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                
                {/* Loading mejorado */}
                {loading && (
                  <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin"></div>
                      <span className="text-blue-700 font-medium text-sm">Procesando solicitud...</span>
                    </div>
                  </div>
                )}

                {/* Error mejorado */}
                {error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-red-800 font-medium text-sm">Error en la operación</p>
                        <p className="text-red-700 text-sm mt-1">
                          {typeof error === "string" ? error : "No se pudo procesar la solicitud"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Nombre mejorado */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Nombre del Método *
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder-gray-400"
                      placeholder="Ej: Tarjeta de Crédito"
                      required
                    />
                  </div>

                  {/* Descripción mejorada */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                      Descripción *
                    </label>
                    <textarea
                      name="descripcion"
                      value={formData.descripcion}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder-gray-400 resize-none"
                      placeholder="Describe cómo funciona este método de pago..."
                      required
                    />
                  </div>

                  {/* Buttons mejorados */}
                  <div className="flex flex-col gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className={`w-full font-semibold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                        editingId 
                          ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30' 
                          : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/30'
                      } disabled:bg-gray-400 disabled:shadow-none`}
                    >
                      {editingId ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                      {editingId ? 'Actualizar Método' : 'Crear Método'}
                    </button>

                    {editingId && (
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                        <X className="w-5 h-5" />
                        Cancelar Edición
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* List Section mejorada */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              
              {/* Header del listado */}
              <div className="px-6 py-5 bg-gray-50 border-b border-gray-200">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">
                      Lista de Métodos
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      {filteredMetodos.length} métodos encontrados
                    </p>
                  </div>
                  
                  {/* Search mejorado */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Search className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Buscar por nombre o descripción..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 pr-4 py-3 w-full md:w-80 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder-gray-400"
                    />
                  </div>
                </div>
              </div>

              {/* Content mejorado */}
              <div className="p-6">
                {filteredMetodos.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <CreditCard className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {searchTerm ? "Sin resultados" : "No hay métodos registrados"}
                    </h3>
                    <p className="text-gray-600 max-w-md mx-auto">
                      {searchTerm 
                        ? `No se encontraron métodos que coincidan con "${searchTerm}"`
                        : "Crea tu primer método de pago para comenzar a gestionar las formas de pago"
                      }
                    </p>
                    {searchTerm && (
                      <button 
                        onClick={() => setSearchTerm('')}
                        className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Limpiar búsqueda
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredMetodos.map((metodo) => (
                      <div 
                        key={metodo.id} 
                        className="group border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-gray-300 transition-all bg-white"
                      >
                        <div className="flex items-center justify-between">
                          
                          {/* Content */}
                          <div className="flex items-center gap-4 flex-1">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                              metodo.activo 
                                ? "bg-green-100 text-green-600 group-hover:bg-green-200" 
                                : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                            }`}>
                              <CreditCard className="w-6 h-6" />
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3 mb-1">
                                <h3 className="font-semibold text-gray-900 truncate">{metodo.nombre}</h3>
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                                  metodo.activo 
                                    ? "bg-green-100 text-green-700 border border-green-200" 
                                    : "bg-gray-100 text-gray-600 border border-gray-200"
                                }`}>
                                  {metodo.activo ? "Activo" : "Inactivo"}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 line-clamp-2">{metodo.descripcion}</p>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleEdit(metodo)}
                              className="p-2.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                              title="Editar método"
                            >
                              <Edit2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}