import { useEffect, useState } from "react";
import { metodoPagoApi } from "../services/api";
import Swal from "sweetalert2";

export const useMetodosPago = () => {
  const [metodos, setMetodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    activo: false,
  });

  // ============================
  // Cargar métodos de pago
  // ============================
  useEffect(() => {
    const fetchMetodos = async () => {
      try {
        const { data } = await metodoPagoApi.index();
        setMetodos(data.metodos ?? data); // soporta ambos formatos
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMetodos();
  }, []);

  // ============================
  // Registrar un método de pago
  // ============================
  const registrarMetodos = async (data) => {
    setLoading(true);
    setError(null);

    try {
      const response = await metodoPagoApi.create(data);

      const metodoCreado = response.data.metodo ?? response.data;

  //Recargar la lista de métodos de pago después de agregar uno nuevo
      const { data: metodosActualizados } = await metodoPagoApi.index();
      setMetodos(metodosActualizados.metodos ?? metodosActualizados);

    if (response.status === 201 || response.status === 200) {
        Swal.fire(
          "Registrado",
          "El método de pago se ha registrado correctamente.",
          "success"
        );
      }

      return metodoCreado;
    } catch (err) {
      console.error("Error registrando método de pago:", err);

      Swal.fire("Error", "No se pudo registrar el método de pago.", "error");

      if (err.response?.data) {
        setError(err.response.data);
      } else {
        setError("Error desconocido");
      }

      throw err;
    } finally {
      setLoading(false);
    }
  };

  //Editar método de pago
  const editarMetodo = async (id, data) => {
  try {
    const response = await metodoPagoApi.update(id, data);

    setMetodos(prev =>
      prev.map(m => (m.id === id ? response.data : m))
    );

    Swal.fire("Actualizado", "Método actualizado correctamente", "success");

  } catch (error) {
    Swal.fire("Error", "No se pudo actualizar el método", "error");
    console.error(error);
  }
};


  return {
    metodos,
    loading,
    error,
    registrarMetodos,
    formData,
    setFormData,
    editarMetodo,
  };
};
