import { showToast } from "../helpers/showToast";
import { listasMesas } from "../services/api";


export function usePedidoMesero() {
  const enviarPedidoMesero = async (payload) => {
    const response = await listasMesas.createPedido(payload);
    showToast ("success", "Pedido enviado correctamente");
    return response;
  };

  return { enviarPedidoMesero };
}

