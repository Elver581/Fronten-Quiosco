import useSWR from "swr";
import { showToast } from "../helpers/showToast";
import { registrarMesas, listasMesas, pagarOrdenApi } from "../services/api";
import clienteAxios from "../config/axios";
import { useState } from "react";

const fetcher = async () => {
  const response = await listasMesas.index();
  return response.data;
};

export function useMesas() {
  const { data, error, isLoading, mutate } = useSWR(
    "/api/mesas", // clave única para SWR
    fetcher,
    { refreshInterval: 30000 } // refresca cada 30s (opcional)
  );
  const mesas = data?.mesas ?? [];
  const pedidosDomicilio = data?.pedidos_domicilio ?? [];
  const [erroresMesa, setErroresMesa] = useState(null);

  // Registrar nueva mesa y refrescar la lista automáticamente
  const crearMesa = async (payload) => {
    try {
      const response = await registrarMesas.create(payload);
      
 
      mutate(); // Refresca la lista de mesas automáticamente
      return response;
    } catch (error) {
      console.error("❌ Error al crear mesa:", error);
      if (error.response?.status === 422) {
        setErroresMesa(error.response.data.errors || {});
      }
      throw error;
    }
  };

const pagarMesa = async (mesaId, metodoPagoId, datosFactura = null) => {
  try {
    const payload = {
      metodo_pago_id: metodoPagoId,
      cliente: datosFactura ?? null, // ← si no hay factura, no se envía nada
    };

    const { data } = await pagarOrdenApi.update(mesaId, payload);
    console.log('Respuesta de pagarMesa:', data);
    showToast('success', data.message || 'Mesa pagada con éxito');
   // 🔥 Solo abrir ticket si existe factura
    if (data.factura && data.factura.id) {
      const url = `${clienteAxios.defaults.baseURL}/api/facturas/${data.factura.id}/ticket`;
      window.open(url, '_blank');
    }
    mutate();
  } catch (error) {
    console.log(error);
        if (error?.response?.status === 422) {
      throw error;
     }
     //Evitar que el modal de factura se cierre si hay error
     throw new Error("Error al procesar el pago");

  }
};
  /* =======================
     PAGAR DOMICILIO
 ======================= */
  const pagarDomicilio = async (pedidoId, metodoPagoId, datosFactura = null) => {
    try {
      const payload = {
        metodo_pago_id: metodoPagoId,
        cliente: datosFactura ?? null,
      };

      const { data } = await pagarOrdenApi.pagarDomicilio(pedidoId, payload);

      showToast("success", data.message || "Pedido a domicilio pagado");

      if (data.factura?.id) {
        window.open(
          `${clienteAxios.defaults.baseURL}/api/facturas/${data.factura.id}/ticket`,
          "_blank"
        );
      }

      mutate();
    } catch (error) {
      console.log(error);
      if (error?.response?.status === 422) throw error;
      throw new Error("Error al procesar el pago del domicilio");
    }
  }; 

  return {
    mesas,
    pedidosDomicilio,
    loading: isLoading,
    error,
    erroresMesa,
    crearMesa,
    mutate, // puedes usar mutate para refrescar manualmente si lo necesitas
    pagarMesa,
    pagarDomicilio,
  };
}


