import Producto from "../components/Producto";
import useSWR from "swr";
import useQuiosco from "../hooks/useQuiosco.js";
import clienteAxios from "../config/axios.js";



export default function Inicio() {
  const token = localStorage.getItem("mesa_token");
  const { categoriaActual} = useQuiosco();



  const fetcher = () =>
    clienteAxios("/api/productos-todos", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((data) => data.data);

  const { data, error, isLoading } = useSWR("/api/productos-todos", fetcher, {
    refreshInterval: 1000,
  });

  if (isLoading) return <p className="text-center text-gray-500">Cargando...</p>;

  const productos = data.data.filter(
    (producto) => producto.categoria_id === categoriaActual.id
  );

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      {/* Encabezado */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-800">
          {categoriaActual.nombre}
        </h1>
        <p className="text-gray-500 text-lg mt-2">
          Elige y personaliza tu pedido a continuación
        </p>
        <div className="mt-4 mx-auto w-24 border-b-4 border-orange-500 rounded-full"></div>
      </div>

      {/* Productos */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {productos
          .filter((producto) => producto.disponible === 1)
          .map((producto) => (
            <div
              key={producto.imagen}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <Producto producto={producto} botonAgregar={true} />
            </div>
          ))}
      </div>
    </div>
  );
}
