import useCreatePedidoFacturas from "../hooks/useCreatPedidoFacturas";


export default function CreatePedidoFactura() {
  const {
    formData,
    setFormData,
    loading,
    errors,
    createPedidoFactura,
  } = useCreatePedidoFacturas();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createPedidoFactura(formData);
      // Handle success (e.g., show a success message, redirect, etc.)
    } catch (error) {
      // Handle error (e.g., show an error message)
    }
  };

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input
          type="text"
          value={formData.pedido_id}
          onChange={(e) => setFormData({ ...formData, pedido_id: e.target.value })}
          placeholder="Pedido ID"
        />
        <input
          type="text"
          value={formData.documento}
          onChange={(e) => setFormData({ ...formData, documento: e.target.value })}
          placeholder="Documento"
        />
        <input
          type="text"
          value={formData.nombre}
          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
          placeholder="Nombre"
        />
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="Email"
        />
        <input
          type="text"
          value={formData.telefono}
          onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
          placeholder="Teléfono"
        />
        <input
          type="text"
          value={formData.direccion}
          onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
          placeholder="Dirección"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Cargando..." : "Crear Pedido"}
        </button>
      </form>
    </div>
  );
}
