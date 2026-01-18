import { useState } from "react";

export function ModalMetodoPago({ metodos, onSelect, onClose }) {
  const [metodo, setMetodo] = useState(null);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-80 shadow-xl">

        <h2 className="text-xl font-bold mb-4">Seleccionar Método de Pago</h2>

        <div className="space-y-2">
          {metodos.map(m => (
            <button
              key={m.id}
              onClick={() => setMetodo(m.id)}
              className={`w-full p-3 rounded-lg border ${
                metodo === m.id
                  ? "border-indigo-600 bg-indigo-50"
                  : "border-gray-300"
              }`}
            >
              {m.nombre}
            </button>
          ))}
        </div>

        <button
          disabled={!metodo}
          onClick={() => onSelect(metodo)}
          className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg disabled:bg-gray-400"
        >
          Confirmar Pago
        </button>

        <button
          onClick={onClose}
          className="mt-2 w-full text-sm text-gray-500"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
