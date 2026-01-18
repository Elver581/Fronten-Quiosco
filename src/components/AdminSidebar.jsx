import { useAuth } from '../hooks/useAuth'
import { Link, useLocation } from 'react-router-dom'
import { FaBars, FaClipboardList, FaSignOutAlt, FaUsers, FaCog, FaChartBar, FaTachometerAlt, FaCreditCard, FaFileAlt } from 'react-icons/fa';
import { useState } from 'react';
import { Settings } from 'lucide-react';

export default function AdminSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { logout } = useAuth({ middleware: 'auth' });
  const location = useLocation();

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
        
        {/* HEADER COMPACTO */}
        <div className={`
          p-2 sm:p-4 md:p-6 border-b border-gray-700 bg-gray-800/50 backdrop-blur-sm
          ${isCollapsed ? 'px-1 sm:px-2' : ''}
        `}>
          <div className={`flex items-center transition-all duration-300 ${isCollapsed ? 'justify-center' : ''}`}>
            
            {/* LOGO RESPONSIVO */}
            <div className="bg-white rounded-lg sm:rounded-xl p-1 sm:p-2 shadow-md sm:shadow-lg flex-shrink-0">
              <img
                src="/img/ets.png"
                alt="ETS Logo"
                className={`transition-all duration-300 ${
                  isCollapsed 
                    ? 'w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8' 
                    : 'w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10'
                }`}
              />
            </div>
            
            {/* TÍTULO RESPONSIVO */}
            {!isCollapsed && (
              <div className="ml-2 sm:ml-3 md:ml-4 min-w-0 flex-1">
                <h1 className="
                  text-sm sm:text-lg md:text-xl font-bold 
                  bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent
                  truncate
                ">
                  ETS Technology
                </h1>
                <p className="text-xs text-gray-400 mt-0.5 sm:mt-1 truncate">Panel Administrativo</p>
              </div>
            )}
          </div>

          {/* BOTÓN TOGGLE RESPONSIVO */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={`
              absolute top-2 sm:top-4 md:top-6 transition-all duration-300
              bg-gray-700 hover:bg-gray-600 text-white rounded-md sm:rounded-lg 
              shadow-md sm:shadow-lg focus:outline-none focus:ring-1 focus:ring-blue-500
              p-1 sm:p-1.5 md:p-2
              ${isCollapsed ? 'right-1 sm:right-2 md:right-4' : 'right-2 sm:right-4 md:right-6'}
            `}
          >
            <FaBars className="text-xs sm:text-sm" />
          </button>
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
                <p className="text-xs sm:text-sm font-medium text-white truncate">Administrador</p>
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