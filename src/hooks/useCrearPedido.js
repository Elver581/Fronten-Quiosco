// hooks/useCrearPedido.js
import { useState } from "react";
import clienteAxios from "../config/axios";


export default function useCrearPedido() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const crearPedido = async ({ endpoint, payload, headers }) => {
    setLoading(true);
    setErrors({});

    try {
      const { data } = await clienteAxios.post(endpoint, payload, { headers });
      return data;
    } catch (error) {
      if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
      }
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { crearPedido, loading, errors };
}
