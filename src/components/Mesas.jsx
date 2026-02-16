import { useState, useRef } from "react";
import { useMesas } from "../hooks/useMesas";
import { showToast } from "../helpers/showToast";
import { Download, Eye, FileImage, Loader2, Printer, Plus, Trash2 } from "lucide-react";
import Swal from "sweetalert2";

export default function Mesas() {
  const { crearMesa, erroresMesa } = useMesas();

  const [mesas, setMesas] = useState([{ nombre: "", numero: "" }]);
  const [resultado, setResultado] = useState([]);
  const [loading, setLoading] = useState(false);
  const [qrValue, setQrValue] = useState(null);
  const [mesaData, setMesaData] = useState(null);
  const [downloadLoading, setDownloadLoading] = useState(false);
  const printRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setQrValue(null);

    try {
      const response = await crearMesa({ mesas });

      if (response) {
        Swal.fire({
          icon: "success",
          title: "Mesa creada",
          text: 'Recuerda Crear una carpeta para guardar el QR`La mesa ${response.data.data.numero} ha sido creada exitosamente.`,'
        });
      }

      if (response) {
        const qrUrl = response?.data?.qr_base64 || response?.data?.qr_url;
        setQrValue(qrUrl);
        setResultado(response.data.data);
        setMesaData({
          nombre: mesas[0].nombre,
          numero: mesas[0].numero,
        });
        setMesas([{ nombre: "", numero: "" }]);
      }
    } catch (err) {
      console.error("❌ Error al crear mesa:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ FUNCIÓN DE DESCARGA MEJORADA PARA MÚLTIPLES QRs
  const downloadQRAsPNG = async (qrData, quality = 1, size = 512) => {
    setDownloadLoading(true);
    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = qrData.qr_base64;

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
        link.download = `qr_mesa_${qrData.mesa.numero}_${size}px.png`;
        link.click();
        showToast("success", `QR Mesa ${qrData.mesa.numero} descargado`);
      };

      img.onerror = () => {
        throw new Error("Error al cargar la imagen QR");
      };
    } catch (error) {
      console.error("Error al descargar QR:", error);
      showToast("error", "No se pudo convertir el QR a PNG");
    } finally {
      setDownloadLoading(false);
    }
  };

  // ✅ DESCARGAR TODOS LOS QRs
  const downloadAllQRs = async () => {
    if (resultado.length === 0) return;
    setDownloadLoading(true);
    
    try {
      for (let i = 0; i < resultado.length; i++) {
        await new Promise(resolve => {
          setTimeout(() => {
            downloadQRAsPNG(resultado[i]);
            resolve();
          }, i * 500); // Delay entre descargas
        });
      }
      showToast("success", `${resultado.length} QRs descargados exitosamente`);
    } catch (error) {
      showToast("error", "Error al descargar algunos QRs");
    } finally {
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
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <FileImage className="w-5 h-5 text-white" />
          </div>
          Generador de QR para Mesas
        </h1>
        <p className="text-blue-100 mt-1">Crea códigos QR para tus mesas de forma rápida y sencilla</p>
      </div>

      <div className="p-6">
        {/* Formulario */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="space-y-4">
            {mesas.map((mesa, index) => (
              <div key={index} className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-700">Mesa {index + 1}</h3>
                  {mesas.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setMesas(mesas.filter((_, i) => i !== index))}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Nombre</label>
                    <input
                      type="text"
                      placeholder="Ej: Mesa VIP"
                      value={mesa.nombre}
                      onChange={(e) => {
                        const copia = [...mesas];
                        copia[index].nombre = e.target.value;
                        setMesas(copia);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    />
                    {erroresMesa && erroresMesa[`mesas.${index}.nombre`] && (
                      <p className="text-xs text-red-500 mt-1">{erroresMesa[`mesas.${index}.nombre`][0]}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Número</label>
                    <input
                      type="number"
                      placeholder="Ej: 15"
                      value={mesa.numero}
                      onChange={(e) => {
                        const copia = [...mesas];
                        copia[index].numero = e.target.value;
                        setMesas(copia);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    />
                    {erroresMesa && erroresMesa[`mesas.${index}.numero`] && (
                      <p className="text-xs text-red-500 mt-1">{erroresMesa[`mesas.${index}.numero`][0]}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Botones de acción del formulario */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setMesas([...mesas, { nombre: "", numero: "" }])}
                className="flex items-center justify-center gap-2 px-4 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors font-medium"
              >
                <Plus className="w-4 h-4" />
                Agregar Mesa
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 transition-colors font-medium flex-1 sm:flex-none"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin h-4 w-4" />
                    Generando...
                  </>
                ) : (
                  <>
                    <FileImage className="w-4 h-4" />
                    Generar QRs
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Resultados */}
        {resultado.length > 0 && (
          <div className="border-t border-gray-200 pt-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">Códigos QR Generados</h2>
                <p className="text-sm text-gray-600">{resultado.length} mesa(s) creada(s) exitosamente</p>
              </div>

              {/* Botones de descarga masiva */}
              <div className="flex gap-2">
                <button
                  onClick={downloadAllQRs}
                  disabled={downloadLoading}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-green-400 transition-colors text-sm font-medium"
                >
                  {downloadLoading ? (
                    <Loader2 className="animate-spin h-4 w-4" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  Descargar Todos
                </button>

                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium"
                >
                  <Printer className="w-4 h-4" />
                  Imprimir
                </button>
              </div>
            </div>

            {/* Grid de QRs */}
            <div ref={printRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resultado.map((item, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  {/* Header de la card */}
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-4 py-3 border-b border-gray-200">
                    <div className="text-center">
                      <h3 className="font-bold text-gray-800 text-lg">{item.mesa.nombre}</h3>
                      <p className="text-2xl font-bold text-blue-600">#{item.mesa.numero}</p>
                    </div>
                  </div>

                  {/* QR Code */}
                  <div className="p-4 text-center">
                    <div className="bg-white p-3 rounded-lg border border-gray-100 inline-block">
                      <img 
                        src={item.qr_base64} 
                        alt={`QR Mesa ${item.mesa.numero}`}
                        className="w-48 h-48 mx-auto"
                      />
                    </div>
                    
                    <p className="text-sm text-gray-500 mt-3">Escanéame para ordenar</p>
                  </div>

                  {/* Acciones individuales */}
                  <div className="px-4 pb-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => downloadQRAsPNG(item)}
                        disabled={downloadLoading}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                      >
                        <Download className="w-4 h-4" />
                        PNG
                      </button>
                      
                      <button
                        onClick={() => {
                          setQrValue(item.qr_base64);
                          setMesaData(item.mesa);
                          downloadQRAsSVG();
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium"
                      >
                        <FileImage className="w-4 h-4" />
                        SVG
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}