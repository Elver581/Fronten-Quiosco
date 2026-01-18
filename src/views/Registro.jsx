import {createRef, useEffect, useState} from 'react'
import Alerta from '../components/Alerta'
import { useAuth, } from '../hooks/useAuth'
import Select from 'react-select'
import { obtenerRoles } from '../services/api'
import GestionUsuarios from './GestionUsuarios'
import { UserPlus, Users, Shield, Mail, Lock, User } from 'lucide-react'

export default function Registro() {
  const nameRef = createRef()
  const emailRef = createRef()
  const passwordRef = createRef()
  const passwordConfirmationRef = createRef()
  
  const [errores, setErrores] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [roleSelected, setRoleSelected] = useState(null);
  const [roles, setRoles] = useState([]);
  const [activeTab, setActiveTab] = useState('registro'); // 'registro' o 'gestion'

  const { registro} = useAuth({ middleware: 'admin' })

  const handleSubmit = async e => {
    e.preventDefault()
    setIsLoading(true)
 
    const datos = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
      password_confirmation: passwordConfirmationRef.current.value,
      role_id: roleSelected ? roleSelected.value : null,
    }
    
    try {
      await registro(datos, setErrores)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await obtenerRoles.index();
        console.log('Roles obtenidos:', response.data);
        setRoles(response.data);
      } catch (error) {
        console.error('Error al obtener los roles:', error);
      }
    };

    fetchRoles();
  }, []);

  // Configurar estilos para react-select
  const selectStyles = {
    control: (provided, state) => ({
      ...provided,
      minHeight: '48px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      backgroundColor: '#f9fafb',
      '&:hover': {
        backgroundColor: '#ffffff',
        borderColor: '#6366f1'
      },
      boxShadow: state.isFocused ? '0 0 0 2px rgba(99, 102, 241, 0.2)' : 'none',
      borderColor: state.isFocused ? '#6366f1' : '#d1d5db'
    }),
    placeholder: (provided) => ({
      ...provided,
      color: '#9ca3af'
    })
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-6">

        {/* HEADER PRINCIPAL */}
        <div className="mb-8">
          <div className="text-center">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 rounded-xl shadow-lg mx-auto mb-4 w-20 h-20 flex items-center justify-center">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h1 className='text-4xl font-bold text-gray-900 mb-3'>
              Gestión de Usuarios
            </h1>
            <p className='text-lg text-gray-600'>
              Administra usuarios y permisos del sistema
            </p>
          </div>
        </div>

        {/* TABS NAVEGACIÓN */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('registro')}
              className={`flex-1 px-6 py-4 text-center font-semibold transition-colors relative ${
                activeTab === 'registro'
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-center gap-3">
                <UserPlus className="w-5 h-5" />
                <span>Crear Usuario</span>
              </div>
              {activeTab === 'registro' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t"></div>
              )}
            </button>
            
            <button
              onClick={() => setActiveTab('gestion')}
              className={`flex-1 px-6 py-4 text-center font-semibold transition-colors relative ${
                activeTab === 'gestion'
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-center gap-3">
                <Users className="w-5 h-5" />
                <span>Lista de Usuarios</span>
              </div>
              {activeTab === 'gestion' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t"></div>
              )}
            </button>
          </div>
        </div>

        {/* CONTENIDO DE TABS */}
        <div className="transition-all duration-300">
          
          {/* TAB: CREAR USUARIO */}
          {activeTab === 'registro' && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                
                <div className="text-center mb-8">
                  <div className="bg-indigo-100 p-3 rounded-xl mx-auto mb-4 w-16 h-16 flex items-center justify-center">
                    <UserPlus className="w-8 h-8 text-indigo-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Crear Nuevo Usuario</h2>
                  <p className="text-gray-600">Completa los datos para registrar un usuario</p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  
                  {/* Error Messages */}
                  {errores?.length > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="bg-red-100 p-1 rounded-full">
                          <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <h3 className="text-sm font-semibold text-red-800">Errores de validación</h3>
                      </div>
                      <div className="space-y-1">
                        {errores.map((error, i) => (
                          <Alerta key={i}>{error}</Alerta>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Name Field */}
                  <div className="space-y-2">
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700' htmlFor="name">
                      <User className="w-4 h-4 text-indigo-500" />
                      Nombre Completo
                    </label> 
                    <input 
                      type="text"
                      id='name'
                      className='w-full px-4 py-3 border border-gray-300 rounded-lg 
                               focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                               transition duration-200 bg-gray-50 hover:bg-white
                               placeholder-gray-400'
                      name='name'
                      placeholder='Ingresa el nombre completo'
                      ref={nameRef}
                      required
                    />
                  </div>

                  {/* Email Field */}
                  <div className="space-y-2">
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700' htmlFor="email">
                      <Mail className="w-4 h-4 text-green-500" />
                      Correo Electrónico
                    </label> 
                    <input 
                      type="email"
                      id='email'
                      className='w-full px-4 py-3 border border-gray-300 rounded-lg 
                               focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                               transition duration-200 bg-gray-50 hover:bg-white
                               placeholder-gray-400'
                      name='email'
                      placeholder='ejemplo@correo.com'
                      ref={emailRef}
                      required
                    />
                  </div>

                  {/* Role Selection */}
                  <div className="space-y-2">
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700' htmlFor="role">
                      <Shield className="w-4 h-4 text-purple-500" />
                      Rol del Usuario
                    </label>
                    <Select
                      id="role"
                      options={roles.map(role => ({ value: role.id, label: role.name }))}
                      onChange={(option) => setRoleSelected(option)}
                      placeholder="Selecciona un rol..."
                      className="basic-single-select"
                      classNamePrefix="select"
                      styles={selectStyles}
                      isSearchable={false}
                    />
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700' htmlFor="password">
                      <Lock className="w-4 h-4 text-orange-500" />
                      Contraseña
                    </label> 
                    <input 
                      type="password"
                      id='password'
                      className='w-full px-4 py-3 border border-gray-300 rounded-lg 
                               focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                               transition duration-200 bg-gray-50 hover:bg-white
                               placeholder-gray-400'
                      name='password'
                      placeholder='Ingresa una contraseña segura'
                      ref={passwordRef}
                      required
                    />
                  </div>

                  {/* Password Confirmation Field */}
                  <div className="space-y-2">
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700' htmlFor="password_confirmation">
                      <Lock className="w-4 h-4 text-red-500" />
                      Confirmar Contraseña
                    </label> 
                    <input 
                      type="password"
                      id='password_confirmation'
                      className='w-full px-4 py-3 border border-gray-300 rounded-lg 
                               focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                               transition duration-200 bg-gray-50 hover:bg-white
                               placeholder-gray-400'
                      name='password_confirmation'
                      placeholder='Repite la contraseña'
                      ref={passwordConfirmationRef}
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className='w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                             disabled:from-indigo-400 disabled:to-purple-400 text-white font-semibold py-4 px-6 rounded-lg 
                             transition duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
                             flex items-center justify-center space-x-2 text-lg shadow-lg'
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Creando usuario...</span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-5 h-5" />
                        <span>Crear Usuario</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB: GESTIÓN DE USUARIOS */}
          {activeTab === 'gestion' && (
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Lista de Usuarios</h2>
                    <p className="text-gray-600">Administra los usuarios registrados en el sistema</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <GestionUsuarios />
              </div>
            </div>
          )}

        </div>

        {/* Decorative Elements */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
          <div className="absolute top-20 left-10 w-20 h-20 bg-indigo-200 rounded-full opacity-30 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-200 rounded-full opacity-20 animate-bounce"></div>
          <div className="absolute top-1/2 right-20 w-16 h-16 bg-blue-200 rounded-full opacity-25"></div>
        </div>
      </div>
    </div>
  )
}