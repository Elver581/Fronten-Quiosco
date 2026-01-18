import { useState, useRef } from "react";
import { useMesas } from "../hooks/useMesas";
import { showToast } from "../helpers/showToast";
import { Download, Eye, FileImage, Loader2, Printer } from "lucide-react";

export default function Mesas() {
  const [formData, setFormData] = useState({ nombre: "", numero: "" });
  const { crearMesa, errors } = useMesas();
  const [loading, setLoading] = useState(false);
  const [qrValue, setQrValue] = useState(null);
  const [mesaData, setMesaData] = useState(null); // ✅ Nuevo estado
  const [downloadLoading, setDownloadLoading] = useState(false);
  const printRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setQrValue(null);

    try {
      const response = await crearMesa(formData);

      if (response) {
        const qrUrl = response?.data?.qr_base64 || response?.data?.qr_url;
        setQrValue(qrUrl);

        // ✅ Guardamos los datos creados para imprimir después
        setMesaData({
          nombre: formData.nombre,
          numero: formData.numero,
        });

        // Limpiamos el formulario (pero conservamos mesaData)
        setFormData({ nombre: "", numero: "" });
      }
    } catch (err) {
      showToast("error", "Error al crear la mesa");
      console.error("❌ Error al crear mesa:", err);
    } finally {
      setLoading(false);
    }
  };

  const downloadQRAsPNG = async (quality = 1, size = 512) => {
    if (!qrValue) return;
    setDownloadLoading(true);
    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = qrValue;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = size;
        canvas.height = size;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, 0, 0, size, size);
        const pngUrl = canvas.toDataURL("image/png", quality);
        const link = document.createElement("a");
        link.href = pngUrl;
        link.download = `qr_mesa_${mesaData?.numero || Date.now()}_${size}px.png`;
        link.click();
        showToast("success", "QR descargado exitosamente");
        setDownloadLoading(false);
      };

      img.onerror = () => {
        throw new Error("Error al cargar la imagen QR");
      };
    } catch (error) {
      console.error("Error al descargar QR:", error);
      showToast("error", "No se pudo convertir el QR a PNG");
      setDownloadLoading(false);
    }
  };

  const downloadQRAsSVG = async () => {
    if (!qrValue) return;
    try {
      const response = await fetch(qrValue);
      if (!response.ok) throw new Error("Error al obtener el QR");
      const svgText = await response.text();
      const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `qr_mesa_${mesaData?.numero || Date.now()}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast("success", "QR SVG descargado exitosamente");
    } catch (error) {
      console.error("Error al descargar SVG:", error);
      showToast("error", "Error al descargar el QR SVG");
    }
  };

  // ✅ Imprimir con datos guardados
  const handlePrint = () => {
    const printContent = printRef.current.innerHTML;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>Impresión QR Mesa</title>
          <style>
            body {
              font-family: 'Arial', sans-serif;
              text-align: center;
              margin: 0;
              padding: 20px;
              background: #fff;
            }
            .print-card {
              border: 2px solid #000;
              border-radius: 16px;
              padding: 20px;
              width: 280px;
              margin: 0 auto;
              text-align: center;
            }
            .print-card img {
              width: 200px;
              height: 200px;
              margin: 10px 0;
            }
            .print-card h2 {
              font-size: 1.3rem;
              margin: 0;
            }
            .print-card h1 {
              font-size: 2rem;
              color: #007bff;
              margin: 5px 0 10px 0;
            }
            .footer {
              font-size: 0.8rem;
              color: #555;
              margin-top: 8px;
            }
          </style>
        </head>
        <body>
          ${printContent}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-xl p-6 mt-10 border border-gray-100">
      <h1 className="text-xl font-semibold mb-4 text-gray-800">Crear Nueva Mesa</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Nombre</label>
          <input
            type="text"
            name="nombre"
            placeholder="Ej. Mesa VIP"
            value={formData.nombre}
            onChange={handleChange}
            className={`w-full border rounded-lg p-2 focus:ring-2 outline-none ${
              errors?.nombre
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-500"
            }`}
          />
          {errors?.nombre && <p className="text-xs text-red-500 mt-1">{errors.nombre[0]}</p>}
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Número</label>
          <input
            type="number"
            name="numero"
            placeholder="Ej. 12"
            value={formData.numero}
            onChange={handleChange}
            className={`w-full border rounded-lg p-2 focus:ring-2 outline-none ${
              errors?.numero
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-500"
            }`}
          />
          {errors?.numero && <p className="text-xs text-red-500 mt-1">{errors.numero[0]}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin h-5 w-5" />
              Creando...
            </>
          ) : (
            "Crear Mesa"
          )}
        </button>
      </form>

      {qrValue && (
        <div className="mt-8 text-center bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">
            Código QR generado para la mesa
          </h3>

          {/* ✅ Tarjeta imprimible */}
          <div ref={printRef}>
            <div className="print-card bg-white rounded-2xl border border-gray-300 p-4 inline-block">
              <h2>{mesaData?.nombre || "Mesa"}</h2>
              <h1>{mesaData?.numero || "--"}</h1>
              <img src={qrValue} alt="Código QR Mesa" />
              <div className="footer">Escanéame para ordenar 📱</div>
            </div>
          </div>

          {/* Acciones */}
          <div className="space-y-3 mt-4">
            <button
              onClick={handlePrint}
              className="w-full flex items-center justify-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-all shadow-sm font-medium"
            >
              <Printer className="w-4 h-4" />
              Imprimir Tarjeta QR
            </button>

            <button
              onClick={() => window.open(qrValue, "_blank")}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all shadow-sm font-medium"
            >
              <Eye className="w-4 h-4" />
              Ver QR en nueva ventana
            </button>

            <div className="border-t pt-3">
              <p className="text-sm text-gray-600 mb-3 font-medium">Descargar QR:</p>

              <div className="grid grid-cols-1 gap-2">
                <button
                  onClick={() => downloadQRAsPNG(1, 1024)}
                  disabled={downloadLoading}
                  className="flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {downloadLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <FileImage className="w-4 h-4" />
                  )}
                  PNG Alta Calidad (1024px)
                </button>

                <button
                  onClick={downloadQRAsSVG}
                  className="flex items-center justify-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-all shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  SVG Vectorial
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
