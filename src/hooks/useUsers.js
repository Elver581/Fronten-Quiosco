import { useState, useEffect } from "react";
import { registroUsuario } from "../services/api";
import Swal from "sweetalert2";


export default function useUsers() {
  // Estados principales
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);
  const [allUsers, setAllUsers] = useState([]);

  // Meta (Laravel pagination)
  const [total, setTotal] = useState(0);
  const [lastPage, setLastPage] = useState(1);

  // Flags de carga
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Función para traer usuarios
  const fetchUsers = async () => {
    try {
      setIsLoading(true);

      const response = await registroUsuario.index({
        params: {
          search,
          per_page: perPage,
          page,
        },
      });

      setUsers(response.data.data);
      setTotal(response.data.total);
      setLastPage(response.data.last_page);
      setError(null);
    } catch (err) {
      setError("Error al cargar los usuarios");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAllUsers = async () => {
    try {
      setIsLoading(true);

      const response = await registroUsuario.allUsers();

      setAllUsers(response.data);
      setError(null);
    } catch (err) {
      setError("Error al cargar los usuarios");
    } finally {
      setIsLoading(false);
    }
  };

  // Recargar cuando cambie search, perPage o page
  useEffect(() => {
    fetchUsers();
    fetchAllUsers();
  }, [search, perPage, page]);

  // Limpiar búsqueda
  const clearSearch = () => setSearch("");

  // Cambiar página
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= lastPage) {
      setPage(newPage);
    }
  };

const handleEliminarUsuario = async (id) => {
    const result = await Swal.fire({
      title: "¿Estás seguro?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await registroUsuario.delete(id);
        Swal.fire("Eliminado", "El usuario ha sido eliminado.", "success");
        fetchUsers(); // Refrescar la lista
      } catch (error) {
        console.error("Error al eliminar usuario:", error);
        Swal.fire("Error", "No se pudo eliminar el usuario.", "error");
      }
    }
  };
  return {
    // Datos
    users,
    total,
    lastPage,

    // Estados
    search,
    perPage,
    page,
    isLoading,
    error,
    handleEliminarUsuario,

    // Setters
    setSearch,
    setPerPage,
    setPage,

    // Funciones
    fetchUsers,
    handlePageChange,
    clearSearch,
    
  };
}
