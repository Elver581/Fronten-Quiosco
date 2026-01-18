import { useState } from "react";
import { X } from "lucide-react";
import Swal from "sweetalert2";

export default function ModalFactura({ onContinue, onClose }) {
  const [requiereFactura, setRequiereFactura] = useState(false);
  const [errores, setErrores] = useState({});
  const [form, setForm] = useState({
    nombre: "",
    documento: "",
    email: "",
    telefono: "",
    direccion: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    // limpiar error del input
    if (errores[e.target.name]) {
      setErrores({ ...errores, [e.target.name]: null });
    }
  };

const handleSubmit = async () => {
  setErrores({});

  // Si no requiere factura → continuar normal
  if (!requiereFactura) {
    return onContinue(null);
  }

  // VALIDACIÓN FRONTEND
  const newErrors = {};

  if (!form.nombre.trim()) newErrors.nombre = ["El nombre es obligatorio"];
  if (!form.documento.trim()) newErrors.documento = ["El documento es obligatorio"];
 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!form.email.trim()) {
  newErrors.email = ["El correo es obligatorio"];
} else if (!emailRegex.test(form.email.trim())) {
  newErrors.email = ["Debe ingresar un correo válido"];
}

  if (Object.keys(newErrors).length > 0) {
    setErrores(newErrors);
    return; // ❌ NO avanzar
  }

  try {
    await onContinue(form); // llama al backend
  } catch (error) {
    if (error?.response?.status === 422) {
      setErrores(error.response.data.errors);
      return;
    }
  }
};


  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 animate-fadeIn relative">

        {/* CERRAR */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-bold mb-2">¿Desea Factura?</h2>
        <p className="text-gray-600 mb-4">
          Si necesita factura electrónica, ingrese los datos.
        </p>

        {/* SWITCH */}
        <div className="flex items-center gap-3 mb-6">
          <label className="font-semibold">Solicitar factura</label>
          <input
            type="checkbox"
            className="w-5 h-5 accent-indigo-600"
            checked={requiereFactura}
            onChange={() => setRequiereFactura(!requiereFactura)}
          />
        </div>

        {requiereFactura && (
          <div className="space-y-4">

            {/* NOMBRE */}
            <div>
              <label className="font-medium">Nombre / Razón Social</label>
              <input
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                className={`w-full mt-1 p-2 border rounded-lg ${
                  errores.nombre ? "border-red-500" : ""
                }`}
                placeholder="Ej: Juan Pérez"
              />
              {errores.nombre && (
                <p className="text-red-500 text-sm">{errores.nombre[0]}</p>
              )}
            </div>

            {/* DOCUMENTO */}
            <div>
              <label className="font-medium">Documento / NIT</label>
              <input
                name="documento"
                value={form.documento}
                onChange={handleChange}
                className={`w-full mt-1 p-2 border rounded-lg ${
                  errores.documento ? "border-red-500" : ""
                }`}
                placeholder="CC, NIT…"
              />
              {errores.documento && (
                <p className="text-red-500 text-sm">{errores.documento[0]}</p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label className="font-medium">Correo Electrónico</label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className={`w-full mt-1 p-2 border rounded-lg ${
                  errores.email ? "border-red-500" : ""
                }`}
                placeholder="correo@empresa.com"
              />
              {errores.email && (
                <p className="text-red-500 text-sm">{errores.email[0]}</p>
              )}
            </div>

            {/* TELÉFONO */}
            <div>
              <label className="font-medium">Teléfono</label>
              <input
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg"
              />
            </div>

            {/* DIRECCIÓN */}
            <div>
              <label className="font-medium">Dirección</label>
              <input
                name="direccion"
                value={form.direccion}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-lg"
              />
            </div>
          </div>
        )}

        {/* BOTONES */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
          >
            Cancelar
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
