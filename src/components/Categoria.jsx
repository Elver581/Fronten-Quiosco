import useQuiosco from "../hooks/useQuiosco";

export default function Categoria({ categoria }) {
  const { handleClickCategoria, categoriaActual } = useQuiosco();
  const { icono, id, nombre } = categoria;

  const isActive = categoriaActual?.id === id;

  return (
    <button
      type="button"
      onClick={() => handleClickCategoria(id)}
      className={`
        relative w-full flex items-center gap-3
        px-4 py-3
        rounded-lg border transition-all duration-200
        text-left
        ${isActive
          ? "bg-amber-500/90 border-amber-600 shadow-lg ring-2 ring-amber-400/40"
          : "bg-white border-gray-200 hover:bg-amber-100 hover:border-amber-400"
        }
      `}
    >
      {/* Barra activa lateral */}
      {isActive && (
        <span className="absolute left-0 top-1 bottom-1 w-1 bg-amber-700 rounded-r-full" />
      )}

      {/* Icono */}
      <div
        className={`
          w-10 h-10 flex items-center justify-center rounded-md
          transition-colors
          ${isActive ? "bg-white/20" : "bg-gray-100"}
        `}
      >
        <img
          src={icono}
          alt={nombre}
          className="w-6 h-6 object-contain"
        />
      </div>

      {/* Texto */}
      <div className="flex-1 min-w-0">
        <p
          className={`
            font-semibold truncate
            ${isActive ? "text-white" : "text-gray-800"}
          `}
        >
          {nombre}
        </p>
      </div>

      {/* Indicador activo (check rápido) */}
      {isActive && (
        <div className="ml-2 text-white text-sm font-bold">
          ✓
        </div>
      )}
    </button>
  );
}
