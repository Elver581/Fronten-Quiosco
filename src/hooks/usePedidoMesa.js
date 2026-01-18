import useCrearPedido from "./useCrearPedido";

export function usePedidoMesa(mesa, token) {
  const { crearPedido, loading, errors } = useCrearPedido();

  const enviarPedidoMesa = async (pedido, total) => {
    return crearPedido({
      endpoint: "/api/pedidos",
      payload: {
        mesa_id: mesa.id,
        total,
        productos: pedido.map(p => ({
          id: p.id,
          cantidad: p.cantidad,
          observacion: p.observacion
        }))
      },
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  };

  return { enviarPedidoMesa, loading, errors };
}
