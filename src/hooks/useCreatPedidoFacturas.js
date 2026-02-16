import { useState } from "react";
import { obtenerPedidoFactura } from "../services/api";

export default function useCreatePedidoFacturas() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    pedido_id: "",
    documento: "",
    nombre: "",
    email: "",
  telefono: "",
  direccion: "",
});







  const createPedidoFactura = async (data) => {
    setLoading(true);
    setErrors({});

    try {
      const response = await obtenerPedidoFactura.create(data);
      return response.data;
    } catch (error) {
      console.error("Error creating PedidoFactura:", error);
      setErrors(error.response.data.errors || {});
      throw error;
    } finally {
      setLoading(false);
    }
  };


  //Actualiza el estado del draft con el ID del nuevo pedido
  const UpdatePedidoFactura = (pedidoId, data) => {
    return obtenerPedidoFactura.update(pedidoId, data);
  };

  return {
    formData,
    setFormData,
    loading,
    errors,
    createPedidoFactura,
    UpdatePedidoFactura
  };
}
