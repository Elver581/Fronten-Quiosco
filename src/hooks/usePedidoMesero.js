
import { listasMesas } from "../services/api";


export function usePedidoMesero() {
  const enviarPedidoMesero = async (payload) => {
    const { data } = await listasMesas.createPedido(payload);
    return data;
  };

  return { enviarPedidoMesero };
}

