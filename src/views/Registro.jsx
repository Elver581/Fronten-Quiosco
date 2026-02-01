import { useEffect, useState} from 'react'

import { useAuth, } from '../hooks/useAuth'
import Select from 'react-select'
import { obtenerRoles, registroUsuario } from '../services/api'
import { useNavigate, useParams } from 'react-router-dom'
import { useRef } from 'react'

import { UserPlus, Users, Shield, Mail, Lock, User } from 'lucide-react'
import { showToast } from '../helpers/showToast'

export default function Registro() {
const navigate = useNavigate()


  const { userId } = useParams()
//  console.log('userId from params:', userId);
  const isEdit = Boolean(userId)
  const nameRef = useRef()
  const emailRef = useRef()
  const passwordRef = useRef()
  const passwordConfirmationRef = useRef()

  const [errores, setErrores] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [roleSelected, setRoleSelected] = useState(null);
  const [roles, setRoles] = useState([]);

  const { registro} = useAuth({ middleware: 'admin' })

  const handleSubmit = async (e) => {
  e.preventDefault()
  setIsLoading(true)
  setErrores({})

  const datos = {
    name: nameRef.current.value,
    email: emailRef.current.value,
    role_id: roleSelected?.value,
  }

  // ⚠️ Password solo si se escribió
  if (passwordRef.current.value) {
    datos.password = passwordRef.current.value
    datos.password_confirmation = passwordConfirmationRef.current.value
  }

  try {
    if (isEdit) {
      const res = await registroUsuario.update(userId, datos)
      showToast('success', res.data.message)
   

    } else {
      await registro(datos, setErrores)
      
    }navigate('/admin/registro')
  } catch (error) {
   console.error('Error en el submit:', error)
    if (error.response?.status === 422) {
      setErrores(error.response.data.errors)
    }
  } finally {
    setIsLoading(false)
  }
}

useEffect(() => {
  if (!isEdit || !userId) return

  const fetchUser = async () => {
    try {
      const { data } = await registroUsuario.show(userId)

      // Inputs (solo si ya existen)
      if (nameRef.current) nameRef.current.value = data.name
      if (emailRef.current) emailRef.current.value = data.email

      // Rol (ya viene del backend)
      if (data.role) {
        setRoleSelected({
          value: data.role.id,
          label: data.role.name,
        })
      }

    } catch (error) {
      console.error('Error cargando usuario:', error)
    }
  }

  fetchUser()
}, [userId])


  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await obtenerRoles.index();
        //console.log('Roles obtenidos:', response.data);
        setRoles(response.data);
      } catch (error) {
       if(error.response?.status === 422){
         setErrores(error.response.data.errors);
       }else{
         console.error('Error al obtener los roles:', error);
       }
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
           
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
  {isEdit ? 'Editar Usuario' : 'Crear Usuario'}
</h1>

            <p className='text-lg text-gray-600'>
              Administra usuarios y permisos del sistema
            </p>
          </div>
        </div>


        {/* CONTENIDO DE TABS */}
        <div className="transition-all duration-300">
         
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
                
         

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  
           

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
                    {errores?.name && (
                      <p className="text-red-500 text-sm mt-1">{errores.name[0]}</p>
                    )}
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
                    {errores?.email && (
                      <p className="text-red-500 text-sm mt-1">{errores.email[0]}</p>
                    )}
                  </div>

                  {/* Role Selection */}
                  <div className="space-y-2">
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700' htmlFor="role">
                      <Shield className="w-4 h-4 text-purple-500" />
                      Rol del Usuario
                    </label>
                    <Select
                      id="role"
                      options={roles.map(role => ({ value: role.id, label: role?.name }))}
                      value={roleSelected}
                      onChange={(option) => setRoleSelected(option)}
                      placeholder="Selecciona un rol..."
                      className="basic-single-select"
                      classNamePrefix="select"
                      styles={selectStyles}
                      isSearchable={false}
                    />
                    {errores?.role_id && (
                      <p className="text-red-500 text-sm mt-1">{errores.role_id[0]}</p>
                    )}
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
                      placeholder={isEdit ? 'Dejar en blanco si no deseas cambiarla' : 'Ingresa una contraseña segura'}
                      ref={passwordRef}
                      required
                    />
                    {errores?.password && (
                      <p className="text-red-500 text-sm mt-1">{errores.password[0]}</p>
                    )}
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
                        <span>{isEdit ? 'Actualizar Usuario' : 'Crear Usuario'}</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
         

          {/* TAB: GESTIÓN DE USUARIOS */}
        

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