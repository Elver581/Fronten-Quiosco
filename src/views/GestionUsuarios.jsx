import { Link } from "react-router-dom";
import useUsers from "../hooks/useUsers";
import { Search, ChevronLeft, ChevronRight, DeleteIcon } from "lucide-react";

export default function GestionUsuarios() {
  const {
    users,
    search,
    perPage,
    page,
    isLoading,
    lastPage,
    setSearch,
    setPerPage,
    handlePageChange,
    handleDesactivarUsuario,
    handleActivarUsuario,
  } = useUsers();
//console.log('Usuarios cargados:', users);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Gestión de Usuarios</h1>

      <div className="mb-4">
        <Link
          to="/admin/usuarios/crear"
          className="bg-blue-600 text-white py-2 px-4 rounded-lg"
        >
          Agregar Usuario
        </Link>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar usuario..."
            className="w-full pl-10 pr-3 py-2 border rounded-lg shadow-sm focus:ring focus:ring-blue-200"
          />
        </div>

        <div>
          <select
            value={perPage}
            onChange={(e) => setPerPage(Number(e.target.value))}
            className="border rounded-lg py-2 px-3 shadow-sm"
          >
            <option value="10">10 por página</option>
            <option value="20">20 por página</option>
            <option value="50">50 por página</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        {isLoading ? (
          <div className="p-6 text-center text-gray-500">Cargando...</div>
        ) : (
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-gray-700 border-b">
              <tr>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Nombre</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Rol</th>
                <th className="py-3 px-4 text-left">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((u) => (
                  <tr key={u.id} className="border-b hover:bg-gray-50 transition">
                    <td className="py-3 px-4">{u.id}</td>
                    <td className="py-3 px-4">{u.name}</td>
                    <td className="py-3 px-4">{u.email}</td>
                    <td className="py-3 px-4">{u.role?.name ?? `Rol #${u.role_id}`}</td>
                    <td className="py-3 px-4">
                      <Link
                        to={`/admin/usuarios/${u.id}/editar`}
                        className="text-blue-600 hover:underline mr-4"
                      >
                        Editar
                      </Link>

  {u.activo ? (
  <button
    onClick={() => handleDesactivarUsuario(u.id)}
    className="text-red-600 hover:underline"
  >
    Desactivar
  </button>
) : (
  <button
    onClick={() => handleActivarUsuario(u.id)}
    className="text-green-600 hover:underline"
  >
    Activar
  </button>
)}

                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-6 text-gray-500">
                    No se encontraron usuarios.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      <div className="flex items-center justify-between mt-6">
        <button
          disabled={page === 1}
          onClick={() => handlePageChange(page - 1)}
          className={`flex items-center gap-1 px-3 py-2 border rounded-lg shadow-sm
            ${page === 1 ? "opacity-40 cursor-not-allowed" : "hover:bg-gray-100"}`}
        >
          <ChevronLeft size={18} /> Anterior
        </button>

        <span className="text-gray-600">
          Página <strong>{page}</strong> de <strong>{lastPage}</strong>
        </span>

        <button
          disabled={page === lastPage}
          onClick={() => handlePageChange(page + 1)}
          className={`flex items-center gap-1 px-3 py-2 border rounded-lg shadow-sm
            ${page === lastPage ? "opacity-40 cursor-not-allowed" : "hover:bg-gray-100"}`}
        >
          Siguiente <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
