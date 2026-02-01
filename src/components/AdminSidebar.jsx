import { useAuth } from '../hooks/useAuth'
import { Link, useLocation } from 'react-router-dom'
import { FaBars, FaClipboardList, FaSignOutAlt, FaUsers, FaCog, FaChartBar, FaTachometerAlt, FaCreditCard, FaFileAlt } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import { Settings } from 'lucide-react';
import useUsers from '../hooks/useUsers';

export default function AdminSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { logout } = useAuth({ middleware: 'auth' });
  const location = useLocation();
  const { selectedUser, fetchUserWithRestaurant } = useUsers();
  // Función para verificar si el enlace está activo
  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  // 📋 CONFIGURACIÓN DE MENÚ COMPACTA
  const menuItems = [
    { path: '/admin', icon: FaTachometerAlt, label: 'Dashboard', gradient: 'from-blue-600 to-purple-600', shadow: 'shadow-blue-500/25' },
    { path: '/admin/ordenes', icon: FaClipboardList, label: 'Órdenes', gradient: 'from-green-600 to-emerald-600', shadow: 'shadow-green-500/25' },
    { path: '/admin/gestionar-productos', icon: FaCog, label: 'Gestionar Productos', gradient: 'from-purple-600 to-pink-600', shadow: 'shadow-purple-500/25' },
    { separator: true },
    { path: '/admin/registro', icon: FaUsers, label: 'Usuarios', gradient: 'from-indigo-600 to-blue-600', shadow: 'shadow-indigo-500/25' },
    { path: '/admin/mesas', icon: FaChartBar, label: 'Mesas', gradient: 'from-yellow-600 to-orange-600', shadow: 'shadow-yellow-500/25' },
    { path: '/admin/configuracion', icon: Settings, label: 'Configuración', gradient: 'from-gray-600 to-slate-600', shadow: 'shadow-gray-500/25' },
    { path: '/admin/monitoreo-mesas', icon: FaChartBar, label: 'Monitoreo de Mesas', gradient: 'from-pink-600 to-red-600', shadow: 'shadow-pink-500/25' },
    { path: '/admin/metodos-pago', icon: FaCreditCard, label: 'Métodos de Pago', gradient: 'from-purple-600 to-indigo-600', shadow: 'shadow-purple-500/25' },
    { path: '/admin/reportes', icon: FaFileAlt, label: 'Reportes', gradient: 'from-green-600 to-blue-600', shadow: 'shadow-green-500/25' },
    { path: '/pedidos', icon: FaClipboardList, label: 'Pedidos', gradient: 'from-orange-600 to-yellow-600', shadow: 'shadow-orange-500/25' }
  ];

  // 🎨 COMPONENTE DE ENLACE REUTILIZABLE
  const MenuItem = ({ item }) => {
    if (item.separator) {
      return <div className="my-2 sm:my-3 border-t border-gray-700"></div>;
    }

    const Icon = item.icon;
    const active = isActiveLink(item.path);

    return (
      <Link
        to={item.path}
        className={`
          group flex items-center px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3 
          rounded-lg sm:rounded-xl transition-all duration-200 
          hover:bg-gray-700/50 hover:shadow-md sm:hover:shadow-lg hover:scale-[1.02] sm:hover:scale-105 transform
          text-xs sm:text-sm
          ${active 
            ? `bg-gradient-to-r ${item.gradient} shadow-md sm:shadow-lg ${item.shadow}` 
            : 'hover:bg-gray-700'
          }
        `}
      >
        <Icon className={`
          text-sm sm:text-base md:text-lg 
          ${active ? 'text-white' : 'text-gray-400 group-hover:text-white'}
        `} />
        
        {!isCollapsed && (
          <>
            <span className={`
              ml-2 sm:ml-3 md:ml-4 font-medium truncate
              ${active ? 'text-white' : 'text-gray-300 group-hover:text-white'}
            `}>
              {item.label}
            </span>
            {active && (
              <div className="ml-auto w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full flex-shrink-0"></div>
            )}
          </>
        )}
      </Link>
    );
  };


  useEffect(() => {
   fetchUserWithRestaurant()
  }, []);

  return (
    <>
      {/* SIDEBAR ULTRA COMPACTO Y RESPONSIVE */}
      <aside className={`
        fixed left-0 top-0 h-screen z-40
        bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white 
        transition-all duration-300 shadow-xl sm:shadow-2xl border-r border-gray-700
        ${isCollapsed 
          ? 'w-12 sm:w-16 md:w-20' 
          : 'w-56 sm:w-64 md:w-72'
        }
      `}>
        
     {/* HEADER MEJORADO - MÁS COMPACTO */}
<div className={`
  relative p-2 sm:p-3 border-b border-gray-700 bg-gray-800/50 backdrop-blur-sm
  ${isCollapsed ? 'px-1' : 'pr-8 sm:pr-10'} // Espacio para el botón toggle
`}>
  
  {/* CONTENEDOR PRINCIPAL CON BOTÓN TOGGLE */}
  <div className="flex items-center justify-between">
    
    {/* LOGO + TÍTULO */}
    <div className={`flex items-center min-w-0 ${isCollapsed ? 'justify-center w-full' : 'flex-1'}`}>
      
      {/* LOGO MÁS COMPACTO */}
      <div className="bg-white rounded-md sm:rounded-lg p-0.5 sm:p-1 shadow-sm flex-shrink-0">
        <img
          src={selectedUser?.empresa?.logo || '/default-logo.png'}
          alt={selectedUser?.empresa?.nombre || 'Logo'}
          className={`object-contain transition-all duration-300 ${
            isCollapsed 
              ? 'w-5 h-5 sm:w-7 sm:h-7' 
              : 'w-7 h-7 sm:w-9 sm:h-9'
          }`}
        />
      </div>
      
      {/* TÍTULO MÁS COMPACTO */}
      {!isCollapsed && (
        <div className="ml-2 sm:ml-3 min-w-0 flex-1 overflow-hidden">
          <h1 className="
            text-xs sm:text-base font-bold leading-tight
            bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent
            truncate
          ">
            {selectedUser?.empresa?.restaurant_name || 'Mi Restaurante'}
          </h1>
          <p className="text-xs text-gray-500 leading-none truncate">
            Panel Admin
          </p>
        </div>
      )}
    </div>

    {/* BOTÓN TOGGLE - SIEMPRE VISIBLE */}
    <button
      onClick={() => setIsCollapsed(!isCollapsed)}
      className="
        flex-shrink-0 ml-2 p-1.5 sm:p-2 
        bg-gray-700/80 hover:bg-gray-600 
        text-gray-300 hover:text-white
        rounded-md transition-all duration-200
        shadow-sm hover:shadow-md
        focus:outline-none focus:ring-1 focus:ring-blue-500
        border border-gray-600/50
      "
    >
      <FaBars className="w-3 h-3 sm:w-4 sm:h-4" />
    </button>
  </div>
</div>

        {/* INFO USUARIO COMPACTA */}
        {!isCollapsed && (
          <div className="p-2 sm:p-3 md:p-4 border-b border-gray-700">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="
                w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 
                bg-gradient-to-r from-blue-500 to-purple-600 rounded-full 
                flex items-center justify-center flex-shrink-0
              ">
                <FaUsers className="text-white text-xs sm:text-sm" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-white truncate">{selectedUser?.user?.name || 'Nombre del Usuario'}</p>
                <p className="text-xs text-gray-400 truncate">En línea</p>
              </div>
            </div>
          </div>
        )}

        {/* NAVEGACIÓN ULTRA COMPACTA */}
        <nav className={`
          mt-2 sm:mt-4 md:mt-6 flex-1 overflow-y-auto space-y-1 sm:space-y-2
          px-1 sm:px-2 md:px-4
          scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent
        `}>
          {menuItems.map((item, index) => (
            <MenuItem key={index} item={item} />
          ))}
        </nav>

        {/* BOTÓN LOGOUT COMPACTO */}
        <div className={`
          p-1 sm:p-2 md:p-4 border-t border-gray-700 bg-gray-800/30
          ${isCollapsed ? 'px-0.5 sm:px-1' : ''}
        `}>
          <button
            onClick={logout}
            className={`
              group w-full flex items-center rounded-lg sm:rounded-xl 
              bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800
              transition-all duration-200 hover:shadow-md sm:hover:shadow-lg hover:scale-[1.02] sm:hover:scale-105 transform
              focus:outline-none focus:ring-1 focus:ring-red-500
              px-2 sm:px-3 md:px-4 py-2 sm:py-2.5 md:py-3
              ${isCollapsed ? 'justify-center' : ''}
            `}
          >
            <FaSignOutAlt className="text-sm sm:text-base md:text-lg text-white" />
            {!isCollapsed && (
              <span className="ml-2 sm:ml-3 md:ml-4 font-medium text-white text-xs sm:text-sm truncate">
                Cerrar Sesión
              </span>
            )}
          </button>
        </div>

        {/* INDICADOR COLAPSADO RESPONSIVO */}
        {isCollapsed && (
          <div className="absolute top-1/2 -right-1 sm:-right-2 md:-right-3 transform -translate-y-1/2">
            <div className="w-3 sm:w-4 md:w-6 h-8 sm:h-10 md:h-12 bg-gray-800 rounded-r-lg sm:rounded-r-xl shadow-md sm:shadow-lg flex items-center justify-center">
              <div className="w-0.5 sm:w-1 h-4 sm:h-5 md:h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
            </div>
          </div>
        )}
      </aside>

  
    </>
  )
}