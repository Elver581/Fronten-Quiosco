import { Outlet } from 'react-router-dom'
import AdminSidebar from '../components/AdminSidebar'
import { useAuth } from '../hooks/useAuth'
import { ToastContainer } from 'react-toastify'
import { useState, useEffect } from 'react'

export default function AdminLayout() {
  const { user, isLoading } = useAuth({ middleware: 'auth' })
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  if (isLoading) return 'Cargando...'

  return (
    <>
      <div className="flex h-screen bg-gray-100">
        <AdminSidebar onCollapseChange={setSidebarCollapsed} />
        
        {/* Contenido principal con margen dinámico */}
        <main className={`flex-1 transition-all duration-300 ${
          sidebarCollapsed ? 'ml-20' : 'ml-72'
        }`}>
          <div className="h-full overflow-y-auto">
            <Outlet />
          </div>
        </main>
      </div>

      <ToastContainer />
    </>
  )
}