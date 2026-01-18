import { useMetodosPago } from '../hooks/useMetodosPago';
import { useState } from 'react';
import { Edit2, Plus, Check, X, CreditCard, Activity, Users, AlertCircle } from 'lucide-react';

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
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Métodos de Pago</h1>
              <p className="text-gray-600">Gestiona las formas de pago disponibles en tu sistema</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border">
              <CreditCard className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-blue-50 rounded-lg">
                <CreditCard className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-600">Total Métodos</h3>
                <p className="text-2xl font-bold text-gray-900">{metodos.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-green-50 rounded-lg">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-600">Activos</h3>
                <p className="text-2xl font-bold text-gray-900">{metodos.filter(m => m.activo).length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="p-3 bg-gray-50 rounded-lg">
                <Users className="w-6 h-6 text-gray-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-sm font-medium text-gray-600">Inactivos</h3>
                <p className="text-2xl font-bold text-gray-900">{metodos.filter(m => !m.activo).length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Form Section */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 sticky top-6">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    {editingId ? <Edit2 className="w-5 h-5 text-blue-600" /> : <Plus className="w-5 h-5 text-blue-600" />}
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {editingId ? 'Editar Método' : 'Nuevo Método'}
                  </h2>
                </div>
              </div>

              <div className="p-6">
                {/* Loading */}
                {loading && (
                  <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-blue-300 border-t-blue-600"></div>
                      <span className="text-blue-700 font-medium">Procesando...</span>
                    </div>
                  </div>
                )}

                {/* Error */}
                {error && (
                  <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-5 h-5 text-red-500" />
                      <span className="text-red-700 font-medium">
                        {typeof error === "string" ? error : "Error al procesar la solicitud"}
                      </span>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nombre */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nombre del Método
                    </label>
                    <input
                      type="text"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Ej: Tarjeta de Crédito"
                      required
                    />
                  </div>

                  {/* Descripción */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Descripción
                    </label>
                    <input
                      type="text"
                      name="descripcion"
                      value={formData.descripcion}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Descripción del método de pago"
                      required
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      {editingId ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                      {editingId ? 'Actualizar' : 'Crear Método'}
                    </button>

                    {editingId && (
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        <X className="w-5 h-5" />
                        Cancelar
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* List Section */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              
              {/* Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">
                    Lista de Métodos ({filteredMetodos.length})
                  </h2>
                  
                  {/* Search */}
                  <div className="relative w-80">
                    <input
                      type="text"
                      placeholder="Buscar métodos..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {filteredMetodos.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CreditCard className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {searchTerm ? "Sin resultados" : "No hay métodos registrados"}
                    </h3>
                    <p className="text-gray-600">
                      {searchTerm 
                        ? `No se encontraron métodos que coincidan con "${searchTerm}"`
                        : "Crea tu primer método de pago para comenzar"
                      }
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredMetodos.map((metodo) => (
                      <div 
                        key={metodo.id} 
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center justify-between">
                          
                          {/* Content */}
                          <div className="flex items-center gap-4 flex-1">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              metodo.activo ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-500"
                            }`}>
                              <CreditCard className="w-5 h-5" />
                            </div>
                            
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900 mb-1">{metodo.nombre}</h3>
                              <p className="text-sm text-gray-600">{metodo.descripcion}</p>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-4">
                            
                            {/* Status */}
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              metodo.activo 
                                ? "bg-green-100 text-green-700" 
                                : "bg-gray-100 text-gray-700"
                            }`}>
                              {metodo.activo ? "Activo" : "Inactivo"}
                            </span>

                            {/* Edit button */}
                            <button
                              onClick={() => handleEdit(metodo)}
                              className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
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