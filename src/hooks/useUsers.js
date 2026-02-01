import { useState, useEffect } from "react";
import { obtenerInfoRestaurante, registroUsuario } from "../services/api";
import Swal from "sweetalert2";


export default function useUsers() {
  // Estados principales
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);
  const [allUsers, setAllUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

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

const handleDesactivarUsuario = async (id) => {
  console.log("Desactivar usuario con ID:", id);
  const result = await Swal.fire({
    title: "¿Estás seguro?",
    text: "Esta acción no se puede deshacer.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, desactivar",
    cancelButtonText: "Cancelar",
  });

  if (result.isConfirmed) {
    try {
      await registroUsuario.desactivate(id);
      Swal.fire("Desactivado", "El usuario ha sido desactivado.", "success");
      fetchUsers(); // Refrescar la lista
    } catch (error) {
      console.error("Error al desactivar usuario:", error);
      Swal.fire("Error", "No se pudo desactivar el usuario.", "error");
    }
    }
  };


  const handleActivarUsuario = async (id) => {
  const result = await Swal.fire({
    title: '¿Activar usuario?',
    text: 'El usuario podrá volver a iniciar sesión.',
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Sí, activar',
    cancelButtonText: 'Cancelar',
  });

  if (result.isConfirmed) {
    try {
      await registroUsuario.activate(id);
      Swal.fire('Activado', 'Usuario activado correctamente', 'success');
      fetchUsers();
    } catch (error) {
      console.error('Error al activar usuario:', error);
      Swal.fire('Error', 'No se pudo activar el usuario', 'error');
    }
  }
};

const fetchUserWithRestaurant = async () => {
  try {
    setIsLoading(true);
    const response = await obtenerInfoRestaurante.index();
    console.log("Información del restaurante:", response.data);
    setSelectedUser(response.data);
    setError(null);
  } catch (err) {
    setError("Error al cargar la información del restaurante");
  } finally {
    setIsLoading(false);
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
    allUsers,
    selectedUser,
    fetchUserWithRestaurant,  
    handleDesactivarUsuario,

    // Setters
    setSearch,
    setPerPage,
    setPage,

    // Funciones
    fetchUsers,
    handlePageChange,
    clearSearch,
    handleActivarUsuario,
  };
}
